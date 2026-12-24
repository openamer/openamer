"""The deferred swap moves three files in the LIVE resources dir.

A bug here leaves a half-swapped install.[truncated]
Measured 2026-12-24: swap ok, stamp not staged, the app named the replaced
commit. Every case runs in a sandbox via --resources.
"""
from __future__ import annotations

import importlib.util
import json
import struct
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
REPO = Path(__file__).resolve().parents[2]
# Live layout: <home>/scripts/tests/ -> the script sits in <home>/scripts.
# Repo layout: tests/scripts/ -> the script sits in scripts/supervisor.
CAND = [
    HERE / "desktop_build_apply.py",
    REPO / "scripts" / "supervisor" / "desktop_build_apply.py",
]
SCRIPT = next((p for p in CAND if p.exists()), None)
pytestmark = pytest.mark.skipif(SCRIPT is None, reason="swap script not installed")


def _asar(path: Path, index: dict) -> None:
    """Minimal envelope read_index() expects: 12 pad bytes, json size, json."""
    blob = json.dumps(index).encode("utf-8")
    path.write_bytes(struct.pack("<III", 0, 0, 0) + struct.pack("<I", len(blob)) + blob)


@pytest.fixture
def swap(tmp_path, monkeypatch):
    spec = importlib.util.spec_from_file_location("dba_under_test", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    monkeypatch.setattr(mod, "app_running", lambda *a, **k: False)
    res = tmp_path / "resources"
    res.mkdir()
    return mod, res


INDEX = {"files": {"dist": {"files": {"native.node": {"unpacked": True, "size": 5}}}}}


def _stage(res: Path, tag: str = "new") -> None:
    """A build waiting for the swap: asar, its unpacked file, and the stamp."""
    _asar(res / f"app.asar.{tag}", INDEX)
    up = res / f"app.asar.unpacked.{tag}" / "dist"
    up.mkdir(parents=True)
    (up / "native.node").write_bytes(b"NEWER")
    (res / f"install-stamp.json.{tag}").write_text('{"commit": "new"}', encoding="utf-8")


def _live(res: Path) -> None:
    """The build that is running right now."""
    _asar(res / "app.asar", {"files": {}})
    (res / "app.asar.unpacked").mkdir()
    (res / "install-stamp.json").write_text('{"commit": "old"}', encoding="utf-8")


def _run(mod, res: Path) -> int:
    argv = ["desktop_build_apply.py", "--resources", str(res), "--force"]
    old, sys.argv = sys.argv, argv
    try:
        return mod.main()
    finally:
        sys.argv = old


def test_the_staged_build_goes_live_and_the_old_one_is_kept(swap):
    mod, res = swap
    _live(res)
    _stage(res)
    assert _run(mod, res) == 0
    assert (res / "app.asar.unpacked" / "dist" / "native.node").read_bytes() == b"NEWER"
    assert json.loads((res / "install-stamp.json").read_text(encoding="utf-8"))["commit"] == "new"
    assert list(res.glob("app.asar.bak-*")), "the replaced archive must be kept, never deleted"
    assert not (res / "app.asar.new").exists(), "the stage is consumed by the swap"


def test_nothing_moves_while_the_app_is_running(swap, monkeypatch):
    mod, res = swap
    monkeypatch.setattr(mod, "app_running", lambda *a, **k: True)
    _live(res)
    _stage(res)
    old, sys.argv = sys.argv, ["desktop_build_apply.py", "--resources", str(res)]
    try:
        assert mod.main() == 0
    finally:
        sys.argv = old
    assert json.loads((res / "install-stamp.json").read_text(encoding="utf-8"))["commit"] == "old"
    assert (res / "app.asar.new").exists()


def test_an_incomplete_stage_is_refused_before_anything_moves(swap):
    mod, res = swap
    _live(res)
    _stage(res)
    (res / "app.asar.unpacked.new" / "dist" / "native.node").unlink()
    assert _run(mod, res) == 2
    assert json.loads((res / "install-stamp.json").read_text(encoding="utf-8"))["commit"] == "old"
    assert (res / "app.asar.new").exists()


def test_a_failed_rename_restores_the_previous_build(swap, monkeypatch):
    mod, res = swap
    _live(res)
    _stage(res)
    real = mod.os.replace
    seen = {"n": 0}

    def flaky(src, dst):
        seen["n"] += 1
        if seen["n"] == 4:          # staged unpacked dir -> live dir
            raise OSError("locked by an antivirus scan")
        return real(src, dst)

    monkeypatch.setattr(mod.os, "replace", flaky)
    assert _run(mod, res) == 1
    assert json.loads((res / "install-stamp.json").read_text(encoding="utf-8"))["commit"] == "old"
    assert (res / "app.asar").exists(), "the previous archive must be back in place"
    assert not (res / "app.asar.unpacked" / "dist").exists()


def test_a_failed_post_swap_check_rolls_back_and_keeps_the_reject(swap, monkeypatch):
    mod, res = swap
    _live(res)
    _stage(res)
    real = mod.verify
    seen = {"n": 0}

    def flaky(*a, **k):
        seen["n"] += 1
        return real(*a, **k) if seen["n"] == 1 else [("dist/native.node", 5, "missing")]

    monkeypatch.setattr(mod, "verify", flaky)
    assert _run(mod, res) == 1
    assert json.loads((res / "install-stamp.json").read_text(encoding="utf-8"))["commit"] == "old"
    assert list(res.glob("app.asar.rejected-*")), "what was swapped in is kept for inspection"
    assert (res / "app.asar.bak-*").parent.exists()
