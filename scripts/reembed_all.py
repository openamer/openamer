#!/usr/bin/env python3
# encoding: utf-8
"""Optimiertes Re-embed aller Episoden: Cache wird einmal geladen, im Speicher
gehalten und am Ende einmal gespeichert (kein O(n²) mehr)."""
from __future__ import annotations

import hashlib
import json
import math
import os
import sys
import uuid
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

# Lokales semantisches Embedding direkt importieren (Embedding-Logik inline, ohne
# den O(n²)-Cache-Reload von embeddings.embed()).
import numpy as np

BASE = Path(r"C:/Users/damir/AppData/Local/openamer-laptop")
STORE = BASE / "memory" / "longterm_episodes.jsonl"
EMBED_CACHE = BASE / "memory" / "embed_cache.json"

EMBED_DIM = 384
NGRAM_MIN = 3
NGRAM_MAX = 6

def _ngrams(text: str):
    t = text.lower()
    grams = []
    for n in range(NGRAM_MIN, NGRAM_MAX + 1):
        for i in range(len(t) - n + 1):
            grams.append(t[i:i + n])
    return grams


def _gram_vector(gram: str):
    # STATELESS: frischer RNG pro Gram (identisch zu scripts/embeddings.py).
    key = hashlib.sha256(gram.encode("utf-8")).hexdigest()
    seed = int(key[:16], 16)
    rng = np.random.default_rng(seed)
    vec = rng.standard_normal(EMBED_DIM)
    norm = float(np.linalg.norm(vec)) or 1.0
    return vec / norm


def embed_vector(text: str) -> list:
    grams = _ngrams(text)
    if not grams:
        return [0.0] * EMBED_DIM
    vec = np.zeros(EMBED_DIM, dtype=np.float64)
    for g in grams:
        vec += _gram_vector(g)
    vec /= len(grams)
    norm = float(np.linalg.norm(vec)) or 1.0
    return (vec / norm).tolist()


# Cache einmal laden
if EMBED_CACHE.exists():
    try:
        data = json.loads(EMBED_CACHE.read_text(encoding="utf-8"))
        cache = {k: v for k, v in data.items() if k != "__version__"}
    except (json.JSONDecodeError, OSError):
        cache = {}
else:
    cache = {}

cache_hits = 0
cache_misses = 0

def embed(text: str) -> list:
    global cache_hits, cache_misses
    if not text:
        return [0.0] * EMBED_DIM
    key = hashlib.sha256(text[:4000].encode("utf-8")).hexdigest()[:24]
    if key in cache:
        cache_hits += 1
        return cache[key]
    cache_misses += 1
    vec = embed_vector(text)
    cache[key] = vec
    return vec


if not STORE.exists():
    print(f"Store nicht gefunden: {STORE}")
    sys.exit(1)

kept_lines: list[str] = []
total = 0
reeembedded = 0
skipped_no_text = 0
failed = 0

with open(STORE, encoding="utf-8") as fh:
    for line in fh:
        total += 1
        if not line.strip():
            kept_lines.append(line if line.endswith("\n") else line + "\n")
            continue
        try:
            rec = json.loads(line)
        except json.JSONDecodeError:
            kept_lines.append(line if line.endswith("\n") else line + "\n")
            continue
        if not isinstance(rec, dict) or "text" not in rec:
            kept_lines.append(json.dumps(rec, ensure_ascii=False) + "\n")
            skipped_no_text += 1
            continue
        try:
            rec["embedding"] = embed(rec["text"])
            rec.pop("embed_error", None)
            reeembedded += 1
        except Exception as exc:  # noqa: BLE001
            failed += 1
            rec["embedding"] = None
            rec["embed_error"] = f"{type(exc).__name__}: {exc}"
        kept_lines.append(json.dumps(rec, ensure_ascii=False) + "\n")
        if total % 500 == 0:
            print(f"  ... {total}/{total} verarbeitet, {reeembedded} neu embeddet", flush=True)

# Atomarer Schreibvorgang
staging = f"{STORE}.reembed.{os.getpid()}.{uuid.uuid4().hex[:8]}.new"
with open(staging, "w", encoding="utf-8") as handle:
    handle.writelines(kept_lines)
    handle.flush()
    os.fsync(handle.fileno())
os.replace(staging, STORE)

data = {"__version__": 3, **cache}
# Größebremse: bei > 5000 Einträgen die ältesten verwerfen
if len(cache) > 5000:
    keep = dict(list(cache.items())[-5000:])
    data = {"__version__": 3, **keep}
tmp = EMBED_CACHE.with_suffix(".json.tmp")
tmp.write_text(json.dumps(data), encoding="utf-8")
os.replace(tmp, EMBED_CACHE)

print(json.dumps({
    "total_lines": total,
    "reeembedded": reeembedded,
    "skipped_no_text": skipped_no_text,
    "failed": failed,
    "cache_hits": cache_hits,
    "cache_misses": cache_misses,
    "cache_size": len(cache),
    "store": str(STORE),
}, indent=1))
