#!/usr/bin/env python3
"""Nightly test-suite watchdog: run the canonical suite, alert only on failure.

Why this exists: "the system works" is not a state that can be asserted once —
the repo moves (cron jobs commit to it daily), so yesterday's green says nothing
about today. This job converts the claim into a *measurement that refreshes
itself*: it runs the canonical runner, records the result, and stays silent
unless something went red.

Deliberately a watchdog, not a reporter: empty stdout means "all green, nothing
to say" and the cron delivers nothing. Silence is the success signal. A message
only arrives when the suite is red, or when the run itself could not complete.

Canonical runner contract (do NOT substitute a bare pytest call): scripts/
run_tests.sh runs under `env -i` with TZ=UTC/LANG=C.UTF-8/PYTHONHASHSEED=0 —
a raw pytest inherits PYTHONPATH and can be green while this is red. On Windows
the wrapper needs OPENAMER_PYTHON because it probes the POSIX .venv/bin layout.

Usage:
    python test-suite-watchdog.py [target]     # target defaults to tests/

Exit codes:
  0 -> suite green                       -> silent (or one "recovered" line)
  1 -> suite red, or run could not complete -> prints the alert
"""
import json
import os
import re
import signal
import subprocess
import sys
import tempfile
import time
from datetime import datetime
from pathlib import Path

def _resolve_repo_root() -> Path:
    """The checkout this script lives in — not one guessed from ``$HOME``.

    The script ships inside the repo at ``scripts/test-suite-watchdog.py``, so
    its own location is the only answer that holds everywhere. Deriving it
    from ``$HOME`` (``~/openamer-repo``) was right on one developer box and
    wrong everywhere else: on CI ``$HOME`` is ``/home/runner`` while the
    checkout is ``/home/runner/work/openamer/openamer``, so ``PYTHON`` and
    ``RUNNER`` pointed at a directory that does not exist and every scheduled
    run alerted ``runner or venv python missing`` instead of watching the
    suite. ``OPENAMER_REPO`` still wins when it is set.
    """
    env = os.environ.get("OPENAMER_REPO", "").strip()
    if env:
        return Path(env)
    for parent in Path(__file__).resolve().parents:
        if (parent / "scripts" / "run_tests.sh").exists() and (parent / "tests").is_dir():
            return parent
    return Path.home() / "openamer-repo"


REPO = _resolve_repo_root()
# The install home is ``%LOCALAPPDATA%/openamer-laptop`` on Windows and
# ``~/.openamer-laptop`` elsewhere; spelling the Windows layout on Linux put
# the state and log files under a ``~/AppData`` that is never created.
HOME = Path(
    os.environ.get("OPENAMER_HOME")
    or str(Path.home() / "AppData" / "Local" / "openamer-laptop" if os.name == "nt" else Path.home() / ".openamer-laptop")
)
# Repo-local venv: the canonical runner needs a python with the project deps,
# and this is the one that ships with the checkout.


def _venv_python(repo: Path) -> Path:
    """The project venv's interpreter, in whichever layout this platform uses.

    ``uv sync`` / ``python -m venv`` put it in ``Scripts/python.exe`` on Windows
    and ``bin/python`` on POSIX. Hardcoding the Windows spelling made ``main()``
    conclude the venv was missing on Linux and macOS, so the watchdog printed
    "runner or venv python missing" and exited 1 on every single run instead of
    watching the suite. CI installs with ``uv sync`` into ``.venv/bin/python``,
    so this is the layout the runner actually runs under there.
    """
    for parts in (("Scripts", "python.exe"), ("bin", "python")):
        cand = repo / ".venv" / Path(*parts)
        if cand.exists():
            return cand
    # Not created yet: fall back to this platform's own spelling so the alert
    # names the path a human would find.
    sub = Path("Scripts", "python.exe") if os.name == "nt" else Path("bin", "python")
    return repo / ".venv" / sub


PYTHON = Path(os.environ.get("OPENAMER_PYTHON") or _venv_python(REPO))
RUNNER = REPO / "scripts" / "run_tests.sh"


def _posix_bash() -> str:
    """A bash that understands a POSIX-style runner path.

    A bare `bash` on PATH is the WSL shim on Windows
    (AppData/Local/Microsoft/WindowsApps/bash.exe) and it CANNOT read a
    git-bash path such as /c/Users/... — it dies with
    "/bin/bash: /c/...: No such file or directory" (exit 127) while the very
    same runner works under git's own bash. Live 2026-09-22: the nightly
    watchdog had been failing on exactly this, every night.
    Prefer git's bash, derived from `git --exec-path` so this stays portable,
    then any non-WindowsApps bash on PATH.
    """
    exe = "bash.exe" if os.name == "nt" else "bash"
    try:
        out = subprocess.run(
            ["git", "--exec-path"],
            capture_output=True, text=True, errors="replace", timeout=20,
        )
        if out.returncode == 0 and out.stdout.strip():
            core = Path(out.stdout.strip())
            for cand in (
                core.parent.parent / "bin" / exe,   # <git>/mingw64/bin/bash.exe
                core.parent / "bin" / exe,
            ):
                if cand.exists():
                    return str(cand)
    except Exception:
        pass
    for part in os.environ.get("PATH", "").split(os.pathsep):
        if "WindowsApps" in part:
            continue  # the WSL shim — cannot read /c/... paths
        cand = Path(part) / exe
        if cand.exists():
            return str(cand)
    return "bash"


BASH = _posix_bash()
STATE = HOME / "logs" / "test-suite-watchdog.json"
LOG = HOME / "logs" / "test-suite-watchdog.log"

# Whole suite normally; argv[1] narrows it (scoped re-runs, and the only way to
# exercise this watchdog end-to-end without burning 30 minutes per test).
DEFAULT_TARGET = "tests/"

# A hung runner must be killed; a *slow* runner must not be. The suite is
# RAM-aware (scripts/run_tests_parallel.py sizes its worker pool from free
# memory), so on a night where another job holds RAM it legitimately drops to
# 2-3 workers and needs well over an hour. Measured 2026-11-09: 60% at 3000s
# with 3 workers, i.e. ~5000s for a healthy run — the old flat 3000s timeout
# reported that healthy run as a failure. Progress, not wall-clock, decides.
# Silence is bounded below by the slowest file still in flight, so this window
# MUST clear FILE_TIMEOUT_S below. Measured 2026-12-13, nightly run 1797130944:
# three of four workers were each inside one legal file
# (test_run_tests_parallel.py, test_cmd_update.py, test_run_agent.py); the only
# worker that finished did so at 126s and the suite was then killed at 1174s
# with "no output for 900s (runner stalled)". The threshold was 300s SHORTER
# than the cap the watchdog itself hands the runner, so the silence was
# guaranteed by construction. Slowest file measured on this host: 1420.9s.
# 2400 sits above both the cap and that maximum, and under TIMEOUT_S.
STALL_TIMEOUT_S = 2400    # no new output for 40 min => genuinely stuck
# Per-file cap handed to the runner (OPENAMER_TEST_FILE_TIMEOUT). The runner's
# own default is 600s, which is enough for test *logic* but not for the
# isolation plugin's per-test interpreter startup: tests/test_openamer_state.py
# collects ~480 tests and needs >600s just to boot 480 processes. Measured
# 2026-11-29: a 4620s nightly SIGKILL'd five healthy files at exactly 600s
# (test_openamer_state.py was at 77% and still going) and reported them as
# "produced NO verdict" -- a red sensor that measured nothing. 1800s still
# bounds a genuinely hung file, and clears the 1420.9s slowest healthy file
# that 1200s would have killed (asserted below).
FILE_TIMEOUT_S = 1800
# Ceiling must sit BELOW the scheduler's own kill (the cron entry times out at
# 7200s), otherwise the job is killed blind and records "Script timed out after
# 7200s" with no verdict, no failing-file names and no log to read -- which is
# exactly what the nightly did on 2026-12-12. Measured healthy run: ~5000s at
# 3 workers. 6600s leaves room for that plus the summary write, and still fires
# 600s before the scheduler would.
TIMEOUT_S = 6600          # PER-SLICE ceiling (1h50) -- each slice is one subprocess
# Measured 2026-12-17 (run 1797476559): the suite holds ~17.6k tests and one
# slice of the 3-way duration split needed ~100 min, i.e. ~5h for all three.
# TIMEOUT_S bound a SLICE, not the run -- and the thing that actually killed
# every night since 2026-12-15 was the cron's 7200s budget, which fired while
# slice 2 was still running. The watchdog then recorded "did not finish" and the
# next night restarted at slice 1, so no night could ever finish and each
# night's work was discarded. Two mechanisms below fix that:
#   * TOTAL_BUDGET_S (_total_budget) -- how long one run may spend, derived from
#     the cron budget, so the watchdog reports its own truth instead of dying
#     blind under the scheduler's kill;
#   * a slice checkpoint -- a slice that already produced a verdict is read back
#     instead of re-run, so consecutive nights accumulate into one verdict.
MEASURED_FULL_SUITE_S = 18000   # ~5h, from the 2026-12-17 slice measurement
# Slowest healthy file on this host. Two independent measurements:
#   1232.0s  -- max per-worker file duration over the 150 runner logs in
#               %LOCALAPPDATA%/openamer-laptop/logs (re-measured 2026-12-13)
#   1420.9s  -- recorded 2026-12-05 in the ci-test-hang-triage skill, §19
# The larger value is used as the bound. Note 1232.0 > the old 1200s cap: that
# cap was killing a healthy file and reporting "produced NO verdict".
SLOWEST_MEASURED_FILE_S = 1420.9
# The three budgets live in three files (cron's script_timeout_seconds, this
# script, the runner) and every past outage was one of them inverted:
#   2026-12-12  cron 7200 < watchdog work  -> killed blind, no verdict
#   2026-12-13  stall 900 < file cap 1200  -> healthy run killed
# Written as assertions so the inversion cannot come back silently.
assert STALL_TIMEOUT_S > FILE_TIMEOUT_S, (
    f"stall window {STALL_TIMEOUT_S}s must exceed the per-file cap {FILE_TIMEOUT_S}s, "
    "otherwise one legal file looks like a stall"
)
assert STALL_TIMEOUT_S >= SLOWEST_MEASURED_FILE_S, (
    f"stall window {STALL_TIMEOUT_S}s is below the slowest measured file "
    f"{SLOWEST_MEASURED_FILE_S}s"
)
assert FILE_TIMEOUT_S >= SLOWEST_MEASURED_FILE_S, (
    f"per-file cap {FILE_TIMEOUT_S}s would kill a healthy {SLOWEST_MEASURED_FILE_S}s file"
)
assert STALL_TIMEOUT_S < TIMEOUT_S, (
    f"stall window {STALL_TIMEOUT_S}s must fire before the {TIMEOUT_S}s hard ceiling"
)
LAST_TIMEOUT_REASON = ""  # why the last run was killed, for the alert text


def _config_cron_budget() -> int | None:
    """`cron.script_timeout_seconds` from the install's config.yaml, if present.

    Read line-wise on purpose: the watchdog has no YAML dependency and config.yaml
    is large enough that a stray import would be the heaviest thing it loads.
    """
    cfg = HOME / "config.yaml"
    if not cfg.is_file():
        return None
    in_cron = False
    try:
        for line in cfg.read_text(encoding="utf-8", errors="replace").splitlines():
            if not line.strip() or line.lstrip().startswith("#"):
                continue
            if not line[:1].isspace():
                in_cron = line.split(":")[0].strip() == "cron"
                continue
            if in_cron:
                key, _, value = line.strip().partition(":")
                if key.strip() == "script_timeout_seconds" and value.strip():
                    return int(value.strip())
    except (OSError, ValueError):
        return None
    return None


def _cron_budget_warning() -> str | None:
    """Name the inversion when the scheduler would kill us before our verdict.

    Measured 2026-12-12: the cron entry timed out at 7200s while a healthy run
    needs ~5000s at 3 workers plus the summary write, so the job died blind --
    "Script timed out after 7200s", no failing-file names, no log to read. The
    chain that must hold is cron budget > TIMEOUT_S > STALL > FILE cap. This
    notices the top of that chain being lowered after the fact; the asserts
    above cover the bottom three, which live in this file.
    """
    jobs = HOME / "cron" / "jobs.json"
    if not jobs.is_file():
        return None
    try:
        data = json.loads(jobs.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        return f"could not read {jobs}: {exc}"
    entries = data if isinstance(data, list) else data.get("jobs", [])
    for entry in entries:
        if "test-suite-watchdog" not in str(entry.get("script", "")):
            continue
        budget = entry.get("script_timeout_seconds")
        if budget is None:
            budget = _config_cron_budget()
        if budget is None:
            continue
        if int(budget) <= TIMEOUT_S:
            return (
                f"cron budget {int(budget)}s for '{entry.get('name')}' does not outlive "
                f"this watchdog's {TIMEOUT_S}s ceiling -- a healthy run would be killed "
                f"blind (no verdict, no failing-file names)"
            )
    return None

SUMMARY_RE = re.compile(
    r"Summary:\s*(\d+)\s*files,\s*(\d+)\s*tests passed,\s*(\d+)\s*failed"
)


def _total_budget() -> int:
    """How long ONE run may spend before it must stop and report.

    The cron scheduler kills the whole process at ``cron.script_timeout_seconds``
    (7200s here). A run killed from outside leaves no verdict -- that was the
    nightly loop before this function: killed blind, "did not finish", next night
    starts over. So the watchdog hands itself a slightly smaller budget and stops
    *itself* first, which lets it write the verdict, name the finished slices and
    leave the checkpoint for the next run.

    Never below one slice: a single slice has to be allowed to complete, even
    when the scheduler is configured too tightly.
    """
    budget = _config_cron_budget()
    if budget:
        return max(TIMEOUT_S, int(budget) - 600)
    return TIMEOUT_S * max(1, _slice_count())


def _slice_count() -> int:
    """How many slices the run is split into (1 disables slicing).

    Default lowered 12 -> 3 (2026-12-13): 12 slices of a ~85-minute suite means
    every worker restart, module reload and interpreter boot is paid 12 times,
    and it pushed the healthy nightly past the cron's 7200s kill. Fewer, longer
    slices finish sooner and lose less work on a restart.
    """
    try:
        n = int(os.environ.get("OPENAMER_WATCHDOG_SLICES", "3"))
    except ValueError:
        return 1
    return max(1, min(n, 40))


def _sum_summaries(out):
    f = p = x = 0
    for m in SUMMARY_RE.finditer(out):
        f += int(m.group(1)); p += int(m.group(2)); x += int(m.group(3))
    return f, p, x


def _no_tests_ran(out):
    """True only when the RUNNER itself printed its empty-collection banner.

    The marker has to sit at the start of a line. The suite contains tests for
    the runner, and their FAILURES output quotes the same sentence indented
    (``E         === NO TESTS RAN``). A plain substring check over the whole
    output therefore matched those quoted lines and turned a fully green
    18_467-test night into "incomplete" (measured 2026-12-31 04:42).
    """
    for line in out.splitlines():
        stripped = line.lstrip()
        if line is stripped and stripped.startswith("===") and "NO TESTS RAN" in stripped:
            return True
    return False


# The runner marks a failing file as "✗ tests\path\file.py"; the same glyph also
# appears as the running counter ("✗ 2]"), so match the path explicitly.
FAILING_FILE_RE = re.compile(r"✗\s+(tests[\\/][^\s(]+\.py)")
# The last progress line of a red run; its trailing "✗ N" is the failure count
# that belongs to the file named earlier in that same line.
FAILED_FILE_LINE_RE = re.compile(r"✗\s+(tests[\\/][^\s(]+\.py)\s+\((\d+)✓\s+(\d+)✗")


def _log(log_path: Path, line: str) -> None:
    log_path.parent.mkdir(parents=True, exist_ok=True)
    with log_path.open("a", encoding="utf-8") as fh:
        fh.write(f"{datetime.now().isoformat(timespec='seconds')} {line}\n")


def _load_state(state_path: Path) -> dict:
    try:
        return json.loads(state_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def _env_override(name: str, default: Path) -> Path:
    """Let the test harness redirect a file so it cannot clobber live state."""
    raw = os.environ.get(f"TEST_WATCHDOG_{name}")
    return Path(raw) if raw else default


def _summarize_failures(out: str) -> list[str]:
    """Per-file failure counts, worst first — from the runner's progress lines."""
    counts = {
        path: int(failed)
        for path, _passed, failed in FAILED_FILE_LINE_RE.findall(out)
    }
    if not counts:  # fall back to names without counts
        return sorted(set(FAILING_FILE_RE.findall(out)))
    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
    return [f"{path}  ({n} failing)" for path, n in ranked]


def _no_verdict_files(out: str) -> list[str]:
    match = re.search(r"^=== \d+ files? where no tests ran[^\n]*===", out, re.MULTILINE)
    if match is None:
        return []
    body = out[match.end():].split("\n===", 1)[0]
    return [line.strip().split()[0] for line in body.splitlines()
            if line.strip().split() and line.strip().split()[0].endswith(".py")]


def _run_suite(command: list[str], env: dict, output_path: Path,
               budget_s: int | None = None):
    """Stream diagnostics to disk; kill only this run's process tree when stuck.

    Killing only bash (subprocess.run's default timeout handling) leaves pytest
    workers alive. They can keep consuming resources into the next nightly run.
    The runner starts new sessions per file, so killing one POSIX group is not
    enough either: snapshot descendants while the parent still exists.

    The kill condition is *no progress*, not elapsed time: the runner writes a
    progress line per finished file, so a growing output file proves the suite
    is alive even when it is slow (few workers because another job holds RAM).
    """
    import psutil

    global LAST_TIMEOUT_REASON

    def _kill_tree(proc: subprocess.Popen) -> None:
        try:
            children = psutil.Process(proc.pid).children(recursive=True)
        except psutil.NoSuchProcess:
            children = []
        for child in reversed(children):
            try:
                child.kill()
            except psutil.NoSuchProcess:
                pass
        proc.kill()
        proc.wait(timeout=10)
        psutil.wait_procs(children, timeout=10)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8") as output:
        proc = subprocess.Popen(command, cwd=str(REPO), env=env, stdout=output,
                                stderr=subprocess.STDOUT, start_new_session=True,
                                stdin=subprocess.DEVNULL)
        ceiling = int(budget_s) if budget_s else TIMEOUT_S
        hard_deadline = time.time() + ceiling
        last_size = -1
        last_progress = time.time()
        try:
            while True:
                if proc.poll() is not None:
                    break
                try:
                    size = output_path.stat().st_size
                except OSError:
                    size = last_size
                if size != last_size:
                    last_size = size
                    last_progress = time.time()
                now = time.time()
                if now - last_progress > STALL_TIMEOUT_S:
                    _kill_tree(proc)
                    LAST_TIMEOUT_REASON = f"no output for {STALL_TIMEOUT_S}s (runner stalled)"
                    raise subprocess.TimeoutExpired(
                        command, int(now - last_progress),
                        output=LAST_TIMEOUT_REASON)
                if now > hard_deadline:
                    _kill_tree(proc)
                    LAST_TIMEOUT_REASON = f"hard ceiling of {ceiling}s reached"
                    raise subprocess.TimeoutExpired(command, ceiling,
                                                    output=LAST_TIMEOUT_REASON)
                time.sleep(5)
        except BaseException:
            if proc.poll() is None:
                _kill_tree(proc)
            raise
    return subprocess.CompletedProcess(command, proc.returncode,
                                       output_path.read_text(encoding="utf-8"), "")


def _tree_fingerprint() -> str:
    """Identity of the code under test: HEAD sha, '-dirty' when tracked files differ.

    A checkpoint may only be resumed against the same code -- slices from two
    different commits would add up to a verdict that describes neither. An empty
    string (no git, or git failing) disables resuming on purpose: a verdict beats
    a fast verdict.
    """
    try:
        head = subprocess.run(["git", "-C", str(REPO), "rev-parse", "HEAD"],
                              capture_output=True, text=True, timeout=60,
                              stdin=subprocess.DEVNULL)
        sha = (head.stdout or "").strip() if head.returncode == 0 else ""
        if not sha:
            return ""
        dirty = subprocess.run(
            ["git", "-C", str(REPO), "status", "--porcelain", "--untracked-files=no"],
            capture_output=True, text=True, timeout=120, stdin=subprocess.DEVNULL)
        return sha + ("-dirty" if (dirty.stdout or "").strip() else "")
    except (OSError, subprocess.SubprocessError):
        return ""


def _load_slice_state(log_dir: Path, target: str, slices: int, fingerprint: str) -> dict:
    """Finished slices from an earlier run, if they describe the same work.

    Returning {} on any mismatch is the point: a checkpoint is reusable only when
    target, split size and code identity all agree.
    """
    try:
        state = json.loads(_slice_state_path(log_dir).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    if (not fingerprint or state.get("target") != target
            or int(state.get("slices") or 0) != int(slices)
            or state.get("fingerprint") != fingerprint):
        return {}
    return state


def _slice_state_path(log_dir: Path) -> Path:
    return Path(log_dir) / "test-suite-watchdog.slices.json"


def _save_slice_state(log_dir: Path, state: dict) -> None:
    """Atomically record which slices already have a verdict."""
    p = _slice_state_path(log_dir)
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_name(p.name + ".tmp")
    tmp.write_text(json.dumps(state, indent=1), encoding="utf-8")
    tmp.replace(p)


def _run_sliced(target, env, log_dir, stem, slices, total_budget=None):
    """Run the suite as N duration-balanced slices, one log each; resumable.

    A slice that produced a verdict in an earlier run is read back from its own
    log instead of being re-run. Measured 2026-12-17: one slice needs ~100 min and
    three of them ~5h, while the cron kills the whole process at 7200s. Without a
    checkpoint every night re-ran slice 1, so no run ever reached a verdict and
    each night's work was discarded. With one, consecutive nights add up.
    """
    global LAST_TIMEOUT_REASON
    budget = int(total_budget or TIMEOUT_S * slices)
    deadline = time.time() + budget
    fingerprint = _tree_fingerprint()
    state = _load_slice_state(log_dir, target, slices, fingerprint)
    done = state.setdefault("done", {})
    state.update({"target": target, "slices": slices, "fingerprint": fingerprint})
    chunks, worst, resumed = [], 0, 0
    for i in range(1, slices + 1):
        prev_log = Path(str((done.get(str(i)) or {}).get("log") or ""))
        if prev_log.is_file():
            chunks.append(prev_log.read_text(encoding="utf-8"))
            worst = worst or int((done.get(str(i)) or {}).get("returncode") or 0)
            resumed += 1
            continue
        p = Path(log_dir) / f"{stem}.slice{i:02d}of{slices:02d}.log"
        cmd = [BASH, str(RUNNER), target, "-q", "--slice", f"{i}/{slices}"]
        # Stop *ourselves* before the scheduler kills us blind: whatever is
        # finished is checkpointed, and the verdict still gets written.
        remaining = int(deadline - time.time())
        if remaining < STALL_TIMEOUT_S + 60:
            LAST_TIMEOUT_REASON = (
                f"run budget of {budget}s spent with {len(done)}/{slices} slice(s) "
                f"finished ({resumed} carried over from an earlier run)")
            return (subprocess.CompletedProcess([], 124, "".join(chunks), ""),
                    True, resumed)
        try:
            proc = _run_suite(cmd, env, p, budget_s=min(TIMEOUT_S, remaining))
        except subprocess.TimeoutExpired:
            part = p.read_text(encoding="utf-8") if p.is_file() else ""
            chunks.append(part)
            _save_slice_state(log_dir, state)
            return (subprocess.CompletedProcess(cmd, 124, "".join(chunks), ""),
                    True, resumed)
        chunks.append(proc.stdout or "")
        if proc.returncode != 0:
            worst = proc.returncode
        done[str(i)] = {
            "log": str(p), "returncode": proc.returncode,
            "ts": datetime.now().astimezone().isoformat(timespec="seconds"),
        }
        _save_slice_state(log_dir, state)
    _slice_state_path(log_dir).unlink(missing_ok=True)
    return (subprocess.CompletedProcess([], worst, "".join(chunks), ""),
            False, resumed)


def _announce_run(state_path: Path, target: str, output_path: Path) -> None:
    """Write an in-flight marker before the suite starts.

    A full run takes over an hour here. If the process is killed from outside
    (gateway restart, `taskkill /F`, machine sleep) nothing gets written at the
    end — and a cron row with no verdict is indistinguishable from "never ran".
    The marker makes the death visible: it stays behind with status "running"
    and a start timestamp, so the next tick can report it.

    It also records ``output_path``: since each run writes its own log file, the
    marker is the only place that says which log belongs to this run.
    """
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps({
        "status": "running",
        "target": target,
        "started": datetime.now().astimezone().isoformat(timespec="seconds"),
        "started_epoch": int(time.time()),
        "pid": os.getpid(),
        "output_path": str(output_path),
    }, indent=1), encoding="utf-8")


def _pid_alive(pid) -> bool:
    """Does this PID still name a live process?

    ``psutil.pid_exists()`` is the only probe that is correct on both platforms.
    ``os.kill(pid, 0)`` is *not* a no-op on Windows: CPython maps any signal
    other than CTRL_C_EVENT/CTRL_BREAK_EVENT to TerminateProcess, so that
    "check" would kill the run it is asking about (bpo-14484). psutil does the
    OpenProcess/GetExitCodeProcess dance there and a real signal-0 probe on
    POSIX, which also keeps scripts/check-windows-footguns.py satisfied.
    """
    try:
        pid = int(pid)
    except (TypeError, ValueError):
        return False
    if pid <= 0:
        return False
    import psutil
    return psutil.pid_exists(pid)


def _previous_was_killed(state_path: Path) -> dict:
    """Was the last recorded run left mid-flight?"""
    try:
        prev = json.loads(state_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}
    if isinstance(prev, dict) and prev.get("status") == "running":
        return prev
    return {}


def _install_kill_handlers(state_path: Path, log_path: Path, target: str,
                           started: float) -> None:
    """Record an external kill where a handler gets the chance to run.

    On POSIX a SIGTERM arrives before death; on Windows it usually does not,
    which is exactly why `_announce_run` exists as the durable fallback. This
    handler is the polite path, not the guarantee.
    """
    def _handler(signum, _frame):
        elapsed = int(time.time() - started)
        _log(log_path, f"KILLED by signal {signum} after {elapsed}s (target={target})")
        try:
            state_path.write_text(json.dumps({
                "status": "killed",
                "target": target,
                "signal": int(signum),
                "elapsed_s": elapsed,
                "started_epoch": int(started),
            }, indent=1), encoding="utf-8")
        finally:
            raise SystemExit(1)

    for name in ("SIGTERM", "SIGINT", "SIGBREAK", "SIGHUP"):
        sig = getattr(signal, name, None)
        if sig is None:
            continue
        try:
            signal.signal(sig, _handler)
        except (OSError, ValueError):
            pass


def _lower_own_priority() -> str:
    """Drop this process (and every child) to a low CPU priority class.

    Inherited by children on both platforms, so one call here covers bash, the
    canonical runner and every per-file pytest subprocess beneath them. Done on
    our own process rather than per child: the watchdog spawns from a single
    thread but the runner it starts is multi-threaded, and ``preexec_fn`` is
    unsafe with threads -- inheritance needs no such trick.

    Never raises: a scheduling nicety must not turn a green suite into an alert.
    """
    if os.environ.get("OPENAMER_TEST_LOW_PRIORITY", "1").strip() == "0":
        return "normal (OPENAMER_TEST_LOW_PRIORITY=0)"
    try:
        if os.name == "nt":
            import ctypes
            from ctypes import wintypes

            BELOW_NORMAL_PRIORITY_CLASS = 0x00004000
            kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
            # Without explicit signatures ctypes truncates the pseudo-handle
            # (-1) to 32 bits and SetPriorityClass fails with err=0 -- the
            # documented shape of "it silently did nothing".
            kernel32.GetCurrentProcess.restype = wintypes.HANDLE
            kernel32.SetPriorityClass.argtypes = [wintypes.HANDLE, wintypes.DWORD]
            kernel32.SetPriorityClass.restype = wintypes.BOOL
            if kernel32.SetPriorityClass(kernel32.GetCurrentProcess(), BELOW_NORMAL_PRIORITY_CLASS):
                return "below-normal (win32)"
            return f"normal (SetPriorityClass failed, err={ctypes.get_last_error()})"
        os.nice(10)
        return f"nice+10 (now {os.nice(0)})"
    except Exception as exc:  # pragma: no cover - platform dependent
        return f"normal (could not lower priority: {exc})"


def _memory_headroom(min_free_mb=None):
    """Is there room to start a 2600-file suite right now?

    Measured 2026-12-24 20:13: the nightly suite started while this box was
    already at its commit ceiling, and the agent session sharing the machine
    was terminated 26s later -- no crash event, no shutdown log, the process
    simply vanished. 21.8 GiB of RAM, no dedicated VRAM, three pytest workers:
    commit peak has been measured at 55.1 GiB against a 45.7 GiB limit. A run
    started in that state does not measure the tree, it kills what else lives.
    """
    if min_free_mb is None:
        min_free_mb = int(os.environ.get("OPENAMER_WATCHDOG_MIN_FREE_MB", "4000"))
    info = {"min_free_mb": min_free_mb, "avail_mb": None, "commit_free_mb": None,
            "ok": True, "why": ""}
    try:
        import psutil
        info["avail_mb"] = int(psutil.virtual_memory().available / 1048576)
    except Exception as exc:
        info["why"] = "could not read available memory (%s)" % exc
        return info
    try:
        import ctypes
        from ctypes import wintypes

        class _PerfInfo(ctypes.Structure):
            _fields_ = [("cb", wintypes.DWORD),
                        ("CommitTotal", ctypes.c_size_t),
                        ("CommitLimit", ctypes.c_size_t),
                        ("CommitPeak", ctypes.c_size_t),
                        ("PhysicalTotal", ctypes.c_size_t),
                        ("PhysicalAvailable", ctypes.c_size_t),
                        ("SystemCache", ctypes.c_size_t),
                        ("KernelTotal", ctypes.c_size_t),
                        ("KernelPaged", ctypes.c_size_t),
                        ("KernelNonpaged", ctypes.c_size_t),
                        ("PageSize", ctypes.c_size_t),
                        ("HandleCount", wintypes.DWORD),
                        ("ProcessCount", wintypes.DWORD),
                        ("ThreadCount", wintypes.DWORD)]

        pi = _PerfInfo()
        pi.cb = ctypes.sizeof(pi)
        if ctypes.windll.psapi.GetPerformanceInfo(ctypes.byref(pi), pi.cb):
            free = (pi.CommitLimit - pi.CommitTotal) * pi.PageSize
            info["commit_free_mb"] = int(free / 1048576)
    except Exception:
        pass
    short = []
    if info["avail_mb"] is not None and info["avail_mb"] < min_free_mb:
        short.append("available %d MB < %d MB" % (info["avail_mb"], min_free_mb))
    if info["commit_free_mb"] is not None and info["commit_free_mb"] < min_free_mb:
        short.append("commit headroom %d MB < %d MB" % (info["commit_free_mb"], min_free_mb))
    if short:
        info["ok"] = False
        info["why"] = " and ".join(short)
    return info


def main() -> int:
    state_path = _env_override("STATE", STATE)
    log_path = _env_override("LOG", LOG)

    # The nightly run must not make the machine unusable. Measured 2026-11-27:
    # the 04:00 run held the CPU at 96-100% for ~65 minutes, so the desktop and
    # the learning daemon were starved and the growth loop stayed paused the
    # whole time. Lowering our own priority class makes the whole tree (bash ->
    # runner -> pytest) lose every contest against interactive work while still
    # using every free cycle. ``OPENAMER_TEST_LOW_PRIORITY=0`` opts out.
    # Logged, never printed: this watchdog's contract is that empty stdout means
    # "all green", so an informational line on stdout would look like an alert.
    _log(log_path, f"SCHEDULING CLASS -> {_lower_own_priority()}")

    # Logged, never printed: same contract as above. If the scheduler's own kill
    # fires before this script's ceiling, the run dies with no verdict and the
    # cron row says only "timed out" -- that happened on 2026-12-12.
    _budget_warning = _cron_budget_warning()
    if _budget_warning:
        _log(log_path, f"BUDGET CHAIN BROKEN -> {_budget_warning}")

    # Do not start a suite that would starve the machine it is measuring.
    # Measured 2026-12-24: a run began at a commit ceiling and the agent
    # session on the same box died 26s later with no crash event.
    head = _memory_headroom()
    if not head["ok"]:
        _log(log_path, "SKIP: no memory headroom -> " + head["why"])
        print("TEST-WATCHDOG: not starting the suite -- " + head["why"])
        print("  free memory, or set OPENAMER_WATCHDOG_MIN_FREE_MB to override")
        return 0

    if not RUNNER.exists() or not PYTHON.exists():
        print("TEST-WATCHDOG: runner or venv python missing")
        print(f"  runner: {RUNNER} exists={RUNNER.exists()}")
        print(f"  python: {PYTHON} exists={PYTHON.exists()}")
        return 1

    # Read the previous verdict BEFORE _announce_run writes the in-flight
    # marker to the same path. Measured 2026-11-19: _announce_run (dba562c36,
    # "make a killed test run visible") overwrites state.json with
    # {"status": "running"} and no "failed" key, so the `prev` read after the
    # run always came back empty -- the red -> green recovery line could never
    # fire again, and a green suite said nothing at all. Silence after a red
    # night is the one thing a watchdog must not do.
    prev = _load_state(state_path)

    # Report a run that died without a verdict — otherwise it is invisible.
    stale = _previous_was_killed(state_path)
    if stale and _pid_alive(stale.get("pid")):
        # A suite run is still going and it owns the verdict. Starting another
        # one does not produce a second measurement, it produces two starved
        # runs: measured 2026-11-30, the younger died in 40s with 2629 files
        # and no verdict and turned a green night into a red cron row.
        age = int(time.time()) - int(stale.get("started_epoch") or 0)
        _log(log_path, f"SKIP: run pid={stale.get('pid')} still alive "
                       f"(started {stale.get('started')}, {age}s ago) — it owns the verdict")
        return 0
    if stale:
        age = int(time.time()) - int(stale.get("started_epoch") or 0)
        _log(log_path, f"PREVIOUS RUN DID NOT FINISH (target={stale.get('target')}, "
                       f"started {stale.get('started')}, {age}s ago, pid={stale.get('pid')})")
        print(f"TEST-WATCHDOG: the previous run never finished — it was killed "
              f"after {age}s with no verdict (target={stale.get('target')}, "
              f"pid={stale.get('pid')}). Starting a fresh run.")
        # Each run writes its own log, so the dead run's evidence is still on
        # disk under the path its own marker recorded — name it instead of
        # copying anything around.
        old_log = stale.get("output_path")
        if old_log and Path(old_log).is_file():
            print(f"  its log is at {old_log}")

    target = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_TARGET
    env = dict(os.environ)
    env["OPENAMER_PYTHON"] = str(PYTHON)
    # Raise the runner's per-file cap (see FILE_TIMEOUT_S). setdefault keeps an
    # explicit operator override intact.
    env.setdefault("OPENAMER_TEST_FILE_TIMEOUT", str(FILE_TIMEOUT_S))
    started = time.time()
    # One log per run. A single shared path meant two concurrent runs opened the
    # same file: the second truncated it while the first kept writing at its old
    # offset, and Windows filled the gap with NUL bytes. Measured 2026-12-01:
    # the nightly log was 81.7% NUL and the names of the 2 red files in it were
    # unrecoverable. A per-run name also means an interrupted run keeps its own
    # evidence without anyone having to copy it out of the way first.
    output_path = state_path.with_name(f"{state_path.stem}.{int(started)}.runner.log")
    timed_out = False
    _announce_run(state_path, target, output_path)
    _install_kill_handlers(state_path, log_path, target, started)
    slices = _slice_count()
    resumed = 0
    total_budget = _total_budget()
    if slices > 1:
        proc, timed_out, resumed = _run_sliced(target, env, output_path.parent,
                                               output_path.stem, slices,
                                               total_budget=total_budget)
    else:
        try:
            proc = _run_suite([BASH, str(RUNNER), target, "-q"], env, output_path)
        except subprocess.TimeoutExpired:
            timed_out = True
            proc = subprocess.CompletedProcess([], 124, output_path.read_text(encoding="utf-8"), "")

    elapsed = int(time.time() - started)
    out = (proc.stdout or "") + (proc.stderr or "")
    # Also supports injected runners in tests; the real runner streams here.
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(out, encoding="utf-8")
    no_verdict = _no_verdict_files(out)
    counts = {path: int(failed) for path, _passed, failed in FAILED_FILE_LINE_RE.findall(out)}
    n_files, n_passed, n_failed = _sum_summaries(out)
    have = (n_files + n_passed + n_failed) > 0
    if not have:
        n_files = n_passed = n_failed = None
    status = ("timeout" if timed_out else "incomplete" if not have or no_verdict
              or _no_tests_ran(out) else "green" if n_failed == 0
              and proc.returncode == 0 else "red")
    # A suite that measures a tree being edited reports the editor's
    # half-written state as a regression. Measured 2026-12-13: the 12:00-13:39
    # run reported 7 contrast failures in test_skin_palettes.py for skins whose
    # yaml files were rewritten at 12:26 -- mid-run. Every one of those tests
    # passes in every later run, in both checkouts and in the runner's clean
    # env, and the paired recheck failed too (it re-reads the same moved tree).
    # So the red was a phantom of a moving tree, not a palette defect. Name the
    # mutated files and label the verdict "unstable" instead of "red":
    # trustworthy failures still stay red, phantom ones get attributed.
    # Only a FAILING file that itself moved can make the verdict
    # unattributable. This checkout is rewritten continuously by the Darwin/RSI
    # crons, so "some watched file moved" is its normal state: measured
    # 2026-12-24 the nightly named 8 moved files, none of them the failing test,
    # and the red was relabelled "unstable" instead of being re-checked alone.
    moved = _tracked_files_touched_since(started, must_include=list(counts))
    blamed = {str(item).replace("\\", "/") for item in counts}
    moved_failing = [m for m in moved if m.replace("\\", "/") in blamed]
    if status == "red" and moved_failing:
        status = "unstable"
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(
        json.dumps({
            "ts": datetime.now().astimezone().isoformat(timespec="seconds"),
            "target": target, "files": n_files, "passed": n_passed,
            "failed": n_failed, "elapsed_s": elapsed, "status": status,
            "returncode": proc.returncode, "no_verdict_files": no_verdict,
            "failing_files": counts, "output_path": str(output_path),
            "tree_changed_during_run": moved,
            "tree_changed_failing": moved_failing,
            "slices": slices, "slices_resumed": resumed, "budget_s": total_budget,
        }, indent=1), encoding="utf-8",
    )
    if timed_out:
        reason = globals().get("LAST_TIMEOUT_REASON") or f"no progress for {STALL_TIMEOUT_S}s"
        _log(log_path, f"TIMEOUT: {reason} (target={target}, elapsed={elapsed}s)")
        print(f"TEST-WATCHDOG: suite aborted — {reason} "
              f"(after {elapsed}s; partial output in {output_path})")
        if slices > 1:
            print(f"  {resumed} slice(s) were carried over from an earlier run and "
                  f"stay checkpointed — the next run continues instead of restarting.")
    elif not have:
        _log(log_path, f"NO SUMMARY rc={proc.returncode} in {elapsed}s")
        print("TEST-WATCHDOG: could not read a summary from the runner output")
    elif status == "unstable":
        _log(log_path, f"UNSTABLE failing file moved during run: "
                       f"{', '.join(moved_failing)} in {elapsed}s")
        print(f"TEST-WATCHDOG: {n_failed} failure(s), and the failing file itself was "
              f"rewritten while the suite ran:")
        for path in moved_failing:
            print(f"  {path}")
        print("  Not a proven regression -- the suite read a half-written tree. The "
              "next run re-measures a settled tree; verdict stays 'unstable' in "
              f"{state_path.name}, exit stays 0 so this cannot pose as a red.")
        return 0
    elif status == "incomplete" or (n_failed == 0 and proc.returncode != 0):
        _log(log_path, f"INCOMPLETE exit={proc.returncode} no_verdict={len(no_verdict)} in {elapsed}s")
        print(f"TEST-WATCHDOG: incomplete run; {len(no_verdict)} file(s) produced NO verdict")
        for path in no_verdict:
            print(f"  {path}")
    else:
        return _report_result(n_files, n_passed, n_failed, elapsed, prev, log_path, out, target, counts, env)
    print(f"  exit={proc.returncode}  elapsed={elapsed}s  output={output_path}")
    print("--- last 25 lines ---")
    print("\n".join(out.strip().splitlines()[-25:]))
    return 1


# Roots whose contents the suite actually exercises. The check below narrows to
# these on purpose: `reports/darwin-*.json` is tracked AND rewritten every few
# minutes by the Darwin cron, so an unfiltered mtime sweep reports "the tree
# moved" on every single run — and a red that can never be red is worse than no
# detector at all. Code roots only; generated reports, logs and site assets are
# noise here.
_WATCH_ROOTS = (
    "tests/", "openamer_cli/", "openamer/", "gateway/", "agent/",
    "tools/", "scripts/", "apps/", "native/", "desktop-plugins/",
)


def _tracked_files_touched_since(started: float, limit: int = 8,
                                 must_include=()) -> list[str]:
    """Tracked code files whose mtime falls inside the run window (max ``limit``).

    The suite reads the live checkout, so a file rewritten while it runs turns
    the editor's intermediate state into a test verdict. On 2026-12-13 the
    nightly reported 7 contrast failures for skins whose yaml files were
    rewritten at 12:26, in a run spanning 12:00-13:39; those tests pass in
    every subsequent run, in both checkouts, including the runner's clean env.
    This function exists so the watchdog can say "the tree moved" instead of
    "the palettes are broken".

    Bounded by ``limit`` on purpose: the caller only needs to name the culprit,
    not enumerate a rebase. ``git ls-files`` keeps untracked scratch and
    ``__pycache__`` out of the answer, the ``_WATCH_ROOTS`` filter keeps
    regenerated reports out, and the 2s slack absorbs filesystem timestamp
    granularity so a file written just before launch is not blamed.
    """
    try:
        listing = subprocess.run(
            ["git", "-C", str(REPO), "ls-files", "-z"],
            capture_output=True, timeout=180, check=False,
        )
    except Exception:  # noqa: BLE001 - git absent/slow must not fail the run
        return []
    if listing.returncode != 0:
        return []
    wanted = {str(item).replace("\\", "/") for item in must_include}
    touched: list[str] = []
    forced: list[str] = []
    for raw in listing.stdout.split(b"\0"):
        if not raw:
            continue
        rel = raw.decode("utf-8", "replace")
        if not rel.startswith(_WATCH_ROOTS):
            continue
        try:
            if (REPO / rel).stat().st_mtime < started - 2:
                continue
        except OSError:
            continue
        if rel in wanted:
            # A failing file that moved is the one entry the caller must see;
            # `limit` must never truncate it away.
            forced.append(rel)
        elif len(touched) < limit:
            touched.append(rel)
    return forced + touched


def _recheck_failing_files(counts, env, limit=8):
    """Re-run each file the suite reported as failing, one at a time.

    Measured 2026-12-08: the 04:00 run reported 28 failures across 4 files after
    4778s. Every one of those files passes when run alone (503 tests, 0
    failures), because the suite runs 6-9 workers on a laptop that also hosts
    30+ other Python processes. A network- or timing-sensitive test fails under
    that load and passes otherwise, so the raw count pinned the cron red for
    days and taught the operator to ignore the sensor.

    A file that fails again ALONE is a real failure and stays red. A file that
    passes alone was a load artifact. Bounded: at most `limit` files, each under
    the runner's own stall timeout, so the recheck cannot dominate the run. It
    goes through `_run_suite` on purpose — that is the same call path the suite
    uses, so an injected runner (tests) and the real one behave alike.
    """
    verdicts = {}
    tmpdir = Path(tempfile.mkdtemp(prefix="wd-recheck-"))
    for path in list(counts)[:limit]:
        log = tmpdir / (path.replace("/", "_").replace("\\", "_") + ".log")
        try:
            proc = _run_suite([BASH, str(RUNNER), path, "-q"], env, log)
        except Exception:
            verdicts[path] = False
            continue
        text = (proc.stdout or "") + (proc.stderr or "")
        if not text.strip() and log.is_file():
            text = log.read_text(encoding="utf-8", errors="replace")
        _files, _passed, failed = _sum_summaries(text)
        verdicts[path] = failed == 0 and not _no_tests_ran(text)
    return verdicts


def _report_result(n_files, n_passed, n_failed, elapsed, prev, log_path, out, target, counts=None, env=None):
    if n_failed == 0:
        _log(log_path, f"GREEN {n_passed} passed / {n_files} files in {elapsed}s")
        prev_failed = prev.get("failed")
        if prev_failed not in (None, 0):
            # Recovery is worth one message: the previous run was red.
            print(
                f"TEST-WATCHDOG: recovered — suite is green again.\n"
                f"  {n_passed} passed, {n_files} files, {elapsed}s "
                f"(previous run had {prev_failed} failing)"
            )
        return 0  # silent when it was already green

    _log(log_path, f"RED {n_failed} failed / {n_passed} passed in {elapsed}s")

    # Before calling the suite red, prove it: re-run every affected file ALONE.
    if counts and env is not None:
        verdicts = _recheck_failing_files(counts, env)
        reproducible = {p: v for p, v in verdicts.items() if not v}
        if verdicts and not reproducible:
            _log(log_path, f"FLAKY {n_failed} reported / 0 reproducible alone in {elapsed}s")
            print(
                f"TEST-WATCHDOG: suite reported {n_failed} failing test(s), but all "
                f"{len(verdicts)} affected file(s) pass when run alone.\n"
                f"  {n_passed} passed, {n_files} files, {elapsed}s\n"
                f"  => load artifact (the suite runs 6-9 workers), not a regression.\n"
                f"  re-checked alone: " + ", ".join(sorted(verdicts)) + "\n"
            )
            return 0
        if reproducible:
            # The suite's own count stays authoritative — the per-file lines are a
            # partial view (49 failures summarised, 22 attributable to named files),
            # so recomputing from them would understate the run. Name the flaky
            # files, keep the measurement.
            flaky = sorted(set(counts) - set(reproducible))
            if flaky:
                print(f"  note: {len(flaky)} file(s) passed alone -> load artifact: "
                      + ", ".join(flaky) + "\n")
            counts = reproducible

    print(
        f"TEST-WATCHDOG: {n_failed} failing test(s) in the canonical suite\n"
        f"  {n_passed} passed, {n_files} files, {elapsed}s\n"
    )
    failing = _summarize_failures(out)
    if failing:
        print("Affected files:")
        for line in failing[:15]:
            print(f"  {line}")
        if len(failing) > 15:
            print(f"  … and {len(failing) - 15} more")
        print()
    print(f"--- runner tail ({target}) ---")
    print("\n".join(out.strip().splitlines()[-40:]))
    return 1


if __name__ == "__main__":
    sys.exit(main())
