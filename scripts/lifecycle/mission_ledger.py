#!/usr/bin/env python3
"""Mission ledger — durable state for work that must survive a stop or a reboot.

The problem this solves, measured: work lived in a chat transcript and in my head.
A killed session or a PC restart erased both. Nothing recorded *which step of which
mission was last confirmed*, so a resumed run could redo finished work or silently
skip the rest.

Design rules — each one exists because its absence loses data:

  * **Only confirmed steps count.** A step is recorded as done when it carries
    evidence (a path, a command output, a test name). A step I merely intended to
    do is not "in_progress" forever; it stays open and is reported as open.
  * **Append-only events, derived state.** ``events.jsonl`` is the audit trail and
    is never rewritten. ``missions/<id>.json`` is a projection that can be rebuilt
    from the log.
  * **Atomic writes.** Every file goes through tmp + os.replace, so a kill in the
    middle of a write cannot leave a half-written mission.
  * **Resume is a query, not a memory.** ``resume_plan()`` computes the next open
    step from the files on disk. It cannot be fooled by what a session remembers.

Usage (library):
    from mission_ledger import MissionLedger
    led = MissionLedger()
    led.start("beyond-all", goal="...", steps=["a", "b", "c"])
    led.confirm("beyond-all", "a", evidence="reports/x.json")

Usage (CLI):
    python scripts/lifecycle/mission_ledger.py status
    python scripts/lifecycle/mission_ledger.py resume <mission_id>
    python scripts/lifecycle/mission_ledger.py report <mission_id>
    python scripts/lifecycle/mission_ledger.py tick
"""

from __future__ import annotations

import json
import os
import platform
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME", Path.home() / "AppData" / "Local" / "openamer-laptop"))
BASE = HOME / "memory" / "lifecycle"


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _idle_days(updated_utc: str | None) -> float | None:
    """Days since the mission file was last written, or None if unparseable."""
    if not updated_utc:
        return None
    try:
        then = datetime.fromisoformat(updated_utc)
    except ValueError:
        return None
    if then.tzinfo is None:
        then = then.replace(tzinfo=timezone.utc)
    return round((datetime.now(timezone.utc) - then).total_seconds() / 86400.0, 1)


def _atomic_write(path: Path, text: str) -> None:
    """Write through tmp + replace so a kill cannot leave a torn file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
        fh.flush()
        os.fsync(fh.fileno())
    os.replace(tmp, path)


class MissionLedger:
    def __init__(self, base: Path | None = None) -> None:
        self.base = Path(base) if base else BASE
        self.missions = self.base / "missions"
        self.events = self.base / "events.jsonl"
        self.tick_state = self.base / "last_tick.json"
        self.missions.mkdir(parents=True, exist_ok=True)

    # ---------------------------------------------------------------- core

    def _append_event(self, record: dict) -> None:
        self.base.mkdir(parents=True, exist_ok=True)
        with open(self.events, "a", encoding="utf-8", newline="\n") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")
            fh.flush()
            os.fsync(fh.fileno())

    def _path(self, mission_id: str) -> Path:
        safe = "".join(c if (c.isalnum() or c in "-_.") else "_" for c in mission_id)
        return self.missions / f"{safe}.json"

    def load(self, mission_id: str) -> dict | None:
        p = self._path(mission_id)
        if not p.exists():
            return None
        try:
            return json.loads(p.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            return None

    def _save(self, mission: dict) -> None:
        mission["updated_utc"] = _now()
        _atomic_write(self._path(mission["id"]), json.dumps(mission, indent=2, ensure_ascii=False))

    # ---------------------------------------------------------------- api

    def start(self, mission_id: str, goal: str, steps: list[str] | None = None,
              note: str = "") -> dict:
        """Create or reopen a mission. Reopening never resets confirmed steps."""
        existing = self.load(mission_id)
        if existing:
            if goal and goal != existing.get("goal"):
                existing.setdefault("goal_history", []).append(
                    {"goal": existing.get("goal"), "replaced_utc": _now()})
                existing["goal"] = goal
            self._append_event({"ts": _now(), "mission": mission_id, "event": "reopen"})
            self._save(existing)
            return existing

        mission = {
            "id": mission_id,
            "goal": goal,
            "note": note,
            "created_utc": _now(),
            "status": "active",
            "steps": [
                {"id": s, "status": "open", "evidence": None,
                 "confirmed_utc": None, "failures": []}
                for s in (steps or [])
            ],
        }
        self._append_event({"ts": _now(), "mission": mission_id, "event": "start", "goal": goal})
        self._save(mission)
        return mission

    def add_steps(self, mission_id: str, steps: list[str]) -> list[str]:
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        known = {s["id"] for s in m["steps"]}
        added = [s for s in steps if s not in known]
        for s in added:
            m["steps"].append({"id": s, "status": "open", "evidence": None,
                               "confirmed_utc": None, "failures": []})
        if added:
            self._save(m)
            self._append_event({"ts": _now(), "mission": mission_id,
                                "event": "add_steps", "steps": added})
        return added

    def confirm(self, mission_id: str, step_id: str, evidence: str) -> dict:
        """Mark a step done. Evidence is mandatory: a done step must be provable."""
        if not evidence or not str(evidence).strip():
            raise ValueError("confirm() requires evidence — a done step must be provable")
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        for s in m["steps"]:
            if s["id"] == step_id:
                s["status"] = "done"
                s["evidence"] = str(evidence)
                s["confirmed_utc"] = _now()
                break
        else:
            raise KeyError(f"unknown step: {step_id}")
        # A mission whose every step is done IS finished. Without this the last
        # confirm() left status="active" forever, so open_missions() kept
        # reporting completed work as unfinished and a resumed session would
        # re-derive a next step that no longer exists (measured 09.12.26: three
        # missions at 9/9, 10/10 and 12/12 were still listed as open). A failed
        # or deferred step is not "done", so those missions correctly stay active.
        auto_closed = False
        if (m.get("status") == "active" and m["steps"]
                and all(s["status"] == "done" for s in m["steps"])):
            m["status"] = "done"
            m["closed_utc"] = _now()
            m["summary"] = m.get("summary") or (
                f"auto-closed: all {len(m['steps'])} steps confirmed")
            auto_closed = True
        self._save(m)
        self._append_event({"ts": _now(), "mission": mission_id, "event": "confirm",
                            "step": step_id, "evidence": evidence})
        if auto_closed:
            self._append_event({"ts": _now(), "mission": mission_id,
                                "event": "auto_close", "outcome": "done",
                                "steps": len(m["steps"])})
        return m

    def fail(self, mission_id: str, step_id: str, reason: str) -> dict:
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        for s in m["steps"]:
            if s["id"] == step_id:
                s.setdefault("failures", []).append({"ts": _now(), "reason": reason})
                s["status"] = "failed"
                break
        else:
            raise KeyError(f"unknown step: {step_id}")
        self._save(m)
        self._append_event({"ts": _now(), "mission": mission_id, "event": "fail",
                            "step": step_id, "reason": reason})
        return m

    def defer(self, mission_id: str, step_id: str, reason: str) -> dict:
        """Park a step that cannot proceed without a decision or different hardware.

        Distinct from ``fail()``: a failed step is the next thing to fix and must
        stay in front of every open step. A *deferred* step is understood and
        cannot be finished with what is available right now — repeating it on the
        next run would be double work with the same outcome (measured 23.11.26:
        the 8B/9B ladder needs more RAM than this laptop has). It stays visible in
        the report but does not block the rest of the mission.
        """
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        for s in m["steps"]:
            if s["id"] == step_id:
                s["status"] = "deferred"
                s.setdefault("deferrals", []).append({"ts": _now(), "reason": reason})
                break
        else:
            raise KeyError(f"unknown step: {step_id}")
        self._save(m)
        self._append_event({"ts": _now(), "mission": mission_id, "event": "defer",
                            "step": step_id, "reason": reason})
        return m

    def close(self, mission_id: str, outcome: str, summary: str) -> dict:
        if outcome not in ("done", "abandoned"):
            raise ValueError("outcome must be 'done' or 'abandoned'")
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        m["status"] = outcome
        m["closed_utc"] = _now()
        m["summary"] = summary
        self._save(m)
        self._append_event({"ts": _now(), "mission": mission_id, "event": "close",
                            "outcome": outcome, "summary": summary})
        return m

    # ---------------------------------------------------------------- queries

    def resume_plan(self, mission_id: str) -> dict:
        """What to do next, computed from disk. The first open/failed step wins."""
        m = self.load(mission_id)
        if m is None:
            raise KeyError(f"unknown mission: {mission_id}")
        done = [s["id"] for s in m["steps"] if s["status"] == "done"]
        open_steps = [s["id"] for s in m["steps"] if s["status"] == "open"]
        failed = [s for s in m["steps"] if s["status"] == "failed"]
        deferred = [s for s in m["steps"] if s["status"] == "deferred"]
        # A failed step outranks an open one. Measured 23.11.26: with steps
        # [write(done), crash(failed), resume(open)] the ledger pointed at
        # "resume" and would have walked straight past the blocker -- the exact
        # way work gets silently skipped after a restart.
        # A deferred step does NOT become next_step: it is parked pending a
        # decision, and repeating it would be double work with the same outcome.
        if failed:
            next_step = failed[0]["id"]
        elif open_steps:
            next_step = open_steps[0]
        else:
            next_step = None
        return {
            "mission": mission_id,
            "goal": m.get("goal"),
            "status": m.get("status"),
            "confirmed": done,
            "open": open_steps,
            "failed": [{"id": f["id"], "last_reason": (f["failures"] or [{}])[-1].get("reason")}
                       for f in failed],
            "deferred": [{"id": d["id"], "reason": (d.get("deferrals") or [{}])[-1].get("reason")}
                         for d in deferred],
            "next_step": next_step,
            "progress": f"{len(done)}/{len(m['steps'])}",
            "updated_utc": m.get("updated_utc"),
            "idle_days": _idle_days(m.get("updated_utc")),
        }

    def open_missions(self) -> list[dict]:
        out = []
        for p in sorted(self.missions.glob("*.json")):
            try:
                m = json.loads(p.read_text(encoding="utf-8"))
            except json.JSONDecodeError:
                continue
            if m.get("status") == "active":
                out.append(self.resume_plan(m["id"]))
        return out

    def report(self, mission_id: str) -> str:
        m = self.load(mission_id)
        if m is None:
            return f"unknown mission: {mission_id}"
        plan = self.resume_plan(mission_id)
        lines = [
            f"# Mission report — {mission_id}",
            "",
            f"- goal: {m.get('goal')}",
            f"- status: {m.get('status')}",
            f"- created: {m.get('created_utc')}",
            f"- updated: {m.get('updated_utc')}",
            f"- progress: {plan['progress']}",
            "",
            "| step | status | evidence |",
            "|---|---|---|",
        ]
        for s in m["steps"]:
            ev = (s.get("evidence") or "").replace("|", "\\|")
            if not ev and s["status"] == "deferred":
                # A deferred step has no evidence by definition; its reason is the
                # only thing that distinguishes "parked on purpose" from "dropped".
                # Rendering it as an empty cell made a decided step look abandoned.
                deferrals = s.get("deferrals") or []
                if deferrals:
                    ev = "deferred: " + str(deferrals[-1].get("reason") or "no reason recorded")
                else:
                    ev = "deferred: no reason recorded"
            if not ev and s["status"] == "failed":
                failures = s.get("failures") or []
                ev = ("failed: " + str(failures[-1].get("reason") or "no reason recorded")
                      if failures else "failed: no reason recorded")
            ev = ev.replace("|", "\\|")
            if len(ev) > 90:
                ev = ev[:87] + "..."
            lines.append(f"| {s['id']} | {s['status']} | {ev} |")
        if plan["next_step"]:
            lines += ["", f"**Next open step:** `{plan['next_step']}`"]
        if m.get("summary"):
            lines += ["", f"**Summary:** {m['summary']}"]
        return "\n".join(lines)

    # ---------------------------------------------------------------- tick

    def tick(self, proc_patterns: tuple[str, ...] = ("npu_server", "tool_server"),
             stale_after_days: float = 3.0) -> dict:
        """Periodic safety net: record the stand, flag dead processes and stale work.

        Deliberately dumb: it measures and persists, it does not decide. A tick that
        restarts things on its own would fight the operator.

        ``stale_after_days`` catches the failure mode a dead process check cannot:
        a mission that is still ``active`` but has not been touched for days. That
        is work the agent believes is in progress while nothing is doing it -- it
        looks identical to healthy in every other view (measured 09.12.26: three
        missions had sat finished-but-'active'; the inverse case, active-but-idle,
        had no detector at all).
        """
        started = _now()
        open_now = self.open_missions()

        procs = {}
        for pattern in proc_patterns:
            procs[pattern] = _count_processes(pattern)

        # An organ the operator switched off on purpose is MEASURED, not hidden:
        # its count still appears in the state, but a zero is not reported as a
        # death. Measured 2026-12-14: the tick cried "background process not
        # running" every 15 minutes for npu_server and tool_server, which were
        # retired hours earlier to free the 21.8 GiB that Qwen4 needs. An alarm
        # nobody can act on trains everyone to ignore the one that matters.
        retired = retired_organs(self.base)
        retired_gone = sorted(k for k in procs if k in retired and procs[k] == 0)

        state = {
            "tick_utc": started,
            "host": platform.node(),
            "open_missions": [
                {"mission": m["mission"], "progress": m["progress"],
                 "next_step": m["next_step"]} for m in open_now
            ],
            "processes": procs,
            "retired_processes": retired_gone,
            "dead_processes": [k for k, v in procs.items()
                               if v == 0 and k not in retired],
            "stale_missions": [
                {"mission": m["mission"], "progress": m["progress"],
                 "idle_days": m["idle_days"], "next_step": m["next_step"]}
                for m in open_now
                if m["idle_days"] is not None and m["idle_days"] >= stale_after_days
            ],
        }
        _atomic_write(self.tick_state, json.dumps(state, indent=2))
        self._append_event({"ts": started, "event": "tick",
                            "open": len(open_now), "dead": state["dead_processes"]})
        return state


_OBSERVER_RE = re.compile(
    r'(?:python[0-9.]*(?:\.exe)?|pwsh(?:\.exe)?|powershell(?:\.exe)?)"?\s+-c(?:ommand)?\s',
    re.IGNORECASE,
)


def _is_observer(cmdline: str | None) -> bool:
    """True for the *diagnosing shell*, never for a service that takes ``-c``.

    Measured 23.11.26: a naive substring match counted the diagnosing shells
    themselves (``python -c "...npu_server..."``), reporting 4 NPU servers where
    1 was running. A number that counts the observer is worse than no number.

    Measured 09.12.26: the first fix for that was too broad -- it excluded any
    command line containing ``-c ``. ``llama-server.exe ... -c 131072`` is a
    healthy 2B brain answering on :18080, yet it counted as 0 processes: a live
    organ looked dead. The discriminator is an *interpreter doing an inline
    eval*, not the presence of the flag.
    """
    if not cmdline:
        return True
    if "Get-CimInstance" in cmdline or "Where-Object" in cmdline:
        return True  # this very counter's own pipeline
    return bool(_OBSERVER_RE.search(cmdline))


def retired_organs(base: Path | None = None) -> dict[str, str]:
    """Organs the operator switched off on purpose, with the reason.

    Read from ``<base>/retired_organs.json`` (``base`` defaults to this install's
    ``memory/lifecycle``): a mapping of process pattern to a human reason. Absent
    or unreadable means "nothing is retired", which keeps the strict behaviour --
    a silently unreadable file must never suppress a real death.
    """
    path = (base or BASE) / "retired_organs.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    if not isinstance(data, dict):
        return {}
    organs = data.get("retired", data)
    if not isinstance(organs, dict):
        return {}
    return {str(k): str(v) for k, v in organs.items()}


def _count_processes(pattern: str) -> int:
    """Count processes that actually RUN ``pattern``, not ones that mention it.

    The filtering happens in Python against ``ConvertTo-Json`` output rather than
    inside a PowerShell ``Where-Object`` script block. Measured 09.12.26: nested
    quoting in that block silently produced an empty result, which read as "0
    processes" -- a live organ reported dead. Filtering here is testable without
    PowerShell (see ``_is_observer``) and cannot be broken by quote escaping.
    """
    try:
        if os.name == "nt":
            safe = pattern.replace("'", "")
            ps = (
                "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine "
                "-like '*" + safe + "*' } | "
                "Select-Object ProcessId,Name,CommandLine | ConvertTo-Json -Compress"
            )
            out = subprocess.run(["powershell", "-NoProfile", "-Command", ps],
                                 capture_output=True, text=True, encoding="utf-8",
                                 errors="replace", timeout=25)
            raw = (out.stdout or "").strip()
            if not raw:
                return 0
            data = json.loads(raw)
            if isinstance(data, dict):
                data = [data]
            return sum(1 for d in data if not _is_observer(d.get("CommandLine")))
        out = subprocess.run(["pgrep", "-fc", pattern], capture_output=True, text=True,
                             encoding="utf-8", errors="replace", timeout=10)
        return int((out.stdout or "0").strip() or 0)
    except Exception:
        return -1  # unknown, never "0" by accident


def main() -> int:
    led = MissionLedger()
    args = sys.argv[1:]
    if not args or args[0] in ("status", "ls"):
        missions = led.open_missions()
        if not missions:
            print("no active missions")
            return 0
        for m in missions:
            print(f"{m['mission']:<28} {m['progress']:<8} next={m['next_step']}")
        return 0
    cmd = args[0]
    if cmd == "resume":
        if len(args) < 2:
            print("usage: mission_ledger.py resume <mission_id>")
            return 2
        print(json.dumps(led.resume_plan(args[1]), indent=2, ensure_ascii=False))
        return 0
    if cmd == "report":
        if len(args) < 2:
            print("usage: mission_ledger.py report <mission_id>")
            return 2
        print(led.report(args[1]))
        return 0
    if cmd == "tick":
        print(json.dumps(led.tick(), indent=2, ensure_ascii=False))
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
