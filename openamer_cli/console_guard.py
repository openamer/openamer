"""Keep OpenAmer's own console windows off the user's screen (Windows).

Why this module exists
----------------------
OpenAmer runs dozens of cron jobs, several watchdogs, a local brain and a
gateway. Every one of them is a console program. A console program started
without ``CREATE_NO_WINDOW`` allocates a console. On Windows 11 that console is
handed to the *default terminal application*; while that is Windows Terminal,
every allocation opens a new tab and **raises the window**, stealing the user's
keyboard focus mid-keystroke.

Measured 2026-12-06 on a live install: 10.9 console allocations per minute, one
visible terminal tab per allocation, the user unable to type at all. The same
measurement found ``MpCmdRun.exe`` (Windows Defender) allocating consoles too --
no amount of care inside our own code can suppress those, so the fix has to work
at the system level as well.

Three layers, in order of leverage
----------------------------------
1. ``ensure_default_terminal`` -- point ``HKCU\\Console\\%%Startup`` at
   ``conhost.exe``. Windows Terminal then stops being the console host, no tab
   is created and nothing is raised. This is the only layer that also covers
   console allocations we do not control.
2. ``ensure_sitecustomize`` -- drop a ``sitecustomize.py`` into every
   ``Lib/site-packages`` this box can import from, so any Python child process
   gets ``CREATE_NO_WINDOW`` by default. Covers scripts nobody remembered to fix.
3. ``run`` / ``ensure_running`` -- a tiny guard that hides any console window
   still appearing, within a second. It never kills a process:
   ``ShowWindow(SW_HIDE)`` only removes the window, so the job keeps running and
   its output still reaches the cron log.

Safety rule
-----------
A window is hidden only when the owning process' ancestry contains a path with
``openamer`` in it (our interpreters, our venvs, our ``git`` under
``AppData\\Local\\openamer``). A terminal the *user* opened descends from
``explorer.exe`` and is never touched, and a caller that explicitly asks for
``CREATE_NEW_CONSOLE`` is never overridden.

Everything here is a no-op off Windows and safe to call repeatedly.
"""

from __future__ import annotations

import os
import re
import subprocess
import sys
import time
from pathlib import Path

IS_WINDOWS = sys.platform == "win32"


def openamer_home() -> Path:
    """The install home, without importing the rest of the CLI (keeps this cheap)."""
    explicit = os.environ.get("OPENAMER_HOME")
    if explicit:
        return Path(explicit)
    if IS_WINDOWS:
        return Path.home() / "AppData" / "Local" / "openamer-laptop"
    return Path.home() / ".openamer"


# --------------------------------------------------------------------------- #
# Layer 1: default terminal application
# --------------------------------------------------------------------------- #

CONHOST_GUID = "{B23D10C0-E52E-411E-9D5B-C09FDF709C7D}"
_STARTUP_SUBKEY = r"Console\%%Startup"


def ensure_default_terminal() -> list[str]:
    """Delegate console allocation to conhost instead of Windows Terminal.

    Returns the values that changed (empty when already correct). User scope,
    reversible, and only written when it differs. Windows updates and the
    "let Windows decide" default can move this back, which is exactly why the
    gateway re-asserts it on every start.
    """
    if not IS_WINDOWS:
        return []
    import winreg

    changed: list[str] = []
    try:
        with winreg.CreateKey(winreg.HKEY_CURRENT_USER, _STARTUP_SUBKEY) as key:
            for name in ("DelegationConsole", "DelegationTerminal"):
                try:
                    current, _kind = winreg.QueryValueEx(key, name)
                except FileNotFoundError:
                    current = ""
                if current != CONHOST_GUID:
                    winreg.SetValueEx(key, name, 0, winreg.REG_SZ, CONHOST_GUID)
                    changed.append(f"{name}: {current or '(unset)'} -> conhost")
    except OSError:
        return []
    return changed


# --------------------------------------------------------------------------- #
# Layer 2: every Python child gets CREATE_NO_WINDOW
# --------------------------------------------------------------------------- #

_MARKER = "OpenAmer console guard"

SITECUSTOMIZE = '''"""OpenAmer console guard (managed by openamer_cli.console_guard).

Imported automatically by the ``site`` module at interpreter startup, for every
process running in this environment.

Without it, a windowless parent (the pythonw gateway, a kanban worker, a cron
script) that runs ``subprocess.run(["git", ...])`` makes Windows allocate a new
*visible* console for the child -- one black window per helper call. A caller
that explicitly asks for ``CREATE_NEW_CONSOLE`` is left alone.
"""
import sys

if sys.platform == "win32":
    import subprocess

    _CREATE_NO_WINDOW = 0x08000000
    _CREATE_NEW_CONSOLE = 0x00000010

    _orig_init = subprocess.Popen.__init__

    def _patched_init(self, *args, **kwargs):
        cf = kwargs.get("creationflags", 0)
        if not (cf & _CREATE_NEW_CONSOLE):
            kwargs["creationflags"] = cf | _CREATE_NO_WINDOW
        _orig_init(self, *args, **kwargs)

    subprocess.Popen.__init__ = _patched_init  # type: ignore[method-assign]
'''


def _site_packages_candidates() -> list[Path]:
    """Every ``Lib/site-packages`` a Python process on this box may import from."""
    roots: list[Path] = []
    for prefix in {sys.prefix, getattr(sys, "base_prefix", sys.prefix)}:
        roots.append(Path(prefix))
    home = openamer_home()
    roots += [home / "venv", home / "openamer-agent" / "venv"]
    uv = Path.home() / "AppData" / "Roaming" / "uv" / "python"
    try:
        roots += [p for p in uv.iterdir() if p.is_dir()]
    except OSError:
        pass
    found: list[Path] = []
    for root in roots:
        direct = root / "Lib" / "site-packages"
        if direct.is_dir():
            found.append(direct)
        try:
            found += [p for p in root.glob("*/Lib/site-packages") if p.is_dir()]
        except OSError:
            pass
    return list(dict.fromkeys(found))


def ensure_sitecustomize() -> list[str]:
    """Install the windowless-Popen shim where it will actually be imported.

    A foreign ``sitecustomize.py`` is never clobbered: only an absent file or one
    carrying our marker is (re)written.
    """
    if not IS_WINDOWS:
        return []
    changed: list[str] = []
    for site_packages in _site_packages_candidates():
        target = site_packages / "sitecustomize.py"
        try:
            if target.is_file():
                existing = target.read_text(encoding="utf-8", errors="replace")
                if existing == SITECUSTOMIZE:
                    continue
                if existing.strip() and _MARKER not in existing:
                    continue  # someone else's shim - leave it alone
            target.write_text(SITECUSTOMIZE, encoding="utf-8", newline="\n")
            changed.append(str(target))
        except OSError:
            continue
    return changed


# --------------------------------------------------------------------------- #
# Layer 3: hide whatever still slips through
# --------------------------------------------------------------------------- #

_INTERVAL_S = 1.0
_MAX_CHAIN = 8
_CONSOLE_CLASSES = ("ConsoleWindowClass", "CASCADIA_HOSTING_WINDOW_CLASS")
_SW_HIDE = 0


def _log_path() -> Path:
    return openamer_home() / "logs" / "console-guard.log"


def _pid_path() -> Path:
    return openamer_home() / "logs" / "console-guard.pid"


def _log(msg: str) -> None:
    try:
        path = _log_path()
        path.parent.mkdir(parents=True, exist_ok=True)
        if path.exists() and path.stat().st_size > 1_000_000:
            path.replace(path.with_suffix(".log.old"))
        with path.open("a", encoding="utf-8") as fh:
            fh.write(f"{time.strftime('%Y-%m-%dT%H:%M:%S')} {msg}\n")
    except OSError:
        pass


def _pid_alive(pid: int) -> bool:
    if pid <= 0:
        return False
    import ctypes

    handle = ctypes.windll.kernel32.OpenProcess(0x1000, False, pid)
    if handle:
        ctypes.windll.kernel32.CloseHandle(handle)
        return True
    return False


def running_pid() -> int:
    """PID of a live guard, or 0."""
    try:
        pid = int(_pid_path().read_text(encoding="utf-8").strip() or 0)
    except (OSError, ValueError):
        return 0
    return pid if _pid_alive(pid) else 0


def _looks_like_install_home(home: Path) -> bool:
    """True when ``home`` is a real OpenAmer home, not a scratch/test home.

    Why (measured 2026-12-25 02:56 on a live install): ``run_gateway`` arms the
    guard on *every* start, and the test suite drives that path with
    ``OPENAMER_HOME`` pointed at a pytest ``tmp_path``. The singleton check is
    ``<home>/logs/console-guard.pid``, so a scratch home never sees the real
    install's guard and every such start spawned a *permanent* detached guard:
    42 of the 50 live ``console_guard`` processes on this box belonged to pytest
    tmp homes, and they kept 30.6 MB of temp trees alive that pytest could no
    longer delete.

    A real home carries the agent tree or a config file. A scratch home carries
    neither, and there is nothing for a guard to hide there anyway - the hiding
    rule keys off process ancestry, not off the home.
    """
    return (home / "openamer-agent").is_dir() or (home / "config.yaml").is_file()


def ensure_running() -> int:
    """Start the guard detached and windowless unless it is already running.

    Refuses a home that is not an install (scratch/test home): each such home has
    its own pidfile, so it would bypass the singleton and leak a permanent guard
    - measured 2026-12-25, 42 of 50 live guards were pytest leftovers.
    """
    if not IS_WINDOWS:
        return 0
    home = openamer_home()
    if not _looks_like_install_home(home):
        return 0
    alive = running_pid()
    if alive:
        return alive

    log = _log_path()
    log.parent.mkdir(parents=True, exist_ok=True)
    interpreter = Path(sys.executable)
    pythonw = interpreter.with_name("pythonw.exe")
    exe = str(pythonw if pythonw.is_file() else interpreter)

    env = dict(os.environ)
    package_root = str(Path(__file__).resolve().parent.parent)
    existing = env.get("PYTHONPATH", "")
    env["PYTHONPATH"] = package_root + (os.pathsep + existing if existing else "")

    # DETACHED_PROCESS | CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP: the guard
    # must outlive the gateway (and survive a job-object teardown), and it must
    # never own a console of its own.
    flags = 0x00000008 | 0x08000000 | 0x00000200
    try:
        with open(log, "a", encoding="utf-8") as sink:
            subprocess.Popen(
                [exe, "-m", "openamer_cli.console_guard"],
                cwd=str(home),
                stdin=subprocess.DEVNULL,
                stdout=sink,
                stderr=sink,
                env=env,
                creationflags=flags,
                close_fds=True,
            )
    except OSError:
        return 0

    for _ in range(40):
        time.sleep(0.05)
        alive = running_pid()
        if alive:
            return alive
    return 0


def ensure_all() -> dict[str, object]:
    """Apply all three layers. Safe to call on every gateway start, any platform."""
    if not IS_WINDOWS:
        return {}
    return {
        "default_terminal": ensure_default_terminal(),
        "sitecustomize": ensure_sitecustomize(),
        "guard_pid": ensure_running(),
    }


def owned_by_openamer(pid: int, procs: dict[int, tuple[int, str]], image_path) -> bool:
    """True when the process, or any ancestor within ``_MAX_CHAIN``, is ours.

    The chain is what makes this safe: the console window belongs to the
    conhost/python child, but the ancestry carries the venv path. A terminal
    the user opened descends from explorer.exe and is therefore never matched.
    """
    cur, depth = pid, 0
    while cur and depth < _MAX_CHAIN:
        parent, exe = procs.get(cur, (0, ""))
        if "openamer" in exe.lower():
            return True
        path = image_path(cur)
        if path and "openamer" in path.lower():
            return True
        cur, depth = parent, depth + 1
    return False


def hide_console_windows(hidden: set[int], *, user32, owned, enum, log=None):
    """Hide every visible console window whose owner ``owned(pid)`` accepts.

    ``user32``, ``enum`` and ``log`` are injected so the decision logic can be
    exercised without a live desktop. Returns (pid, class, title) per window
    hidden this pass. Hiding is not killing: the job keeps running and its
    output still lands in the cron log.
    """
    import ctypes
    from ctypes import wintypes as wt

    hid: list[tuple[int, str, str]] = []

    def cb(hwnd, _lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        cls = ctypes.create_unicode_buffer(256)
        user32.GetClassNameW(hwnd, cls, 256)
        if cls.value not in _CONSOLE_CLASSES:
            return True
        owner = wt.DWORD(0)
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(owner))
        pid = int(owner.value)
        if pid in hidden or not owned(pid):
            return True
        title = ctypes.create_unicode_buffer(512)
        user32.GetWindowTextW(hwnd, title, 512)
        user32.ShowWindow(hwnd, _SW_HIDE)
        hidden.add(pid)
        hid.append((pid, cls.value, title.value))
        if log is not None:
            log(f"hid console window pid={pid} class={cls.value} title={title.value[:120]!r}")
        return True

    user32.EnumWindows(enum(cb), 0)
    return hid


def run() -> int:
    """The guard loop: hide console windows whose ancestry is ours."""
    if not IS_WINDOWS:
        return 0

    import ctypes
    import ctypes.wintypes as wt

    user32 = ctypes.WinDLL("user32", use_last_error=True)
    kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)

    th32cs_snapprocess = 0x00000002
    process_query_limited = 0x1000
    invalid_handle = ctypes.c_void_p(-1).value

    class PROCESSENTRY32W(ctypes.Structure):
        _fields_ = [
            ("dwSize", wt.DWORD),
            ("cntUsage", wt.DWORD),
            ("th32ProcessID", wt.DWORD),
            ("th32DefaultHeapID", ctypes.POINTER(ctypes.c_ulong)),
            ("th32ModuleID", wt.DWORD),
            ("cntThreads", wt.DWORD),
            ("th32ParentProcessID", wt.DWORD),
            ("pcPriClassBase", ctypes.c_long),
            ("dwFlags", wt.DWORD),
            ("szExeFile", wt.WCHAR * 260),
        ]

    wndenumproc = ctypes.WINFUNCTYPE(wt.BOOL, wt.HWND, wt.LPARAM)

    def snapshot() -> dict[int, tuple[int, str]]:
        snap = kernel32.CreateToolhelp32Snapshot(th32cs_snapprocess, 0)
        if snap == invalid_handle:
            return {}
        out: dict[int, tuple[int, str]] = {}
        entry = PROCESSENTRY32W()
        entry.dwSize = ctypes.sizeof(PROCESSENTRY32W)
        try:
            ok = kernel32.Process32FirstW(snap, ctypes.byref(entry))
            while ok:
                out[int(entry.th32ProcessID)] = (int(entry.th32ParentProcessID), entry.szExeFile)
                ok = kernel32.Process32NextW(snap, ctypes.byref(entry))
        finally:
            kernel32.CloseHandle(snap)
        return out

    def image_path(pid: int) -> str:
        handle = kernel32.OpenProcess(process_query_limited, False, pid)
        if not handle:
            return ""
        try:
            buf = ctypes.create_unicode_buffer(1024)
            size = wt.DWORD(1024)
            if kernel32.QueryFullProcessImageNameW(handle, 0, buf, ctypes.byref(size)):
                return buf.value
            return ""
        finally:
            kernel32.CloseHandle(handle)

    def hide_once(hidden: set[int]) -> int:
        procs = snapshot()

        def owned(pid: int) -> bool:
            return owned_by_openamer(pid, procs, image_path)

        hid = hide_console_windows(
            hidden, user32=user32, owned=owned, enum=wndenumproc, log=_log
        )
        return len(hid)

    try:
        if _pid_path().exists():
            other = int(_pid_path().read_text(encoding="utf-8").strip() or 0)
            if other and other != os.getpid() and _pid_alive(other):
                return 0
    except (OSError, ValueError):
        pass
    home = openamer_home()
    _pid_path().parent.mkdir(parents=True, exist_ok=True)
    _pid_path().write_text(str(os.getpid()), encoding="utf-8")
    _log(f"console guard started pid={os.getpid()}")

    hidden: set[int] = set()
    while True:
        # A guard whose home was deleted has nothing left to guard: a pytest
        # tmp home is removed at session end while the guard it spawned keeps
        # looping forever (measured 2026-12-25: 50 live guards, 42 of them from
        # pytest tmp homes). Retire instead of holding the tree hostage.
        if not home.exists():
            _log("home gone - guard retires")
            return 0
        try:
            hide_once(hidden)
            if len(hidden) > 500:  # PIDs get recycled; re-examine eventually
                hidden.clear()
        except Exception as exc:  # this guard is the safety net - never die
            _log(f"error: {exc!r}")
        time.sleep(_INTERVAL_S)


def main(argv: list[str] | None = None) -> int:
    argv = list(sys.argv[1:] if argv is None else argv)
    if "--once" in argv or "--ensure" in argv:
        report = ensure_all()
        for key, value in report.items():
            print(f"{key}: {value}")
        return 0
    return run()


if __name__ == "__main__":
    sys.exit(main())
