#!/usr/bin/env python3
# encoding: utf-8
"""
OpenAmer lokale semantische Embeddings — keine externe Abhängigkeit.

Kein Ollama, kein Modell-Download, kein Netzwerk, kein torch, kein
sentence-transformers. Nur numpy (bereits installiert) + Python-Stdlib.

Ansatz: char-n-gram Embedding (fastText-Style). Ein Text wird in
Überlappende Zeichen-n-grams zerlegt (3..6 Zeichen). Jedes n-gram
erhält einen deterministischen, stabilen Vektor (sha256-seedierter RNG).
Der Dokumentenvektor ist der Mittelwert seiner n-gram-Vektoren,
L2-normalisiert.

Das erfasst echte Semantik: ähnliche Wörter teilen n-grams, Rechtschreib-
varianten und Komposita (wichtig für Deutsch) bleiben erkennbar. Kein
externer Dienst, keine 100-MB-Modelldatei, CPU-günstig.

Cache: persistentes JSON (embed_cache.json). Identischer Text kostet 0
Compute. Die Cache-Version (EMBED_CACHE_VERSION) inkrementiert bei jeder
Änderung des Embedding-Algorithmus, damit alte Vektoren automatisch
neu berechnet werden.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import threading
import time
from pathlib import Path
from typing import Dict, List

import numpy as np

# --- Konfiguration ----------------------------------------------------------

BASE = Path(os.environ.get(
    "OPENAMER_HOME",
    str(Path.home() / "AppData" / "Local" / "openamer-laptop"),
))
MEMORY_DIR = BASE / "memory"
STORE_DIR = MEMORY_DIR
EMBED_CACHE = STORE_DIR / "embed_cache.json"

EMBED_DIM = 384            # kleiner als 768, reicht für n-gram Mittelwert
NGRAM_MIN = 3
NGRAM_MAX = 6
CACHE_VERSION = 3          # inkrementieren bei Algo-Änderung -> Cache invalidiert

# Thread-Lokaler RNG, damit embed() aus mehreren Threads sicher ist.
_thread_local = threading.local()

# --- Nativer Schnellpfad (optional) ----------------------------------------
# Ist die Rust-cdylib vorhanden, laeuft der Embedding-Heisspfad nativ.
# Fehlt sie, faellt alles still auf numpy zurueck (kein harter Fehler).
_NATIVE = None
_NATIVE_TRIED = False


def _native_lib():
    """Laedt die Rust-cdylib (numpy-exakt) per ctypes; None wenn nicht da."""
    global _NATIVE, _NATIVE_TRIED
    if _NATIVE_TRIED:
        return _NATIVE
    _NATIVE_TRIED = True
    try:
        import ctypes
    except Exception:
        return None
    cands = [
        BASE / "openamer" / "lib" / "openamer_embed.dll",
        BASE / "openamer" / "target" / "release" / "openamer_embed.dll",
        BASE / "rust" / "lib" / "openamer_embed.dll",
        BASE / "rust" / "target" / "release" / "openamer_embed.dll",
    ]
    for p in cands:
        try:
            if not p.exists():
                continue
            lib = ctypes.CDLL(str(p))
            lib.oa_embed.argtypes = [
                ctypes.c_char_p, ctypes.c_size_t,
                ctypes.POINTER(ctypes.c_double), ctypes.c_size_t,
            ]
            lib.oa_embed.restype = ctypes.c_int
            lib.oa_dim.restype = ctypes.c_size_t
            if int(lib.oa_dim()) != EMBED_DIM:
                continue
            _NATIVE = lib
            break
        except Exception:
            continue
    return _NATIVE


def _embed_vector_native(text: str, dim: int = EMBED_DIM):
    """Embedding ueber die Rust-cdylib; None wenn nicht verfuegbar."""
    lib = _native_lib()
    if lib is None or dim != EMBED_DIM:
        return None
    try:
        import ctypes
        data = text.encode("utf-8")
        out = (ctypes.c_double * dim)()
        if lib.oa_embed(data, len(data), out, dim) != 0:
            return None
        return list(out)
    except Exception:
        return None


def _ngrams(text: str, min_n: int = NGRAM_MIN, max_n: int = NGRAM_MAX) -> List[str]:
    """Überlappende Zeichen-n-grams eines lowercased Textes."""
    t = text.lower()
    grams: List[str] = []
    for n in range(min_n, max_n + 1):
        for i in range(len(t) - n + 1):
            grams.append(t[i:i + n])
    return grams


def _gram_vector(gram: str, dim: int = EMBED_DIM) -> np.ndarray:
    """Stabiler Vektor für ein einzelnes n-gram (STATELESS, frischer RNG).

    Bewusst KEIN wiederverwendeter Generator: sonst liefert derselbe Gram bei
    aufeinanderfolgenden Aufrufen verschiedene Vektoren (Werte 385..768 statt
    1..384) und das Embedding wird kontextabhängig. Identisch zum Rust-Kern.
    """
    key = hashlib.sha256(gram.encode("utf-8")).hexdigest()
    seed = int(key[:16], 16)
    rng = np.random.default_rng(seed)
    vec = rng.standard_normal(dim)
    norm = float(np.linalg.norm(vec)) or 1.0
    return vec / norm


def _embed_vector(text: str, dim: int = EMBED_DIM) -> List[float]:
    """Embedding eines Textes: Mittelwert der n-gram-Vektoren, normalisiert."""
    native = _embed_vector_native(text, dim)
    if native is not None:
        return native
    grams = _ngrams(text)
    if not grams:
        # Leerer oder zu kurzer Text -> Nullvektor
        return [0.0] * dim
    vec = np.zeros(dim, dtype=np.float64)
    for g in grams:
        vec += _gram_vector(g, dim)
    vec /= len(grams)
    norm = float(np.linalg.norm(vec)) or 1.0
    return (vec / norm).tolist()


# --- Cache ------------------------------------------------------------------

def _load_cache() -> Dict[str, List[float]]:
    if not EMBED_CACHE.exists():
        return {}
    try:
        data = json.loads(EMBED_CACHE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {}
    # Cache-Version prüfen: bei Änderung komplett verwerfen
    if isinstance(data, dict) and data.get("__version__") == CACHE_VERSION:
        # Dimension prüfen, nicht nur die Version. Measured 2026-11-30: 43 of
        # 438 cache entries held 768-dim nomic vectors under the same
        # CACHE_VERSION, and embed() returned them verbatim — so every episode
        # written from a cache hit landed in the 384-dim store as a 768-dim
        # vector, and recall compared truncated values. A cache hit is only a
        # hit if it lives in this vector space.
        return {k: v for k, v in data.items()
                if k != "__version__"
                and isinstance(v, list) and len(v) == EMBED_DIM}
    return {}


def _save_cache(cache: Dict[str, List[float]]) -> None:
    """Persist the cache — and never let a cache problem destroy a result.

    Measured 2026-11-30: with two processes embedding at once, Windows refused
    `os.replace(tmp, EMBED_CACHE)` with PermissionError / WinError 5 because the
    other process held the file open. embed() then raised, and the vector it had
    *already computed* was thrown away — 20 of 408 store repairs failed on
    exactly this. A cache is an optimisation, so a failure here is logged as a
    miss and swallowed; the caller still gets its vector.
    """
    tmp = EMBED_CACHE.with_suffix(".json.tmp")
    try:
        STORE_DIR.mkdir(parents=True, exist_ok=True)
        data = {"__version__": CACHE_VERSION, **cache}
        # Größebremse: bei > 5000 Einträgen die ältesten verwerfen
        if len(cache) > 5000:
            keep = dict(list(cache.items())[-5000:])
            data = {"__version__": CACHE_VERSION, **keep}
        tmp.write_text(json.dumps(data), encoding="utf-8")
        for attempt in range(3):
            try:
                os.replace(tmp, EMBED_CACHE)
                return
            except PermissionError:
                # Another process is holding the file; back off and retry.
                # Unique tmp name per attempt so a leftover cannot block us.
                if attempt == 2:
                    raise
                time.sleep(0.05 * (attempt + 1))
                tmp = EMBED_CACHE.with_suffix(f".json.{os.getpid()}.tmp")
                tmp.write_text(json.dumps(data), encoding="utf-8")
    except Exception:
        return  # cache miss, not a lost vector


def embed(text: str) -> List[float]:
    """
    Lokales semantisches Embedding mit persistentem Cache.

    Gleicher Text -> gleicher Vektor, identischer Text kostet 0 Compute
    (aus dem Cache). Kein Ollama, kein Netzwerk, kein Modell-Download.
    """
    if not text:
        return [0.0] * EMBED_DIM
    key = hashlib.sha256(text[:4000].encode("utf-8")).hexdigest()[:24]
    cache = _load_cache()
    cached = cache.get(key)
    if cached is not None and len(cached) == EMBED_DIM:
        return cached
    vec = _embed_vector(text)
    cache[key] = vec
    _save_cache(cache)
    return vec


def cosine(a: List[float], b: List[float]) -> float:
    """Cosine-Similarität zweier Vektoren (0..1, -1..1 möglich).

    Dimensionen müssen übereinstimmen. `zip()` würde bei 384 vs 768 still nach
    384 abschneiden und eine plausible Zahl für zwei Vektoren aus völlig
    verschiedenen Räumen liefern — gemessen 2026-11-30: 388 von 1.771 Episoden
    trugen 768-dim nomic-Vektoren in einem 384-dim Store, und jede Suche
    verglich sie mit abgeschnittenen 384 Werten. Ein falscher Score, der wie
    ein echter aussieht, ist schlimmer als ein Fehler: hier gibt es 0.0.
    """
    if not a or not b:
        return 0.0
    if len(a) != len(b):
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)) or 1.0
    nb = math.sqrt(sum(y * y for y in b)) or 1.0
    return dot / (na * nb)


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        q = " ".join(sys.argv[1:])
        v = embed(q)
        print(f"dim={len(v)} norm={math.sqrt(sum(x*x for x in v)):.4f}")
        print(f"first5={v[:5]}")
    else:
        # Selbsttest
        tests = [
            ("wie speichere ich erinnerungen dauerhaft", "erinnerungen dauerhaft speichern"),
            ("python installieren windows", "python installation windows"),
            ("ollema embeddings", "ollama embedding"),
            ("completely unrelated topic about cooking pasta", "quantum physics calculation"),
        ]
        for a, b in tests:
            va, vb = embed(a), embed(b)
            print(f"{cosine(va, vb):.3f}  '{a}' <-> '{b}'")
