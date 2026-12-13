#!/usr/bin/env python3
"""Lifecycle tick — the periodic safety net behind the durable-work rule.

Runs every 15 minutes as a no-agent cron job. It measures and persists the stand;
it never restarts anything on its own, because a watchdog that also acts fights
the operator and hides the real fault.

Silent when everything is fine (the watchdog pattern). It prints — and exits
non-zero — only when something needs a human or the next session to act:

  * a monitored background process is gone
  * an active mission has a failed step
  * the ledger itself cannot be read or written

Usage:
    python lifecycle_tick.py            # silent unless something is wrong
    python lifecycle_tick.py --always   # print the stand every run
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mission_ledger import MissionLedger  # noqa: E402

# Organs whose death must be reported, not discovered later.
#
# 2026-12-09 (genesis audit): "online_learning" was added because that daemon is
# the 24/7 learning loop and its death was invisible -- the same audit found a
# stale scheduled task claiming to drive it (LastTaskResult=1 since 11.11) while
# the loop survived only through other paths.
#
# Deliberately NOT watched here:
#   * "gateway" -- the tick runs from the gateway's own cron; if the gateway is
#     gone the tick cannot report it. Three scheduled-task watchdogs plus
#     OpenAmer_PostBootCheck.vbs already cover that case.
#   * "llama-server" -- covered by gguf_keepalive (*/15). It also depends on the
#     corrected observer filter in mission_ledger._count_processes: the brain is
#     started with "-c 131072", which the old blanket "-c " filter hid.
WATCHED = ("npu_server", "tool_server", "online_learning")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--always", action="store_true", help="print the stand even when healthy")
    args = ap.parse_args()

    led = MissionLedger()
    try:
        state = led.tick(proc_patterns=WATCHED)
    except Exception as exc:  # noqa: BLE001 - a broken ledger is itself the finding
        print(f"LIFECYCLE: tick failed: {type(exc).__name__}: {exc}")
        return 1

    problems: list[str] = []
    for name in state["dead_processes"]:
        problems.append(f"background process not running: {name}")

    # Active but untouched for days: the agent believes this work is in progress
    # while nothing is doing it. Invisible in every other view.
    for m in state.get("stale_missions", []):
        problems.append(
            f"mission {m['mission']} is active but idle for {m['idle_days']} days "
            f"({m['progress']}, next={m['next_step']})")

    for m in led.open_missions():
        if m["failed"]:
            reasons = "; ".join(f"{f['id']}: {f['last_reason']}" for f in m["failed"])
            problems.append(f"mission {m['mission']} has a failed step — {reasons}")

    if problems:
        print("LIFECYCLE ATTENTION")
        for p in problems:
            print(f"  {p}")
        open_now = state["open_missions"]
        if open_now:
            print("  open missions:")
            for m in open_now:
                print(f"    {m['mission']} ({m['progress']}) next={m['next_step']}")
        print(f"  state: {led.tick_state}")
        return 1

    if args.always:
        print(f"lifecycle ok · {len(state['open_missions'])} open · "
              f"processes={state['processes']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
