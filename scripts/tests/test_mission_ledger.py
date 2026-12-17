"""Contract tests for the mission ledger.

The ledger exists so that a killed session or a reboot cannot lose the position in
a mission. These tests therefore assert the properties that matter when that
happens — persistence across processes, evidence-mandatory confirmation, and
append-only history — not the internal shape of the files.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lifecycle"))

from mission_ledger import MissionLedger  # noqa: E402


@pytest.fixture()
def led(tmp_path):
    return MissionLedger(base=tmp_path / "lifecycle")


def test_start_lists_the_mission_as_active(led):
    led.start("m1", goal="ship the thing", steps=["a", "b"])
    open_now = led.open_missions()
    assert [m["mission"] for m in open_now] == ["m1"]
    assert open_now[0]["progress"] == "0/2"
    assert open_now[0]["next_step"] == "a"


def test_confirm_requires_evidence(led):
    """A step marked done without proof is exactly the lie this ledger prevents."""
    led.start("m1", goal="g", steps=["a"])
    with pytest.raises(ValueError):
        led.confirm("m1", "a", evidence="")
    with pytest.raises(ValueError):
        led.confirm("m1", "a", evidence="   ")
    assert led.resume_plan("m1")["next_step"] == "a"


def test_confirm_advances_the_next_step(led):
    led.start("m1", goal="g", steps=["a", "b", "c"])
    led.confirm("m1", "a", evidence="reports/a.json")
    plan = led.resume_plan("m1")
    assert plan["confirmed"] == ["a"]
    assert plan["next_step"] == "b"
    assert plan["progress"] == "1/3"


def test_state_survives_a_new_process(led, tmp_path):
    """The whole point: a fresh instance (a reboot, a new session) sees the truth."""
    led.start("m1", goal="g", steps=["a", "b"])
    led.confirm("m1", "a", evidence="evidence-a")
    # no shared memory — a second ledger over the same directory
    fresh = MissionLedger(base=tmp_path / "lifecycle")
    plan = fresh.resume_plan("m1")
    assert plan["confirmed"] == ["a"]
    assert plan["next_step"] == "b"


def test_a_hard_kill_mid_mission_leaves_a_resumable_ledger(tmp_path):
    """Controlled interruption: the child dies with os._exit() after a confirm.

    A killed session is the event this module exists for, so what is on disk
    after a hard exit has to be complete rather than half-written. The child
    writes the mission, confirms one step, and then leaves without unwinding
    anything -- no finally block, no atexit handler, no flushing on the way out.
    """
    base = tmp_path / "lifecycle"
    ledger_dir = Path(__file__).resolve().parents[1] / "lifecycle"
    child = tmp_path / "child_mission.py"
    child.write_text(
        "import os\n"
        "import sys\n"
        "from pathlib import Path\n"
        f"sys.path.insert(0, {str(ledger_dir)!r})\n"
        "from mission_ledger import MissionLedger\n"
        f"led = MissionLedger(base=Path({str(base)!r}))\n"
        "led.start('crash', goal='survive a kill', steps=['a', 'b'])\n"
        "led.confirm('crash', 'a', evidence='wrote a')\n"
        "os._exit(1)\n",
        encoding="utf-8",
    )
    proc = subprocess.run(
        [sys.executable, str(child)],
        capture_output=True,
        stdin=subprocess.DEVNULL,  # Windows: a pipe-less child can raise WinError 6
    )
    assert proc.returncode == 1, proc.stderr.decode("utf-8", "replace")

    fresh = MissionLedger(base=base)
    plan = fresh.resume_plan("crash")
    assert plan["confirmed"] == ["a"]
    assert plan["next_step"] == "b"
    assert fresh.load("crash")["status"] == "active"


def test_reopening_a_mission_never_resets_confirmed_steps(led):
    led.start("m1", goal="g", steps=["a", "b"])
    led.confirm("m1", "a", evidence="evidence-a")
    led.start("m1", goal="g", steps=["a", "b"])  # reopened by a new session
    assert led.resume_plan("m1")["confirmed"] == ["a"]


def test_changed_goal_is_kept_in_history(led):
    led.start("m1", goal="old goal")
    led.start("m1", goal="new goal")
    m = led.load("m1")
    assert m["goal"] == "new goal"
    assert m["goal_history"][0]["goal"] == "old goal"


def test_failed_step_outranks_an_open_one(led):
    """A blocker must be the next step, or a resumed run walks past it.

    Measured 23.11.26: with [write(done), crash(failed), resume(open)] the ledger
    pointed at "resume" — the failure was reported but never returned as the next
    action, which is how work gets silently skipped after a restart.
    """
    led.start("m1", goal="g", steps=["write", "crash", "resume"])
    led.confirm("m1", "write", evidence="ok")
    led.fail("m1", "crash", reason="process died here")
    plan = led.resume_plan("m1")
    assert plan["failed"][0]["id"] == "crash"
    assert plan["next_step"] == "crash", "an open step must not shadow a failed one"


def test_deferred_step_does_not_block_the_mission(led):
    """A step that needs a decision is parked, not retried forever.

    Measured 23.11.26: the 8B/9B ladder cannot run on this laptop (0.4 GB free).
    Left as "failed" it would become next_step on every restart and be repeated
    with the same outcome — double work. Deferred keeps it visible without
    stopping everything behind it.
    """
    led.start("m1", goal="g", steps=["a", "b"])
    led.fail("m1", "a", reason="cannot run here")
    assert led.resume_plan("m1")["next_step"] == "a"  # a failure blocks
    led.defer("m1", "a", reason="needs more RAM than this machine has")
    plan = led.resume_plan("m1")
    assert plan["deferred"][0]["id"] == "a"
    assert plan["deferred"][0]["reason"].startswith("needs more RAM")
    assert plan["next_step"] == "b", "a parked step must not hold up the rest"


def test_failed_step_is_reported_with_its_reason(led):
    led.start("m1", goal="g", steps=["a", "b"])
    led.confirm("m1", "a", evidence="ok-a")
    led.fail("m1", "b", reason="provider 402")
    plan = led.resume_plan("m1")
    assert plan["failed"][0]["id"] == "b"
    assert plan["failed"][0]["last_reason"] == "provider 402"
    # a failed step is still the thing to do next
    assert plan["next_step"] == "b"


def test_report_shows_why_a_step_was_deferred_or_failed(led):
    """An empty evidence cell reads as "dropped"; the reason must be visible.

    Measured 2026-12-09 on mission genesis-followup-20261209: two steps carried
    a full deferral reason in the JSON, but `report()` printed an empty evidence
    column for them, so a decided step looked like an abandoned one.
    """
    led.start("m1", goal="g", steps=["a", "b", "c"])
    led.defer("m1", "b", reason="needs a second host")
    led.fail("m1", "c", reason="provider 402")
    text = led.report("m1")
    assert "deferred: needs a second host" in text
    assert "failed: provider 402" in text


def test_close_removes_it_from_open_missions(led):
    led.start("m1", goal="g", steps=["a"])
    led.confirm("m1", "a", evidence="done")
    led.close("m1", outcome="done", summary="finished")
    assert led.open_missions() == []
    assert led.load("m1")["status"] == "done"


def test_events_are_append_only(led):
    led.start("m1", goal="g", steps=["a"])
    led.confirm("m1", "a", evidence="e")
    lines = [json.loads(l) for l in led.events.read_text(encoding="utf-8").splitlines() if l.strip()]
    # A single-step mission is finished by that confirm, so it also auto-closes.
    assert [e["event"] for e in lines] == ["start", "confirm", "auto_close"]
    before = led.events.read_text(encoding="utf-8").splitlines()
    led.confirm("m1", "a", evidence="e2")
    lines2 = led.events.read_text(encoding="utf-8").splitlines()
    assert len(lines2) == len(before) + 1  # nothing rewritten
    assert lines2[:len(before)] == before  # existing lines preserved byte for byte


def test_confirm_of_last_step_closes_the_mission(led):
    led.start("m1", goal="g", steps=["a", "b"])
    led.confirm("m1", "a", evidence="e")
    assert led.load("m1")["status"] == "active"
    assert [m["mission"] for m in led.open_missions()] == ["m1"]
    led.confirm("m1", "b", evidence="e")
    assert led.load("m1")["status"] == "done"
    assert led.open_missions() == []


def test_deferred_step_keeps_the_mission_open(led):
    # A parked step is not "done", so finishing everything else must NOT close it.
    led.start("m1", goal="g", steps=["a", "b"])
    led.defer("m1", "b", reason="needs more RAM than this box has")
    led.confirm("m1", "a", evidence="e")
    assert led.load("m1")["status"] == "active"
    assert [m["mission"] for m in led.open_missions()] == ["m1"]
    assert led.resume_plan("m1")["deferred"][0]["id"] == "b"


def test_no_temp_files_left_behind(led):
    led.start("m1", goal="g", steps=["a"])
    led.confirm("m1", "a", evidence="e")
    stray = list(led.base.rglob("*.tmp"))
    assert stray == [], f"torn writes left behind: {stray}"


def test_unknown_mission_and_step_are_rejected(led):
    with pytest.raises(KeyError):
        led.resume_plan("nope")
    led.start("m1", goal="g", steps=["a"])
    with pytest.raises(KeyError):
        led.confirm("m1", "zzz", evidence="e")


def test_tick_records_the_stand_and_flags_dead_processes(led, tmp_path):
    led.start("m1", goal="g", steps=["a"])
    pattern = "definitely-not-a-real-process-xyz"   # cannot match a real process
    state = led.tick(proc_patterns=(pattern,))
    assert state["open_missions"][0]["mission"] == "m1"
    # _count_processes yields -1 when its own probe fails (timeout under load).
    # An unknown is deliberately never reported as dead, so liveness is
    # unassertable here -- skip rather than pin the run to the probe's luck.
    if state["processes"][pattern] < 0:
        pytest.skip("process probe returned unknown; dead/alive is not determined")
    assert state["dead_processes"] == [pattern]
    tick = tmp_path / "lifecycle" / "last_tick.json"
    assert json.loads(tick.read_text(encoding="utf-8"))["tick_utc"]


def test_cli_reports_the_plan(tmp_path):
    """The CLI must resolve the same home the library wrote to."""
    home = tmp_path / "home"
    seeded = MissionLedger(base=home / "memory" / "lifecycle")
    seeded.start("m1", goal="g", steps=["a", "b"])
    seeded.confirm("m1", "a", evidence="e-a")

    script = Path(__file__).resolve().parents[1] / "lifecycle" / "mission_ledger.py"
    import os as _os
    env = dict(_os.environ)
    env["OPENAMER_HOME"] = str(home)
    out = subprocess.run(
        [sys.executable, str(script), "resume", "m1"],
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60, env=env,
    )
    assert out.returncode == 0, out.stderr[-400:]
    plan = json.loads(out.stdout)
    assert plan["confirmed"] == ["a"]
    assert plan["next_step"] == "b"


def test_resume_plan_reports_idle_days(led):
    led.start("m1", goal="g", steps=["a"])
    plan = led.resume_plan("m1")
    assert plan["idle_days"] is not None
    assert plan["idle_days"] >= 0
    assert plan["updated_utc"]


def test_tick_flags_a_mission_that_went_idle(led):
    """Active but untouched is invisible to every other view.

    Measured 09.12.26: cron-repair-20261205 sat active at 6/7 for 3.4 days while
    nothing was working on it. Nothing reported it -- a dead process check cannot
    see a quiet mission, and open_missions() lists it as normal work in progress.
    """
    led.start("m1", goal="g", steps=["a", "b"])
    led.confirm("m1", "a", evidence="e")
    fresh = led.tick(proc_patterns=(), stale_after_days=3.0)
    assert fresh["stale_missions"] == []

    # Age the mission by rewriting only its timestamp, as a quiet mission would be.
    p = led._path("m1")
    data = json.loads(p.read_text(encoding="utf-8"))
    data["updated_utc"] = "2026-01-01T00:00:00+00:00"
    p.write_text(json.dumps(data), encoding="utf-8")

    aged = led.tick(proc_patterns=(), stale_after_days=3.0)
    assert [m["mission"] for m in aged["stale_missions"]] == ["m1"]
    assert aged["stale_missions"][0]["next_step"] == "b"
    assert aged["stale_missions"][0]["idle_days"] > 3


def test_a_finished_mission_is_never_stale(led):
    led.start("m1", goal="g", steps=["a"])
    led.confirm("m1", "a", evidence="e")  # auto-closes
    p = led._path("m1")
    data = json.loads(p.read_text(encoding="utf-8"))
    data["updated_utc"] = "2026-01-01T00:00:00+00:00"
    p.write_text(json.dumps(data), encoding="utf-8")
    state = led.tick(proc_patterns=(), stale_after_days=3.0)
    assert state["stale_missions"] == []


# --- retired organs -------------------------------------------------------
# 2026-12-14: the tick cried "background process not running" every 15 minutes
# for npu_server and tool_server, which the operator had switched off on purpose
# to free the RAM Qwen4 needs. A deliberate absence must not read as a death --
# but it must stay visible, and an unreadable retirement file must never
# suppress a real one.

GHOST = "definitely-not-a-real-process-xyz"


def _retirement(led, organs):
    led.base.mkdir(parents=True, exist_ok=True)
    (led.base / "retired_organs.json").write_text(json.dumps(organs), encoding="utf-8")


def _state_or_skip(led):
    state = led.tick(proc_patterns=(GHOST,))
    if state["processes"][GHOST] < 0:
        pytest.skip("process probe returned unknown; dead/alive is not determined")
    return state


def test_a_retired_organ_is_not_reported_as_dead(led):
    led.start("m1", goal="g", steps=["a"])
    _retirement(led, {GHOST: "switched off to free RAM"})
    state = _state_or_skip(led)
    assert state["dead_processes"] == []
    assert state["retired_processes"] == [GHOST]


def test_a_retired_organ_is_still_measured(led):
    """Retiring hides the alarm, never the measurement."""
    led.start("m1", goal="g", steps=["a"])
    _retirement(led, {GHOST: "why not"})
    state = _state_or_skip(led)
    assert state["processes"][GHOST] == 0


def test_an_unlisted_organ_is_still_dead(led):
    led.start("m1", goal="g", steps=["a"])
    _retirement(led, {"some-other-organ": "not this one"})
    state = _state_or_skip(led)
    assert state["dead_processes"] == [GHOST]
    assert state["retired_processes"] == []


def test_a_missing_retirement_file_keeps_the_strict_behaviour(led):
    led.start("m1", goal="g", steps=["a"])
    state = _state_or_skip(led)
    assert state["dead_processes"] == [GHOST]


def test_garbage_in_the_retirement_file_never_suppresses_a_death(led):
    led.start("m1", goal="g", steps=["a"])
    led.base.mkdir(parents=True, exist_ok=True)
    (led.base / "retired_organs.json").write_text("{not json", encoding="utf-8")
    state = _state_or_skip(led)
    assert state["dead_processes"] == [GHOST]
