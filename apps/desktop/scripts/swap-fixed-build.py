"""Swap the repaired desktop build into place once the app has been closed.

The running app holds files in ``release/win-unpacked``, so the swap cannot
happen while it is open. This waits for the process to disappear, then moves the
broken build aside and puts the rebuilt one at the path the user actually
launches.

Every path is derived from the script location, so the helper works in any
checkout — nothing here is tied to one machine::

    python apps/desktop/scripts/swap-fixed-build.py               # this checkout
    python apps/desktop/scripts/swap-fixed-build.py --desktop-dir <path/to/apps/desktop>
    python apps/desktop/scripts/swap-fixed-build.py --process OpenAmer --timeout 600

Layout it expects::

    <desktop-dir>/release/win-unpacked        live build the user launches
    <desktop-dir>/release/fix/win-unpacked    freshly built repair
    <desktop-dir>/release/fix-swap.log        append-only audit log

Exit codes: ``0`` swap done, ``1`` aborted (nothing to swap), ``2`` timed out
while the app kept running (nothing was touched).
"""

from __future__ import annotations

import argparse
import datetime
import os
import pathlib
import re
import shutil
import subprocess
import sys
import time

# <repo>/apps/desktop — parents[0] is this script's directory ("scripts"),
# parents[1] is the desktop app, parents[2] would already be "apps/".
DEFAULT_DESKTOP_DIR = pathlib.Path(__file__).resolve().parents[1]
DEFAULT_PROCESS = "OpenAmer"
DEFAULT_TIMEOUT = 0.0  # seconds; 0 == wait forever
DEFAULT_LOG_NAME = "fix-swap.log"
DEFAULT_POLL = 5.0  # seconds between process probes

_PROCESS_NAME_RE = re.compile(r"^[A-Za-z0-9_.\-]{1,120}$")


def _log(msg: str, log: pathlib.Path) -> None:
    log.parent.mkdir(parents=True, exist_ok=True)
    with log.open("a", encoding="utf-8") as fh:
        fh.write(f"{datetime.datetime.now().isoformat(timespec='seconds')} {msg}\n")


def normalize_process_name(name: str | None) -> str:
    """Validate the process name once, so it can never break out of the probe command."""
    cleaned = (name or DEFAULT_PROCESS).strip()
    if cleaned.lower().endswith(".exe"):
        cleaned = cleaned[:-4]
    if not _PROCESS_NAME_RE.match(cleaned):
        raise SystemExit(f"invalid process name: {name!r}")
    return cleaned


def probe_command(process: str) -> list[str]:
    """Platform command that reports how many instances of ``process`` run."""
    if os.name == "nt":
        return [
            "powershell", "-NoProfile", "-Command",
            f"Get-Process -Name '{process}' -ErrorAction SilentlyContinue "
            "| Measure-Object | Select-Object -ExpandProperty Count",
        ]
    return ["pgrep", "-x", process]


def app_process_count(process: str = DEFAULT_PROCESS) -> int:
    """How many instances run right now; 1 on any doubt, so we never swap early."""
    name = normalize_process_name(process)
    try:
        proc = subprocess.run(
            probe_command(name),
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
    except OSError:
        # Probe tool unavailable: a missing answer is not "not running".
        return 1
    out = (proc.stdout or "").strip()
    if os.name != "nt":
        return sum(1 for line in out.splitlines() if line.strip())
    try:
        return int(out or 0)
    except ValueError:
        return 1


def swap(live: pathlib.Path, fix: pathlib.Path, log: pathlib.Path) -> None:
    """Move the broken build aside and the repaired one into its place."""
    if not fix.exists():
        _log("ABORT: repaired build missing", log)
        raise SystemExit(1)
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    if live.exists():
        broken = live.parent / f"{live.name}.broken-{stamp}"
        shutil.move(str(live), str(broken))
        _log(f"broken build moved to {broken.name}", log)
    shutil.move(str(fix), str(live))
    _log(f"repaired build now at {live}", log)


def wait_for_exit(
    process: str,
    timeout: float,
    log: pathlib.Path,
    poll: float = DEFAULT_POLL,
) -> bool:
    """Block until no instance runs. False when ``timeout`` expired first."""
    waited = 0.0
    while app_process_count(process) > 0:
        if timeout and waited >= timeout:
            _log(f"ABORT: {process} still running after {int(waited)}s", log)
            return False
        time.sleep(poll)
        waited += poll
        if waited % 300 == 0:
            _log(f"still waiting ({int(waited)}s)", log)
    return True


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="swap-fixed-build",
        description=__doc__.splitlines()[0],
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__,
    )
    parser.add_argument(
        "--desktop-dir",
        type=pathlib.Path,
        default=DEFAULT_DESKTOP_DIR,
        help="apps/desktop directory of the checkout (default: %(default)s)",
    )
    parser.add_argument(
        "--process",
        default=DEFAULT_PROCESS,
        help="process that must exit before the swap (default: %(default)s)",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=DEFAULT_TIMEOUT,
        help="seconds to wait for the process; 0 waits forever (default: 0)",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    desktop_dir = pathlib.Path(args.desktop_dir).expanduser().resolve()
    live = desktop_dir / "release" / "win-unpacked"
    fix = desktop_dir / "release" / "fix" / "win-unpacked"
    log = desktop_dir / "release" / DEFAULT_LOG_NAME
    process = normalize_process_name(args.process)

    _log(
        f"watcher started; desktop_dir={desktop_dir} live={live.exists()} fix={fix.exists()}",
        log,
    )
    if not fix.is_dir():
        # Fail fast instead of watching forever for a build that is not there.
        _log(f"ABORT: repaired build missing at {fix}", log)
        return 1
    if not wait_for_exit(process, args.timeout, log):
        return 2
    try:
        swap(live, fix, log)
    except Exception as exc:  # noqa: BLE001 - report, never die silently
        _log(f"FAILED: {exc!r}", log)
        raise
    return 0


if __name__ == "__main__":
    sys.exit(main())
