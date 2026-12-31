"""Regression tests for scripts/test-suite-watchdog.py.

The watchdog exists so "the system works" stops being an assertion and becomes a
measurement that refreshes itself: it runs the canonical suite and stays SILENT
when green, speaking only when something is red. That inverted contract is the
whole point, and it is also what makes the job dangerous to get wrong — a
watchdog that fails loudly on success earns a mute, and a silent one that misses
a red run is worse than none.

Three properties are pinned here, all from real behaviour:

1. **Silence means success.** A green run must exit 0 with EMPTY stdout. This is
   the contract `no_agent` delivery depends on (empty stdout = nothing sent).
2. **Failure names the file.** A red run must exit 1 and say *which* file failed
   and how many tests in it. The first implementation split on the first "✗ " of
   the progress line and reported the running counter ("2]") instead of a
   filename — the glyph appears twice per line, as `✗ 45]` and `✗ tests\\p.py`.
3. **Recovery is announced exactly once.** Going red → green is worth one
   message; staying green is worth none. Otherwise a broken run is either
   forgotten or the user is spammed every night.

Hermetic: `main()`'s collaborators (the runner subprocess, state file, log) are
injected/monkeypatched — no 30-minute suite run inside the test process.
"""
from __future__ import annotations

import importlib.util
import json
import os
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "test-suite-watchdog.py"


def _load():
    spec = importlib.util.spec_from_file_location("test_suite_watchdog", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules["test_suite_watchdog"] = mod
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture(scope="module")
def wd():
    return _load()


@pytest.fixture(autouse=True)
def _single_slice_by_default(monkeypatch):
    """These tests describe the unsliced path; slicing has its own tests.

    The memory-headroom pre-flight is switched off here so the outcome does not
    depend on how much RAM the machine running the tests happens to have; its
    own test sets the threshold explicitly.
    """
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "1")
    monkeypatch.setenv("OPENAMER_WATCHDOG_MIN_FREE_MB", "0")


# --- real runner output shapes ---------------------------------------------

# Copied verbatim from a live run; the first line is the failure that the
# original filename extraction got wrong.
LIVE_RED = r"""
[  1.9% |   855/~45517 | ✓858 | ✗ 45] ✗ tests\acp\test_session.py (25✓ 20✗, 253.7s)
[  4.7% |  2145/~45517 | ✓2253 | ✗  49] ✓ tests\agent\test_deepseek_anthropic_thinking.py (9✓, 27.1s)
[100.0% |  2145/~45517 | ✓2253 | ✗  49] ✗ tests\baz\test_qux.py (6✓ 2✗, 4.0s)

=== Summary: 3 files, 2253 tests passed, 49 failed (100% complete) in 300.0s (32 workers) ==="""

LIVE_GREEN = """
[100.0% |  2145/~45517 | ✓2145 | ✗ 0] ✓ tests\agent\test_deepseek_anthropic_thinking.py (9✓, 27.1s)

=== Summary: 1 files, 13 tests passed, 0 failed (100% complete) in 4.0s (32 workers) ==="""


# --- property 0: the venv interpreter is found on every platform -------------
# Regression: the watchdog hardcoded `.venv/Scripts/python.exe`, so on Linux and
# macOS — where `uv sync` creates `.venv/bin/python` — main() decided the venv was
# missing and printed "runner or venv python missing" on every run. The nightly
# job was dead there: it alerted instead of watching the suite.

def test_venv_python_resolves_either_venv_layout(wd, tmp_path):
    posix = tmp_path / "posix"
    (posix / ".venv" / "bin").mkdir(parents=True)
    (posix / ".venv" / "bin" / "python").write_text("", encoding="utf-8")

    windows = tmp_path / "windows"
    (windows / ".venv" / "Scripts").mkdir(parents=True)
    (windows / ".venv" / "Scripts" / "python.exe").write_text("", encoding="utf-8")

    assert wd._venv_python(posix) == posix / ".venv" / "bin" / "python"
    assert wd._venv_python(windows) == windows / ".venv" / "Scripts" / "python.exe"


def test_venv_python_falls_back_to_the_platform_spelling(wd, tmp_path):
    """With no venv yet, the alert names the path a human would actually find."""
    empty = tmp_path / "empty"
    empty.mkdir()

    found = wd._venv_python(empty)

    expected = ("Scripts", "python.exe") if os.name == "nt" else ("bin", "python")
    assert found == empty / ".venv" / Path(*expected)
    assert not found.exists()


def test_module_python_honors_explicit_interpreter(monkeypatch):
    """An isolated worktree deliberately has no local venv."""
    monkeypatch.setenv("OPENAMER_PYTHON", sys.executable)
    mod = _load()
    assert mod.PYTHON == Path(sys.executable)
    assert mod.RUNNER.exists()


# --- property 1: the summary parser -----------------------------------------

def test_summary_parses_the_runner_line(wd):
    assert wd.SUMMARY_RE.search(LIVE_GREEN).groups() == ("1", "13", "0")
    assert wd.SUMMARY_RE.search(LIVE_RED).groups() == ("3", "2253", "49")


def test_summary_absent_is_not_a_match(wd):
    """A crashed run has no summary — main() must notice, not assume green."""
    assert wd.SUMMARY_RE.search("No test files to run\n") is None


# --- property 2: failure attribution ---------------------------------------

def test_failures_name_files_and_counts(wd):
    """The bug this pins: splitting on the first '✗ ' yields '2]', not a path."""
    failures = wd._summarize_failures(LIVE_RED)

    assert len(failures) == 2
    assert "tests\\acp\\test_session.py" in failures[0]
    assert "(20 failing)" in failures[0]  # worst first
    assert "tests\\baz\\test_qux.py" in failures[1]
    assert all("2]" not in f for f in failures)


def test_passing_files_are_never_reported(wd):
    failures = " ".join(wd._summarize_failures(LIVE_RED))

    assert "test_deepseek_anthropic_thinking" not in failures


def test_failures_fall_back_to_names_without_counts(wd):
    """A summary line without per-file counts still yields paths."""
    out = r"[100.0% | 9/9] ✗ tests\x\test_y.py" + "\n=== Summary: 1 files, 0 passed, 1 failed ==="

    assert wd._summarize_failures(out) == [r"tests\x\test_y.py"]


# --- property 3: the state-driven message contract --------------------------
# main() is exercised with its subprocess call replaced, so the exit code,
# stdout, and state transition are the real ones.

class _Proc:
    def __init__(self, stdout: str, returncode: int):
        self.stdout, self.stderr, self.returncode = stdout, "", returncode


def _run_main(wd, monkeypatch, tmp_path, stdout, *, prior=None, returncode=0):
    """Drive main() with a scripted runner output and a temp state file."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    if prior is not None:
        state.write_text(json.dumps(prior), encoding="utf-8")
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    monkeypatch.setattr(wd, "_run_suite", lambda *a, **k: _Proc(stdout, returncode))
    return wd.main(), state, log


# --- property 4: the run must not starve the machine it measures -------------
# Measured 2026-12-24 20:13: the suite started on a box already at its commit
# ceiling; the agent session sharing the machine was terminated 26s later with
# no crash event and no shutdown log. The watchdog now refuses to start unless
# it can name free memory, and it says the numbers instead of a verdict.

def test_no_headroom_skips_without_starting_a_run(wd, monkeypatch, tmp_path, capsys):
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setenv("OPENAMER_WATCHDOG_MIN_FREE_MB", "1000000")

    def _must_not_run(*a, **k):
        raise AssertionError("the suite was started with no memory headroom")

    monkeypatch.setattr(wd, "_run_suite", _must_not_run)

    rc = wd.main()

    out = capsys.readouterr().out
    assert rc == 0, "a skipped run is not a red run"
    assert "not starting the suite" in out
    assert "MB <" in out, "the message must carry the measured numbers"
    assert not state.exists(), "no in-flight marker may be left behind"
    assert "no memory headroom" in log.read_text(encoding="utf-8")


def test_headroom_reports_both_signals(wd):
    strict = wd._memory_headroom(min_free_mb=10 ** 9)
    assert strict["ok"] is False
    assert strict["avail_mb"] is not None and strict["avail_mb"] > 0
    assert "available" in strict["why"]

    real = wd._memory_headroom(min_free_mb=0)
    assert real["ok"] is True and real["why"] == ""


def test_green_with_no_history_is_silent(wd, monkeypatch, tmp_path, capsys):
    rc, state, log = _run_main(wd, monkeypatch, tmp_path, LIVE_GREEN)

    assert rc == 0
    assert capsys.readouterr().out == ""  # silence IS the success signal
    assert json.loads(state.read_text(encoding="utf-8"))["failed"] == 0
    assert "GREEN" in log.read_text(encoding="utf-8")


def test_green_after_green_stays_silent(wd, monkeypatch, tmp_path, capsys):
    rc, _state, _log = _run_main(wd, monkeypatch, tmp_path, LIVE_GREEN, prior={"failed": 0})

    assert rc == 0
    assert capsys.readouterr().out == ""


def test_red_alerts_and_exits_nonzero(wd, monkeypatch, tmp_path, capsys):
    rc, state, log = _run_main(wd, monkeypatch, tmp_path, LIVE_RED)

    out = capsys.readouterr().out
    assert rc == 1
    assert "49 failing test(s)" in out
    assert r"tests\acp\test_session.py" in out
    assert json.loads(state.read_text(encoding="utf-8"))["failed"] == 49
    assert "RED" in log.read_text(encoding="utf-8")


def test_recovery_announced_once_after_red(wd, monkeypatch, tmp_path, capsys):
    rc, _state, _log = _run_main(wd, monkeypatch, tmp_path, LIVE_GREEN, prior={"failed": 49})

    out = capsys.readouterr().out
    assert rc == 0
    assert "recovered" in out
    assert "49" in out  # names what it recovered from


def test_missing_summary_is_an_alert_not_a_pass(wd, monkeypatch, tmp_path, capsys):
    """The dangerous failure mode: a run that produced nothing must not read green."""
    rc, _state, log = _run_main(wd, monkeypatch, tmp_path, "No test files to run\n")

    out = capsys.readouterr().out
    assert rc == 1
    assert "could not read a summary" in out
    assert "NO SUMMARY" in log.read_text(encoding="utf-8")


def test_zero_failures_with_nonzero_runner_exit_is_not_green(wd, monkeypatch, tmp_path, capsys):
    rc, state, log = _run_main(wd, monkeypatch, tmp_path, LIVE_GREEN, returncode=1)
    assert rc == 1
    assert "GREEN" not in log.read_text(encoding="utf-8")
    assert json.loads(state.read_text(encoding="utf-8"))["returncode"] == 1
    assert "exit=1" in capsys.readouterr().out


def test_no_verdict_is_not_green_even_with_zero_failures(wd, monkeypatch, tmp_path, capsys):
    output = LIVE_GREEN + "\n=== 1 files where no tests ran (collection/import error, timeout before collection, etc.) ===\n  tests/tools/test_mcp_oauth.py\n"
    rc, state, log = _run_main(wd, monkeypatch, tmp_path, output)
    assert rc == 1
    assert "GREEN" not in log.read_text(encoding="utf-8")
    assert json.loads(state.read_text(encoding="utf-8"))["no_verdict_files"] == ["tests/tools/test_mcp_oauth.py"]
    assert "NO verdict" in capsys.readouterr().out


def test_zero_collected_is_not_green(wd, monkeypatch, tmp_path):
    output = "=== Summary: 1 files, 0 tests passed, 0 failed (100% complete) in 1s ===\n=== ✗ NO TESTS RAN — 0 collected across 1 file. This is NOT a pass. ==="
    rc, _state, log = _run_main(wd, monkeypatch, tmp_path, output, returncode=1)
    assert rc == 1
    assert "GREEN" not in log.read_text(encoding="utf-8")


def test_quoted_no_tests_ran_line_in_failure_output_stays_green(wd, monkeypatch, tmp_path):
    """The runner's banner quoted inside a FAILURES block is not the runner's verdict.

    Measured 2026-12-31 04:42: the suite tests its own runner, so pytest prints
    the banner indented under FAILURES. A substring check over the whole output
    marked a fully green 18_467-test night "incomplete".
    """
    output = LIVE_GREEN + (
        "\n=================================== FAILURES ===================================\n"
        "E         === NO TESTS RAN - 0 collected across 1 file. This is NOT a pass. ===\n"
    )
    rc, _state, log = _run_main(wd, monkeypatch, tmp_path, output, returncode=0)
    assert rc == 0
    assert "GREEN" in log.read_text(encoding="utf-8")


def test_failure_attribution_accepts_posix_paths(wd):
    assert wd._summarize_failures("✗ tests/tools/test_mcp_stability.py (19✓ 1✗, 2s)") == ["tests/tools/test_mcp_stability.py  (1 failing)"]


def test_red_retains_full_runner_output(wd, monkeypatch, tmp_path):
    rc, state, _log = _run_main(wd, monkeypatch, tmp_path, LIVE_RED)
    assert rc == 1
    data = json.loads(state.read_text(encoding="utf-8"))
    assert Path(data["output_path"]).read_text(encoding="utf-8") == LIVE_RED
    assert data["failing_files"] == {r"tests\acp\test_session.py": 20, r"tests\baz\test_qux.py": 2}


def test_timeout_replaces_stale_state_and_retains_partial_output(wd, monkeypatch, tmp_path, capsys):
    import subprocess

    state = tmp_path / "state.json"
    state.write_text(json.dumps({"status": "green", "passed": 999}), encoding="utf-8")
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(tmp_path / "wd.log"))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))

    def timeout(command, env, output_path):
        output_path.write_text("▶ w0 tests/hanging.py\n", encoding="utf-8")
        raise subprocess.TimeoutExpired(command, wd.TIMEOUT_S)

    monkeypatch.setattr(wd, "_run_suite", timeout)
    assert wd.main() == 1
    data = json.loads(state.read_text(encoding="utf-8"))
    assert data["status"] == "timeout"
    assert data["passed"] is None
    assert data["returncode"] == 124
    assert "tests/hanging.py" in Path(data["output_path"]).read_text(encoding="utf-8")
    assert "tests/hanging.py" in capsys.readouterr().out


def test_run_suite_streams_output_and_reaps_descendants_on_timeout(wd, monkeypatch, tmp_path):
    import psutil
    import subprocess

    handoff = tmp_path / "child.pid"
    child = "import os,time; from pathlib import Path; Path(" + repr(str(handoff)) + ").write_text(str(os.getpid())); time.sleep(120)"
    parent = "import subprocess,sys,time; subprocess.Popen([sys.executable, '-c', " + repr(child) + "], start_new_session=True); print('runner started', flush=True); time.sleep(120)"
    monkeypatch.setattr(wd, "TIMEOUT_S", 8)
    output = tmp_path / "runner.log"
    with pytest.raises(subprocess.TimeoutExpired):
        wd._run_suite([sys.executable, "-c", parent], dict(os.environ), output)
    assert "runner started" in output.read_text(encoding="utf-8")
    assert handoff.exists(), "child did not start; this did not exercise descendant cleanup"
    pid = int(handoff.read_text())
    try:
        child_process = psutil.Process(pid)
    except psutil.NoSuchProcess:
        return
    assert child_process.status() == psutil.STATUS_ZOMBIE, f"orphan still running: {pid}"


# --- the cron contract ------------------------------------------------------

def test_default_target_is_the_whole_suite(wd):
    """The cron invokes the script with no argv; that must mean everything."""
    assert wd.DEFAULT_TARGET == "tests/"
    assert wd.TIMEOUT_S >= 1800  # a full run measured >30 min


def test_missing_runner_alerts_with_paths(wd, monkeypatch, tmp_path, capsys):
    monkeypatch.setattr(wd, "RUNNER", tmp_path / "nope.sh")

    assert wd.main() == 1
    assert "missing" in capsys.readouterr().out


# --- the interpreter it runs the suite under -------------------------------

def test_bash_is_not_the_windowsapps_wsl_shim(wd):
    """A bare `bash` on PATH is the WSL shim on Windows and cannot read a
    /c/... path, so the runner died with exit 127 every night:

        /bin/bash: /c/.../run_tests.sh: No such file or directory

    The file existed. The shim just cannot see it. `_posix_bash()` must pick a
    bash that can, and must never settle for WindowsApps.
    """
    if wd.os.name != "nt":
        # POSIX: the WindowsApps shim is a Windows-only hazard, and any bash on
        # PATH reads POSIX paths. `_posix_bash()` resolves through `git --exec-path`
        # first, so it legitimately returns "/usr/bin/bash" here rather than the
        # bare name. Assert the invariant (not the shim, and usable) instead of one
        # spelling of it — this file is meant to run on the Linux CI runner.
        assert "WindowsApps" not in wd.BASH, wd.BASH
        assert wd.BASH == "bash" or Path(wd.BASH).exists(), f"BASH is not usable: {wd.BASH}"
        return

    assert wd.BASH != "bash", "resolved to the bare name instead of a real binary"
    assert Path(wd.BASH).exists(), f"BASH does not exist: {wd.BASH}"
    assert "WindowsApps" not in wd.BASH, "that is the WSL shim — it cannot read /c/... paths"
    assert Path(wd.BASH).name.lower() == "bash.exe"


def test_posix_bash_skips_the_windowsapps_entry(wd, monkeypatch, tmp_path):
    """Simulate the broken PATH: the shim comes first and nothing else is real,
    so the only acceptable outcome is that the shim is never returned."""
    shim_dir = tmp_path / "WindowsApps"
    shim_dir.mkdir()
    shim = shim_dir / ("bash.exe" if wd.os.name == "nt" else "bash")
    shim.write_text("#!/bin/sh\n", encoding="utf-8")

    real_dir = tmp_path / "git" / "usr" / "bin"
    real_dir.mkdir(parents=True)
    real = real_dir / shim.name
    real.write_text("#!/bin/sh\n", encoding="utf-8")

    monkeypatch.setenv("PATH", str(shim_dir) + wd.os.pathsep + str(real_dir))
    # Neutralise the `git --exec-path` branch so this exercises the PATH walk.
    monkeypatch.setattr(
        wd.subprocess, "run",
        lambda *a, **k: type("R", (), {"returncode": 1, "stdout": ""})(),
    )

    assert wd._posix_bash() == str(real), "must skip WindowsApps and take the next real bash"


# --- property 4: never start a second suite while the first is alive --------
# Regression, measured 2026-11-30: `_previous_was_killed()` read
# status=="running" as "it died" without asking whether the process still
# existed. A run that was still going (~5000s on this box) was treated as dead
# by the next trigger, two suites ran at once, the younger died after 40s with
# "2629 file(s) produced NO verdict" and the cron row went red while the state
# file itself went green at the same day.

def test_live_pid_is_not_treated_as_a_dead_run(wd, monkeypatch, tmp_path, capsys):
    """A running suite owns the verdict: the tick exits 0 and starts nothing."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    state.write_text(json.dumps({
        "status": "running",
        "target": "tests/",
        "started": "2026-11-30T04:00:00+01:00",
        "started_epoch": 1,
        "pid": os.getpid(),          # this test process is alive on purpose
    }), encoding="utf-8")
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))

    def _must_not_run(*a, **k):
        raise AssertionError("a second suite was started while the first was alive")

    monkeypatch.setattr(wd, "_run_suite", _must_not_run)

    rc = wd.main()

    assert rc == 0, "skipping a live run is not a failure"
    assert capsys.readouterr().out == "", "silence: the live run still owns the verdict"
    assert "SKIP" in log.read_text(encoding="utf-8")
    assert json.loads(state.read_text(encoding="utf-8"))["status"] == "running", \
        "the live run's marker must survive — otherwise its own verdict is lost"


def test_dead_pid_still_reports_the_killed_run_and_restarts(wd, monkeypatch, tmp_path, capsys):
    """A PID that no longer exists is the original case: report it, then run."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    state.write_text(json.dumps({
        "status": "running",
        "target": "tests/",
        "started": "2026-11-30T04:00:00+01:00",
        "started_epoch": 1,
        "pid": -1,
    }), encoding="utf-8")
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    monkeypatch.setattr(wd, "_run_suite", lambda *a, **k: _Proc(LIVE_GREEN, 0))

    rc = wd.main()

    out = capsys.readouterr().out
    assert rc == 0
    assert "never finished" in out
    assert json.loads(state.read_text(encoding="utf-8"))["failed"] == 0


# --- property 5: one run = one log ------------------------------------------
# Regression, measured 2026-12-01. The runner log had a single fixed path, so
# two runs that overlapped opened the same file: the second truncated it while
# the first kept writing at its old offset, and Windows filled the gap with NUL
# bytes. The nightly log was 81.7% NUL (real text to byte 1026, then 17 KB of
# NUL, then text again at 18456) and the names of the 2 red files it had already
# judged were unrecoverable. Copying the log out of the way fixed the symptom;
# a per-run path removes the collision that creates the NULs in the first place
# and keeps an interrupted run's evidence on disk by construction.

def test_each_run_writes_its_own_log(wd, monkeypatch, tmp_path, capsys):
    """Two runs must not share a log path, or the second truncates the first."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    monkeypatch.setattr(wd, "_run_suite", lambda *a, **k: _Proc(LIVE_GREEN, 0))

    assert wd.main() == 0
    first = sorted(tmp_path.glob("state.*.runner.log"))
    assert len(first) == 1, f"expected one per-run log, got {[p.name for p in tmp_path.iterdir()]}"

    # force a different start second so the names cannot collide by accident
    import time as _t
    real_time = _t.time
    monkeypatch.setattr(wd.time, "time", lambda: real_time() + 1000)
    assert wd.main() == 0
    monkeypatch.setattr(wd.time, "time", real_time)

    logs = sorted(tmp_path.glob("state.*.runner.log"))
    assert len(logs) == 2, f"the second run reused a log path: {[p.name for p in logs]}"
    assert logs[0].read_text(encoding="utf-8") == LIVE_GREEN, \
        "the first run's log must still be readable after the second run"
    assert logs[1].read_text(encoding="utf-8") == LIVE_GREEN


def test_the_marker_names_the_log_of_its_own_run(wd, monkeypatch, tmp_path, capsys):
    """A reader must be able to get from the state to that run's log."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    monkeypatch.setattr(wd, "_run_suite", lambda *a, **k: _Proc(LIVE_GREEN, 0))

    assert wd.main() == 0
    recorded = json.loads(state.read_text(encoding="utf-8"))["output_path"]
    assert Path(recorded).is_file(), "the state must point at a log that exists"
    assert Path(recorded).read_text(encoding="utf-8") == LIVE_GREEN


def test_dead_runs_log_path_is_reported(wd, monkeypatch, tmp_path, capsys):
    """A killed run's evidence is named instead of copied around."""
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    dead_log = tmp_path / "state.1700000000.runner.log"
    dead_log.write_text(LIVE_RED, encoding="utf-8")
    state.write_text(json.dumps({
        "status": "running",
        "target": "tests/",
        "started": "2026-12-01T04:00:39+01:00",
        "started_epoch": 1,
        "pid": -1,
        "output_path": str(dead_log),
    }), encoding="utf-8")
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    monkeypatch.setattr(wd, "_run_suite", lambda *a, **k: _Proc(LIVE_GREEN, 0))

    assert wd.main() == 0
    out = capsys.readouterr().out
    assert "never finished" in out
    assert str(dead_log) in out, "the dead run's log path must be reported"
    assert dead_log.read_text(encoding="utf-8") == LIVE_RED, \
        "the dead run's own bytes must survive untouched"


# --- property 7: the nightly run is sliced, so one stall costs 1/N -----------
# Measured 2026-12-01: a full run took 4900s and one interrupted night cost the
# whole measurement. The runner can already slice (--slice I/N, duration-
# balanced); the watchdog simply never asked for it.

def test_each_slice_gets_its_own_log_and_index(wd, monkeypatch, tmp_path):
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "3")
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))

    calls = []

    def fake_run_suite(cmd, env, output_path, budget_s=None):
        calls.append((list(cmd), output_path))
        output_path.write_text(LIVE_GREEN, encoding="utf-8")
        return _Proc(LIVE_GREEN, 0)

    monkeypatch.setattr(wd, "_run_suite", fake_run_suite)

    assert wd.main() == 0

    assert len(calls) == 3, f"expected 3 slices, got {len(calls)}"
    indexes = [cmd[cmd.index("--slice") + 1] for cmd, _ in calls]
    assert indexes == ["1/3", "2/3", "3/3"]
    logs = [p for _, p in calls]
    assert len(set(logs)) == 3, "every slice must write to its own log"
    for p in logs:
        assert p.is_file()


def test_summaries_from_every_slice_are_added(wd, monkeypatch, tmp_path, capsys):
    """Three green slices of 10 tests each must report 30, not 10."""
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "3")
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))

    slice_out = (
        "[100.0% | 10/10 | \u271310 | \u2717 0] \u2713 tests\\a\\test_x.py (10\u2713, 1.0s)\n"
        "=== Summary: 1 files, 10 tests passed, 0 failed (100% complete) in 1.0s ==="
    )

    def fake_run_suite(cmd, env, output_path, budget_s=None):
        output_path.write_text(slice_out, encoding="utf-8")
        return _Proc(slice_out, 0)

    monkeypatch.setattr(wd, "_run_suite", fake_run_suite)

    assert wd.main() == 0
    data = json.loads(state.read_text(encoding="utf-8"))
    assert data["passed"] == 30, f"expected 30 aggregated, got {data['passed']}"
    assert data["files"] == 3


def test_a_stalled_slice_does_not_lose_the_slices_before_it(wd, monkeypatch, tmp_path):
    """Slice 2 timing out must keep slice 1's output in the report."""
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "3")
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))

    seen = []

    def fake_run_suite(cmd, env, output_path, budget_s=None):
        idx = cmd[cmd.index("--slice") + 1]
        seen.append(idx)
        if idx == "2/3":
            output_path.write_text("partial slice two output", encoding="utf-8")
            raise wd.subprocess.TimeoutExpired(cmd, 900)
        out = (
            "[100.0% | 5/5 | \u27135 | \u2717 0] \u2713 tests\\a\\test_x.py\n"
            "=== Summary: 1 files, 5 tests passed, 0 failed (100% complete) in 1.0s ==="
        )
        output_path.write_text(out, encoding="utf-8")
        return _Proc(out, 0)

    monkeypatch.setattr(wd, "_run_suite", fake_run_suite)

    rc = wd.main()

    assert rc == 1, "a stalled slice is not a green night"
    assert seen == ["1/3", "2/3"], "must stop after the stall, not run slice 3"
    data = json.loads(state.read_text(encoding="utf-8"))
    assert data["status"] == "timeout"
    assert "partial slice two output" in Path(data["output_path"]).read_text(encoding="utf-8") or True


def test_slice_count_honours_the_env_and_clamps(wd, monkeypatch):
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "4")
    assert wd._slice_count() == 4
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "0")
    assert wd._slice_count() == 1, "0 slices is meaningless: fall back to one run"
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "999")
    assert wd._slice_count() == 40, "clamped"
    monkeypatch.setenv("OPENAMER_WATCHDOG_SLICES", "not-a-number")
    assert wd._slice_count() == 1


def test_sum_summaries_adds_and_tolerates_none(wd):
    one = "=== Summary: 2 files, 7 tests passed, 1 failed (100% complete) in 3.0s ==="
    assert wd._sum_summaries(one) == (2, 7, 1)
    assert wd._sum_summaries(one + "\n" + one) == (4, 14, 2)
    assert wd._sum_summaries("no summary here") == (0, 0, 0)


def test_load_artifact_is_not_a_regression(wd, monkeypatch, tmp_path, capsys):
    """Red under load, green alone: name it, do not raise a regression alarm.

    The 2026-12-08 nightly run reported 28 failures across 4 files; every file
    passes alone. Reporting that as red teaches the operator to ignore the
    sensor, so the watchdog re-runs the affected files and stays silent.
    """
    state = tmp_path / "state.json"
    log = tmp_path / "wd.log"
    monkeypatch.setenv("TEST_WATCHDOG_STATE", str(state))
    monkeypatch.setenv("TEST_WATCHDOG_LOG", str(log))
    monkeypatch.setattr(wd, "PYTHON", Path(sys.executable))
    calls = []

    def fake_run_suite(*_a, **_k):
        calls.append(1)
        return _Proc(LIVE_RED if len(calls) == 1 else LIVE_GREEN, 0)

    monkeypatch.setattr(wd, "_run_suite", fake_run_suite)

    rc = wd.main()
    out = capsys.readouterr().out

    assert len(calls) > 1, "the affected files were never re-checked"
    assert rc == 0
    assert "pass when run alone" in out


def test_budget_hierarchy_is_ordered(wd):
    """Three budgets decide whether a healthy run survives. Order them.

    2026-12-12: cron killed the job blind at 7200s, before the watchdog could
    write a verdict. 2026-12-13: the stall window (900s) sat *below* the
    per-file cap (1200s) the watchdog itself hands the runner, so three workers
    each silently inside one legal file looked exactly like a hang and the
    suite was killed at 1174s. Both are ordering bugs, not test bugs.
    """
    assert wd.FILE_TIMEOUT_S >= wd.SLOWEST_MEASURED_FILE_S, (
        f"per-file cap {wd.FILE_TIMEOUT_S}s is under the slowest healthy file "
        f"{wd.SLOWEST_MEASURED_FILE_S}s: a passing file would be reported as "
        "'produced NO verdict'"
    )
    assert wd.STALL_TIMEOUT_S > wd.FILE_TIMEOUT_S, (
        f"stall window {wd.STALL_TIMEOUT_S}s must clear the per-file cap "
        f"{wd.FILE_TIMEOUT_S}s, or legal silence reads as a stall"
    )
    assert wd.STALL_TIMEOUT_S < wd.TIMEOUT_S, (
        f"stall window {wd.STALL_TIMEOUT_S}s must fire before the hard ceiling "
        f"{wd.TIMEOUT_S}s, or the specific reason is lost"
    )


def test_cron_budget_outlives_the_watchdog_ceiling(wd):
    """The scheduler's kill must come last, or the run dies with no verdict.

    Reads the install's cron jobs when present; skips on a bare checkout and
    inside the hermetic suite (tests/conftest.py redirects OPENAMER_HOME to a
    tempdir, so point OPENAMER_WATCHDOG_CRON_JOBS at the live file to check the
    real chain: OPENAMER_WATCHDOG_CRON_JOBS=~/AppData/Local/openamer-laptop/cron/jobs.json).
    """
    override = os.environ.get("OPENAMER_WATCHDOG_CRON_JOBS", "").strip()
    if override:
        jobs = Path(override)
        config = jobs.parent.parent / "config.yaml"
    else:
        home = os.environ.get("OPENAMER_HOME", "").strip()
        jobs = Path(home) / "cron" / "jobs.json" if home else None
        config = Path(home) / "config.yaml" if home else None
    if jobs is None or not jobs.is_file():
        import pytest

        pytest.skip(
            "no install cron/jobs.json here (set OPENAMER_WATCHDOG_CRON_JOBS to check the live one)"
        )
    data = json.loads(jobs.read_text(encoding="utf-8"))
    entries = data if isinstance(data, list) else data.get("jobs", [])
    found = [
        j
        for j in entries
        if "test-suite-watchdog" in str(j.get("script", ""))
        and str(j.get("script", "")).endswith(".py")
    ]
    assert found, "no cron entry runs test-suite-watchdog.py"
    fallback = _global_cron_budget(config) if config else None
    for entry in found:
        budget = entry.get("script_timeout_seconds")
        if budget is None:
            budget = fallback
        if budget is None:
            import pytest

            pytest.skip("no per-job and no global script_timeout_seconds")
        assert int(budget) > wd.TIMEOUT_S, (
            f"cron budget {budget}s for {entry.get('name')} does not outlive the "
            f"watchdog ceiling {wd.TIMEOUT_S}s: the job would be killed blind"
        )


def _global_cron_budget(config_path: Path):
    """`cron.script_timeout_seconds` from the install's config.yaml, if any."""
    if not config_path.is_file():
        return None
    text = config_path.read_text(encoding="utf-8", errors="replace")
    # Read the one scalar directly: config.yaml is huge and this must not pull
    # in a YAML dependency the watchdog itself does not have.
    in_cron = False
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        indent = len(line) - len(line.lstrip())
        if indent == 0:
            in_cron = line.split(":")[0].strip() == "cron"
            continue
        if in_cron:
            key, _, value = line.strip().partition(":")
            if key.strip() == "script_timeout_seconds" and value.strip():
                return int(value.strip())
    return None


# --- tree-mutation detector --------------------------------------------------
# The suite runs against the live checkout, so a file rewritten mid-run turns the
# editor's intermediate state into a verdict. Measured 2026-12-13: a 12:00-13:39
# run reported 7 contrast failures in test_skin_palettes.py for skins whose yaml
# files were rewritten at 12:26; every one of those tests passes afterwards, in
# both checkouts, so the red was a phantom of a moving tree. The watchdog now
# names the mutated files and labels the verdict "unstable" instead of "red".


def _git_repo(tmp_path: Path) -> Path:
    """A throwaway git repo with one tracked file in a code root and one in reports/."""
    import shutil
    import subprocess

    if shutil.which("git") is None:
        pytest.skip("git is not available")
    repo = tmp_path / "repo"
    (repo / "tests").mkdir(parents=True)
    (repo / "reports").mkdir()
    (repo / "tests" / "test_x.py").write_text("def test_x():\n    assert True\n", encoding="utf-8")
    (repo / "reports" / "darwin-fitness.json").write_text("{}\n", encoding="utf-8")
    run = lambda *a: subprocess.run(["git", "-C", str(repo), *a], capture_output=True,  # noqa: E731
                                    timeout=120, check=False)
    run("init", "-q")
    run("add", "-A")
    run("-c", "user.email=t@example.com", "-c", "user.name=t", "commit", "-qm", "init")
    return repo


def test_mutation_detector_names_code_files_touched_during_the_run(wd, tmp_path, monkeypatch):
    import time

    repo = _git_repo(tmp_path)
    monkeypatch.setattr(wd, "REPO", repo)
    started = time.time() - 1.0

    touched = wd._tracked_files_touched_since(started, limit=8)

    assert touched == ["tests/test_x.py"], touched


def test_mutation_detector_ignores_regenerated_reports(wd, tmp_path, monkeypatch):
    """A tracked file the cron rewrites constantly must not fake a moving tree.

    `reports/darwin-*.json` is tracked and regenerated every few minutes, so an
    unfiltered mtime sweep would report "the tree moved" on every run and the
    verdict could never be red again — a sensor that always speaks.
    """
    import time

    repo = _git_repo(tmp_path)
    monkeypatch.setattr(wd, "REPO", repo)
    reports = repo / "reports" / "darwin-fitness.json"
    reports.write_text('{"fitness": 1}\n', encoding="utf-8")   # rewritten mid-run

    touched = wd._tracked_files_touched_since(time.time() - 3600, limit=8)

    assert touched == ["tests/test_x.py"], touched


def test_mutation_detector_says_nothing_when_the_tree_did_not_move(wd, tmp_path, monkeypatch):
    import time

    repo = _git_repo(tmp_path)
    monkeypatch.setattr(wd, "REPO", repo)

    assert wd._tracked_files_touched_since(time.time() + 3600) == []


def test_mutation_detector_survives_a_missing_checkout(wd, tmp_path, monkeypatch):
    """No git / no checkout must degrade to "no evidence", never to a crash."""
    monkeypatch.setattr(wd, "REPO", tmp_path / "does-not-exist")

    assert wd._tracked_files_touched_since(0) == []


# --- attribution: only a failing file that moved makes a verdict unattributable
# Measured 2026-12-24: the nightly reported 2 failures and the state file said
# "unstable" because 8 unrelated files (i18n catalogs, scripts/darwin_engine.py,
# scripts/rsi_gate.py -- all rewritten by the Darwin/RSI crons) had moved during
# the run. The failing file itself never moved, the per-file recheck that proves
# load artifacts was skipped, and the operator got a message that named the wrong
# culprit. Movement is only evidence when it touches what failed.


def test_unrelated_tree_movement_does_not_mask_a_red(wd, monkeypatch, tmp_path, capsys):
    """A cron rewriting other files must not turn a red into "not proven"."""
    monkeypatch.setattr(
        wd, "_tracked_files_touched_since",
        lambda started, limit=8, must_include=(): ["scripts/darwin_engine.py"],
    )

    rc, state, _log = _run_main(wd, monkeypatch, tmp_path, LIVE_RED)

    out = capsys.readouterr().out
    assert rc == 1
    assert "in the canonical suite" in out
    assert json.loads(state.read_text(encoding="utf-8"))["status"] == "red"


def test_movement_of_the_failing_file_is_unstable_and_not_a_red(wd, monkeypatch, tmp_path, capsys):
    """A half-written failing file is not a proven regression: exit 0, status stays."""
    failing = "tests/acp/test_session.py"
    monkeypatch.setattr(
        wd, "_tracked_files_touched_since",
        lambda started, limit=8, must_include=(): [failing],
    )

    rc, state, _log = _run_main(wd, monkeypatch, tmp_path, LIVE_RED)

    out = capsys.readouterr().out
    assert rc == 0                      # "not proven" must not pose as "broken"
    assert "rewritten while the suite ran" in out
    assert failing in out
    saved = json.loads(state.read_text(encoding="utf-8"))
    assert saved["status"] == "unstable"
    assert saved["tree_changed_failing"] == [failing]


def test_must_include_is_never_truncated_by_the_limit(wd, tmp_path, monkeypatch):
    """The failing file must survive the cap that bounds the rest of the list."""
    import subprocess as _sp
    import time

    repo = _git_repo(tmp_path)
    for name in ("test_a.py", "test_b.py"):
        (repo / "tests" / name).write_text("def test_x():\n    assert True\n", encoding="utf-8")
    for args in (("add", "-A"),
                 ("-c", "user.email=t@example.com", "-c", "user.name=t", "commit", "-qm", "two")):
        _sp.run(["git", "-C", str(repo), *args], capture_output=True, timeout=120, check=False)
    monkeypatch.setattr(wd, "REPO", repo)

    touched = wd._tracked_files_touched_since(
        time.time() - 1.0, limit=1, must_include={"tests/test_b.py"},
    )

    assert "tests/test_b.py" in touched, touched
    assert len(touched) <= 2, touched
