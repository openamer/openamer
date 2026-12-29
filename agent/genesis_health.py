"""Genesis health monitor: what is wired, what is verifiable, what is not.

The runtime measures the 24 directives (``genesis_runtime.tick``). This module
measures the *integration itself* -- the thing the mission calls a Genesis
Health Monitor:

* how many directives the live constitution loads, and whether it verifies;
* which integration points exist in the runtime and where they are wired;
* how many rule violations the gate recorded;
* whether any version was written without a regression attestation;
* (optionally) how many of the genesis tests passed on a real run.

Every number is read from a file or measured here; nothing is remembered.
``collect()`` returns a plain dict so the CLI, a cron script and a test can all
consume the same measurement instead of each counting differently.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path
from typing import Dict, List, Optional

REPO_ROOT = Path(__file__).resolve().parents[1]

#: Integration points that must exist for the constitution to be a system-wide
#: control layer rather than a prompt block. ``marker`` must appear in ``file``
#: -- that is the code-level proof the call site is there.
INTEGRATION_POINTS = (
    ("gateway.startup_integrity", "gateway/run.py", "startup_check"),
    ("gateway.housekeeping_tick", "gateway/run.py", "tick_if_due"),
    ("gateway.legislation_tick", "gateway/run.py", "legislation_tick_if_due"),
    ("context.system_prompt", "agent/system_prompt.py", "context_block"),
    ("gate.tool_executor_sequential", "agent/tool_executor.py", "gate_tool_call"),
    ("gate.agent_runtime_helpers", "agent/agent_runtime_helpers.py", "gate_tool_call"),
    ("constitution.version_store", "agent/directive_constitution.py", "_store_lock"),
    ("constitution.ledger_cross_check", "agent/directive_constitution.py", "_verify_ledger"),
    ("legislation.regression_gate", "agent/directive_legislation.py", "GateAttestation"),
    ("cli.genesis", "openamer_cli/subcommands/genesis.py", "--repair"),
)

#: The genesis test files. ``--tests`` runs them; without it the last recorded
#: evidence file is reported instead of a number nobody measured.
TEST_FILES = (
    "tests/agent/test_genesis_directives.py",
    "tests/agent/test_genesis_integration.py",
    "tests/agent/test_genesis_runtime.py",
    "tests/agent/test_genesis_enforcement.py",
    "tests/agent/test_genesis_dir16_security.py",
    "tests/agent/test_genesis_health.py",
    "tests/agent/test_directive_constitution.py",
    "tests/agent/test_directive_legislation.py",
    "tests/agent/test_directive_status.py",
    "tests/agent/test_directive_engine.py",
)


def _home() -> Path:
    from agent.genesis_runtime import state_dir

    return state_dir()


def report_dir() -> Path:
    return REPO_ROOT / "reports" / "genesis"


def health_path() -> Path:
    return report_dir() / "health.json"


def integration() -> List[dict]:
    """Every declared integration point, with the file+marker evidence."""
    rows: List[dict] = []
    for name, rel_path, marker in INTEGRATION_POINTS:
        path = REPO_ROOT / rel_path
        wired = False
        detail = "file missing"
        if path.is_file():
            try:
                text = path.read_text(encoding="utf-8", errors="replace")
                wired = marker in text
                detail = f"{rel_path} contains {marker!r}" if wired else f"{marker!r} not found"
            except OSError as exc:
                detail = f"unreadable: {exc}"
        rows.append({"point": name, "file": rel_path, "marker": marker, "wired": wired, "detail": detail})
    return rows


def _versions_dir() -> Path:
    from agent.directive_constitution import constitution_dir

    return constitution_dir()


def unverified_changes() -> List[dict]:
    """Versions that changed the text without a gate attestation.

    GENESIS (the seed) and ROLLBACK (a restore) do not need one. A REPAIR or
    RETIRE without ``gate.tests_passed`` would be exactly the hole DIR-16 is
    supposed to close, so it is listed. Versions written before the gate
    existed carry no ``gate`` key at all: they are reported, not hidden, and
    the one that matters is whether the list grows.
    """
    from agent.directive_constitution import versions

    out: List[dict] = []
    for record in versions(_versions_dir()):
        action = record.get("action")
        if action not in ("REPAIR", "RETIRE"):
            continue
        gate = record.get("gate")
        if not isinstance(gate, dict) or not gate.get("tests_passed"):
            out.append({"version": record.get("version"), "action": action,
                        "reason": record.get("reason", "")})
    return out


def run_tests(timeout: int = 1200) -> dict:
    """Run the genesis test files and return the measured outcome."""
    completed = subprocess.run(
        [sys.executable, "-m", "pytest", *TEST_FILES, "-q", "--tb=short", "-p", "no:cacheprovider"],
        cwd=str(REPO_ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace",
        timeout=timeout,
    )
    tail = ((completed.stdout or "") + (completed.stderr or "")).strip().splitlines()
    summary = tail[-1] if tail else ""
    return {
        "returncode": completed.returncode,
        "passed": completed.returncode == 0,
        "summary": summary[-300:],
        "files": len(TEST_FILES),
        "measured_at": time.time(),
        "runner": "pytest",
    }


def _last_tests() -> Optional[dict]:
    path = report_dir() / "test-evidence.json"
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def collect(with_tests: bool = False, timeout: int = 1200) -> dict:
    from agent import genesis_runtime as rt

    snapshot = rt.constitution_snapshot(force=True)
    state = rt.read_state() or {}
    rows = state.get("directives") or []
    summary = state.get("summary") or {}
    levels: Dict[str, int] = {}
    for row in rows:
        levels[row.get("status", "unknown")] = levels.get(row.get("status", "unknown"), 0) + 1

    points = integration()
    wired = sum(1 for p in points if p["wired"])

    tests = run_tests(timeout=timeout) if with_tests else _last_tests()
    if with_tests:
        try:
            report_dir().mkdir(parents=True, exist_ok=True)
            (report_dir() / "test-evidence.json").write_text(
                json.dumps(tests, indent=1, ensure_ascii=False), encoding="utf-8"
            )
        except OSError:
            pass

    result = {
        "measured_at": time.time(),
        "measured_at_iso": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "constitution": {
            "ok": snapshot["ok"],
            "version": snapshot["version"],
            "directives_loaded": snapshot["count"],
            "hash": snapshot["hash"],
            "problems": snapshot["problems"],
            "store": snapshot["store"],
        },
        "restricted": not snapshot["ok"],
        "runtime_state": {
            "measured_at_iso": state.get("measured_at_iso"),
            "aged_seconds": (
                round(time.time() - state["measured_at"], 1)
                if isinstance(state.get("measured_at"), (int, float)) else None
            ),
            "levels": levels,
            "runtime_summary": summary,
        },
        "integration": {
            "points": points,
            "wired": wired,
            "total": len(points),
            "missing": [p["point"] for p in points if not p["wired"]],
        },
        "violations": {"count": rt.violations_count(), "ledger": str(rt.violations_path())},
        "unverified_changes": unverified_changes(),
        "tests": tests,
        "ok": bool(
            snapshot["ok"]
            and wired == len(points)
            and not unverified_changes()
            and (tests is None or tests.get("passed"))
        ),
    }
    return result


def render_markdown(health: dict) -> str:
    c = health["constitution"]
    lines = [
        "# Genesis Health",
        "",
        f"measured: {health['measured_at_iso']}",
        "",
        f"- constitution: {'OK' if c['ok'] else 'FAILED'} -- v{c['version']:04d}, "
        f"{c['directives_loaded']} directives, hash `{c['hash']}`",
        f"- restricted mode: {health['restricted']}",
        f"- integration points wired: {health['integration']['wired']}/{health['integration']['total']}",
        f"- gate violations recorded: {health['violations']['count']}",
        f"- changes without a test attestation: {len(health['unverified_changes'])}",
    ]
    if c["problems"]:
        lines += ["", "## Integrity problems", ""] + [f"- {p}" for p in c["problems"]]
    if health["integration"]["missing"]:
        lines += ["", "## Missing integration points", ""] + [
            f"- {p}" for p in health["integration"]["missing"]
        ]
    tests = health.get("tests")
    lines += ["", "## Tests", ""]
    if tests:
        lines.append(
            f"- {'PASS' if tests.get('passed') else 'FAIL'} -- {tests.get('summary', '')} "
            f"({tests.get('files')} files)"
        )
    else:
        lines.append("- not measured yet (run `openamer genesis --health --tests`)")
    return "\n".join(lines) + "\n"
