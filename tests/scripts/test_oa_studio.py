"""Tests for oa_studio: real renders, measured outcomes, no mocks."""
import hashlib
import sys
import wave
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts"))
# oa_studio imports scipy at module load. scipy is a dev/test dependency (see
# pyproject [dev]) so CI runs these tests for real; a contributor without it gets
# a clean skip instead of a collection error that takes the whole pytest slice
# down with it (measured 2026-12-25: `ERROR tests/scripts/test_oa_studio.py`
# failed 4041 passed / 0 failed and left main red).
pytest.importorskip("scipy", reason="oa_studio imports scipy.signal at module load")
import oa_studio as S


def _render(tmp_path, name, **kw):
    out = tmp_path / name
    meta = S.render(str(out), **kw)
    return out, meta


def _read(path):
    with wave.open(str(path)) as w:
        assert w.getframerate() == S.SR == 44100
        assert w.getnchannels() == 2 and w.getsampwidth() == 2
        raw = w.readframes(w.getnframes())
    return np.frombuffer(raw, dtype="<i2").astype(np.float64) / 32768.0


def test_render_hits_loudness_and_headroom(tmp_path):
    out, meta = _render(tmp_path, "a.wav", genre="pop", bars=8, root="C",
                        mode="major", seed=3)
    assert out.exists() and meta["seconds"] > 10
    assert abs(meta["lufs"] - (-14.0)) <= 0.6
    assert meta["peak_db"] <= -0.9
    x = _read(out)
    assert np.isfinite(x).all() and np.abs(x).max() <= 1.0
    assert np.abs(x).max() > 0.1


def test_deterministic_for_same_seed(tmp_path):
    a, _ = _render(tmp_path, "a.wav", genre="pop", bars=6, seed=5)
    b, _ = _render(tmp_path, "b.wav", genre="pop", bars=6, seed=5)
    assert hashlib.md5(a.read_bytes()).digest() == hashlib.md5(b.read_bytes()).digest()


def test_seed_changes_result(tmp_path):
    a, _ = _render(tmp_path, "a.wav", genre="pop", bars=6, seed=5)
    c, _ = _render(tmp_path, "c.wav", genre="pop", bars=6, seed=6)
    assert a.read_bytes() != c.read_bytes()


def test_lufs_measurement_is_sane():
    rng = np.random.default_rng(1)
    x = rng.standard_normal((2, S.SR * 3)) * 10 ** (-23 / 20)
    assert -28.0 < S.lufs(x) < -12.0


def test_all_genres_render(tmp_path):
    for g in sorted(S.GENRES):
        out, meta = _render(tmp_path, f"{g}.wav", genre=g, bars=4, seed=1)
        assert out.exists() and meta["seconds"] > 5
        assert np.isfinite(meta["lufs"]) and meta["lufs"] < -3.0
