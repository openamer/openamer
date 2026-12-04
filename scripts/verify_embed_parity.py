#!/usr/bin/env python3
"""Parity + speed proof: native Rust embed vs pure-numpy embed."""
import json, math, os, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(os.environ.get("OPENAMER_HOME",
    Path.home() / "AppData" / "Local" / "openamer-laptop")) / "scripts"))
import numpy as np
import embeddings as emb

lib = emb._native_lib()
print("native lib loaded:", bool(lib))

def numpy_embed(text, dim=emb.EMBED_DIM):
    grams = emb._ngrams(text)
    if not grams:
        return [0.0] * dim
    vec = np.zeros(dim, dtype=np.float64)
    for g in grams:
        vec += emb._gram_vector(g, dim)
    vec /= len(grams)
    n = float(np.linalg.norm(vec)) or 1.0
    return (vec / n).tolist()

# --- real texts ------------------------------------------------------------
corpus = []
ep = Path(emb.BASE) / "memory" / "longterm_episodes.jsonl"
if ep.exists():
    with ep.open(encoding="utf-8") as f:
        for line in f:
            try:
                o = json.loads(line)
            except Exception:
                continue
            for k in ("text", "content", "summary", "query", "title"):
                v = o.get(k)
                if isinstance(v, str) and len(v) > 12:
                    corpus.append(v[:600]); break
            if len(corpus) >= 400:
                break
print("corpus texts:", len(corpus))

# --- parity ----------------------------------------------------------------
maxabs = 0.0; maxcos = 0.0; n = 0
for t in corpus[:200]:
    a = emb._embed_vector(t)        # native
    b = numpy_embed(t)              # numpy reference
    n += 1
    for x, y in zip(a, b):
        d = abs(x - y)
        if d > maxabs: maxabs = d
    c = emb.cosine(a, b)
    if 1.0 - c > maxcos: maxcos = 1.0 - c
print(f"parity over {n} texts: max|abs diff|={maxabs:.3e}  max(1-cos)={maxcos:.3e}")

# --- ranking equivalence ---------------------------------------------------
q = "wie speichere ich erinnerungen dauerhaft"
sub = corpus[:150]
rn = sorted(range(len(sub)), key=lambda i: -emb.cosine(emb._embed_vector(q), emb._embed_vector(sub[i])))
rp = sorted(range(len(sub)), key=lambda i: -emb.cosine(numpy_embed(q), numpy_embed(sub[i])))
print("ranking identical:", rn == rp, f"(top5 native {rn[:5]} vs numpy {rp[:5]})")

# --- speed -----------------------------------------------------------------
tests = corpus[:300]
for fn, label in ((emb._embed_vector, "native"), (numpy_embed, "numpy")):
    t0 = time.perf_counter()
    for t in tests:
        fn(t)
    dt = time.perf_counter() - t0
    print(f"{label:6}: {len(tests)/dt:8.0f} emb/s  ({dt:.3f}s for {len(tests)})")
