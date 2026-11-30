"""Regression tests: the Desktop Update button must be able to complete.

Measured failure (2026-11-30, this install): the desktop handoff exited
``OpenAmer.exe``, the Rust side force-killed two venv holders, and then the
Python side re-measured, found two holders it still believed the desktop owned,
and aborted with "OpenAmer is still running. Close all OpenAmer windows" — a
message rendered *inside* the window it told the user to close. Three clicks
produced three aborted hand-offs and an unchanged version.

The fix under test: killability is decided by "is the app that would respawn
this process still alive?" (``_desktop_launcher_running``), not by "does a dead
ancestor still appear in this process's parent chain?"
"""

from __future__ import annotations

import types
from unittest.mock import patch

from openamer_cli import main as cli_main


def _fake_psutil(processes: list[tuple[int, str, str]]):
    """psutil stub: ``processes`` is [(pid, name, exe), ...]."""

    class _Info:
        def __init__(self, pid, name, exe):
            self.info = {"pid": pid, "name": name, "exe": exe}

    return types.SimpleNamespace(
        process_iter=lambda attrs: iter([_Info(*p) for p in processes]),
    )


# ---------------------------------------------------------------------------
# _desktop_launcher_running
# ---------------------------------------------------------------------------


@patch.object(cli_main, "_is_windows", return_value=True)
def test_launcher_running_detects_electron_app(_winp):
    fake = _fake_psutil(
        [
            (100, "python.exe", r"C:\x\venv\Scripts\python.exe"),
            (200, "OpenAmer.exe", r"C:\x\release\win-unpacked\OpenAmer.exe"),
        ]
    )
    with patch.dict("sys.modules", {"psutil": fake}):
        assert cli_main._desktop_launcher_running() is True


@patch.object(cli_main, "_is_windows", return_value=True)
def test_launcher_running_ignores_venv_cli_shim(_winp):
    """``venv\\Scripts\\openamer.exe`` is the CLI shim, not the Electron app.

    An update started from a terminal must not mistake its own launcher for the
    desktop app, or every terminal update would protect holders forever.
    """
    fake = _fake_psutil(
        [(100, "openamer.exe", r"C:\x\openamer-agent\venv\Scripts\openamer.exe")]
    )
    with patch.dict("sys.modules", {"psutil": fake}):
        assert cli_main._desktop_launcher_running() is False


@patch.object(cli_main, "_is_windows", return_value=True)
def test_launcher_running_false_when_app_has_exited(_winp):
    fake = _fake_psutil(
        [(100, "python.exe", r"C:\x\venv\Scripts\python.exe")]
    )
    with patch.dict("sys.modules", {"psutil": fake}):
        assert cli_main._desktop_launcher_running() is False


# ---------------------------------------------------------------------------
# _kill_venv_holders_for_update
# ---------------------------------------------------------------------------

_HOLDER = (500, "python.exe", "venv\\Scripts\\python.exe -m openamer_cli.main gateway run")


def test_orphaned_holder_is_killed_once_the_desktop_is_gone(monkeypatch):
    """The measured dead end: app exited, holder survived, update aborted.

    Now the orphan is killed and the guard reports the venv as clear.
    """
    killed: list[list[int]] = []
    monkeypatch.setattr(cli_main, "_desktop_launcher_running", lambda: False)
    monkeypatch.setattr(cli_main, "_desktop_managed_pids", lambda: {500})
    monkeypatch.setattr(
        cli_main,
        "_auto_kill_blocking_processes",
        lambda pids: (killed.append(list(pids)) or (list(pids), [])),
    )
    monkeypatch.setattr(cli_main, "_detect_venv_python_processes", lambda: [])

    remaining = cli_main._kill_venv_holders_for_update([_HOLDER], launcher_wait_s=0)

    assert remaining == []
    # The stale ancestry verdict ({500}) is overruled: nothing would respawn it.
    assert killed == [[500]]


def test_managed_holder_is_spared_while_the_desktop_is_alive(monkeypatch):
    """While the app runs, killing its backend is futile — keep aborting."""
    monkeypatch.setattr(cli_main, "_desktop_launcher_running", lambda: True)
    monkeypatch.setattr(cli_main, "_desktop_managed_pids", lambda: {500})
    monkeypatch.setattr(
        cli_main,
        "_auto_kill_blocking_processes",
        lambda pids: (_ for _ in ()).throw(AssertionError("must not kill")),
    )
    monkeypatch.setattr(
        cli_main, "_detect_venv_python_processes", lambda: [_HOLDER]
    )

    remaining = cli_main._kill_venv_holders_for_update([_HOLDER], launcher_wait_s=0)

    assert remaining == [_HOLDER]


def test_respawned_holder_is_cleared_in_the_next_round(monkeypatch):
    """A holder that respawns between kill and re-measure is not a dead end."""
    killed: list[int] = []
    measure = [[(501, "pythonw.exe", "pythonw.exe -m openamer_cli.main")], []]
    monkeypatch.setattr(cli_main, "_desktop_launcher_running", lambda: False)
    monkeypatch.setattr(cli_main, "_desktop_managed_pids", lambda: set())
    monkeypatch.setattr(
        cli_main,
        "_auto_kill_blocking_processes",
        lambda pids: (killed.extend(pids) or (list(pids), [])),
    )
    monkeypatch.setattr(
        cli_main,
        "_detect_venv_python_processes",
        lambda: measure.pop(0) if measure else [],
    )

    remaining = cli_main._kill_venv_holders_for_update([_HOLDER], launcher_wait_s=0)

    assert remaining == []
    assert killed == [500, 501]


def test_helper_returns_survivors_instead_of_assuming_success(monkeypatch):
    """An unkillable holder is reported, never rounded up to "cleared"."""
    monkeypatch.setattr(cli_main, "_desktop_launcher_running", lambda: False)
    monkeypatch.setattr(cli_main, "_desktop_managed_pids", lambda: set())
    monkeypatch.setattr(
        cli_main, "_auto_kill_blocking_processes", lambda pids: ([], [(500, "denied")])
    )
    monkeypatch.setattr(
        cli_main, "_detect_venv_python_processes", lambda: [_HOLDER]
    )

    remaining = cli_main._kill_venv_holders_for_update(
        [_HOLDER], rounds=1, launcher_wait_s=0
    )

    assert remaining == [_HOLDER]
