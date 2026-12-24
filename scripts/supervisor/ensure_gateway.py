"""Start OpenAmer's gateway when it is not running. Idempotent, silent when healthy.

Why: the gateway hosts the cron ticker, but on this install it dies together with
the desktop app (observed twice: 13:07 and 15:44, both times the ticker stopped and
no job fired again). The Startup-folder item only covers login, so a mid-session
death leaves the scheduler dead until someone notices. This script is the missing
watchdog: run it from the Windows Task Scheduler every few minutes and the stack
repairs itself.

Healthy means: gateway_state.json names a pid that exists AND its heartbeat is
fresh. Anything else -- dead pid, stale state, no file -- starts a gateway,
launched detached so it outlives the caller.

Silent on the happy path: a scheduled run delivers stdout verbatim, so empty
output must mean "nothing to do".
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from datetime import datetime, timezone

def _looks_like_home(path: str) -> bool:
    """A directory is this install's home only if it holds an install marker.

    isdir() alone is not enough: an MSYS-style value "/c/Users/..." resolves
    against the current drive to "C:\\c\\Users\\..." -- and that directory now
    exists as a phantom shell created by exactly this confusion.
    """
    return os.path.isdir(path) and (
        os.path.exists(os.path.join(path, "cron", "jobs.json"))
        or os.path.isdir(os.path.join(path, "openamer-agent"))
    )


def _resolve_home() -> str:
    """OPENAMER_HOME, but only if this interpreter can actually open it.

    An MSYS-style value ("/c/Users/...") is valid for bash and invalid for
    Windows Python. Convert it first, then accept only a directory that carries
    an install marker; otherwise fall back to the layout this file lives in.
    """
    raw = (os.environ.get("OPENAMER_HOME") or "").strip().strip('"')
    candidates: list[str] = []
    if raw:
        candidates.append(raw)
        if len(raw) > 3 and raw[0] == "/" and raw[2] == "/" and raw[1].isalpha():
            candidates.append(raw[1] + ":\\" + raw[3:].replace("/", "\\"))
    for cand in candidates:
        if _looks_like_home(cand):
            return os.path.abspath(cand)
    return os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


HOME = _resolve_home()
STATE = os.path.join(HOME, "gateway_state.json")
# The real pulse. `gateway_state.json.updated_at` is written once at start and
# never refreshed (measured 2026-11-26: a healthy gateway's stamp sat unchanged
# for 474 s while this file advanced every ~60 s). Reading the wrong artifact
# is why the watchdog reported "stale heartbeat, but 1 process is running" for
# 76 minutes and then stopped acting on it at all.
HEARTBEAT = os.path.join(HOME, "state", "gateway.heartbeat")
AGENT_ROOT = os.path.join(HOME, "openamer-agent")
VENV_PY = os.path.join(AGENT_ROOT, "venv", "Scripts", "python.exe")
VENV_SITE = os.path.join(AGENT_ROOT, "venv", "Lib", "site-packages")


def _base_interpreter() -> str | None:
    """The uv CPython this venv was built from (from pyvenv.cfg `home`).

    Why (measured 2026-12-24 20:43): closing the Desktop app runs
    killOtherOpenAmerProcesses(), which tree-kills EVERY process whose command
    line contains the install root (`...\\openamer-agent`). A gateway started
    through the venv shim carries that path, so a plain window close reaped the
    cron host -- ticker froze at 20:43:48 and 102 jobs stopped firing. The base
    interpreter's path (`...\\uv\\python\\cpython-3.11...`) does not contain the
    install root, so a gateway started on it survives that purge. Same CPython
    (3.11) as the venv; dependencies arrive via PYTHONPATH.
    """
    cfg = os.path.join(AGENT_ROOT, "venv", "pyvenv.cfg")
    try:
        with open(cfg, "r", encoding="utf-8", errors="replace") as fh:
            for line in fh:
                key, _, value = line.partition("=")
                if key.strip() == "home":
                    cand = os.path.join(value.strip(), "python.exe")
                    if os.path.isfile(cand):
                        return cand
    except OSError:
        return None
    return None


def _gateway_launch() -> tuple[list[str], dict]:
    """Interpreter + argv + env for the gateway, purge-proof.

    Prefers the base interpreter with PYTHONPATH pointing at the agent tree and
    its site-packages, so the started process's command line is free of the
    install root; falls back to the venv interpreter when pyvenv.cfg is
    unreadable (better a reapable gateway than none).
    """
    env = dict(os.environ)
    env["OPENAMER_HOME"] = HOME
    env.setdefault("PYTHONIOENCODING", "utf-8")
    base = _base_interpreter()
    if base:
        parts = [AGENT_ROOT, VENV_SITE] if os.path.isdir(VENV_SITE) else [AGENT_ROOT]
        existing = env.get("PYTHONPATH")
        if existing:
            parts.append(existing)
        env["PYTHONPATH"] = os.pathsep.join(parts)
        return [base, "-m", "openamer_cli.main", "gateway", "run"], env
    return [VENV_PY, "-m", "openamer_cli.main", "gateway", "run"], env
HEARTBEAT_MAX_AGE = 180.0
# The full start vector, not the loose words "gateway run": pytest workers whose
# tests start a gateway carry the loose form and were counted as live gateways
# (measured 2026-11-26: six roots, all pytest children, watchdog said "already
# running" while nothing was running).
GATEWAY_MARKER = "-m openamer_cli.main gateway run"
TEST_RUNNER_MARKERS = ("run_tests", "pytest", "test_", "-c ")
# One start per this window. The task fires every few minutes; without a lock a
# failing verification turns every pass into another gateway (measured: 26
# processes / 13 roots on 2026-11-25).
START_LOCK = os.path.join(HOME, "state", "gateway-watchdog-start.json")
START_LOCK_WINDOW = 420.0


def pid_alive(pid: int) -> bool:
    """Process liveness via tasklist (os.kill is unreliable for this on Windows).

    Decoded with errors="replace": tasklist writes in the console codepage, and
    a strict utf-8 read raised UnicodeDecodeError in the reader thread, leaving
    stdout empty -- so every live pid looked dead and the watchdog reported
    "no state" while the gateway was ticking. Measured 2026-11-26.
    """
    try:
        out = subprocess.run(
            ["tasklist", "/FI", f"PID eq {pid}", "/NH"],
            capture_output=True, timeout=30,
            encoding="utf-8", errors="replace",
        ).stdout or ""
    except Exception:                               # noqa: BLE001
        return False
    return str(pid) in out


def _read_json(path: str) -> dict | None:
    try:
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
    except Exception:                               # noqa: BLE001
        return None
    return data if isinstance(data, dict) else None


def _age_of(stamp: str | None) -> float | None:
    if not stamp:
        return None
    try:
        seen = datetime.fromisoformat(stamp.replace("Z", "+00:00"))
    except Exception:                               # noqa: BLE001
        return None
    if seen.tzinfo is None:
        seen = seen.replace(tzinfo=timezone.utc)
    return (datetime.now(timezone.utc) - seen).total_seconds()


def heartbeat_age() -> float | None:
    """Seconds since the gateway last proved it was alive.

    Reads the pulse the running gateway actually writes (`state/gateway.heartbeat`,
    refreshed every ~60 s). `gateway_state.json` is only a fallback for installs
    that never created the pulse file: its `updated_at` is a start stamp, so
    treating it as a heartbeat makes every healthy gateway look dead.
    """
    pulse = _read_json(HEARTBEAT)
    if pulse:
        pid = int(pulse.get("pid") or 0)
        if pid_alive(pid):
            age = _age_of(pulse.get("updated_at"))
            return HEARTBEAT_MAX_AGE + 1 if age is None else age
        return None                                 # pulse names a dead pid
    state = _read_json(STATE)
    if state and pid_alive(int(state.get("pid") or 0)):
        age = _age_of(state.get("updated_at"))
        return HEARTBEAT_MAX_AGE + 1 if age is None else age
    return None


def start_gateway() -> int:
    # Driven through the module, not the console shim: the shim is exactly what
    # breaks when the venv loses its interpreter. _gateway_launch() picks an
    # interpreter whose command line does NOT contain the install root, so the
    # Desktop app's quit-time purge cannot reap this gateway (see
    # _base_interpreter docstring).
    argv, env = _gateway_launch()
    proc = subprocess.Popen(
        argv,
        cwd=HOME,
        env=env,
        creationflags=getattr(subprocess, "DETACHED_PROCESS", 0)
        | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0),
        close_fds=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return proc.pid


def count_gateway_roots() -> int:
    """How many live `gateway run` processes exist (0 if it cannot be measured).

    Counts only the ROOT of each match chain: the venv shim and the interpreter
    it starts share a command line, so a naive count doubles every gateway.
    """
    try:
        out = subprocess.run(
            ["powershell.exe", "-NoProfile", "-Command",
             "$all = @(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | "
             "Where-Object { $_.Name -eq 'python.exe' -or $_.Name -eq 'pythonw.exe' } | "
             "Where-Object { $_.CommandLine -like '*gateway run*' }); "
             "$ids = @($all | ForEach-Object { $_.ProcessId }); "
             "if ($all) { @($all | Where-Object { $ids -notcontains $_.ParentProcessId }).Count } else { 0 }"],
            capture_output=True, text=True, timeout=45, check=False,
            encoding="utf-8", errors="replace")
        return int((out.stdout or "0").strip().splitlines()[-1])
    except Exception:                               # noqa: BLE001
        return 0


def _stamp() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def log(line: str = "") -> None:
    """Every line carries its own timestamp.

    Measured 2026-11-26: gateway-watchdog.log held 2.9 MB of undated lines, so
    the one question the log exists to answer -- *when* did the watchdog see a
    stale heartbeat and do nothing -- could not be answered from it at all.
    """
    print(f"[{_stamp()}] {line}" if line else "")


def gateway_root_pids() -> list[int] | None:
    """PIDs of root `gateway run` processes, or None when unmeasurable.

    Two discriminators, both added after measured failures on 2026-11-26:

    * The marker is the full start vector `-m openamer_cli.main gateway run`,
      not the substring "gateway run". A pytest run whose test *starts* a
      gateway carries the loose substring, so the loose form counted six
      test workers as gateways and the watchdog concluded "already running".
    * Roots only: the venv shim and the interpreter it starts share a command
      line, so a naive list doubles every gateway.
    """
    script = (
        "Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | "
        "Where-Object { $_.Name -match '^pythonw?\\.exe$' } | "
        "ForEach-Object { '{0}|{1}|{2}' -f $_.ProcessId,$_.ParentProcessId,$_.CommandLine }"
    )
    try:
        out = subprocess.run(
            ["powershell.exe", "-NoProfile", "-Command", script],
            capture_output=True, text=True, timeout=45, check=False,
            encoding="utf-8", errors="replace")
    except Exception:                               # noqa: BLE001
        return None
    if out.returncode != 0:
        return None
    rows: list[tuple[int, int, str]] = []
    for line in (out.stdout or "").splitlines():
        parts = line.strip().split("|", 2)
        if len(parts) < 3 or not parts[0].isdigit():
            continue
        cmd = (parts[2] or "").lower()
        if GATEWAY_MARKER not in cmd:
            continue
        if any(bad in cmd for bad in TEST_RUNNER_MARKERS):
            continue
        rows.append((int(parts[0]), int(parts[1]) if parts[1].isdigit() else 0, cmd))
    candidate_ids = {pid for pid, _, _ in rows}
    return [pid for pid, parent, _ in rows if parent not in candidate_ids]


def cpu_seconds_delta(pid: int, window_s: float = 12.0) -> float | None:
    """CPU seconds burned by `pid` during a sample window (None if unmeasurable).

    Diagnostic only, never a liveness verdict: measured 2026-11-26 a healthy but
    idle gateway burned 0.0 s in a 6 s window, so a CPU threshold called it dead.
    """
    script = (
        "$p = Get-Process -Id %d -ErrorAction SilentlyContinue; "
        "if (-not $p) { 'gone'; exit }\n"
        "$a = $p.CPU; Start-Sleep -Seconds %d; $p.Refresh(); $b = $p.CPU; "
        "'{0} {1}' -f $a, $b"
    ) % (pid, int(window_s))
    try:
        out = subprocess.run(
            ["powershell.exe", "-NoProfile", "-Command", script],
            capture_output=True, text=True, timeout=window_s + 45,
            encoding="utf-8", errors="replace", check=False,
        ).stdout or ""
    except Exception:                               # noqa: BLE001
        return None
    parts = out.strip().split()
    if len(parts) < 2:
        return None
    try:
        return float(parts[1]) - float(parts[0])
    except ValueError:
        return None


def _pulse_stamp() -> str | None:
    for path in (HEARTBEAT, STATE):
        data = _read_json(path)
        if data and data.get("updated_at"):
            return str(data["updated_at"])
    return None


TURN_LOG = os.path.join(HOME, "logs", "agent.log")
# A live turn keeps writing the agent log on every tool call. Four minutes is
# generous against a slow model call and cheap against a false zombie verdict.
TURN_GUARD_SECONDS = 240.0


def agent_turn_in_flight() -> bool:
    """True when an agent turn is visibly working right now.

    Two independent signals, because the desktop app runs its turns inside its
    own process and never increments the gateway's ``active_agents`` counter:

      * ``gateway_state.json`` -> ``active_agents > 0`` (gateway-side turns)
      * ``logs/agent.log`` mtime inside ``TURN_GUARD_SECONDS`` (any surface)

    Measured 2026-12-13: four ZOMBIE kills between 04:21 and 04:34, each of them
    taskkill /T /F on the gateway tree -- and each one took a live turn with it.
    The watchdog was killing the process that carried the session it was
    supposed to protect. Unmeasurable counts as "in flight": do not touch.
    """
    state = _read_json(STATE) or {}
    try:
        if int(state.get("active_agents") or 0) > 0:
            return True
    except (TypeError, ValueError):
        return True
    try:
        return (time.time() - os.path.getmtime(TURN_LOG)) <= TURN_GUARD_SECONDS
    except OSError:
        return False


def cron_run_in_flight(max_age_s: float = 7200.0, db_path: str | None = None) -> bool | None:
    """True when a cron execution is still open in ``cron/executions.db``.

    ``agent_turn_in_flight`` only sees work that writes to ``logs/agent.log``. A
    job that is *waiting* on a slow model reply writes nothing for minutes, so
    the 240 s log guard expires while the job is still alive. Measured
    2026-12-24: one turn sat 603 s on a non-streaming reply, the watchdog killed
    the tree under it, and 46 runs in 7 h were marked "Scheduler restarted after
    this execution's owner exited before a durable checkpoint".

    This reads the ledger the scheduler already keeps instead of inventing a
    second one: a row whose ``finished_at`` is NULL and whose ``started_at`` is
    inside ``max_age_s`` is a run that has not finished. Rows older than
    ``max_age_s`` are ignored so one abandoned row cannot block repair forever.
    Unmeasurable returns None -- callers must treat None as "do not touch",
    exactly like ``heartbeat_advancing`` does.
    """
    path = db_path or os.path.join(HOME, "cron", "executions.db")
    if not os.path.exists(path):
        return None
    try:
        import sqlite3
        from datetime import datetime, timedelta, timezone
    except ImportError:  # pragma: no cover - stdlib only
        return None
    try:
        con = sqlite3.connect(f"file:{path}?mode=ro", uri=True, timeout=2)
    except sqlite3.Error:
        return None
    try:
        rows = con.execute(
            "select started_at from executions "
            "where finished_at is null and started_at is not null "
            "order by started_at desc limit 25"
        ).fetchall()
    except sqlite3.Error:
        return None
    finally:
        con.close()

    if not rows:
        return False
    cutoff = datetime.now(timezone.utc) - timedelta(seconds=max_age_s)
    for (started,) in rows:
        try:
            stamp = datetime.fromisoformat(str(started))
        except ValueError:
            return None  # unparsable ledger: never act on a guess
        if stamp.tzinfo is None:
            stamp = stamp.replace(tzinfo=timezone.utc)
        if stamp >= cutoff:
            return True
    return False


def heartbeat_advancing(window_s: float = 150.0) -> bool | None:
    """True when the pulse stamp moves forward inside `window_s`.

    This is the only liveness proof that survives measurement: the gateway
    rewrites its pulse every ~60-90 s while it ticks (measured 2026-12-13:
    06:28:46 -> 06:30:16 = 90 s), so the window must cover two intervals. The
    old 75 s window sat *inside* that jitter and turned healthy gateways into
    zombies. Returns None when unmeasurable -- callers must treat None as
    "do not touch".
    """
    first = _pulse_stamp()
    if first is None:
        return None
    deadline = time.monotonic() + window_s
    while time.monotonic() < deadline:
        time.sleep(5)
        now = _pulse_stamp()
        if now is not None and now != first:
            return True
    return False


def recent_start(window_s: float = START_LOCK_WINDOW) -> float | None:
    """Age in seconds of the last start attempt, or None if there was none recently."""
    data = _read_json(START_LOCK)
    if not data:
        return None
    age = _age_of(data.get("at"))
    return age if age is not None and age <= window_s else None


def mark_start(pid: int) -> None:
    try:
        os.makedirs(os.path.dirname(START_LOCK), exist_ok=True)
        payload = {"at": datetime.now(timezone.utc).isoformat(), "pid": pid}
        with open(START_LOCK, "w", encoding="utf-8") as fh:
            json.dump(payload, fh)
    except Exception:                               # noqa: BLE001
        pass


def kill_gateway_roots(pids: list[int]) -> int:
    """Terminate the given roots and their children. Returns how many were asked."""
    killed = 0
    for pid in pids:
        try:
            subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"],
                           capture_output=True, text=True, timeout=30, check=False)
            killed += 1
        except Exception:                           # noqa: BLE001
            continue
    return killed


def wait_for_fresh_heartbeat(budget_s: float = 90.0) -> float | None:
    """Poll for a fresh heartbeat; returns its age, or None if it never came.

    Ninety seconds, not forty-five: measured 2026-11-26 a cold gateway wrote its
    first pulse at ~60 s (bundled-skill sync inside startup), so a 45 s budget
    reported \"not repaired\" on a start that had in fact succeeded.
    """
    deadline = time.monotonic() + budget_s
    while time.monotonic() < deadline:
        age = heartbeat_age()
        if age is not None and age <= HEARTBEAT_MAX_AGE:
            return age
        time.sleep(3)
    return None


def main() -> int:
    age = heartbeat_age()
    if age is not None and age <= HEARTBEAT_MAX_AGE:
        return 0  # silent: healthy

    reason = "kein Zustand" if age is None else f"veralteter Heartbeat ({age:.0f}s)"
    roots = gateway_root_pids()

    if roots is None:
        # Never act on an unmeasurable process list: that is how the storm of
        # 2026-11-25 began (26 processes, 13 roots, ticker still stalled).
        log(f"WARN: {reason}, Prozessliste nicht messbar - kein Eingriff")
        return 0

    if roots:
        advancing = heartbeat_advancing()
        if advancing is not False:
            log(f"Gateway {reason}, {len(roots)} Prozess(e) laufen und der Puls "
                f"{'schreitet fort' if advancing else 'ist nicht messbar'} - kein Eingriff")
            return 0
        # Heartbeat stale AND the pulse stood still for a full interval: the
        # process exists, the ticker does not run. One more gateway cannot take
        # over (measured 2026-11-25: 26 processes, 13 roots, ticker still stuck),
        # so the zombie goes first -- unless it is carrying a live turn. Killing
        # that tree kills the session the watchdog exists to keep alive.
        turn_live = agent_turn_in_flight()
        cron_live = cron_run_in_flight()
        if turn_live or cron_live is not False:
            carrier = (
                "ein Agent-Turn laeuft"
                if turn_live
                else "ein Cron-Job laeuft"
                if cron_live
                else "der Cron-Zustand ist nicht messbar"
            )
            log(f"ZOMBIE-Kandidat ({reason}), Puls steht 150s still, "
                f"{len(roots)} Prozess(e) halten ihn - aber {carrier}: "
                f"kein Kill (Selbstschutz), pruefe beim naechsten Lauf erneut")
            return 0
        log(f"ZOMBIE: {reason}, Puls steht 150s still, {len(roots)} Prozess(e) halten ihn "
            f"- beende {roots}, starte danach genau einen")
        kill_gateway_roots(roots)
        time.sleep(4)
        left = gateway_root_pids()
        if left:
            log(f"FEHLER: {left} ueberlebten taskkill - kein Neustart auf unsicherem Grund")
            return 1
        log("Zombie-Strang beendet, Prozessliste sauber")
    elif roots is None:
        # Never start on an unmeasurable process list: that is how the storm of
        # 2026-11-25 began.
        log(f"WARN: {reason}, Prozessliste nicht messbar - kein Eingriff")
        return 0

    waited = recent_start()
    if waited is not None:
        log(f"Neustart vor {waited:.0f}s bereits versucht - kein zweiter Start (Sturm-Schutz)")
        return 0

    pid = start_gateway()
    mark_start(pid)
    fresh = wait_for_fresh_heartbeat()
    if fresh is None:
        # An unverified restart is not a repair; say so instead of claiming it.
        log(f"FEHLER: Starter-PID {pid} gestartet, aber nach 45s kein frischer "
            f"Heartbeat - NICHT repariert")
        return 1
    log(f"Gateway neu gestartet (Starter-PID {pid}), Heartbeat frisch "
        f"({fresh:.0f}s) - verifiziert")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
