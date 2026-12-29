"""Parity + speed gate for island 2 (episodic recall).

Compares `episode_recall._native_rank` (openamer_recall.dll over the binary
index built by `recall_index`) against the pure-Python `episode_recall.rank`
over real rows from the live store, then measures the per-turn cost of both
paths.

Exit 0 only when, for every probe query:
  * the number of hits matches,
  * the hit ordering matches (same ts + text prefix),
  * every score and sim agrees to <= 1e-12, and overlap is equal.

Run:  python scripts/verify_recall_parity.py
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

HOME = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HOME / "scripts"))

import episode_recall as er  # noqa: E402
import recall_index as ridx  # noqa: E402

K = 5
QUERIES = [
    "warum war das i18n-Gate falsch",
    "windows installer release provenance",
    "false positive placeholder verification",
    "embeddings cache version bug generator reuse",
    "recall context memory provider per turn",
    "cron job timeout git push rejected",
    "zzqxjvzz nonexistentzzqxjv",          # nonsense: must return the same (empty) set
    "rust island parity cosine ranking",
]


def main() -> int:
    t0 = time.perf_counter()
    n, dim = ridx.ensure()
    ensure_s = time.perf_counter() - t0

    rows = er.load_episodes()
    # A mixed store is indexed at the query dim only (measured 2026-12-28:
    # 852 x 384 + 6457 x 768). rank() skips the other rows by design, so the
    # reference list is the same subset the index holds (#855).
    rows = [r for r in rows if len(r.get("embedding") or ()) == dim]
    fails = 0
    if n != len(rows):
        print(f"FAIL index rows {n} != store rows of dim {dim} ({len(rows)})")
        fails += 1

    max_score_diff = 0.0
    max_sim_diff = 0.0
    for q in QUERIES:
        py = er.rank(q, rows, K)
        nat = er._native_rank(q, K)
        if nat is None:
            print(f"FAIL native rank unavailable for {q!r}")
            fails += 1
            continue
        if len(py) != len(nat):
            print(f"FAIL {q!r}: hits {len(nat)} != {len(py)}")
            fails += 1
            continue
        for a, b in zip(py, nat):
            if a["ts"] != b["ts"] or a["text"][:60] != b["text"][:60]:
                print(f"FAIL {q!r}: order mismatch\n  py={a['ts']} {a['text'][:50]!r}"
                      f"\n  nat={b['ts']} {b['text'][:50]!r}")
                fails += 1
            if a["overlap"] != b["overlap"]:
                print(f"FAIL {q!r}: overlap {b['overlap']} != {a['overlap']}")
                fails += 1
            max_score_diff = max(max_score_diff, abs(a["score"] - b["score"]))
            max_sim_diff = max(max_sim_diff, abs(a["sim"] - b["sim"]))
        print(f"ok  {q[:48]!r:52} hits={len(py)}")

    # -- speed --------------------------------------------------------------
    def py_path(q):
        return er.rank(q, rows, K)

    def nat_path(q):
        return er._native_rank(q, K)

    reps = 3
    t = time.perf_counter()
    for _ in range(reps):
        py_path("windows installer release provenance")
    py_s = (time.perf_counter() - t) / reps

    t = time.perf_counter()
    for _ in range(reps):
        nat_path("windows installer release provenance")
    nat_s = (time.perf_counter() - t) / reps

    print(json.dumps({
        "rows": n, "dim": dim,
        "ensure_seconds": round(ensure_s, 4),
        "python_path_seconds": round(py_s, 4),
        "native_path_seconds": round(nat_s, 4),
        "speedup": round(py_s / nat_s, 1) if nat_s else None,
        "max_score_diff": max_score_diff,
        "max_sim_diff": max_sim_diff,
        "index_bytes": {
            "vec": ridx.VEC.stat().st_size,
            "meta": ridx.META.stat().st_size,
            "blob": ridx.BLOB.stat().st_size,
        },
    }, indent=1))

    ok = fails == 0 and max_score_diff <= 1e-12 and max_sim_diff <= 1e-12
    print("PARITY: PASS" if ok else f"PARITY: FAIL ({fails} failures)")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
