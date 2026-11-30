"""Regression: the runner must never hand an invalid inherited stdin to pytest.

Measured 2026-11-30 (07:34 run of the nightly watchdog):

    every one of 2629 test files died with
    OSError(9, 'Das Handle ist ungültig', None, 6, None)    # WinError 6
    raised inside subprocess._get_handles ->
    p2cread = _winapi.GetStdHandle(_winapi.STD_INPUT_HANDLE)

The watchdog is launched headless (cron / gateway), so STD_INPUT_HANDLE is
invalid. ``run_tests_parallel.py`` spawned its per-file pytest children without
``stdin``, so CPython took the inherited invalid handle, warned
``Making stdin inheritable failed`` and passed it to CreateProcess anyway --
CreateProcess rejected it before pytest was ever reached. The run then reported
``NO TESTS RAN`` and the serial retry failed identically, so the nightly
watchdog could not tell a broken suite from a broken launcher.

The fix is one keyword: ``stdin=subprocess.DEVNULL``. pytest never reads stdin,
so DEVNULL is the correct child stdin.

Two guards here:

* ``test_runner_passes_devnull_stdin_to_pytest`` -- behavioural unit guard on the
  spawn call itself (cross-platform, fast).
* ``test_headless_launch_still_yields_a_verdict`` -- the real end-to-end proof.
  A child process deliberately invalidates its own STD_INPUT_HANDLE via
  ``SetStdHandle(STD_INPUT_HANDLE, INVALID_HANDLE_VALUE)``, exactly the state
  the headless watchdog runs in, then invokes the runner. Without the fix this
  fails with WinError 6 for every file. Windows-only: the failure mode does not
  exist on POSIX, where a closed stdin is a plain EOF.
"""

from __future__ import annotations

import ctypes
import importlib.util
import re
import subprocess
import sys
import textwrap
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parent.parent
RUNNER = REPO / "scripts" / "run_tests_parallel.py"

_STD_INPUT_HANDLE = -10


def _load_runner():
    """Import scripts/run_tests_parallel.py by path (it is not a package)."""
    spec = importlib.util.spec_from_file_location("_rtp_stdin_probe", RUNNER)
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class _SpawnCaptured(Exception):
    """Sentinel raised by the fake Popen so no real child is ever started."""


def test_runner_passes_devnull_stdin_to_pytest(monkeypatch) -> None:
    """_run_one_file_once must pass stdin=DEVNULL explicitly.

    Without it CPython falls back to the inherited STD_INPUT_HANDLE, which is
    invalid under the headless watchdog. See module docstring.
    """
    runner = _load_runner()
    captured: dict = {}

    def fake_popen(cmd, **kwargs):
        captured["cmd"] = cmd
        captured.update(kwargs)
        raise _SpawnCaptured()

    monkeypatch.setattr(runner.subprocess, "Popen", fake_popen)

    with pytest.raises(_SpawnCaptured):
        runner._run_one_file_once(  # noqa: SLF001 — testing the spawn seam
            REPO / "tests" / "test_placeholder_never_used.py",
            ["-q"],
            REPO,
            10.0,
        )

    assert "stdin" in captured, (
        "run_tests_parallel.py spawned pytest without an explicit stdin; a "
        "headless launch then hands CreateProcess an invalid handle and every "
        "file dies with WinError 6 (see this module's docstring)."
    )
    assert captured["stdin"] is subprocess.DEVNULL, (
        f"pytest child stdin must be DEVNULL, got {captured['stdin']!r}"
    )
    # The command we guard is still a real pytest invocation.
    assert captured["cmd"][1:3] == ["-m", "pytest"]


@pytest.mark.skipif(
    sys.platform != "win32",
    reason="WinError 6 on an invalid inherited stdin is a Windows-only failure",
)
def test_headless_launch_still_yields_a_verdict(tmp_path: Path) -> None:
    """End-to-end: invalidate stdin, run the real runner, demand a verdict."""
    probe = tmp_path / "test_probe_headless.py"
    probe.write_text(
        textwrap.dedent(
            """
            def test_one():
                assert True

            def test_two():
                assert True
            """
        ),
        encoding="utf-8",
    )

    driver = tmp_path / "headless_driver.py"
    driver.write_text(
        textwrap.dedent(
            f"""
            import ctypes, runpy, sys

            # Reproduce the headless watchdog's std-handle state: no usable
            # STD_INPUT_HANDLE for this process.
            ctypes.windll.kernel32.SetStdHandle(
                {_STD_INPUT_HANDLE}, ctypes.c_void_p(-1)
            )

            runner = {str(RUNNER)!r}
            # -j 2 keeps the nested runner bounded: this test itself runs inside
            # an already-parallel suite, so it must not open another full pool.
            sys.argv = [runner, {str(probe)!r}, "-j", "2", "--", "-q"]
            runpy.run_path(runner, run_name="__main__")
            """
        ),
        encoding="utf-8",
    )

    proc = subprocess.run(
        [sys.executable, str(driver)],
        cwd=str(REPO),
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=300,
    )
    output = proc.stdout

    # The failure mode we are guarding against, stated explicitly so a
    # regression reports the real symptom instead of a vague red.
    assert "Das Handle ist ungültig" not in output, (
        "the runner handed CreateProcess an invalid stdin handle again:\n"
        + output[-2000:]
    )
    assert "still cannot start" not in output, output[-2000:]

    match = re.search(r"=== Summary: (\d+) files, (\d+) tests passed", output)
    assert match, "no Summary line in runner output:\n" + output[-2000:]
    files, passed = int(match.group(1)), int(match.group(2))
    assert files == 1, output[-2000:]
    assert passed == 2, f"expected 2 tests to run headless, got {passed}:\n" + output[-2000:]
    assert proc.returncode == 0, output[-2000:]
