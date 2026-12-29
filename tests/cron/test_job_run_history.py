"""Per-job durable run history — the execution ring cannot carry a daily job's record.

cron/executions.db keeps the newest 1000 terminal rows (~7 h at today's fire
rate). Measured 2026-12-29: the ring spanned 09:55..16:56 while Darwin Skill
AutoPatch had finished its 04:01 run and left no row — and a no_agent script
job never creates a session either, so the dashboard's Ausfuehrungsverlauf read
"Noch keine Ausfuehrungen" for 87 of 107 enabled jobs.
"""

from __future__ import annotations

import cron.executions as executions


def _point_ledger(monkeypatch, tmp_path):
    monkeypatch.setattr(executions, "EXECUTIONS_FILE", tmp_path / "cron" / "executions.db")
    return executions


def _run(ex, job_id, *, success=True, error=None):
    claimed = ex.create_execution(job_id, source="builtin")
    ex.mark_execution_running(claimed["id"])
    return ex.finish_execution(claimed["id"], success=success, error=error)


def test_finished_run_lands_in_the_job_history(monkeypatch, tmp_path):
    ex = _point_ledger(monkeypatch, tmp_path)
    _run(ex, "job-a")
    _run(ex, "job-a", success=False, error="boom")

    history = ex.list_run_history("job-a")
    assert [h["status"] for h in history] == ["failed", "completed"]
    assert history[0]["error"] == "boom"
    assert history[1]["error"] is None
    assert all(h["job_id"] == "job-a" for h in history)


def test_history_survives_the_global_ring_rotation(monkeypatch, tmp_path):
    ex = _point_ledger(monkeypatch, tmp_path)
    _run(ex, "daily-job")
    monkeypatch.setattr(ex, "MAX_TERMINAL_EXECUTIONS", 2)
    for i in range(6):
        _run(ex, f"noise-{i}")

    # the ring dropped the daily job's execution row ...
    assert ex.list_executions(job_id="daily-job") == []
    # ... but the per-job history still has it
    assert len(ex.list_run_history("daily-job")) == 1


def test_history_is_bounded_per_job(monkeypatch, tmp_path):
    ex = _point_ledger(monkeypatch, tmp_path)
    monkeypatch.setattr(ex, "RUN_HISTORY_PER_JOB", 3)
    for _ in range(6):
        _run(ex, "job-b")
    assert len(ex.list_run_history("job-b")) == 3
