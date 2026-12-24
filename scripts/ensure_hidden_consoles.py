#!/usr/bin/env python3
"""Self-healing guard: stop Windows children from flashing console windows.

The black-window fix lives in the *runtime* tree, which `openamer update` can
overwrite from the source repo. This re-applies the durable parts idempotently,
so a wiped environment heals on the next tick.

  1. `sitecustomize.py` in every `Lib/site-packages` — monkeypatches
     `subprocess.Popen` to add `CREATE_NO_WINDOW`. The broad fix; it covers
     scripts nobody touches.
  2. Scheduled tasks whose `<Command>` is a bare `python.exe` switch to the
     windowless `pythonw.exe` twin.

Silent when everything is already in place (watchdog pattern).
"""
from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME", Path.home() / "AppData/Local/openamer-laptop"))

SITECUSTOMIZE = '''"""OpenAmer: hide child console windows on Windows.

Imported automatically at interpreter startup by the ``site`` module for every
Python process in this environment. Without it, spawning a console child
(``powershell``, ``cmd``, a bare ``python.exe``) flashes a black window in the
user's foreground during cron / heartbeat / background work.

A caller that explicitly asks for a *new console* (``CREATE_NEW_CONSOLE``) is
left alone; everything else gains ``CREATE_NO_WINDOW``.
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

# Tasks whose payload is Python must run under pythonw.exe (windowless).
PY_TASKS = (
    "OpenAmer Laptop Stack Watchdog",
    "OpenAmer Self-Healing Watchdog",
    "openamer_online_learning",
    "OPENVID-Server",
)


def _schtasks(*args: str) -> str:
    """Run schtasks and return stdout (never raises on a non-zero exit)."""
    return subprocess.run(["schtasks", *args], capture_output=True, text=True,
                          encoding="utf-8", errors="replace", check=False).stdout


def discover_site_packages() -> list[Path]:
    """Every Lib/site-packages a Python process on this box may import from."""
    found: list[Path] = []
    for root in (HOME / "venv", HOME / "openamer-agent" / "venv",
                 Path.home() / "AppData/Roaming/uv/python",
                 Path.home() / "AppData/Local/Python"):
        if root.is_dir():
            found += [p for p in root.glob("*/Lib/site-packages") if p.is_dir()]
            direct = root / "Lib" / "site-packages"
            if direct.is_dir():
                found.append(direct)
    return list(dict.fromkeys(found))  # dedupe, keep order


def ensure_sitecustomize() -> list[str]:
    changed = []
    for sp in discover_site_packages():
        target = sp / "sitecustomize.py"
        try:
            if target.is_file() and target.read_text(encoding="utf-8") == SITECUSTOMIZE:
                continue
            target.write_text(SITECUSTOMIZE, encoding="utf-8", newline="\n")
            changed.append(str(target))
        except OSError as exc:  # unwritable site-packages — report, keep going
            changed.append(f"FAILED {target}: {exc}")
    return changed


def ensure_task_uses_pythonw() -> list[str]:
    changes = []
    for name in PY_TASKS:
        xml = _schtasks("/query", "/tn", name, "/xml")
        m = re.search(r"<Command>(.*?)</Command>", xml, re.DOTALL)
        if not m or "pythonw.exe" in m.group(1).lower():
            continue
        cmd = m.group(1).strip()
        if "python.exe" not in cmd.lower():
            continue
        new = re.sub(r"python\.exe", "pythonw.exe", cmd, flags=re.IGNORECASE)
        patched = re.sub(r"<Command>.*?</Command>",
                         lambda _m, v=new: f"<Command>{v}</Command>", xml, flags=re.DOTALL)
        tmp = Path(os.environ.get("TEMP", r"C:\tmp")) / f"_ensure_{abs(hash(name))}.xml"
        tmp.write_text(patched, encoding="utf-16")
        rc = subprocess.run(["schtasks", "/create", "/tn", name, "/xml", str(tmp), "/f"],
                            capture_output=True, check=False).returncode
        tmp.unlink(missing_ok=True)
        if rc == 0:
            changes.append(f"{name}: {cmd} -> {new}")
    return changes


def main() -> int:
    if sys.platform != "win32":
        return 0
    changes = ensure_sitecustomize() + ensure_task_uses_pythonw()
    if changes:
        print("hidden-console guard repaired:")
        print("\n".join(f"  - {c}" for c in changes))
    return 0


if __name__ == "__main__":
    sys.exit(main())
