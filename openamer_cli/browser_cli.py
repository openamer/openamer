"""``openamer browser`` — the local OpenAmer Browser (Electron).

The browser lives at ``OPENAMER_HOME/openamer-browser`` (or
``apps/browser/electron`` in a source checkout). Its start page and default
search engine point at the local OpenAmer Search engine.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

DEFAULT_HOME = Path.home() / "AppData" / "Local" / "openamer-laptop"


def _home() -> Path:
    return Path(os.environ.get("OPENAMER_HOME") or DEFAULT_HOME)


def browser_dir():
    candidates = [_home() / "openamer-browser"]
    candidates.append(Path(__file__).resolve().parents[1] / "apps" / "browser" / "electron")
    for c in candidates:
        if (c / "main.js").is_file() and (c / "package.json").is_file():
            return c
    return None


def cmd_browser(args) -> int:
    d = browser_dir()
    if d is None:
        print("OpenAmer Browser is not installed (openamer-browser/main.js missing).", file=sys.stderr)
        return 1
    if args.status:
        print(json.dumps({"installed": True, "dir": str(d), "node_modules": (d / "node_modules").is_dir()}))
        return 0
    npm = "npm.cmd" if os.name == "nt" else "npm"
    kwargs = {}
    if os.name == "nt":
        kwargs["creationflags"] = getattr(subprocess, "DETACHED_PROCESS", 0)
    subprocess.Popen([npm, "start"], cwd=str(d), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, **kwargs)
    print(f"OpenAmer Browser starting from {d}")
    return 0


def build_browser_parser(subparsers) -> None:
    p = subparsers.add_parser("browser", help="Open the OpenAmer Browser (search engine as start page)")
    p.add_argument("--status", action="store_true", help="show install path and whether dependencies are present")
    p.set_defaults(func=cmd_browser)
