#!/usr/bin/env python3
"""Activate a staged OpenAmer desktop build.

The running app keeps `app.asar` open with no delete sharing, so the archive can
never be replaced while it is up. This script therefore waits for the app to be
closed and only then swaps `app.asar` + `app.asar.unpacked` for the staged
`.new` pair.

Safety:
  * the staged pair is verified against its own asar index before anything moves
  * the live pair is moved aside, never overwritten
  * the result is verified again; any mismatch restores the previous pair
  * when the app is running or nothing is staged, it is silent and exits 0
"""

from __future__ import annotations

import argparse
import json
import os
import struct
import subprocess
import sys
import time
from pathlib import Path

DEFAULT_RESOURCES = Path(
    os.environ.get(
        "OPENAMER_DESKTOP_RESOURCES",
        r"C:\Users\damir\AppData\Local\openamer-laptop\openamer-agent\apps\desktop\release\win-unpacked\resources",
    )
)
CREATE_NO_WINDOW = 0x08000000


def app_running(name: str = "OpenAmer.exe") -> bool:
    """True while a process of that name is alive (the archive is locked then).

    tasklist emits the Windows ANSI code page, so decoding it as UTF-8 with
    strict errors kills the reader thread on a German system ("Gerät"). Decode
    with replacement instead: the filter result we look for is ASCII.
    """
    try:
        completed = subprocess.run(
            ["tasklist", "/FI", f"IMAGENAME eq {name}", "/NH"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=25,
            creationflags=CREATE_NO_WINDOW if sys.platform == "win32" else 0,
        )
    except (OSError, subprocess.SubprocessError):
        return False

    return name.lower() in (completed.stdout or "").lower()


def read_index(asar: Path) -> dict:
    """Parse the asar header: 4-byte sizes, then a length-prefixed JSON index."""
    with asar.open("rb") as handle:
        head = handle.read(16)

        if len(head) < 16:
            raise ValueError(f"{asar} is too short to be an asar archive")

        json_size = struct.unpack("<I", head[12:16])[0]
        payload = handle.read(json_size)

    return json.loads(payload.decode("utf-8"))


def verify(resources: Path, asar: Path, unpacked_name: str) -> list[tuple[str, object, object]]:
    """Every unpacked entry must exist on disk with exactly the indexed size."""
    index = read_index(asar)
    problems: list[tuple[str, object, object]] = []

    def walk(node: dict, prefix: str) -> None:
        for name, entry in (node.get("files") or {}).items():
            path = f"{prefix}/{name}" if prefix else name

            if "files" in entry:
                walk(entry, path)
            elif entry.get("unpacked"):
                target = resources / unpacked_name / path

                if not target.exists():
                    problems.append((path, entry.get("size"), "missing"))
                elif target.stat().st_size != entry.get("size"):
                    problems.append((path, entry.get("size"), target.stat().st_size))

    walk(index, "")

    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--resources", default=str(DEFAULT_RESOURCES))
    parser.add_argument("--process", default="OpenAmer.exe", help="process name that locks the archive")
    parser.add_argument("--force", action="store_true", help="skip the running-app check (tests only)")
    args = parser.parse_args()

    resources = Path(args.resources)
    staged_asar = resources / "app.asar.new"
    staged_dir = resources / "app.asar.unpacked.new"

    if not staged_asar.exists() or not staged_dir.exists():
        return 0

    if app_running(args.process) and not args.force:
        return 0

    problems = verify(resources, staged_asar, staged_dir.name)

    if problems:
        print(f"desktop-build-apply: staged build inconsistent ({len(problems)} problems), refusing")
        for path, expected, actual in problems[:5]:
            print(f"  {path}: index={expected} disk={actual}")

        return 2

    live_asar = resources / "app.asar"
    live_dir = resources / "app.asar.unpacked"
    stamp = time.strftime("%Y%m%d-%H%M%S")
    moved: list[tuple[Path, Path]] = []

    try:
        if live_asar.exists():
            backup = resources / f"app.asar.bak-{stamp}"
            os.replace(live_asar, backup)
            moved.append((backup, live_asar))

        if live_dir.exists():
            backup = resources / f"app.asar.unpacked.bak-{stamp}"
            os.replace(live_dir, backup)
            moved.append((backup, live_dir))

        os.replace(staged_asar, live_asar)
        os.replace(staged_dir, live_dir)

        # The stamp rides with the archive. Without this the resources kept the
        # stamp of the REPLACED build, so `openamer desktop` reported "up to date
        # (content stamp matches)" and the status bar named the old commit
        # (measured 20.12.26: new asar live, stamp still said 8fdc0eda).
        staged_stamp = resources / "install-stamp.json.new"
        live_stamp = resources / "install-stamp.json"

        if staged_stamp.exists():
            if live_stamp.exists():
                backup_stamp = resources / f"install-stamp.json.bak-{stamp}"
                os.replace(live_stamp, backup_stamp)
                moved.append((backup_stamp, live_stamp))

            os.replace(staged_stamp, live_stamp)
    except OSError as exc:
        for backup, original in reversed(moved):
            try:
                os.replace(backup, original)
            except OSError:
                pass

        print(f"desktop-build-apply: swap failed ({exc}), previous build restored")

        return 1

    problems = verify(resources, live_asar, live_dir.name)

    if problems:
        for backup, original in reversed(moved):
            try:
                os.replace(original, resources / f"{original.name}.rejected-{stamp}")
                os.replace(backup, original)
            except OSError:
                pass

        print(f"desktop-build-apply: post-swap verification failed ({len(problems)}), rolled back")

        return 1

    print("OpenAmer desktop build activated - the next start shows the new boot screen")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
