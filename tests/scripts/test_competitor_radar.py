"""Radar invariants: silence when nothing moved, a row only for real API data.

A radar that repeats 31 unchanged rows every week is noise; one that invents a
row when the API fails is worse. These pin both.
"""
import importlib.util
import json
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[2] / "scripts" / "competitor_radar.py"


@pytest.fixture
def radar(tmp_path, monkeypatch):
    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path))
    spec = importlib.util.spec_from_file_location("competitor_radar", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _release(repo, tag="v1", published="2026-12-01T00:00:00Z"):
    return {"repo": repo, "tag": tag, "published": published,
            "url": "https://example.invalid/r", "body": "notes"}


def test_first_run_reports_every_release(radar, monkeypatch, tmp_path, capsys):
    monkeypatch.setattr(radar, "REPOS", ["a/one"])
    monkeypatch.setattr(radar, "latest", lambda r: _release(r))
    assert radar.main([]) == 0
    assert "1 new release" in capsys.readouterr().out
    assert (tmp_path / "reports").is_dir()


def test_an_unchanged_release_is_silent(radar, monkeypatch, capsys):
    monkeypatch.setattr(radar, "REPOS", ["a/one"])
    monkeypatch.setattr(radar, "latest", lambda r: _release(r))
    radar.main([])
    capsys.readouterr()
    assert radar.main([]) == 0
    assert capsys.readouterr().out == "", "a radar that repeats itself is noise"


def test_a_new_tag_is_reported_as_a_change(radar, monkeypatch, capsys):
    monkeypatch.setattr(radar, "REPOS", ["a/one"])
    monkeypatch.setattr(radar, "latest", lambda r: _release(r))
    radar.main([])
    capsys.readouterr()
    monkeypatch.setattr(radar, "latest", lambda r: _release(r, tag="v2", published="2026-12-09T00:00:00Z"))
    radar.main([])
    out = capsys.readouterr().out
    assert "v1 -> v2" in out


def test_an_api_error_is_an_explicit_gap_not_an_invented_row(radar, monkeypatch, tmp_path):
    monkeypatch.setattr(radar, "REPOS", ["a/gone"])
    monkeypatch.setattr(radar, "latest", lambda r: {"repo": r, "error": "no release endpoint"})
    assert radar.main([]) == 0
    snap = json.loads((tmp_path / "memory" / "competitor_radar.json").read_text(encoding="utf-8"))
    assert snap["gaps"] == ["a/gone"]
    assert snap["repos"] == {}, "a failed lookup must not become a version row"
