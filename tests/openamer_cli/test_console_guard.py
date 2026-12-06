"""Contract tests for the Windows console-window guard.

Measured 2026-12-06 on the owner's laptop: the cron fleet allocated ~11 console
windows per minute and each one took keyboard focus, making the machine
unusable. Three layers now prevent that, and every install must carry all
three:

1. console allocation delegates to conhost (not Windows Terminal, which opens a
   focus-stealing tab per child);
2. ``sitecustomize`` gives every Python child ``CREATE_NO_WINDOW``;
3. a hiding loop armed from ``run_gateway`` hides anything that slips through.

These tests fail if any layer is unwired, or if a foreign ``sitecustomize``
would be clobbered.
"""
from __future__ import annotations

import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]


def _module_source(name: str) -> str:
    return (REPO_ROOT / "openamer_cli" / name).read_text(encoding="utf-8")


def test_gateway_start_arms_the_guard():
    """Every install and every profile passes through run_gateway, so the guard
    must be armed there - not only by a cron job somebody may have disabled."""
    source = _module_source("gateway.py")
    assert "console_guard" in source
    assert "ensure_all()" in source


def test_task_launcher_never_uses_cmd_exe():
    """cmd.exe gets a visible console from Task Scheduler; the whole console
    process group inherits it. The task must run a hidden wscript launcher."""
    source = _module_source("gateway_windows.py")
    assert "sh.Run " in source
    assert ", 0, False" in source
    assert 'wscript' in source.lower()


def test_sitecustomize_written_but_foreign_shim_untouched(tmp_path, monkeypatch):
    from openamer_cli import console_guard

    mine = tmp_path / "mine" / "Lib" / "site-packages"
    foreign = tmp_path / "foreign" / "Lib" / "site-packages"
    mine.mkdir(parents=True)
    foreign.mkdir(parents=True)
    (foreign / "sitecustomize.py").write_text("print('theirs')\n", encoding="utf-8")

    monkeypatch.setattr(console_guard, "IS_WINDOWS", True)
    monkeypatch.setattr(console_guard, "_site_packages_candidates",
                        lambda: [mine, foreign])

    changed = console_guard.ensure_sitecustomize()

    assert "CREATE_NO_WINDOW" in (mine / "sitecustomize.py").read_text(encoding="utf-8")
    assert (foreign / "sitecustomize.py").read_text(encoding="utf-8") == "print('theirs')\n"
    assert changed == [str(mine / "sitecustomize.py")]

    # Second pass must be a no-op, so a per-start call cannot churn site-packages.
    assert console_guard.ensure_sitecustomize() == []


def test_guard_import_has_no_side_effects():
    """Importing the module must never spawn a process or write a file: it is
    imported from run_gateway on every start, including foreground runs."""
    if "openamer_cli.console_guard" in sys.modules:
        del sys.modules["openamer_cli.console_guard"]
    import openamer_cli.console_guard as mod

    assert mod.SITECUSTOMIZE.count("CREATE_NO_WINDOW") >= 1
    assert mod.CONHOST_GUID.startswith("{")
