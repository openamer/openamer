#!/usr/bin/env python3
"""Per-file parallel test runner.

The minimum-viable replacement for pytest-xdist + a subprocess-isolation
plugin. Discovers test files under ``tests/`` (excluding integration/e2e
unless explicitly requested), then runs one ``python -m pytest <file>``
subprocess per file, with bounded parallelism (default: ``min(cpu_count*2,
available RAM budget)`` — see ``_default_worker_count``).

Why per-file rather than per-test?
    Per-test spawn overhead (~250ms × 17k tests = 70min CPU minimum)
    swamped the actual work. Per-file spawn (~250ms × ~850 files = ~3.5min)
    fits in the budget while still giving every file a fresh Python
    interpreter — the only isolation boundary that actually matters
    (cross-file module-level state leakage was the original flake source;
    intra-file state is the test author's responsibility).

Why drop xdist entirely?
    xdist's persistent workers accumulate state across files, which is
    exactly the leakage we wanted to fix. xdist also adds complexity
    (loadfile vs loadscope, --max-worker-restart, internal control plane)
    that we don't need when the unit of work is "run pytest on one file".
    A subprocess.Popen pool gated by a semaphore is ~60 lines and does
    the job.

Usage:
    python scripts/run_tests_parallel.py [pytest_args...]

    Common pytest args pass through to each per-file pytest invocation
    (e.g. ``-q``, ``-v``, ``-x``, ``--tb=long``, ``-k 'pattern'``, ``--lf``)
    with no special separator — a bare ``-q`` "just works". Anything after
    a literal ``--`` is also passed through, and stacks with bare flags.

Environment:
    OPENAMER_TEST_WORKERS  Override worker count (default: RAM-aware, see
                           _default_worker_count)
    OPENAMER_TEST_PATHS    Override discovery roots (colon-sep, default: 'tests')

Exit code: 0 if every file's pytest exited 0; 1 otherwise.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import signal
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, Future
from pathlib import Path
from typing import Dict, List, Tuple


# Default test discovery roots.
_DEFAULT_ROOTS = ["tests"]

# Directories to skip during discovery — these suites require real
# external services (a model gateway, a docker daemon with a prebuilt
# image, etc.) and are run in their own dedicated CI jobs:
#
#   tests/e2e/         — .github/workflows/tests.yml :: e2e job
#   tests/integration/ — historical; legacy --ignore flags
#   tests/docker/      — .github/workflows/docker.yml ::
#                        build-amd64 job (runs against the freshly-loaded
#                        openamer/openamer:test image, via
#                        ``OPENAMER_TEST_IMAGE`` so the fixture skips
#                        rebuild). The full pytest-shard runner can't
#                        host these because the session-scoped
#                        ``built_image`` fixture would do a 3-7min
#                        ``docker build``,
#                        so the build is guaranteed to die in fixture
#                        setup. The dedicated job sidesteps both costs.
_SKIP_PARTS = {"integration", "e2e", "docker"}

# ── Worker-count default ────────────────────────────────────────────────────
# Per-worker memory budget. MEASURED 2026-10-25 on this suite with -j 8: mean
# RSS 60 MB, observed peak 200 MB per logical worker (each worker is two OS
# processes because the venv python is a shim onto the base interpreter, so the
# per-process numbers are half of this). Sizing must use the *peak*, not the
# mean: the failures this guards against are exactly the moments when a few
# files (agent imports, gateway fixtures) spike at once. 400 MB is that peak
# with headroom, and still ~2x tighter than the initial 700 MB estimate that
# halved throughput.
_RAM_PER_WORKER_BYTES = 400 * 1024 * 1024
# Never plan to spend more than this share of the *currently available* RAM on
# test workers. The box still has to run the agent, a gateway, a desktop app
# and cron jobs at the same time as the suite.
_RAM_SHARE_FOR_WORKERS = 0.60
_MIN_WORKERS = 2


def _available_ram_bytes() -> int | None:
    """Headroom a new test worker can *commit*, in bytes, or None if unmeasurable.

    Returns None rather than a guess so the caller can be explicit about the
    fallback: an unmeasurable machine keeps the CPU-derived default instead of
    silently inheriting an invented number.

    On Windows the binding limit is commit charge, not free physical RAM.
    Measured 2026-11-28 04:00 (nightly suite): 2.4 GB physical was still
    available while 16 in-flight files failed to *start* with
    ``OSError(22, 'Die Auslagerungsdatei ist zu klein...', None, 1455)`` --
    ERROR_COMMITMENT_LIMIT. Those files reported no verdict at all and read like
    collection errors; run one at a time, all 143 tests in two of them passed.
    So the Windows figure is ``min(ullAvailPhys, ullAvailPageFile)``: both come
    out of one GlobalMemoryStatusEx call, and sizing on physical alone plans
    work the commit limit will refuse to spawn.
    """
    if os.name == "nt":
        try:
            import ctypes

            class _MEMORYSTATUSEX(ctypes.Structure):
                _fields_ = [
                    ("dwLength", ctypes.c_ulong),
                    ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong),
                    ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong),
                    ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong),
                    ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
                ]

            stat = _MEMORYSTATUSEX()
            stat.dwLength = ctypes.sizeof(_MEMORYSTATUSEX)
            if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat)):
                return int(min(stat.ullAvailPhys, stat.ullAvailPageFile))
        except Exception:  # ctypes quirk, restricted environment
            pass
    try:
        import psutil  # local import — psutil is not a hard dep of the runner

        return int(psutil.virtual_memory().available)
    except Exception:  # ImportError, AccessDenied, platform quirk
        pass
    try:
        with open("/proc/meminfo", encoding="ascii") as fh:
            for line in fh:
                if line.startswith("MemAvailable:"):
                    return int(line.split()[1]) * 1024  # kB -> bytes
    except Exception:
        pass
    return None


def _default_worker_count() -> int:
    """Worker default that respects RAM, not only CPU count.

    ``cpu_count() * 2`` is right on a CI runner and wrong on a laptop with a
    big CPU and a modest amount of memory. Measured 2026-10-25 on a 16-thread /
    24 GB box: the default was 32 workers, and that single number caused two
    unrelated-looking symptoms.

      * 33 test files produced NO verdict. Each was SIGKILL'd at the 600s
        per-file cap while the machine swapped, and a killed file appears in no
        progress line -- so it is invisible to every failure count built from
        them. "380 failed" was really "380 failed plus 33 files nobody
        measured".
      * Cron jobs sharing the window died on their *own* timeouts
        (longterm indexer 900s, system snapshot 600s): the suite had taken the
        RAM they needed to finish.

    So the default becomes ``min(cpu_based, what free RAM can actually hold)``.
    An explicit ``-j`` or ``OPENAMER_TEST_WORKERS`` still wins, and a CI runner
    with plenty of RAM keeps its full CPU-derived count -- this only clamps the
    machine that would swap.
    """
    cpu_based = (os.cpu_count() or 4) * 2
    avail = _available_ram_bytes()
    if avail is None:
        return cpu_based
    ram_based = int(avail * _RAM_SHARE_FOR_WORKERS) // _RAM_PER_WORKER_BYTES
    return max(_MIN_WORKERS, min(cpu_based, ram_based))


def _env_or_default_worker_count() -> int:
    """``$OPENAMER_TEST_WORKERS`` if it parses, else the measured default."""
    raw = os.environ.get("OPENAMER_TEST_WORKERS", "")
    try:
        return int(raw)
    except (TypeError, ValueError):
        return _default_worker_count()


def _lower_own_priority() -> str:
    """Drop this process (and every child it spawns) to a low CPU class.

    Measured 2026-11-27 on the 8-core / 24 GB laptop: a full run held the CPU
    at 96-100% for ~65 minutes, and everything else on the box -- the desktop,
    the gateway, the learning daemon -- was starved for that whole window. The
    suite is batch work; it should lose every scheduling contest against
    interactive processes and still consume every CPU cycle nobody else wants.

    Priority class is inherited by children on both platforms, so lowering it
    once here covers the per-file pytest subprocesses and anything they spawn.
    That is also why this is done on *our own* process instead of via
    ``preexec_fn``: this runner is multi-threaded (ThreadPoolExecutor), and
    ``preexec_fn`` is documented as unsafe in the presence of threads.

    Opt out with ``OPENAMER_TEST_LOW_PRIORITY=0`` (a dedicated CI runner has
    nothing to protect). Returns a short human-readable description for the
    run header, and never raises -- a scheduling nicety must not fail a run.
    """
    if os.environ.get("OPENAMER_TEST_LOW_PRIORITY", "1").strip() == "0":
        return "normal (OPENAMER_TEST_LOW_PRIORITY=0)"
    try:
        if os.name == "nt":
            import ctypes
            from ctypes import wintypes

            BELOW_NORMAL_PRIORITY_CLASS = 0x00004000
            kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
            # Without these signatures ctypes truncates the pseudo-handle (-1)
            # to a 32-bit int and SetPriorityClass fails with error 0 -- the
            # documented shape of "it silently did nothing".
            kernel32.GetCurrentProcess.restype = wintypes.HANDLE
            kernel32.SetPriorityClass.argtypes = [wintypes.HANDLE, wintypes.DWORD]
            kernel32.SetPriorityClass.restype = wintypes.BOOL
            if kernel32.SetPriorityClass(kernel32.GetCurrentProcess(), BELOW_NORMAL_PRIORITY_CLASS):
                return "below-normal (win32)"
            return f"normal (SetPriorityClass failed, err={ctypes.get_last_error()})"

        os.nice(10)  # POSIX: inherited by children, relative to current nice
        return f"nice+10 (now {os.nice(0)})"
    except Exception as exc:  # pragma: no cover - platform dependent
        return f"normal (could not lower priority: {exc})"


def _expand_path_args(raw: str | list[str]) -> list[str]:
    """Flatten ``--paths`` values from either CLI shape into a root list.

    ``--paths`` takes ``nargs="+"``, so ``--paths a b`` arrives as a list while
    the colon-separated form and the env default arrive as one string. Both go
    through ``_split_path_list``. Measured 2026-12-13: ``--paths f1 f2`` ran ONE
    file, because argparse took ``f1`` as the single value and ``f2`` became a
    positional root that then replaced ``--paths`` wholesale — a green gate that
    had silently skipped half of what the caller named.
    """
    items = [raw] if isinstance(raw, str) else list(raw)
    out: list[str] = []
    for item in items:
        out.extend(_split_path_list(item))
    return out


def _split_path_list(raw: str) -> list[str]:
    """Split a colon-separated path list without breaking Windows drive letters.

    ``C:\\foo`` splits into ``C`` and ``\\foo`` on the ``:`` separator, and
    ``Path("C")`` is **not** absolute — so a naive split resolved a Windows
    absolute path to ``repo_root / "C"``. That was fixed for ``--files`` on
    2026-10-16 but the identical split stayed live on ``--paths``; measured
    2026-10-25 the runner announced ``Discovered 1 test files under ['C',
    'C:\\Users\\...']``. Fixing one call site and not its sibling is how the
    same bug keeps coming back, so both now go through this one function.

    A lone drive letter is reattached to the fragment that follows it; every
    other ``:`` remains a separator.
    """
    parts = [p.strip() for p in raw.split(":")]
    out: list[str] = []
    i = 0
    while i < len(parts):
        f = parts[i]
        if not f:
            i += 1
            continue
        if (
            len(f) == 1
            and f.isalpha()
            and i + 1 < len(parts)
            and parts[i + 1].lstrip().startswith("\\")
        ):
            out.append(f + ":" + parts[i + 1].strip())
            i += 2
        else:
            out.append(f)
            i += 1
    return out

# Per-file wall-clock cap. Override
# via --file-timeout or OPENAMER_TEST_FILE_TIMEOUT.
#
# Set to 300s (5 min) deliberately generous: the per-test subprocess
# isolation plugin spawns a fresh Python process per test, so a
# large-collection file pays N × (interpreter startup + import) of
# overhead before any test logic runs — and that overhead dilates under
# load on shared CI runners, producing false "no tests ran" timeouts on
# files that finish in ~100s on a quiet box. The Docker build matrix jobs
# take 7-10 min anyway, so this headroom costs nothing on total CI wall
# time while keeping a genuinely hung file bounded.


# Measured 2026-10-31 on the reference Windows host: the canonical suite's slowest
# files (tests/openamer_cli/test_doctor.py 291 s, test_cmd_update.py 148 s after its
# WSL-only cases were skipped) sit right at the old 300 s edge, and seven files were
# reported as "no verdict" — not failures, just slower than the cap. A cap that
# reports healthy files as unmeasured is worse than a generous one: the verdict is
# what the nightly watchdog acts on.
_DEFAULT_FILE_TIMEOUT_SECONDS = 600.0

# One-shot retry of failing test FILES. A file that exits non-zero is re-run
# once in a fresh subprocess; if the re-run passes, the file counts as passed
# but is loudly reported as FLAKY so it gets fixed rather than hidden.
# Deterministic failures fail both attempts — a real regression can never be
# laundered into green by this (it would have to flake in our favor twice in
# a row on the same runner, which is exactly the definition of a flake).
# Set to 0 to disable (env: OPENAMER_TEST_FILE_RETRIES).
_DEFAULT_FILE_RETRIES = 1

# Exit code the runner uses for "killed by the per-file timeout".
# A timeout is deterministic (the file hangs), not a flake, so it must
# never be retried -- see _run_one_file.
_TIMEOUT_RC = 124

# Duration cache: maps relative file paths to last-observed subprocess
# wall-clock seconds. Used by ``--slice`` to distribute files across
# CI jobs by estimated total time, so no one job gets all the slow files.
_DURATIONS_FILE = "test_durations.json"


def _approximately_count_tests(
    files: List[Path], repo_root: Path
) -> dict[Path, int]:
    """
    Make a decent estimate at individual tests per file.
    Running ``pytest --co -q`` is WAY too slow because it actually imports everything.

    Returns a mapping ``{file_path: test_count}``. Files with zero
    collected tests are omitted from the dict (not an error — e.g. the
    file only defines fixtures / conftest helpers).

    """

    results = {}

    for path in files:
        # A discovered file can vanish between discovery and counting (a retry
        # rewrites the temp dir), and on Windows a relative path with backslashes
        # resolves against cwd, not the repo root -- measured 2026-10-16:
        # ``openamer-agent\C`` was opened and raised FileNotFoundError. Skip
        # silently; a missing file is not a test failure, it is a discovery race.
        if not path.exists():
            continue
        try:
            contents = path.read_text(encoding="utf-8")
        except OSError:
            continue
        results[path] = contents.count("def test_")

    return results


def _discover_files(roots: List[Path]) -> List[Path]:
    """Return every ``test_*.py`` under the given roots (sorted).

    Roots may be directories (recursed for ``test_*.py``) or explicit
    ``.py`` files (included as-is, even if they don't match the
    ``test_*`` prefix — caller knows what they want).

    Exclude any file whose path contains a component in ``_SKIP_PARTS``,
    UNLESS the user explicitly named it as a root (in which case the
    user's intent overrides the skip filter). This makes
    ``scripts/run_tests.sh tests/docker/`` work locally the same way
    ``pytest tests/docker/`` does — the CI-level skip exists to keep
    the sharded matrix from blowing up, not to block targeted runs.
    """
    seen: set[Path] = set()
    out: List[Path] = []
    for root in roots:
        if not root.exists():
            continue
        if root.is_file():
            # Explicit file: include it as-is, skip the _SKIP_PARTS filter
            # since the user named it directly.
            real = root.resolve()
            if real not in seen:
                seen.add(real)
                out.append(root)
            continue
        # If the explicit root itself sits inside a skipped dir (e.g.
        # the user said ``tests/docker``), the user has overridden the
        # skip for that subtree. Compute the set of skip-parts the user
        # opted into, and only filter files whose path crosses a
        # skip-part *outside* that opt-in.
        root_skip_overrides = {
            part for part in root.parts if part in _SKIP_PARTS
        }
        effective_skips = _SKIP_PARTS - root_skip_overrides
        for path in root.rglob("test_*.py"):
            if any(part in effective_skips for part in path.parts):
                continue
            real = path.resolve()
            if real in seen:
                continue
            seen.add(real)
            out.append(path)
    return sorted(out)


def _kill_tree(proc: "subprocess.Popen", pgid: int | None = None) -> None:
    """Kill the pytest subprocess and every descendant it spawned.

    A test run can spin up uvicorn servers, async runtimes, or other
    long-running grandchildren that survive the pytest subprocess exit
    if we don't kill the whole tree. ``subprocess.Popen.kill()`` only
    targets the immediate child; grandchildren reparent to PID 1
    (Linux) / get adopted by services.exe (Windows) and leak.

    POSIX: the caller must pass ``pgid`` — the process group id captured
    immediately after Popen (via ``os.getpgid(proc.pid)``). We can't
    look it up here in the happy path because by the time we get
    called the leader process has already been reaped and its pid is
    gone from the kernel's process table, even though descendants in
    the group are still alive. SIGKILL'ing the captured pgid takes out
    everything in that group atomically.

    Windows: ``taskkill /F /T /PID`` walks the recorded ppid chain and
    terminates the whole tree, even when the root has already exited.

    Why not psutil: psutil walks the parent-child tree, but in the
    happy path the root has already been reaped so ``psutil.Process(pid)``
    can't find it; grandchildren reparented to PID 1 are also
    unreachable by tree walk at that point. The platform-native
    primitives (process groups / taskkill) handle both cases correctly
    without an extra abstraction layer.
    """
    if proc.pid is None:
        return

    if sys.platform == "win32":
        # `taskkill` needs SystemDrive in the environment: without it, it
        # HANGS instead of failing (it cannot build the job object path).
        # The canonical runner starts pytest under `env -i`, which drops
        # SystemDrive, so every timeout used to burn the full taskkill
        # timeout before the kill even started. Inject it here so the kill
        # path is self-sufficient and does not depend on how the runner
        # was invoked. Measured: 5/5 hangs without it, 0/5 with it.
        kill_env = dict(os.environ)
        if not kill_env.get("SystemDrive") and not kill_env.get("SYSTEMDRIVE"):
            root = kill_env.get("SystemRoot") or kill_env.get("SYSTEMROOT")
            if root and ":" in root:
                kill_env["SystemDrive"] = root.split(":", 1)[0] + ":"

        try:
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=10,
                env=kill_env,
            )  # windows-footgun: ok
        except (subprocess.TimeoutExpired, FileNotFoundError, OSError):
            pass
    else:
        # POSIX: kill the captured pgid. Local-import signal so the
        # SIGKILL attribute is never referenced on Windows.
        if pgid is not None:
            try:
                import signal as _signal
                os.killpg(pgid, _signal.SIGKILL)  # windows-footgun: ok
            except (ProcessLookupError, PermissionError, OSError):
                pass

    # Belt-and-suspenders: ensure subprocess.communicate() sees the exit.
    try:
        proc.kill()
    except (ProcessLookupError, OSError):
        pass


def _run_one_file_inner(
    file: Path,
    pytest_args: List[str],
    repo_root: Path,
    file_timeout: float,
    retries: int = 0,
) -> Tuple[Path, int, str, dict[str, int], float]:
    """Run ``python -m pytest <file> <pytest_args>`` in a fresh subprocess.

    Returns (file, returncode, captured_combined_output, summary_counts, subprocess_wall_seconds).

    ``retries`` > 0 enables the one-shot flake retry: a non-zero exit is
    re-run in a fresh subprocess; if the re-run passes, the file counts as
    passed but the output is prefixed with a FLAKY banner and the file/output
    are recorded in ``_FLAKY_RESULTS`` so the summary can call it out. A
    deterministic failure fails every attempt, so real regressions cannot
    be laundered green.

    ``summary_counts`` is the result of ``_parse_pytest_summary(output)`` —

    pytest exit codes (https://docs.pytest.org/en/stable/reference/exit-codes.html):
        0 = all tests passed
        1 = some tests failed
        2 = test execution interrupted
        3 = internal error
        4 = pytest CLI usage error
        5 = no tests collected

    We treat exit 5 as a pass: it just means every test in the file was
    skipped or filtered by a marker (e.g. ``-m 'not integration'`` skips
    files where every test is marked integration). That's intentional and
    not a failure mode.

    On per-file timeout (``file_timeout`` seconds) or any other exception
    during ``communicate()``, we kill the whole process group / process
    tree so grandchildren (uvicorn servers, async runtimes, etc.) do not
    orphan onto PID 1. This outer timeout exists only to
    bound a pathologically slow or hung file as a whole.
    """
    file, rc, output, summary, subproc_wall = _run_one_file_once(
        file, pytest_args, repo_root, file_timeout
    )
    attempt = 0
    # A per-file timeout (exit code 124) is NOT a flaky test: the file
    # hangs deterministically. Retrying it costs another full
    # file_timeout (900s in CI) and buries the hang under a second
    # timeout, so the slice sat at exactly 30 minutes until the
    # job-level timeout killed it, with the offending file never named.
    # Report it as a failure right away.
    while rc != 0 and rc != _TIMEOUT_RC and attempt < retries:
        attempt += 1
        first_output = output
        file, rc, output, summary, subproc_wall2 = _run_one_file_once(
            file, pytest_args, repo_root, file_timeout
        )
        subproc_wall += subproc_wall2
        if rc == 0:
            output = (
                f"⚠ FLAKY: failed on attempt 1, passed on retry "
                f"(attempt {attempt + 1}). Fix the flake — do not ignore this.\n"
                f"--- first-attempt output ---\n{first_output}\n"
                f"--- retry output ---\n{output}"
            )
            with _flaky_lock:
                _FLAKY_RESULTS.append((file, output))
    return file, rc, output, summary, subproc_wall


def _run_one_file(
    file: Path,
    pytest_args: List[str],
    repo_root: Path,
    file_timeout: float,
    retries: int = 0,
) -> Tuple[Path, int, str, dict[str, int], float]:
    """Announce the file, then run it (see ``_run_one_file_inner``).

    The announcement is not decoration: the runner otherwise prints only
    completed files, so a killed slice ends on the previous file's success line
    and the file that was actually running is invisible. With this marker plus
    the SIGTERM dump, a killed slice names its own culprit.
    """
    display = _format_file(file, repo_root)
    _note_file_started(display)
    try:
        return _run_one_file_inner(file, pytest_args, repo_root, file_timeout, retries)
    finally:
        _note_file_finished(display)


# Files that failed once and passed on retry, with both attempts' output.
# Keeping the traceback is load-bearing: a self-healed flake without its
# failing assertion is only a filename, which forces another expensive full
# run to rediscover the race.
_FLAKY_RESULTS: List[Tuple[Path, str]] = []
_flaky_lock = threading.Lock()

# Files currently inside a worker, as {display_path: monotonic start}.
#
# The runner prints a line only when a file *finishes*, so a killed run ends on
# the previous file's success line and the file that was actually running is
# invisible. On fix/ci-red-main-266 two slices were killed that way and the log
# gave no way to name the culprit. A start marker plus the signal dump below
# make every future kill self-explaining.
_IN_FLIGHT: Dict[str, float] = {}
_in_flight_lock = threading.Lock()


def _worker_index() -> int:
    """Index of the current ThreadPoolExecutor worker, or -1 outside the pool."""
    match = re.search(r"_(\d+)$", threading.current_thread().name)
    return int(match.group(1)) if match else -1


def _heartbeat_interval() -> float:
    """Seconds between "still running" lines while a file is in flight.

    Must stay well below the nightly watchdog's stall window (900 s, see
    ``test-suite-watchdog.py``) so a merely slow file can never look like a dead
    runner. 60 s yields 15 heartbeats inside that window.
    """
    try:
        val = float(os.environ.get("OPENAMER_TEST_HEARTBEAT_S", "") or 60)
    except ValueError:
        return 60.0
    return val if val > 0 else 60.0


def _note_file_started(display: str) -> None:
    with _in_flight_lock:
        _IN_FLIGHT[display] = time.monotonic()
    print(f"▶ w{_worker_index()} {display}", flush=True)


def _note_file_finished(display: str) -> None:
    with _in_flight_lock:
        _IN_FLIGHT.pop(display, None)


def _format_in_flight(now: float | None = None) -> List[str]:
    """One line per in-flight file, longest-running first."""
    stamp = time.monotonic() if now is None else now
    with _in_flight_lock:
        items = sorted(_IN_FLIGHT.items(), key=lambda kv: kv[1])
    return [f"  {path} — running {stamp - began:.0f}s" for path, began in items]


def _install_kill_dump() -> None:
    """On SIGTERM/SIGINT, name the files that were still running.

    A CI runner being shut down sends SIGTERM; without this the process dies
    silently and the last log line belongs to a file that *finished*.
    """

    def _dump(signum: int, _frame: object) -> None:
        lines = _format_in_flight()
        print(
            f"\n=== ✗ signal {signum}: {len(lines)} file(s) were still running ===",
            flush=True,
        )
        for line in lines:
            print(line, flush=True)
        print("  Look at these first — the run was killed while they were open.", flush=True)
        signal.signal(signum, signal.SIG_DFL)
        os.kill(os.getpid(), signum)

    for name in ("SIGTERM", "SIGINT", "SIGHUP"):
        sig = getattr(signal, name, None)
        if sig is None:
            continue
        try:
            signal.signal(sig, _dump)
        except (ValueError, OSError):  # not the main thread, or unsupported
            pass


def _run_one_file_once(
    file: Path,
    pytest_args: List[str],
    repo_root: Path,
    file_timeout: float,
) -> Tuple[Path, int, str, dict[str, int], float]:
    """Single attempt of a per-file pytest subprocess (see _run_one_file)."""
    cmd = [sys.executable, "-m", "pytest", str(file), *pytest_args]
    
    subproc_start = time.monotonic()
    # launch the pytest process
    #
    # stdin=DEVNULL is load-bearing on Windows, not hygiene. The watchdog is
    # launched headless (cron / gateway) with no usable stdin, so the inherited
    # STD_INPUT_HANDLE is invalid. Without an explicit stdin, CPython's
    # subprocess._get_handles tries to make that invalid handle inheritable,
    # prints "warning: Making stdin inheritable failed", and hands it to
    # CreateProcess anyway — every child then dies with
    # OSError(9, 'Das Handle ist ungültig', None, 6) (WinError 6,
    # ERROR_INVALID_HANDLE) before pytest is ever reached. Measured
    # 2026-11-30: 2629/2629 files "could not start", the run reported
    # "NO TESTS RAN" and the serial retry failed the same way, so the nightly
    # watchdog was blind — it could not distinguish a broken suite from a
    # broken launcher. pytest never reads stdin (and `-p no:cacheprovider`-style
    # capture writes to NUL anyway), so DEVNULL is the correct child stdin.
    proc = subprocess.Popen(
        cmd,
        cwd=repo_root,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True, encoding="utf-8", errors="replace",
        env=os.environ,
        # POSIX: place the child at the head of its own process group so
        # _kill_tree can SIGKILL the group atomically.
        # Windows: this maps to CREATE_NEW_PROCESS_GROUP in CPython 3.12+;
        # _kill_tree handles the Windows path via taskkill /F /T.
        start_new_session=True,
    )

    # Capture the pgid NOW, before the leader can exit and be reaped. Once
    # the leader is reaped, os.getpgid(proc.pid) raises ProcessLookupError
    # even though grandchildren in that group are still alive — defeating
    # the whole cleanup. None on Windows where the pgid concept doesn't apply.
    pgid: int | None = None
    if sys.platform != "win32":
        try:
            pgid = os.getpgid(proc.pid)
        except (ProcessLookupError, PermissionError):
            pgid = None

    try:
        # Heartbeat while the file runs. communicate() blocks until the child
        # exits, so a file that takes many minutes prints NOTHING between its
        # start marker and its finish line. The nightly watchdog treats "no new
        # output for 900 s" as a hang, and LPT scheduling puts the four
        # longest-cached files on all four workers at once -- measured
        # 2026-12-13: the log went silent for exactly the stall window and the
        # watchdog killed a healthy suite at 1174 s (exit 124). A periodic line
        # lets the watchdog tell a slow file from a dead runner.
        display = _format_file(file, repo_root)
        heartbeat_s = _heartbeat_interval()
        deadline = subproc_start + file_timeout
        timed_out = False
        while True:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                timed_out = True
                break
            try:
                output, _ = proc.communicate(timeout=min(heartbeat_s, remaining))
                rc = proc.returncode
                break
            except subprocess.TimeoutExpired:
                print(
                    f"  · w{_worker_index()} {display} — running "
                    f"{time.monotonic() - subproc_start:.0f}s",
                    flush=True,
                )
                continue
        if timed_out:
            _kill_tree(proc, pgid=pgid)
            try:
                output, _ = proc.communicate(timeout=10)
            except subprocess.TimeoutExpired:
                output = "(file timeout exceeded; output unavailable)"
            rc = 124  # de facto convention for "killed by timeout".
            output = (
                f"({file_timeout:.0f}s exceeded; "
                f"process tree SIGKILL'd)\n{output}"
            )
        else:
            # Happy path: pytest exited on its own. Kill the group anyway in
            # case it left grandchildren behind; already-dead is a no-op.
            _kill_tree(proc, pgid=pgid)

            output +=  "\n"
    except BaseException:
        # KeyboardInterrupt / runner crash — make sure no zombie
        # grandchildren outlive us.
        _kill_tree(proc, pgid=pgid)
        raise

    if rc == 5:
        # No tests collected in THIS file — legitimate per-file: a
        # platform-gated or fully-marker-filtered file (e.g. a win32-only
        # suite on Linux) collects nothing and must not fail the suite.
        # Tolerated here; the RUN-level guard in main() still fails when
        # NOTHING was collected across every file, so a broken invocation
        # (venv without pytest, -k that matches nothing) can't report green.
        rc = 0
    summary = _parse_pytest_summary(output)
    subproc_wall = time.monotonic() - subproc_start
    return file, rc, output, summary, subproc_wall


def _parse_pytest_summary(output: str) -> dict[str, int]:
    """Extract per-file test pass/fail/skip counts from pytest output.

    pytest prints a summary line like ``12 passed, 3 skipped, 1 failed in 2.1s``
    as the last non-empty line before the short test summary.  We scrape that
    line for the individual counts so the progress display can show test-level
    granularity instead of just file-level pass/fail.

    Returns a dict with keys ``passed``, ``failed``, ``skipped``, ``errors``,
    ``xfailed``, ``xpassed`` (only keys found in the output are present).
    """
    import re

    result: dict[str, int] = {}
    # Walk backwards from the end — the summary line is always near the tail.
    for line in reversed(output.splitlines()):
        line = line.strip()
        if not line:
            continue
        # Match "N passed", "N failed", "N skipped", "N errors", "N xfailed", "N xpassed"
        for m in re.finditer(r"(\d+)\s+(passed|failed|skipped|errors|xfailed|xpassed)", line):
            result[m.group(2)] = int(m.group(1))
        # Also match "N error" (singular — pytest uses this sometimes).
        for m in re.finditer(r"(\d+)\s+error\b", line):
            result.setdefault("errors", result.get("errors", 0) + int(m.group(1)))
        if result:
            # Found the counts line — done.
            break
        # Stop at the short test summary header (if any) — everything above
        # that is individual failure details, not the counts line.
        if line.startswith("FAILED") or line.startswith("SHORT TEST SUMMARY"):
            break
    return result


def _format_file(file: Path, repo_root: Path) -> str:
    """Render a test-file path for display: strip the repo-root prefix
    when possible so output reads ``tests/acp/test_auth.py`` instead of
    ``/home/runner/work/openamer-agent/openamer-agent/tests/acp/test_auth.py``.

    Falls back to the absolute path for anything outside the repo root.
    """
    try:
        return str(file.resolve().relative_to(repo_root.resolve()))
    except ValueError:
        return str(file)


def _print_progress(
    tests_done: int,
    approx_total_tests: int,
    file: Path,
    rc: int,
    dur: float,
    repo_root: Path,
    tests_passed: int,
    tests_failed: int,
    test_counts: dict[Path, int],
    file_summary: dict[str, int] | None = None,
    subproc_wall: float | None = None,
) -> None:
    """Single-line live progress.

    When ``file_summary`` is provided (parsed from pytest output), the
    per-file parenthetical shows individual test pass/fail counts instead
    of just the total test count.

    ``subproc_wall`` is the actual subprocess wall-clock time (excluding
    queue-wait). When available, the display shows both the subprocess
    time and the queue-inclusive elapsed time.
    """
    status = "✓" if rc == 0 else "✗"
    pct = min((tests_done / approx_total_tests * 100), 100) if approx_total_tests else 0
    # Digit width for left-side counter padding (derived from total file count).
    fw = len(str(tests_passed + tests_failed))
    # Build per-file test count string.
    if file_summary:
        parts = []
        p = file_summary.get("passed", 0)
        f = file_summary.get("failed", 0)
        s = file_summary.get("skipped", 0)
        e = file_summary.get("errors", 0)
        if p:
            parts.append(f"{p}✓")
        if f:
            parts.append(f"{f}✗")
        if s:
            parts.append(f"{s}s")
        if e:
            parts.append(f"{e}e")
        # xfailed/xpassed are rare; include if present.
        xf = file_summary.get("xfailed", 0)
        xp = file_summary.get("xpassed", 0)
        if xf:
            parts.append(f"{xf}xf")
        if xp:
            parts.append(f"{xp}xp")
        test_str = " ".join(parts) + ", " if parts else ""
    else:
        n_tests = test_counts.get(file, 0)
        test_str = f"{n_tests} tests, " if n_tests else ""
    # Show subprocess time when available; fall back to queue-inclusive dur.
    if subproc_wall is not None:
        time_str = f"{subproc_wall:.1f}s"
    else:
        time_str = f"{dur:.1f}s"
    # Worker identity. ThreadPoolExecutor names its threads
    # "ThreadPoolExecutor-<pool>_<n>", so the trailing number is the worker slot.
    # Without it a load-dependent verdict cannot be bisected: "green alone, red in
    # the suite" is only diagnosable if the log shows which batch (and in which
    # order) a worker ran (measured 2026-10-25).
    _thread_name = threading.current_thread().name
    _worker = _thread_name.rsplit("_", 1)[-1] if "_" in _thread_name else "-"
    msg = (
        f"[{pct:5.1f}% | {tests_done:>5}/~{approx_total_tests}"
        f" | ✓{tests_passed:>{fw}} | ✗{tests_failed:>{fw}}] "
        f"w{_worker} {status} {_format_file(file, repo_root)} ({test_str}{time_str})"
    )
    # Truncate to terminal width if available (no clobbering ANSI lines).
    try:
        cols = os.get_terminal_size().columns
        if len(msg) > cols:
            msg = msg[: cols - 1] + "…"
    except OSError:
        pass
    print(msg, flush=True)


def _print_inline_failure(
    file: Path, output: str, repo_root: Path, pytest_passthrough: List[str]
) -> None:
    """Print a compact failure summary immediately when a file fails.

    Shows the tail of the pytest output (the failure section with stack
    traces) and a ready-to-run repro command, so the developer doesn't
    have to wait for the full run to finish before seeing what broke.
    """
    rel = _format_file(file, repo_root)
    # Build a repro command the developer can copy-paste.
    passthrough_str = " ".join(pytest_passthrough) if pytest_passthrough else ""
    repro = f"python -m pytest {rel}"
    if passthrough_str:
        repro += f" {passthrough_str}"

    # Grab just the failure lines (last ~30 lines of pytest output —
    # typically the FAILED summary + short test info).
    lines = output.rstrip().splitlines()
    tail = "\n".join(lines[-30:])

    print(flush=True)
    print(f"  ╔╍ Failed: {rel} ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍", flush=True)
    for line in tail.splitlines():
        print(f"  ║ {line}", flush=True)
    print("  ║", flush=True)
    print(f"  ║  Repro: {repro}", flush=True)
    print("  ╚╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍", flush=True)
    print(flush=True)


def _load_durations(repo_root: Path) -> dict[str, float]:
    """Read the duration cache from the repo root.

    Returns a dict mapping relative file paths (e.g.
    ``tests/tools/test_code_execution.py``) to wall-clock seconds from
    the last run. Missing or corrupt file → empty dict (safe fallback).
    """
    path = repo_root / _DURATIONS_FILE
    if not path.is_file():
        return {}
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as e:
        print("[ERROR] Failed to load json durations file! {e}")
        return {}
    if not isinstance(raw, dict):
        return {}
    return {
        k: float(v)
        for k, v in raw.items()
        if isinstance(k, str) and isinstance(v, (int, float)) and v >= 0
        and _cache_key_is_local(k, repo_root)
    }


def _cache_key_is_local(key: str, repo_root: Path) -> bool:
    """True when a duration-cache key names a real file inside this checkout.

    Nested runs pollute the cache: ``tests/test_run_tests_parallel.py`` launches
    this runner against a ``tmp_path`` probe, and ``_format_file`` falls back to
    the absolute path for anything outside the repo root, so those temp paths
    were merged straight into ``test_durations.json``. Measured 2026-12-13:
    3723 entries for 879 real files, 1044 of them foreign, worth 12.5 h of
    phantom duration -- which drove the LPT slice estimate to 16 h and the
    nightly watchdog into a stall kill. A key is kept only when it is relative
    and resolves to an existing file under the repo root.
    """
    if not key or Path(key).is_absolute():
        return False
    if key[0] in ("/", "\\") or re.match(r"^[A-Za-z]:", key):
        return False
    try:
        (repo_root / key).resolve().relative_to(repo_root.resolve())
    except ValueError:
        return False
    return (repo_root / key).is_file()


def _save_durations(
    file_times: List[Tuple[Path, float]],
    repo_root: Path,
) -> None:
    """Write the duration cache so future ``--slice`` runs can use it.

    Merges with any existing cache so entries from files not in the
    current run (e.g. from a different slice) are preserved. Keys are
    repo-relative paths so the cache is portable across checkouts
    and CI runners.
    """
    data: dict[str, float] = _load_durations(repo_root)
    for f, t in file_times:
        key = _format_file(f, repo_root)
        # Never merge a path from outside this checkout: a nested run reports
        # its tmp_path probes here and those keys are worthless (and, before
        # this guard, unbounded -- see _cache_key_is_local).
        if not _cache_key_is_local(key, repo_root):
            continue
        data[key] = round(t, 3)
    path = repo_root / _DURATIONS_FILE
    path.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def _compute_lpt_slices(
    files: List[Path],
    slice_count: int,
    durations: dict[str, float],
    repo_root: Path,
) -> List[List[Path]]:
    """Distribute files across N slices using LPT (Longest Processing Time first).

    Sorts files by estimated duration descending, then greedily assigns each
    file to the slice with the smallest accumulated time so far. This
    minimizes the makespan (max slice duration) and keeps CI jobs balanced.

    Files with no cached duration get a default estimate of 2.0s (roughly
    the P50 from profiling). This means first-time runs (no cache) still
    get reasonable distribution, and new files don't all land in one slice.

    Returns a list of N file-lists, one per slice (0-indexed).
    """
    if slice_count < 2:
        return [files]

    default_dur = 2.0
    file_durs: List[Tuple[Path, float]] = []
    for f in files:
        rel = _format_file(f, repo_root)
        dur = durations.get(rel, default_dur)
        file_durs.append((f, dur))

    # Sort longest first (LPT).
    file_durs.sort(key=lambda x: x[1], reverse=True)

    # Greedy assignment: for each file, add it to the slice with the
    # smallest current total.
    bucket_files: List[List[Path]] = [[] for _ in range(slice_count)]
    bucket_totals: List[float] = [0.0] * slice_count

    for f, dur in file_durs:
        min_idx = min(range(slice_count), key=lambda i: bucket_totals[i])
        bucket_files[min_idx].append(f)
        bucket_totals[min_idx] += dur

    return bucket_files


def _slice_files(
    files: List[Path],
    slice_index: int,
    slice_count: int,
    durations: dict[str, float],
    repo_root: Path,
) -> List[Path]:
    """Return the subset of *files* belonging to slice *slice_index*.

    Uses :func:`_compute_lpt_slices` for LPT distribution.

    ``slice_index`` is 1-indexed (1..slice_count) for ergonomics —
    ``--slice 1/4`` reads more naturally than ``--slice 0/4``.
    """
    if slice_count < 2:
        return files
    if not (1 <= slice_index <= slice_count):
        print(
            f"error: --slice index must be 1..{slice_count}, got {slice_index}",
            file=sys.stderr,
        )
        sys.exit(2)

    bucket_files = _compute_lpt_slices(files, slice_count, durations, repo_root)

    target = bucket_files[slice_index - 1]
    target_dur = sum(
        durations.get(_format_file(f, repo_root), 2.0) for f in target
    )
    total_dur = sum(
        durations.get(_format_file(f, repo_root), 2.0)
        for bucket in bucket_files
        for f in bucket
    )
    print(
        f"Slice {slice_index}/{slice_count}: {len(target)} files "
        f"(~{target_dur:.0f}s estimated of {total_dur:.0f}s total)",
        flush=True,
    )

    return target


def main() -> int:
    # On Windows the default stdout/stderr codec is cp1252, which cannot
    # encode Unicode glyphs (e.g. ✓) emitted in per-file progress/failure
    # output — printing one crashed the runner with UnicodeEncodeError
    # even though the tests had passed. Force UTF-8 with lossless fallback.
    for _stream in (sys.stdout, sys.stderr):
        try:
            _stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass  # stream not reconfigurable (e.g. already text-wrapped)

    # Name the in-flight files if the runner is killed mid-slice (SIGTERM from a
    # shutting-down CI runner, SIGINT from a terminal). Without it the last log
    # line belongs to a file that *finished*.
    _install_kill_dump()

    # Batch work must not starve the desktop it runs on: drop to below-normal
    # before the first child is spawned, so the whole tree inherits it.
    _priority_note = _lower_own_priority()

    parser = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument(
        "-j",
        "--jobs",
        type=int,
        default=_env_or_default_worker_count(),
        help=(
            "Parallel worker count (default: $OPENAMER_TEST_WORKERS, else "
            "min(cpu_count*2, free-RAM budget) — see _default_worker_count)"
        ),
    )
    parser.add_argument(
        "--paths",
        nargs="+",
        metavar="PATH",
        default=[os.environ.get("OPENAMER_TEST_PATHS", ":".join(_DEFAULT_ROOTS))],
        help=(
            "Discovery roots: one or more, space-separated or as a single "
            "colon-separated string (default: 'tests')"
        ),
    )
    parser.add_argument(
        "--include-integration",
        action="store_true",
        help="Don't skip integration/ e2e/ during discovery",
    )
    parser.add_argument(
        "--file-timeout",
        type=float,
        default=float(
            os.environ.get("OPENAMER_TEST_FILE_TIMEOUT", _DEFAULT_FILE_TIMEOUT_SECONDS)
        ),
        help=(
            "Per-file wall-clock cap in seconds. On timeout, the pytest "
            "subprocess and its full process tree are SIGKILL'd. "
            f"Default: {_DEFAULT_FILE_TIMEOUT_SECONDS}s ({round(_DEFAULT_FILE_TIMEOUT_SECONDS/60)} min), env: OPENAMER_TEST_FILE_TIMEOUT."
        ),
    )
    parser.add_argument(
        "--file-retries",
        type=int,
        default=int(
            os.environ.get("OPENAMER_TEST_FILE_RETRIES", _DEFAULT_FILE_RETRIES)
        ),
        help=(
            "Re-run a failing test FILE this many times in a fresh subprocess "
            "before declaring it failed. A pass-on-retry counts as passed but "
            "is reported as FLAKY in the summary. 0 disables. "
            f"Default: {_DEFAULT_FILE_RETRIES}, env: OPENAMER_TEST_FILE_RETRIES."
        ),
    )
    parser.add_argument(
        "--slice",
        metavar="I/N",
        help=(
            "Run only slice I of N (e.g. --slice 1/4). "
            "Files are distributed across slices using cached durations "
            "so each slice takes roughly equal wall time. "
            "Without a duration cache, files are distributed by count. "
            "Env: OPENAMER_TEST_SLICE (format: I/N)."
        ),
    )
    parser.add_argument(
        "--generate-slices",
        metavar="N",
        type=int,
        help=(
            "Discover test files, distribute them across N slices using "
            "LPT on cached durations, and print a JSON matrix to stdout "
            "then exit (no tests run). The JSON has the shape "
            "'{\"slices\": [{\"index\": 1, \"files\": [\"tests/foo.py\", ...]}, ...]}' "
            "so the CI generate job can feed it directly into a matrix."
        ),
    )
    parser.add_argument(
        "--files",
        metavar="LIST",
        help=(
            "Explicit colon-separated list of test files to run. Bypasses "
            "discovery entirely — used by CI matrix jobs that receive their "
            "file list from the generate job."
        ),
    )
    parser.add_argument(
        "paths_positional",
        nargs="*",
        metavar="PATH",
        help=(
            "Restrict discovery to these paths (directories or .py files). "
            "Mutually exclusive with --paths. Anything after a literal '--' "
            "separator is passed through to each per-file pytest invocation."
        ),
    )
    # Split argv into "our flags + positional paths" vs "pytest passthrough".
    #
    # Two ways to pass args through to the per-file pytest invocation:
    #   1. Explicit ``--`` separator: everything after it goes to pytest.
    #   2. Bare pytest flags anywhere before ``--``: any token starting with
    #      ``-`` that isn't one of OUR options is routed to pytest, so a bare
    #      ``-q`` / ``-v`` / ``-x`` / ``--tb=long`` / ``-k expr`` "just works"
    #      without the developer remembering the ``--``. This matches the
    #      docstring's promise and pytest muscle-memory.
    #
    # The subtlety bare-flag routing must handle: value-taking pytest flags
    # given in space-separated form (``-k expr``, ``-m mark``, ``-p plugin``,
    # ``-o name=val``). Naively, ``expr`` would look like a positional path and
    # clobber discovery. We peel the following token along with such flags so
    # it never reaches our positional ``paths``. ``=``-joined forms
    # (``-k=expr``, ``--tb=long``) are self-contained and need no lookahead.
    OUR_FLAGS = {
        "-j", "--jobs", "--paths", "--include-integration",
        "--file-timeout", "--file-retries", "--slice", "--generate-slices", "--files",
    }
    # pytest short flags that consume the NEXT token as their value.
    PYTEST_VALUE_FLAGS = {"-k", "-m", "-p", "-o", "-c", "-r", "-W"}

    def _is_our_flag(tok: str) -> bool:
        # Match exact (``-j``, ``--paths``), ``=``-joined (``--paths=x``),
        # and attached short-value (``-j4``) forms of our own options.
        if tok in OUR_FLAGS:
            return True
        head = tok.split("=", 1)[0]
        if head in OUR_FLAGS:
            return True
        # Attached short value, e.g. ``-j4`` → ``-j``.
        if len(tok) > 2 and tok[:2] in OUR_FLAGS and not tok[1] == "-":
            return True
        return False

    argv = sys.argv[1:]
    if "--" in argv:
        sep = argv.index("--")
        before, explicit_passthrough = argv[:sep], argv[sep + 1 :]
    else:
        before, explicit_passthrough = argv, []

    our_args: List[str] = []
    bare_passthrough: List[str] = []
    i = 0
    while i < len(before):
        tok = before[i]
        if tok.startswith("-") and not _is_our_flag(tok):
            bare_passthrough.append(tok)
            # Pull the value token for space-separated value flags.
            if tok in PYTEST_VALUE_FLAGS and i + 1 < len(before):
                bare_passthrough.append(before[i + 1])
                i += 2
                continue
        else:
            our_args.append(tok)
        i += 1

    args = parser.parse_args(our_args)

    # ── Node-id selectors → file + ``-k`` filter ────────────────────────────
    # This runner is FILE-granular: it spawns one ``pytest <file>`` per test
    # file. A pytest node id (``tests/foo.py::TestBar::test_baz``) is not an
    # existing path, so discovery silently dropped it and the run exited with
    # "No test files to run" — the selector looked accepted but nothing ran.
    # Translate instead: run the FILE and narrow with ``-k`` on the last
    # segment, which is what the caller meant.
    node_id_selectors: List[Tuple[str, str]] = []
    if args.paths_positional:
        translated: List[str] = []
        for raw in args.paths_positional:
            if "::" not in raw:
                translated.append(raw)
                continue
            file_part, _, selector = raw.partition("::")
            leaf = selector.rsplit("::", 1)[-1]
            # Strip a parametrized id (``test_x[case]``) down to the function
            # name; ``-k`` matches substrings, and brackets are -k syntax.
            leaf = leaf.split("[", 1)[0]
            node_id_selectors.append((raw, leaf))
            translated.append(file_part)
        if node_id_selectors:
            args.paths_positional = translated
            keys = [leaf for _, leaf in node_id_selectors]
            expr = " or ".join(dict.fromkeys(keys))
            for raw, leaf in node_id_selectors:
                print(
                    f"note: '{raw}' is a pytest node id; this runner is "
                    f"file-granular. Running the file with -k {leaf!r}.",
                    file=sys.stderr,
                )
            # Only inject -k when the caller didn't pass one themselves; their
            # explicit filter wins over our inferred one.
            if not any(
                t == "-k" or t.startswith("-k=") or (t.startswith("-k") and len(t) > 2)
                for t in bare_passthrough + explicit_passthrough
            ):
                bare_passthrough = bare_passthrough + ["-k", expr]

    # Bare flags run before any explicit ``--`` passthrough so ordering is
    # intuitive (``run_tests.sh tests/foo.py -q -- --tb=long`` → ``-q --tb=long``).
    pytest_passthrough = bare_passthrough + explicit_passthrough

    # Parse --slice (or OPENAMER_TEST_SLICE) early so we can exit on bad input
    # before doing any expensive discovery.
    slice_raw = args.slice or os.environ.get("OPENAMER_TEST_SLICE")
    slice_index: int | None = None
    slice_count: int = 1
    if slice_raw:
        try:
            idx_s, count_s = slice_raw.split("/", 1)
            slice_index = int(idx_s)
            slice_count = int(count_s)
        except (ValueError, AttributeError):
            print(f"error: --slice must be I/N (e.g. 1/4), got: {slice_raw!r}", file=sys.stderr)
            sys.exit(2)

    repo_root = Path(__file__).resolve().parent.parent

    # --files: explicit file list from the CI generate job — skip discovery.
    if args.files:
        # Split on ":" but keep absolute paths intact. On Windows an absolute
        # path is ``C:\...`` and the drive letter is a colon, so splitting naively
        # hands ``C`` and ``\Users\...`` to Path.join, which resolves to
        # ``repo_root / "C"`` -> ``.../openamer-agent/C``. Measured 2026-10-16:
        # that FileNotFoundError was the whole failure.
        files = []
        for f in _split_path_list(args.files):
            p = Path(f)
            files.append(p if p.is_absolute() else repo_root / f)
        roots = []
    else:
        # Resolve discovery roots: positional path args override --paths if any
        # were supplied, otherwise --paths (which itself defaults to 'tests').
        if args.paths_positional:
            roots = [repo_root / p for p in args.paths_positional]
        else:
            roots = [repo_root / p for p in _expand_path_args(args.paths)]

        if args.include_integration:
            # Caller takes responsibility — typically used via explicit -k filter.
            global _SKIP_PARTS  # noqa: PLW0603 — config knob
            _SKIP_PARTS = set()

        files = _discover_files(roots)

    if not files:
        print("No test files to run", file=sys.stderr)
        return 1

    # --generate-slices: compute LPT distribution and emit JSON, then exit.
    if args.generate_slices is not None:
        durations = _load_durations(repo_root)
        slices = _compute_lpt_slices(
            files, args.generate_slices, durations, repo_root
        )
        matrix = {
            "slice": [
                {
                    "index": i + 1,
                    "files": ":".join(_format_file(f, repo_root) for f in bucket),
                }
                for i, bucket in enumerate(slices)
            ]
        }
        # Print to stdout so the CI step can capture it with $().
        print(json.dumps(matrix))
        return 0

    # Count individual tests per file
    test_counts = _approximately_count_tests(files, repo_root)
    approx_total_tests = sum(test_counts.values())

    # Apply slicing if requested — distribute files across CI jobs by
    # estimated duration so no one job gets all the slow files.
    if slice_index is not None:
        durations = _load_durations(repo_root)
        files = _slice_files(files, slice_index, slice_count, durations, repo_root)
        # Recount after slicing.
        test_counts = {f: test_counts[f] for f in files if f in test_counts}
        approx_total_tests = sum(test_counts.values())

    if roots:
        roots_str = [str(r.relative_to(repo_root)) if r.is_relative_to(repo_root) else str(r) for r in roots]
        print(
            f"Discovered {len(files)} test files (~{approx_total_tests} tests) under "
            f"{roots_str}; running with -j {args.jobs} (priority: {_priority_note})",
            flush=True,
        )
    else:
        print(
            f"Running {len(files)} test files (~{approx_total_tests} tests) "
            f"with -j {args.jobs} (priority: {_priority_note})",
            flush=True,
        )

    # Capture and print on completion (out-of-order is fine — keeps the
    # terminal clean rather than interleaving N parallel pytest outputs).
    failures: List[Tuple[Path, str, Dict[str, int]]] = []
    # Files whose subprocess could not be *started* (spawn/resource error, not a
    # test outcome). Retried serially once the pool has drained — see the pass
    # after the ThreadPoolExecutor block.
    spawn_failed: List[Path] = []
    file_times: List[Tuple[Path, float]] = []  # (file, subprocess_wall) for distribution
    started = time.monotonic()
    files_done = 0
    tests_done = 0
    pass_count = 0
    fail_count = 0
    tests_passed = 0
    tests_failed = 0
    # Every collected outcome, not just pass/fail: a legitimately all-skipped
    # (platform-gated) file reports "2 skipped" and must NOT trip the
    # nothing-ran guard, whereas a file that died before collection reports
    # nothing at all and must.
    tests_collected = 0
    lock = threading.Lock()

    def _on_done(file: Path, started_at: float, fut: "Future[Tuple[Path, int, str, Dict[str, int], float]]") -> None:
        nonlocal files_done, tests_done, pass_count, fail_count, tests_passed, tests_failed
        nonlocal tests_collected
        n_tests = test_counts.get(file, 0)
        try:
            fpath, rc, output, summary, subproc_wall = fut.result()
        except Exception as exc:  # noqa: BLE001 — must always advance counter
            with lock:
                files_done += 1
                tests_done += n_tests
                fail_count += 1
                failures.append((file, f"runner crashed: {exc!r}", {}))
                # A failed *spawn* never ran the file, so counting it as a
                # verdict would invent a result. Remember it for the serial
                # second pass instead.
                if isinstance(exc, OSError):
                    spawn_failed.append(file)
                _print_progress(
                    tests_done, approx_total_tests, file, 1,
                    time.monotonic() - started_at,
                    repo_root, tests_passed, tests_failed,
                    test_counts,
                    subproc_wall=0.0,
                )
            return
        with lock:
            files_done += 1
            tests_done += n_tests
            # Accumulate test-level counts from parsed summary.
            tests_passed += summary.get("passed", 0)
            tests_failed += summary.get("failed", 0)
            tests_collected += sum(
                summary.get(k, 0)
                for k in ("passed", "failed", "skipped", "errors", "xfailed", "xpassed")
            )
            file_times.append((fpath, subproc_wall))
            if rc == 0:
                pass_count += 1
            else:
                fail_count += 1
                failures.append((fpath, output, summary))
            _print_progress(
                tests_done, approx_total_tests, fpath, rc,
                time.monotonic() - started_at,
                repo_root, tests_passed, tests_failed,
                test_counts,
                file_summary=summary,
                subproc_wall=subproc_wall,
            )
            if rc != 0:
                _print_inline_failure(fpath, output, repo_root, pytest_passthrough)

    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures: List[Future] = []
        for file in files:
            t0 = time.monotonic()
            fut = pool.submit(
                _run_one_file, file, pytest_passthrough, repo_root,
                args.file_timeout, args.file_retries,
            )
            fut.add_done_callback(lambda f, file=file, t0=t0: _on_done(file, t0, f))
            futures.append(fut)
        # Block until everything's done. ThreadPoolExecutor.__exit__ waits
        # for all submitted work, but doing it explicitly here makes the
        # control flow obvious.
        for fut in futures:
            fut.result() if fut.exception() is None else None

    # Serial second pass for files that could not be spawned while the pool was
    # full. Measured 2026-11-28 04:00: 16 gateway files died that way with
    # OSError 1455 and were reported as "no tests ran", which reads like 16
    # broken modules. Run one at a time, they pass — the box simply had no
    # commit headroom left with 16 workers in flight. Now that the pool has
    # drained, measure them for real instead of leaving a hole in the verdict.
    if spawn_failed:
        print(
            f"\n--- serial retry for {len(spawn_failed)} file(s) that could not be "
            f"started in parallel ---",
            flush=True,
        )
        for file in spawn_failed:
            display = _format_file(file, repo_root)
            try:
                fpath, rc, output, summary, subproc_wall = _run_one_file(
                    file, pytest_passthrough, repo_root,
                    args.file_timeout, args.file_retries,
                )
            except Exception as exc:  # noqa: BLE001 — still unstartable
                print(f"  {display}: still cannot start ({exc!r})", flush=True)
                continue
            # Drop the placeholder "runner crashed" entry: it was not a verdict.
            failures[:] = [f for f in failures if f[0] != file]
            tests_passed += summary.get("passed", 0)
            tests_failed += summary.get("failed", 0)
            tests_collected += sum(
                summary.get(k, 0)
                for k in ("passed", "failed", "skipped", "errors", "xfailed", "xpassed")
            )
            print(
                f"  {display}: rc={rc} "
                f"{summary.get('passed', 0)} passed, {summary.get('failed', 0)} failed "
                f"({subproc_wall:.1f}s, serial)",
                flush=True,
            )
            if rc != 0:
                failures.append((fpath, output, summary))
                _print_inline_failure(fpath, output, repo_root, pytest_passthrough)

    elapsed = time.monotonic() - started
    print()
    pct = min(100, (tests_done / approx_total_tests * 100)) if approx_total_tests else 0
    print(f"=== Summary: {len(files)} files, {tests_passed} tests passed, {tests_failed} failed ({pct:.0f}% complete) in {elapsed:.1f}s ({args.jobs} workers) ===")

    # â”€â”€ Physical evidence for DIR-05 (reality anchor) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    # A suite verdict that only exists as stdout is not evidence a later reader
    # can find: the DIR-05 probe looked for a verdict file, found the watchdog's
    # timed-out one (passed/failed = None) and therefore reported the directive
    # as gated while 7238 real tests had just passed. Every canonical run now
    # writes its own verdict, so the anchor is measurable instead of assumed.
    try:
        import datetime as _dt, json as _json, os as _os
        _home = _os.environ.get("OPENAMER_HOME", "").strip()
        _home_resolution = "env"
        if not _home:
            _base = Path.home() / "AppData" / "Local"
            _cands = [_base / "openamer", _base / "openamer-laptop",
                      Path(__file__).resolve().parent.parent]
            _home = str(next((c for c in _cands if (c / "memory").is_dir()), _cands[-1]))
            _home_resolution = f"fallback:{_home}"
        # Only an unrestricted default discovery run can replace the suite
        # anchor. Explicit file lists, shards, alternate roots and pytest
        # passthrough (which can select tests, including through plugins) are
        # conservatively targeted, even when they happen to select every test.
        _scope = "targeted" if (
            args.paths_positional or args.files or slice_count > 1
            or _expand_path_args(args.paths) != _DEFAULT_ROOTS
            or pytest_passthrough
        ) else "full"
        _revision = None
        try:
            _git = subprocess.run(
                ["git", "rev-parse", "HEAD"], cwd=repo_root,
                capture_output=True, text=True, timeout=5, check=False,
            )
            if _git.returncode == 0:
                _revision = _git.stdout.strip() or None
        except (OSError, subprocess.TimeoutExpired):
            pass  # A source archive need not have git installed or metadata.
        _filename = "suite-verdict.json" if _scope == "full" else "suite-verdict-targeted.json"
        _out = Path(_home) / "logs" / _filename
        _out.parent.mkdir(parents=True, exist_ok=True)
        _out.write_text(_json.dumps({
            "ts": _dt.datetime.now(_dt.timezone.utc).isoformat(),
            "passed": tests_passed,
            "failed": tests_failed,
            "files": len(files),
            "tests_collected": tests_collected,
            "elapsed_s": round(elapsed, 1),
            "workers": args.jobs,
            "scope": _scope,
            "repo_root": str(repo_root),
            "revision": _revision,
            "argv": list(sys.argv),
            "cwd": str(Path.cwd()),
            "home_resolution": _home_resolution,
            "source": "scripts/run_tests.sh",
        }, indent=2), encoding="utf-8")
        print(f"=== verdict written: {_out} (passed={tests_passed} failed={tests_failed}) ===")
    except Exception as _exc:  # evidence must never break the run
        print(f"=== WARNING: could not write the suite verdict: {_exc} ===")

    # Zero tests collected across the WHOLE run is NOT a pass. Per-file rc=5
    # is deliberately tolerated above (platform-gated files), but if NOTHING
    # ran anywhere the invocation itself was broken — a venv without pytest, a
    # -k/-m filter that matched nothing, or collection erroring everywhere.
    # The summary line above reads green at a glance ("0 failed ... 100%
    # complete"), which has been misread as a successful verification, so say
    # it plainly AND fail the exit code.
    no_tests_ran_at_all = bool(files) and tests_collected == 0
    if no_tests_ran_at_all:
        print()
        print(
            "=== ✗ NO TESTS RAN — 0 collected across "
            f"{len(files)} file{'s' if len(files) != 1 else ''}. "
            "This is NOT a pass. ==="
        )
        print(
            "  Common causes: the selected venv has no pytest; a -k/-m filter "
            "matched nothing; or collection errored in every file."
        )
        print("  Check the per-file output above for the real error.")

    # Flaky files: failed once, passed on the automatic retry. Green, but
    # loudly reported so they get fixed instead of silently re-flaking.
    if _FLAKY_RESULTS:
        print()
        print(f"=== ⚠ {len(_FLAKY_RESULTS)} FLAKY file{'s' if len(_FLAKY_RESULTS) != 1 else ''} (failed once, passed on retry — fix these) ===")
        for f, output in _FLAKY_RESULTS:
            print(f"  {_format_file(f, repo_root)}")
            print(output.rstrip())

    # Save durations for future --slice runs. Each slice writes its own
    # partial test_durations.json; a CI merge step joins them later.
    # Locally, _save_durations merges with any existing cache so entries
    # from previous runs aren't lost.
    if file_times:
        _save_durations(file_times, repo_root)
        print(f"  Durations cached to {_DURATIONS_FILE} ({len(file_times)} files)")

    # Per-file time distribution (throwaway diagnostic — shows how
    # subprocess time is distributed so we can see if startup dominates).
    if file_times:
        times = sorted([t for _, t in file_times])
        total_subproc = sum(times)
        median_t = times[len(times) // 2]
        p50 = median_t
        p90 = times[int(len(times) * 0.90)]
        p95 = times[int(len(times) * 0.95)]
        p99 = times[min(int(len(times) * 0.99), len(times) - 1)]
        max_t = times[-1]
        # How many files finish in <1s? That's roughly "just startup".
        fast = sum(1 for t in times if t < 1.0)
        fast_2s = sum(1 for t in times if t < 2.0)
        print()
        print("=== Per-file subprocess time distribution ===")
        print(f"  Files:   {len(times)}")
        print(f"  Total subprocess CPU-wall: {total_subproc:.1f}s  (runner wall: {elapsed:.1f}s, parallelism: {args.jobs}x)")
        print(f"  P50: {p50:.2f}s  P90: {p90:.2f}s  P95: {p95:.2f}s  P99: {p99:.2f}s  Max: {max_t:.2f}s")
        print(f"  <1s: {fast} files ({fast/len(times)*100:.0f}%)  <2s: {fast_2s} files ({fast_2s/len(times)*100:.0f}%)")
        # Top 10 slowest files — likely the ones dragging the run.
        slowest = sorted(file_times, key=lambda x: x[1], reverse=True)[:10]
        print("  Top 10 slowest:")
        for f, t in slowest:
            print(f"    {t:>6.2f}s  {_format_file(f, repo_root)}")

    if failures:
        print()
        print("=== Failure output ===")
        for file, output, _summary in failures:
            print()
            print(f"--- {_format_file(file, repo_root)} ---")
            print(output.rstrip())
        print()
        # Split: files with actual test failures vs non-zero exit for other reasons
        test_fail_files = [(f, s) for f, _o, s in failures if s.get("failed", 0) > 0]
        all_passed_but_nonzero = [(f, s) for f, _o, s in failures
                                  if s.get("failed", 0) == 0 and s.get("passed", 0) > 0]
        no_tests_ran = [(f, s) for f, _o, s in failures
                        if s.get("failed", 0) == 0 and s.get("passed", 0) == 0]
        if test_fail_files:
            total_tf = sum(s.get("failed", 0) for _, s in test_fail_files)
            print(f"=== {len(test_fail_files)} file{'s' if len(test_fail_files) != 1 else ''} with test failures ({total_tf} test{'s' if total_tf != 1 else ''} failed) ===")
            for file, s in test_fail_files:
                nf = s.get("failed", 0)
                print(f"  {_format_file(file, repo_root)}  ({nf} test{'s' if nf != 1 else ''} failed)")
        if all_passed_but_nonzero:
            print(f"=== {len(all_passed_but_nonzero)} file{'s' if len(all_passed_but_nonzero) != 1 else ''} where all tests passed but pytest exited non-zero (warnings-as-errors, hook failures, etc.) ===")
            for file, s in all_passed_but_nonzero:
                print(f"  {_format_file(file, repo_root)}  ({s.get('passed', 0)} passed)")
        if no_tests_ran:
            print(f"=== {len(no_tests_ran)} file{'s' if len(no_tests_ran) != 1 else ''} where no tests ran (collection/import error, timeout before collection, etc.) ===")
            for file, s in no_tests_ran:
                print(f"  {_format_file(file, repo_root)}")
        return 1

    if no_tests_ran_at_all:
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main())
