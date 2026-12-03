"""Guards for scripts/cron-i18n-converge.py.

The bug this file exists for: on ``subprocess.TimeoutExpired`` the wrapper did
``raise SystemExit(124)`` -- so a capped slot published nothing AND never
regenerated the language index. The daily reaction was a red
``test_build_language_index`` and a red nightly watchdog, three symptoms for one
skipped line. The timeout branch is the fix, so it is what gets tested.
"""
from __future__ import annotations

import json
import pathlib
import re
import subprocess
import sys
import types
from pathlib import Path

import pytest

WRAPPER = Path(__file__).resolve().parents[1] / "cron-i18n-converge.py"
SRC = WRAPPER.read_text(encoding="utf-8")


@pytest.fixture()
def repo(tmp_path, monkeypatch):
    """A fake checkout so the module's own path resolution finds something."""
    root = tmp_path / "AppData" / "Local" / "openamer-laptop" / "openamer-agent"
    (root / "scripts").mkdir(parents=True)
    for name in ("i18n_converge.py", "i18n_publish.py", "build_language_index.py"):
        (root / "scripts" / name).write_text("", encoding="utf-8")
    monkeypatch.setattr(pathlib.Path, "home", classmethod(lambda cls: tmp_path))
    return root


def _run(monkeypatch, *, converge_times_out: bool, argv: list[str]) -> tuple[int, list[str]]:
    calls: list[str] = []

    def fake_run(cmd, **kw):
        name = pathlib.Path(str(cmd[1])).name
        calls.append(name)
        if name == "i18n_converge.py" and converge_times_out:
            raise subprocess.TimeoutExpired(cmd, kw.get("timeout"))
        return types.SimpleNamespace(returncode=0, stdout="", stderr="")

    monkeypatch.setattr(subprocess, "run", fake_run)
    monkeypatch.setattr(sys, "argv", ["cron-i18n-converge.py", *argv])
    ns = {"__name__": "__main__", "__file__": str(WRAPPER)}
    with pytest.raises(SystemExit) as exc:
        exec(compile(SRC, str(WRAPPER), "exec"), ns)
    return int(exc.value.code or 0), calls


def test_capped_slot_without_delivery_exits_one(repo, monkeypatch):
    """A slot that hit the cap and delivered nothing made no progress.

    That IS a failure: the job ran for its whole budget and produced nothing,
    so the operator has to see it.
    """
    code, calls = _run(monkeypatch, converge_times_out=True, argv=["--budget-minutes", "1"])
    assert code == 1, "a capped slot with no delivery must report failure"
    assert calls == ["i18n_converge.py", "i18n_publish.py", "build_language_index.py"]


def test_capped_slot_with_delivery_exits_zero(repo, monkeypatch, tmp_path):
    """A slot killed at the cap AFTER publishing is not a failure.

    Measured live 2026-12-01: the 21:30 slot reported ``last_status=error`` on
    every run while delivering +2.8 / +2.65 / +2.22 points, because the wrapper
    exited 124 whenever the budget ran out. A budgeted job that stops at its
    cap is doing what it was told; only the absence of progress is an error.
    """
    home = tmp_path / "home"
    ledger = home / "reports" / "i18n-converge-ledger.jsonl"
    ledger.parent.mkdir(parents=True)
    monkeypatch.setenv("OPENAMER_HOME", str(home))

    calls: list[str] = []

    def fake_run(cmd, **kw):
        name = pathlib.Path(str(cmd[1])).name
        calls.append(name)
        if name == "i18n_converge.py":
            # the child records what it delivered, then the cap kills it
            with ledger.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps({"locale": "li", "delivered": True, "delta_pts": 2.8}) + "\n")
            raise subprocess.TimeoutExpired(cmd, kw.get("timeout"))
        return types.SimpleNamespace(returncode=0, stdout="", stderr="")

    monkeypatch.setattr(subprocess, "run", fake_run)
    monkeypatch.setattr(sys, "argv", ["cron-i18n-converge.py", "--budget-minutes", "1"])
    ns = {"__name__": "__main__", "__file__": str(WRAPPER)}
    with pytest.raises(SystemExit) as exc:
        exec(compile(SRC, str(WRAPPER), "exec"), ns)

    assert int(exc.value.code or 0) == 0, "a capped slot that delivered must not be red"


def test_normal_slot_publishes_and_refreshes_index(repo, monkeypatch):
    code, calls = _run(monkeypatch, converge_times_out=False, argv=["--budget-minutes", "1"])
    assert code == 0
    assert calls == ["i18n_converge.py", "i18n_publish.py", "build_language_index.py"]


def test_default_budget_leaves_headroom_under_the_cap():
    """Budget 20 min + one overshooting locale pass must stay under the 1800 s cap.

    Static on purpose: the module is a top-level script (no ``__main__`` guard),
    so exec-ing it would launch the real converge children.
    """
    m = re.search(r'^args = sys\.argv\[1:\] or \["--budget-minutes", "(\d+)"\]', SRC, re.M)
    assert m, "default budget literal not found"
    assert m.group(1) == "20"
    assert int(m.group(1)) * 60 + 400 <= 1800, "worst-case locale pass must not hit the cap"
