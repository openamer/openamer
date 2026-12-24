#!/usr/bin/env python
"""Table-driven verification for the memory-pressure-guard plugin.

Proves three things with real assertions, not prose:
  1. under memory pressure a heavy test run is vetoed (block dict),
  2. a harmless sibling command is NOT vetoed (precision, no blanket kill),
  3. register(ctx) actually wires the pre_tool_call hook.

Run: python scripts/verify_memory_pressure_guard.py   (exit 0 = all pass)
"""

from __future__ import annotations

import importlib.util
import logging
import os
import sys
from pathlib import Path

PLUGIN = Path(__file__).resolve().parents[1] / "plugins" / "memory-pressure-guard" / "__init__.py"
TIGHT = {"free_phys_mb": 205.0, "free_commit_mb": 691.0, "total_phys_mb": 22294.0,
         "source": "test:tight"}
ROOMY = {"free_phys_mb": 6400.0, "free_commit_mb": 19000.0, "total_phys_mb": 22294.0,
         "source": "test:roomy"}

CASES = [
    # (label, memory, tool args, expect_block)
    ("pytest full gateway suite", TIGHT, {"command": "python -m pytest tests/gateway/ -q"}, True),
    ("bare pytest", TIGHT, {"command": "pytest -x tests/"}, True),
    ("npm run test", TIGHT, {"command": "npm run test"}, True),
    ("research suite script", TIGHT, {"command": "bash scripts/run_research_tests.sh --fast"}, True),
    ("env-prefixed pytest", TIGHT, {"command": "PYTHONPATH=. pytest tests/"}, True),
    ("chained after &&", TIGHT, {"command": "cd repo && pytest tests/gateway/"}, True),
    ("wrapped in bash -c", TIGHT, {"command": "bash -c 'pytest tests/gateway/'"}, True),
    ("list-form argv", TIGHT, {"argv": ["python", "-m", "pytest", "tests/"]}, True),
    ("grep for pytest", TIGHT, {"command": "grep -rn pytest openamer_cli/"}, False),
    ("git status", TIGHT, {"command": "git status --short"}, False),
    ("read a file", TIGHT, {"path": "C:/tmp/x.py"}, False),
    ("python script (not tests)", TIGHT, {"command": "python scripts/full_system_check.py"}, False),
    ("pytest with room", ROOMY, {"command": "pytest tests/gateway/"}, False),
]


def load():
    spec = importlib.util.spec_from_file_location("mpg", PLUGIN)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main() -> int:
    # The guard stands down inside CI on purpose (an ephemeral runner has no
    # desktop session to protect). This script verifies the DESKTOP behaviour, so
    # it must evaluate the guard in that mode no matter where it is invoked.
    for var in ("CI", "GITHUB_ACTIONS"):
        os.environ.pop(var, None)
    logging.disable(logging.CRITICAL)  # the guard logs each veto; keep output readable
    mod = load()
    failures = []

    for label, memory, args, expect_block in CASES:
        mod.memory_snapshot = lambda m=memory: dict(m)
        got = mod._on_pre_tool_call("terminal", args=args)
        blocked = isinstance(got, dict) and got.get("action") == "block"
        status = "PASS" if blocked == expect_block else "FAIL"
        if blocked != expect_block:
            failures.append(label)
        print(f"{status}  {label:28s} expect_block={expect_block!s:5s} got={blocked}")

    class Ctx:
        def __init__(self):
            self.hooks = {}

        def register_hook(self, name, fn):
            self.hooks[name] = fn

    ctx = Ctx()
    mod.register(ctx)
    wired = "pre_tool_call" in ctx.hooks
    print(f"{'PASS' if wired else 'FAIL'}  register() wires pre_tool_call  hooks={list(ctx.hooks)}")
    if not wired:
        failures.append("register")

    mod.memory_snapshot = lambda: mod._windows_memory() if sys.platform == "win32" else mod._posix_memory()
    live = mod.memory_snapshot()
    print(f"LIVE  free_commit={live['free_commit_mb']:.0f} MB "
          f"free_phys={live['free_phys_mb']:.0f} MB via {live['source']}")
    print("LIVE  verdict for pytest right now:",
          "BLOCK" if mod._on_pre_tool_call("terminal", {"command": "pytest tests/"}) else "ALLOW")

    print()
    if failures:
        print(f"FAILED: {len(failures)} -> {failures}")
        return 1
    print(f"ALL {len(CASES)} CASES + hook wiring PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
