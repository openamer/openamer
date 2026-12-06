"""Tests for scripts/cron_verdict_drift.py.

The checker exists because three of four "failed" cron jobs on 2026-11-24 were
not failing. Its value is entirely in NOT crying wolf, so these tests pin the
exclusions as hard as the findings: a job that has not had its first tick, a job
whose rows were pruned by the rolling history window, and a slot that is simply
still running must all stay silent.
"""

from __future__ import annotations

import importlib.util
import json
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[2]
CHECKER = REPO_ROOT / "scripts" / "cron_verdict_drift.py"


@pytest.fixture()
def checker(tmp_path, monkeypatch):
    spec = importlib.util.spec_from_file_location("cron_verdict_drift", CHECKER)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    monkeypatch.setattr(module, "JOBS", tmp_path / "jobs.json")
    monkeypatch.setattr(module, "EXECUTIONS", tmp_path / "executions.db")
    return module


def write_board(path: Path, jobs: list[dict]) -> None:
    path.write_text(json.dumps({"jobs": jobs}), encoding="utf-8")


def write_history(path: Path, rows: list[dict]) -> None:
    connection = sqlite3.connect(path)
    connection.execute(
        "CREATE TABLE executions (id TEXT, job_id TEXT, source TEXT, process_id TEXT, "
        "pid INTEGER, process_started_at TEXT, status TEXT, claimed_at TEXT, "
        "started_at TEXT, finished_at TEXT, error TEXT)"
    )
    for index, row in enumerate(rows):
        connection.execute(
            "INSERT INTO executions VALUES (?,?,?,?,?,?,?,?,?,?,?)",
            (
                f"id{index}",
                row["job_id"],
                "builtin",
                None,                   # process_id
                row.get("pid"),         # pid
                None,                   # process_started_at
                row["status"],
                row.get("at"),          # claimed_at
                row.get("at"),          # started_at
                row.get("at"),          # finished_at
                row.get("error"),
            ),
        )
    connection.commit()
    connection.close()


NOW = datetime(2026, 11, 24, 23, 0, tzinfo=timezone.utc)


def job(**overrides) -> dict:
    """Defaults are anchored to NOW, never to the wall clock.

    Measured 2026-11-29: the fixture used datetime.now() while every test pins
    NOW to a fixed instant. Once the wall clock moved five days past NOW, each
    default created_at landed *after* NOW, the "first tick has not arrived"
    exclusion swallowed the job, and a green checker went red -- the test was
    measuring the calendar, not the code.
    """
    base = {
        "id": "job1",
        "name": "Test Job",
        "enabled": True,
        "last_status": "ok",
        "schedule": {"kind": "interval", "minutes": 30},
        "created_at": (NOW - timedelta(days=3)).isoformat(),
        "last_run_at": (NOW - timedelta(minutes=10)).isoformat(),
        "next_run_at": (NOW + timedelta(minutes=20)).isoformat(),
    }
    base.update(overrides)
    return base


def test_agreement_produces_no_finding(checker):
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "completed", "at": (NOW - timedelta(minutes=10)).isoformat()}])

    assert checker.findings(now=NOW) == []


def test_board_verdict_contradicting_history_is_reported(checker):
    """The measured bug: board says error, the newest durable run exited 0."""
    write_board(checker.JOBS, [job(last_status="error")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "completed", "at": (NOW - timedelta(minutes=5)).isoformat()}])

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["DISAGREE"]
    assert "completed" in found[0]["detail"]


def test_unknown_outcome_is_reported(checker):
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "unknown", "at": (NOW - timedelta(minutes=5)).isoformat()}])

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["UNKNOWN"]


def test_running_slot_is_not_a_contradiction(checker):
    """A slot in flight has no verdict yet — reporting it would be noise."""
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "running", "at": (NOW - timedelta(minutes=2)).isoformat()}])

    assert checker.findings(now=NOW) == []


def test_running_slot_past_its_grace_becomes_hung(checker):
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "running", "at": (NOW - timedelta(hours=5)).isoformat()}])

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["HUNG"]


def test_claimed_slot_is_not_a_contradiction(checker):
    """Claimed = the dispatcher took the job but has not started it. Measured
    2026-11-26: five jobs flagged one second after being claimed."""
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "claimed", "at": (NOW - timedelta(seconds=1)).isoformat()}])

    assert checker.findings(now=NOW) == []


def test_scheduler_exit_is_an_interruption_not_a_lie(checker):
    """A run whose owner exited with the scheduler has no verdict to fix."""
    message = "Scheduler restarted after this execution's owner exited before a durable terminal state"
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "unknown",
                                        "at": (NOW - timedelta(minutes=5)).isoformat(),
                                        "error": message}])

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["INTERRUPTED"]
    assert found[0]["explained"] is True


def test_running_row_whose_process_is_gone_is_a_zombie(checker):
    """Measured 2026-11-26: a run stays 'running' after its process is gone.
    The row outlives the process, and the board says nothing for an hour."""
    write_board(checker.JOBS, [job(last_status="ok")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "running",
                                        "at": (NOW - timedelta(minutes=2)).isoformat(),
                                        "pid": 999999}])

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["ZOMBIE"]
    assert "999999" in found[0]["detail"]


def test_posix_probe_uses_a_signal_not_tasklist(checker, monkeypatch):
    """The Linux CI runner has no tasklist.

    Measured 2026-11-29: the first version of _pid_alive shelled out to tasklist
    unconditionally. On the Linux runner the call raised, every pid looked
    unmeasurable, `gone` was False, and this zombie finding silently vanished --
    the suite caught it but only on a runner, not on the Windows host where it
    was written. Pin both platform paths.
    """
    monkeypatch.setattr(checker.os, "name", "posix")
    seen = {}

    def fake_kill(pid, sig):
        seen["pid"], seen["sig"] = pid, sig
        raise ProcessLookupError

    monkeypatch.setattr(checker.os, "kill", fake_kill)

    assert checker._pid_alive(999999) is False
    assert seen == {"pid": 999999, "sig": 0}


def test_posix_alive_pid_is_true(checker, monkeypatch):
    monkeypatch.setattr(checker.os, "name", "posix")
    monkeypatch.setattr(checker.os, "kill", lambda pid, sig: None)

    assert checker._pid_alive(4321) is True


def test_posix_foreign_process_counts_as_alive(checker, monkeypatch):
    """EPERM means the pid exists and belongs to someone else -- not dead."""
    monkeypatch.setattr(checker.os, "name", "posix")

    def deny(pid, sig):
        raise PermissionError

    monkeypatch.setattr(checker.os, "kill", deny)

    assert checker._pid_alive(4321) is True


def test_job_whose_first_tick_has_not_arrived_is_silent(checker):
    write_board(
        checker.JOBS,
        [
            job(
                created_at=(NOW - timedelta(minutes=1)).isoformat(),
                last_status="never",
                last_run_at=None,
                next_run_at=(NOW + timedelta(minutes=29)).isoformat(),
            )
        ],
    )
    write_history(checker.EXECUTIONS, [{"job_id": "other", "status": "completed", "at": (NOW - timedelta(hours=6)).isoformat()}])

    assert checker.findings(now=NOW) == []


def test_job_whose_rows_were_pruned_by_the_window_is_silent(checker):
    """A daily job has no row in a 6-hour window; that is not evidence it is dead."""
    write_board(checker.JOBS, [job(schedule={"kind": "interval", "minutes": 1440})])
    write_history(
        checker.EXECUTIONS,
        [
            {"job_id": "other", "status": "completed", "at": (NOW - timedelta(hours=6)).isoformat()},
            {"job_id": "other", "status": "completed", "at": (NOW - timedelta(minutes=1)).isoformat()},
        ],
    )

    assert checker.findings(now=NOW) == []


def test_short_interval_job_with_no_row_at_all_is_reported(checker):
    write_board(checker.JOBS, [job(schedule={"kind": "interval", "minutes": 30})])
    write_history(
        checker.EXECUTIONS,
        [
            {"job_id": "other", "status": "completed", "at": (NOW - timedelta(hours=6)).isoformat()},
            {"job_id": "other", "status": "completed", "at": (NOW - timedelta(minutes=1)).isoformat()},
        ],
    )

    found = checker.findings(now=NOW)

    assert [item["check"] for item in found] == ["NEVER"]


def test_overdue_job_is_reported(checker):
    write_board(checker.JOBS, [job(next_run_at=(NOW - timedelta(days=1)).isoformat())])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "completed", "at": (NOW - timedelta(days=1)).isoformat()}])

    found = checker.findings(now=NOW)

    assert "OVERDUE" in [item["check"] for item in found]


def test_disabled_job_is_ignored(checker):
    write_board(checker.JOBS, [job(enabled=False, last_status="error")])
    write_history(checker.EXECUTIONS, [{"job_id": "job1", "status": "completed", "at": (NOW - timedelta(minutes=5)).isoformat()}])

    assert checker.findings(now=NOW) == []


def test_unreadable_inputs_exit_two(checker, monkeypatch):
    """Exit 2 is 'I could not measure', never 'everything is fine'."""
    monkeypatch.setattr("sys.argv", ["cron_verdict_drift.py"])

    assert checker.main() == 2
