"""The gateway watchdog must see a cron job that is waiting, not just a turn.

Measured 2026-12-24 on the reference install: one job sat 603 s on a
non-streaming model reply, wrote nothing to ``logs/agent.log`` during that time,
so the 240 s turn guard expired and the watchdog killed the gateway tree. 46
runs in 7 h were then recorded as "Scheduler restarted after this execution's
owner exited before a durable checkpoint".

``cron_run_in_flight`` closes that hole by reading the ledger the scheduler
already keeps. These tests pin the four decisions it has to get right:

  * an open, recent run counts as in flight (do not kill),
  * a finished run does not,
  * an abandoned open row older than the age limit does not block repair,
  * anything unmeasurable returns None, which the caller treats as "do not
    touch" -- never as "safe to kill".
"""

import importlib.util
import os
import sqlite3
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[2] / "scripts" / "supervisor" / "ensure_gateway.py"

SCHEMA = """
create table executions (
  id text, job_id text, source text, process_id text, pid integer,
  process_started_at integer, status text, claimed_at text,
  started_at text, finished_at text, error text
)
"""


@pytest.fixture(scope="module")
def watchdog():
    spec = importlib.util.spec_from_file_location("ensure_gateway_under_test", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _ledger(rows):
    """Build a throwaway executions.db with the given rows."""
    fd, path = tempfile.mkstemp(suffix=".db")
    os.close(fd)
    con = sqlite3.connect(path)
    try:
        con.execute(SCHEMA)
        con.executemany(
            "insert into executions (id, job_id, status, started_at, finished_at) "
            "values (?, ?, ?, ?, ?)",
            rows,
        )
        con.commit()
    finally:
        con.close()
    return path


def _stamp(**ago):
    return (datetime.now(timezone.utc) - timedelta(**ago)).isoformat()


def test_open_recent_run_is_in_flight(watchdog):
    path = _ledger([("a", "j1", "running", _stamp(minutes=10), None)])
    try:
        assert watchdog.cron_run_in_flight(db_path=path) is True
    finally:
        os.unlink(path)


def test_finished_runs_are_not_in_flight(watchdog):
    path = _ledger([("b", "j2", "completed", _stamp(minutes=1), _stamp(minutes=0))])
    try:
        assert watchdog.cron_run_in_flight(db_path=path) is False
    finally:
        os.unlink(path)


def test_abandoned_open_row_does_not_block_repair_forever(watchdog):
    path = _ledger([("c", "j3", "unknown", _stamp(hours=5), None)])
    try:
        assert watchdog.cron_run_in_flight(max_age_s=7200, db_path=path) is False
    finally:
        os.unlink(path)


def test_empty_ledger_is_not_in_flight(watchdog):
    path = _ledger([])
    try:
        assert watchdog.cron_run_in_flight(db_path=path) is False
    finally:
        os.unlink(path)


def test_missing_ledger_is_unmeasurable(watchdog):
    missing = os.path.join(tempfile.gettempdir(), "openamer-no-such-ledger.db")
    if os.path.exists(missing):
        os.unlink(missing)
    assert watchdog.cron_run_in_flight(db_path=missing) is None


def test_unparsable_started_at_is_unmeasurable(watchdog):
    path = _ledger([("d", "j4", "running", "not-a-date", None)])
    try:
        assert watchdog.cron_run_in_flight(db_path=path) is None
    finally:
        os.unlink(path)


def test_naive_timestamp_is_read_as_utc(watchdog):
    """A ledger written without an offset must not read as ancient or future."""
    naive = (datetime.now(timezone.utc).replace(tzinfo=None) - timedelta(minutes=5)).isoformat()
    path = _ledger([("e", "j5", "running", naive, None)])
    try:
        assert watchdog.cron_run_in_flight(db_path=path) is True
    finally:
        os.unlink(path)
