"""Binary index for the episodic recall hot path.

The per-turn recall path (`episode_recall.rank`) json-parses ~74 MB of episodes
(~2.6 s) and then ranks ~8.4k 384-dim vectors in pure Python (~0.65 s) — about
3.4 s per turn. This module keeps the exact same vectors and texts in three
append-friendly binary files so that path becomes a mmap plus one native call
into `openamer/lib/openamer_recall.dll`.

Layout under `memory/recall_index/`:

    vec.f64     n * dim little-endian f64, row-major
    meta.bin    n * 16 bytes: text_off u32, text_len u32, ts_off u32,
                ts_len u16, kind_len u16        (offsets into blob.bin)
    blob.bin    per row: [text utf8][ts utf8][kind utf8]
    state.json  {"version", "dim", "n", "store_size"}

The store is append-only, so `ensure()` only parses the bytes appended since the
last build; a shrunk or corrupt index triggers a full rebuild.

This module deliberately imports nothing from `episode_recall` (no cycles): it
is pure index I/O. The ranking that consumes it lives in `episode_recall.py`.
"""
from __future__ import annotations

import json
import os
import struct
from pathlib import Path

import numpy as np

HOME = Path(os.environ.get("OPENAMER_HOME")
            or (Path.home() / "AppData" / "Local" / "openamer-laptop"))
EPISODES = HOME / "memory" / "longterm_episodes.jsonl"
IDX = HOME / "memory" / "recall_index"
VEC = IDX / "vec.f64"
META = IDX / "meta.bin"
BLOB = IDX / "blob.bin"
STATE = IDX / "state.json"

VERSION = 1


def _iter_rows(start: int = 0):
    """Yield qualifying rows from the JSONL store, from byte offset `start`.

    Returns (rows, first_ok): `first_ok` is False when the very first non-empty
    line at `start` is a partial fragment, which means an incremental append
    cannot be trusted and the caller must do a full rebuild.
    """
    rows: list[dict] = []
    first_seen = False
    first_ok = True
    with EPISODES.open("rb") as fh:
        if start:
            fh.seek(start)
        for raw in fh:
            line = raw.strip()
            if not line:
                continue
            try:
                row = json.loads(line.decode("utf-8", "replace"))
            except json.JSONDecodeError:
                if not first_seen:
                    first_ok = False
                continue
            first_seen = True
            if row.get("text") and row.get("embedding"):
                rows.append(row)
    return rows, first_ok


def _append(rows: list[dict], state: dict) -> None:
    dim = state["dim"]
    blob_off = BLOB.stat().st_size if BLOB.exists() else 0
    with VEC.open("ab") as vf, META.open("ab") as mf, BLOB.open("ab") as bf:
        for row in rows:
            emb = row["embedding"]
            if len(emb) != dim:
                raise ValueError(f"embedding dim {len(emb)} != index dim {dim}")
            vf.write(struct.pack(f"<{dim}d", *emb))
            text = row.get("text", "").encode("utf-8")
            ts = row.get("ts", "").encode("utf-8")
            kind = row.get("kind", "").encode("utf-8")
            t_off = blob_off
            bf.write(text)
            blob_off += len(text)
            ts_off = blob_off
            bf.write(ts)
            blob_off += len(ts)
            bf.write(kind)
            blob_off += len(kind)
            mf.write(struct.pack("<IIIHH", t_off, len(text), ts_off, len(ts), len(kind)))
    state["n"] += len(rows)
    state["store_size"] = EPISODES.stat().st_size
    STATE.write_text(json.dumps(state), encoding="utf-8")


def build() -> tuple[int, int]:
    """Full rebuild from the JSONL store. Returns (n, dim)."""
    if not EPISODES.exists():
        raise SystemExit(f"no episode store at {EPISODES}")
    IDX.mkdir(parents=True, exist_ok=True)
    rows, _ = _iter_rows(0)
    if not rows:
        raise SystemExit("episode store has no usable rows")
    dim = len(rows[0]["embedding"])
    for p in (VEC, META, BLOB):
        p.write_bytes(b"")
    state = {"version": VERSION, "dim": dim, "n": 0, "store_size": 0}
    STATE.write_text(json.dumps(state), encoding="utf-8")
    _append(rows, state)
    return state["n"], dim


def _consistent(state: dict) -> bool:
    n, dim = state.get("n", 0), state.get("dim", 0)
    if n <= 0 or dim <= 0:
        return False
    try:
        return (META.stat().st_size == n * 16 and VEC.stat().st_size == n * dim * 8)
    except OSError:
        return False


def ensure() -> tuple[int, int]:
    """Bring the index up to date with the store; returns (n, dim)."""
    if not STATE.exists():
        return build()
    try:
        state = json.loads(STATE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return build()
    if state.get("version") != VERSION or not _consistent(state):
        return build()
    try:
        cur = EPISODES.stat().st_size
    except OSError:
        return build()
    if cur == state["store_size"]:
        return state["n"], state["dim"]
    if cur < state["store_size"]:
        return build()
    rows, first_ok = _iter_rows(state["store_size"])
    if not first_ok:
        return build()
    if rows:
        _append(rows, state)
    else:
        state["store_size"] = cur
        STATE.write_text(json.dumps(state), encoding="utf-8")
    return state["n"], state["dim"]


def load():
    """Return (n, dim, vec_ndarray, meta_bytes, blob_bytes) for the rank call."""
    state = json.loads(STATE.read_text(encoding="utf-8"))
    n, dim = state["n"], state["dim"]
    vec = np.fromfile(VEC, dtype="<f8", count=n * dim)
    meta = META.read_bytes()
    blob = BLOB.read_bytes()
    return n, dim, vec, meta, blob


if __name__ == "__main__":
    import sys
    import time
    t0 = time.perf_counter()
    n, dim = ensure()
    dt = time.perf_counter() - t0
    print(json.dumps({"n": n, "dim": dim, "ensure_seconds": round(dt, 4),
                      "vec_bytes": VEC.stat().st_size,
                      "meta_bytes": META.stat().st_size,
                      "blob_bytes": BLOB.stat().st_size,
                      "index": str(IDX)}, indent=1))
    sys.exit(0)
