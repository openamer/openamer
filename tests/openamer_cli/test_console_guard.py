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


class _Desk:
    """A fake desktop: windows with visibility, class, owner pid and title."""

    def __init__(self, windows):
        self.windows = windows
        self.shown = []

    def IsWindowVisible(self, hwnd):
        return self.windows[hwnd]["visible"]

    def GetClassNameW(self, hwnd, buf, n):
        buf.value = self.windows[hwnd]["class"]

    def GetWindowThreadProcessId(self, hwnd, ref):
        ref._obj.value = self.windows[hwnd]["pid"]

    def GetWindowTextW(self, hwnd, buf, n):
        buf.value = self.windows[hwnd]["title"]

    def ShowWindow(self, hwnd, flag):
        self.shown.append((hwnd, flag))
        self.windows[hwnd]["visible"] = False

    def EnumWindows(self, cb, lparam):
        for hwnd in list(self.windows):
            cb(hwnd, lparam)
        return 1


def _ours(pid):
    return pid == 4242


def test_a_visible_openamer_console_is_hidden_exactly_once():
    from openamer_cli import console_guard

    desk = _Desk({100: {"visible": True, "class": "ConsoleWindowClass",
                        "pid": 4242, "title": "python.exe"}})
    hidden: set[int] = set()
    log: list[str] = []

    hid = console_guard.hide_console_windows(
        hidden, user32=desk, owned=_ours, enum=lambda cb: cb, log=log.append
    )

    assert hid == [(4242, "ConsoleWindowClass", "python.exe")]
    assert desk.shown == [(100, 0)]          # SW_HIDE, not kill
    assert hidden == {4242}
    assert log[0].startswith("hid console window pid=4242")

    # Same window, visible again: the pid is remembered, so it is not re-hit.
    desk.windows[100]["visible"] = True
    assert console_guard.hide_console_windows(
        hidden, user32=desk, owned=_ours, enum=lambda cb: cb
    ) == []


def test_a_terminal_the_user_opened_is_never_hidden():
    from openamer_cli import console_guard

    desk = _Desk({200: {"visible": True, "class": "ConsoleWindowClass",
                        "pid": 999, "title": "Administrator: cmd.exe"}})

    assert console_guard.hide_console_windows(
        set(), user32=desk, owned=lambda pid: False, enum=lambda cb: cb
    ) == []
    assert desk.shown == []


def test_only_console_windows_are_considered():
    from openamer_cli import console_guard

    desk = _Desk({300: {"visible": True, "class": "Chrome_WidgetWin_1",
                        "pid": 4242, "title": "a browser, not a console"}})

    assert console_guard.hide_console_windows(
        set(), user32=desk, owned=_ours, enum=lambda cb: cb
    ) == []
    assert desk.shown == []


def test_ownership_follows_the_ancestry_to_our_venv():
    from openamer_cli import console_guard

    # conhost <- python.exe (our venv) <- explorer: ours, via the image path.
    procs = {700: (600, "conhost.exe"), 600: (500, "python.exe"), 500: (1, "explorer.exe")}
    paths = {600: r"C:\Users\damir\AppData\Local\openamer-laptop\venv\Scripts\python.exe"}
    assert console_guard.owned_by_openamer(700, procs, lambda p: paths.get(p, "")) is True

    # conhost <- cmd.exe <- explorer: the user's own terminal, never touched.
    user = {701: (601, "conhost.exe"), 601: (1, "cmd.exe"), 1: (0, "explorer.exe")}
    assert console_guard.owned_by_openamer(701, user, lambda p: "") is False


# --------------------------------------------------------------------------- #
# Layer 3 must not leak a process per start (measured 2026-12-25)
# --------------------------------------------------------------------------- #

def test_ensure_running_refuses_a_scratch_home(tmp_path, monkeypatch):
    """Arming the guard for a scratch home leaked one permanent process per call.

    Measured 2026-12-25 02:56 on the owner's laptop: 50 live ``console_guard``
    processes, 42 of them spawned by pytest runs whose ``OPENAMER_HOME`` was a
    ``tmp_path``. The singleton check is ``<home>/logs/console-guard.pid``, so a
    fresh scratch home never sees the install's guard and every test that drives
    ``run_gateway`` left a detached loop behind (and kept 30.6 MB of temp trees
    alive that pytest could not delete).
    """
    from openamer_cli import console_guard

    spawned = []

    monkeypatch.setattr(console_guard, "IS_WINDOWS", True)
    monkeypatch.setattr(console_guard, "openamer_home", lambda: tmp_path)
    monkeypatch.setattr(console_guard.subprocess, "Popen",
                        lambda *a, **kw: spawned.append(a) or (_ for _ in ()).throw(AssertionError("spawned")))

    assert console_guard._looks_like_install_home(tmp_path) is False
    assert console_guard.ensure_running() == 0
    assert spawned == []
    assert not (tmp_path / "logs" / "console-guard.pid").exists()


def test_ensure_running_still_arms_a_real_install(tmp_path, monkeypatch):
    """The refusal must not disarm the guard on a home that IS an install."""
    from openamer_cli import console_guard

    (tmp_path / "openamer-agent").mkdir()
    calls = []

    class _Fake:
        pid = 4242

    monkeypatch.setattr(console_guard, "IS_WINDOWS", True)
    monkeypatch.setattr(console_guard, "openamer_home", lambda: tmp_path)
    monkeypatch.setattr(console_guard.subprocess, "Popen",
                        lambda argv, **kw: calls.append((argv, kw)) or _Fake())
    monkeypatch.setattr(console_guard.time, "sleep", lambda _s: None)

    pids = iter([0, 0, 4242, 4242])
    monkeypatch.setattr(console_guard, "running_pid", lambda: next(pids, 4242))

    assert console_guard._looks_like_install_home(tmp_path) is True
    assert console_guard.ensure_running() == 4242
    assert len(calls) == 1
    argv, kwargs = calls[0]
    assert argv[1:] == ["-m", "openamer_cli.console_guard"]
    assert kwargs["cwd"] == str(tmp_path)


def test_the_guard_retires_when_its_home_disappears(tmp_path):
    """A deleted home means there is nothing left to guard - exit, do not loop.

    Without this, every pytest tmp home that spawned a guard stayed alive
    forever because the guard held the directory and pytest could not clean up.
    """
    import os
    import subprocess
    import sys
    import time
    from pathlib import Path as _Path

    if sys.platform != "win32":
        return  # the guard is a no-op off Windows

    home = tmp_path / "scratch_home"
    (home / "logs").mkdir(parents=True)
    env = dict(os.environ, OPENAMER_HOME=str(home), PYTHONPATH=str(_Path(__file__).resolve().parents[2]))
    env.pop("OPENAMER_DELEGATED_CHILD_CONTEXT", None)
    proc = subprocess.Popen([sys.executable, "-m", "openamer_cli.console_guard"],
                            env=env, stdin=subprocess.DEVNULL,
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        deadline = time.time() + 20
        while time.time() < deadline and not (home / "logs" / "console-guard.pid").exists():
            time.sleep(0.1)
        assert (home / "logs" / "console-guard.pid").exists(), "guard never started"

        import shutil

        shutil.rmtree(home)

        deadline = time.time() + 20
        while time.time() < deadline and proc.poll() is None:
            time.sleep(0.1)
        assert proc.poll() is not None, "guard kept looping after its home was deleted"
        assert proc.returncode == 0
    finally:
        if proc.poll() is None:
            proc.kill()
