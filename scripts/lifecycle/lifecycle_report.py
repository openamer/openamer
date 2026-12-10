#!/usr/bin/env python3
"""Daily stand report — what was finished, what is open, what is blocked.

Point 10 of the standing rule: every stop, restart and finished mission gets a
report of the ACTUAL state, not of intentions. This prints that state from disk.

Exit code is always 0 unless the ledger cannot be read: a report that is merely
"nothing open" is not a failure.
"""

from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mission_ledger import MissionLedger  # noqa: E402


def main() -> int:
    led = MissionLedger()
    try:
        state = led.tick()
        active = led.open_missions()
    except Exception as exc:  # noqa: BLE001
        print(f"LIFECYCLE REPORT FAILED: {type(exc).__name__}: {exc}")
        return 1

    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    out = [f"OpenAmer stand — {stamp}"]

    if not active:
        out.append("  no active missions")
    for m in active:
        out.append(f"  {m['mission']}: {m['progress']} · next={m['next_step']}")
        for f in m["failed"]:
            out.append(f"    BLOCKED {f['id']}: {f['last_reason']}")

    dead = state.get("dead_processes") or []
    out.append(
        "  processes: " + ", ".join(f"{k}={v}" for k, v in state["processes"].items())
        + (f" · DEAD: {', '.join(dead)}" if dead else "")
    )
    print("\n".join(out))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
