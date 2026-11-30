"""Dimension guards in scripts/embeddings.py.

Measured 2026-11-30, the failure this file locks down:

408 of 1,791 episodes in the live store carried 768-dim nomic vectors while the
store, the index and every query vector were 384-dim. `cosine()` used `zip()`,
which truncates to the shorter vector — so a 384-dim query was compared against
the first 384 of 768 values and produced a plausible, wrong score instead of an
error. Two things let the mismatch in:

1. `_load_cache()` validated the cache VERSION but not the vector dimension, so
   legacy 768-dim entries were served straight back to `embed()`.
2. `_save_cache()` let a Windows PermissionError (WinError 5 — another process
   holding the file) propagate, and `embed()` threw away a vector it had already
   computed. 20 of 408 store repairs died on exactly that.

Every guard gets a test here, because each one fails silently if it regresses.
"""
import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

import embeddings as e  # noqa: E402


def test_cosine_refuses_mismatched_dimensions():
    """A truncated score is worse than no score: 384 vs 768 must be 0.0."""
    assert e.cosine([0.5] * 384, [0.5] * 768) == 0.0
    assert e.cosine([0.5] * 768, [0.5] * 384) == 0.0


def test_cosine_still_works_on_equal_dimensions():
    assert e.cosine([0.5] * 384, [0.5] * 384) == pytest.approx(1.0)
    assert e.cosine([1.0, 0.0], [0.0, 1.0]) == pytest.approx(0.0)


def test_cosine_handles_empty():
    assert e.cosine([], [0.5] * 384) == 0.0
    assert e.cosine([0.5] * 384, []) == 0.0


@pytest.fixture
def poisoned_cache(tmp_path, monkeypatch):
    """A cache file holding one valid 384-dim entry and one legacy 768-dim one."""
    p = tmp_path / "embed_cache.json"
    p.write_text(json.dumps({
        "__version__": e.CACHE_VERSION,
        "a" * 24: [0.1] * e.EMBED_DIM,   # valid
        "b" * 24: [0.1] * 768,           # legacy nomic vector
    }), encoding="utf-8")
    monkeypatch.setattr(e, "EMBED_CACHE", p)
    monkeypatch.setattr(e, "STORE_DIR", tmp_path)
    return p


def test_load_cache_drops_wrong_dimension(poisoned_cache):
    """Same CACHE_VERSION, different vector space — must not be served."""
    cache = e._load_cache()
    assert "a" * 24 in cache
    assert "b" * 24 not in cache, "a 768-dim entry must never be a cache hit"
    assert all(len(v) == e.EMBED_DIM for v in cache.values())


def test_embed_ignores_wrong_dimension_cache_entry(poisoned_cache, monkeypatch):
    """Even if a bad entry reached the dict, embed() must recompute, not reuse."""
    text = "irgendein Text fuer den Cache"
    key = __import__("hashlib").sha256(text[:4000].encode("utf-8")).hexdigest()[:24]
    # Force the poisoned key to be this text's key.
    e._save_cache  # noqa: B018 - documented above, no call needed
    poisoned_cache.write_text(json.dumps({
        "__version__": e.CACHE_VERSION,
        key: [0.1] * 768,
    }), encoding="utf-8")
    vec = e.embed(text)
    assert len(vec) == e.EMBED_DIM, "embed() must never return a foreign vector"


def test_save_cache_swallows_permission_error(poisoned_cache, monkeypatch):
    """A held cache file costs a cache miss, never the computed vector."""
    def boom(*a, **kw):
        raise PermissionError(5, "Zugriff verweigert")

    monkeypatch.setattr(e.os, "replace", boom)
    vec = e.embed("ein weiterer Text, Cache gesperrt")
    assert len(vec) == e.EMBED_DIM


def test_save_cache_retries_then_succeeds(poisoned_cache, monkeypatch):
    """First replace fails like a held file, the retry must still land."""
    calls = {"n": 0}
    real = e.os.replace

    def flaky(src, dst):
        calls["n"] += 1
        if calls["n"] == 1:
            raise PermissionError(5, "Zugriff verweigert")
        return real(src, dst)

    monkeypatch.setattr(e.os, "replace", flaky)
    e.embed("dritter Text mit Retry")
    assert calls["n"] >= 2, "the retry path must actually be exercised"
