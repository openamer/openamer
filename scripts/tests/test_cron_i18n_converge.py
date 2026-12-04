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


# --- settled_locales: a plateau must not be permanent ------------------------
#
# The bug this guards: `settled` was decided from the last N ledger deltas only,
# so a locale that once plateaued was skipped forever -- even after en.ts grew
# and it was missing brand-new keys. Measured 2026-12-04: af/ca/ia/lb frozen at
# ~98.1% since 2026-11-29 while a forced `--only af` filled 22 menu.* keys in one
# slice. A plateau is only evidence about the catalog that was measured.

CONVERGE = Path(__file__).resolve().parents[1] / "i18n_converge.py"
CSRC = CONVERGE.read_text(encoding="utf-8")


def _load_settled(ledger: Path):
    """Exec just the settled_locales block -- the module has no __main__ guard,
    so importing it would launch the real converge children."""
    block = CSRC[CSRC.index("SETTLED_AFTER"):CSRC.index("def translate(")]
    ns: dict = {"json": json, "LEDGER": ledger}
    exec(compile(block, str(CONVERGE), "exec"), ns)  # noqa: S102 - fixed source
    return ns["settled_locales"]


def _ledger(tmp_path: Path, rows: list[dict]) -> Path:
    p = tmp_path / "i18n-converge-ledger.jsonl"
    p.write_text("".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
    return p


def test_plateau_without_regression_stays_settled(tmp_path):
    """Three zero-delta passes at 98% and still at 98% -> done, do not retry."""
    rows = [{"locale": "li", "delta_pts": 0.0, "after": 0.98}] * 3
    settled = _load_settled(_ledger(tmp_path, rows))
    assert settled([{"locale": "li", "share": 0.98}]) == {"li"}


def test_regression_unsettles_a_plateaued_locale(tmp_path):
    """en.ts grew: the share fell below the plateau, so retry the locale."""
    rows = [{"locale": "af", "delta_pts": 0.0, "after": 0.9816}] * 3
    settled = _load_settled(_ledger(tmp_path, rows))
    assert settled([{"locale": "af", "share": 0.973}]) == set(), \
        "a locale whose share dropped below its plateau has fresh keys to fill"


def test_short_history_is_never_settled(tmp_path):
    """Fewer than SETTLED_AFTER passes is not a plateau."""
    rows = [{"locale": "li", "delta_pts": 0.0, "after": 0.98}] * 2
    settled = _load_settled(_ledger(tmp_path, rows))
    assert settled([{"locale": "li", "share": 0.98}]) == set()


def test_progress_blocks_settling(tmp_path):
    """Any movement in the last N passes keeps the locale pending."""
    rows = [{"locale": "li", "delta_pts": 0.0, "after": 0.90},
            {"locale": "li", "delta_pts": 1.2, "after": 0.98},
            {"locale": "li", "delta_pts": 0.0, "after": 0.98}]
    settled = _load_settled(_ledger(tmp_path, rows))
    assert settled([{"locale": "li", "share": 0.98}]) == set()


def test_missing_ledger_is_not_a_plateau(tmp_path):
    """No ledger at all must never mark anything settled."""
    settled = _load_settled(tmp_path / "nope.jsonl")
    assert settled([{"locale": "li", "share": 0.5}]) == set()
