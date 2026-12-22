"""The off-site replica is a second failure domain — and the probe says so.

DIR-01 was reported as "one host" long after a sealed copy started living in a
private Git repo. These tests pin the measurement, not the marketing: a verified
off-site round trip raises the domain count to two, a failed run cannot hide
behind the last good timestamp, and the probe still refuses to call DIR-01
satisfied while no second machine exists.
"""

from __future__ import annotations

import time

import pytest

from agent import genesis_runtime as rt
from agent import replication as rep


@pytest.fixture()
def temp_home(tmp_path, monkeypatch):
    monkeypatch.setattr(rep, "_home", lambda: tmp_path)
    monkeypatch.setattr(rt, "_home", lambda: tmp_path)
    (tmp_path / "memory" / "self_model").mkdir(parents=True)
    (tmp_path / "memory" / "self_model" / "identity.md").write_text("# me\n", encoding="utf-8")
    (tmp_path / "memory" / "genesis").mkdir(parents=True)
    (tmp_path / "memory" / "genesis" / "state.json").write_text("{}", encoding="utf-8")
    (tmp_path / "config.yaml").write_text("model:\n  provider: test\n", encoding="utf-8")
    (tmp_path / "cron").mkdir()
    (tmp_path / "cron" / "jobs.json").write_text("[]", encoding="utf-8")
    return tmp_path


OK_REPORT = {
    "ok": True,
    "object": "snapshots/20260101T000000Z.enc",
    "domain": "private-git:test/vault",
    "sha256": "a" * 64,
    "files": 4,
    "restored_files": 4,
    "payload_bytes": 1234,
}


def test_verified_offsite_copy_is_a_second_failure_domain(temp_home):
    assert rep.status()["failure_domains"] == 1

    rep.record_offsite(OK_REPORT)

    state = rep.status()
    assert state["failure_domains"] == 2
    assert state["offsite_ok"] is True
    assert state["offsite_files"] == 4
    assert state["offsite_domain"] == "private-git:test/vault"
    assert state["offsite_age_s"] is not None and state["offsite_age_s"] < 60
    assert state["offsite_object"] == OK_REPORT["object"]


def test_failed_run_does_not_erase_the_last_verified_copy(temp_home):
    rep.record_offsite(OK_REPORT)
    rep.record_offsite({"ok": False, "error": "download failed: 404"})

    state = rep.status()
    assert state["offsite_ok"] is True, "a failed run must not promote itself to success"
    assert state["failure_domains"] == 2
    assert state["offsite_last_error"] == "download failed: 404"
    assert state["offsite_last_failure_age_s"] is not None


def test_offsite_record_carries_its_own_verification_time(temp_home):
    rep.record_offsite({**OK_REPORT, "verified_at": 0.0})

    record = rep.load_offsite()
    assert record["verified_at"] > time.time() - 60, "the stamp comes from the verifier, not the caller"


def test_selftest_does_not_clobber_the_offsite_record(temp_home):
    rep.selftest()
    rep.record_offsite(OK_REPORT)

    rep.selftest()  # writes state.json; offsite.json is a separate record

    assert rep.status()["offsite_ok"] is True
    assert rep.status()["failure_domains"] == 2


def test_probe_names_the_second_domain_and_keeps_peers_at_zero(temp_home):
    rep.selftest()
    rep.record_offsite(OK_REPORT)

    probe = rt._probe_replication()

    assert probe.verdict == rt.PARTIAL, "off-site is not a second machine"
    assert "failure domains=2" in probe.detail
    assert "peers=0" in probe.detail
    assert "private-git:test/vault" in probe.detail
    assert probe.values["failure_domains"] == 2


def test_probe_warns_when_the_key_has_no_recovery_path(temp_home):
    rep.selftest()
    rep.record_offsite(OK_REPORT)
    assert rt._probe_replication().detail.count("no recovery path") == 1

    rep.recovery_path().write_text('{"salt":"x"}', encoding="utf-8")
    probe = rt._probe_replication()
    assert rep.status()["key_recovery"] == "present"
    assert "no recovery path" not in probe.detail
