#!/usr/bin/env python3
"""Genesis Health Monitor -- measure the integration itself, durably.

Runs as a no-agent cron script: quiet when healthy, prints the report when the
constitution does not verify, an integration point is missing, a change was
written without a test attestation, or the tests failed.

    python scripts/genesis_health_monitor.py --once            # measure, quiet
    python scripts/genesis_health_monitor.py --once --tests    # + run genesis tests
    python scripts/genesis_health_monitor.py --once --json     # machine-readable

Writes ``reports/genesis/health.json``, ``reports/genesis/HEALTH.md`` and one
line per run in ``reports/genesis/health-history.jsonl``.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def main() -> int:
    parser = argparse.ArgumentParser(description="Genesis Health Monitor")
    parser.add_argument("--once", action="store_true", help="run one measurement and exit")
    parser.add_argument("--tests", action="store_true", help="run the genesis test files now")
    parser.add_argument("--tests-if-stale", action="store_true",
                        help="run the genesis tests when the last evidence is older than 20h")
    parser.add_argument("--json", action="store_true", help="print JSON instead of markdown")
    parser.add_argument("--verbose", action="store_true", help="print even when healthy")
    args = parser.parse_args()

    from agent import genesis_health

    run_tests = args.tests
    if args.tests_if_stale and not run_tests:
        last = genesis_health._last_tests()
        age = time.time() - float(last.get("measured_at") or 0) if last else None
        run_tests = age is None or age > 20 * 3600
    health = genesis_health.collect(with_tests=run_tests)
    out_dir = genesis_health.report_dir()
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "health.json").write_text(
        json.dumps(health, indent=1, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    (out_dir / "HEALTH.md").write_text(genesis_health.render_markdown(health), encoding="utf-8")
    row = {
        "measured_at": time.time(),
        "ok": health["ok"],
        "restricted": health["restricted"],
        "directives_loaded": health["constitution"]["directives_loaded"],
        "wired": health["integration"]["wired"],
        "points": health["integration"]["total"],
        "violations": health["violations"]["count"],
        "unverified_changes": len(health["unverified_changes"]),
        "tests_passed": (health.get("tests") or {}).get("passed"),
    }
    with open(out_dir / "health-history.jsonl", "a", encoding="utf-8", newline="\n") as handle:
        handle.write(json.dumps(row, ensure_ascii=False) + "\n")

    if args.json:
        print(json.dumps(health, indent=2, ensure_ascii=False))
    elif not health["ok"] or args.verbose:
        print(genesis_health.render_markdown(health))
    # Quiet when healthy: a watchdog that reports every run is noise.
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
