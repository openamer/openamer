"""The clone artifact: what a replica needs to stand up as this agent.

fast snapshot  = identity + config (proves the cipher)
clone snapshot = skills + memory tail + self-model + genesis + pedigree + code pin

These tests pin the parts that would otherwise rot silently: the episode tail is
bounded AND the counts are recorded, the pedigree travels, and envelopes sealed
by the older hex format still open.
"""

from __future__ import annotations

import json
import os

import pytest

from agent import replication as rep


@pytest.fixture()
def temp_home(tmp_path, monkeypatch):
    monkeypatch.setattr(rep, "_home", lambda: tmp_path)
    (tmp_path / "memory" / "self_model").mkdir(parents=True)
    (tmp_path / "memory" / "self_model" / "identity.md").write_text("# me\n", encoding="utf-8")
    (tmp_path / "memory" / "genesis").mkdir(parents=True)
    (tmp_path / "memory" / "genesis" / "state.json").write_text("{}", encoding="utf-8")
    (tmp_path / "memory" / "lifecycle").mkdir(parents=True)
    (tmp_path / "memory" / "lifecycle" / "events.jsonl").write_text("{}\n", encoding="utf-8")
    (tmp_path / "memory" / "longterm_episodes.jsonl").write_text(
        "".join(f'{{"ep":{i}}}\n' for i in range(6)), encoding="utf-8")
    (tmp_path / "skills" / "demo").mkdir(parents=True)
    (tmp_path / "skills" / "demo" / "SKILL.md").write_text("---\nname: demo\n---\n", encoding="utf-8")
    (tmp_path / "cron").mkdir()
    (tmp_path / "cron" / "jobs.json").write_text('[{"id":"a"},{"id":"b"}]', encoding="utf-8")
    (tmp_path / "config.yaml").write_text("model:\n  provider: test\n", encoding="utf-8")
    return tmp_path


def test_pedigree_and_capacity_are_computed(temp_home):
    meta = rep.write_replica_manifest(base=temp_home)

    assert meta["generation"] == 1
    assert len(meta["node_id"]) == 16
    assert meta["capacity"]["skills"] == 1
    assert meta["capacity"]["episodes_total"] == 6
    assert meta["capacity"]["cron_jobs"] == 2
    assert "commit" in meta["code"]


def test_clone_carries_skills_memory_and_pedigree(temp_home, monkeypatch):
    monkeypatch.setattr(rep, "CLONE_EPISODES_TAIL", 3)
    bundle, entries = rep.build_clone_bundle(base=temp_home)
    paths = {e["path"] for e in entries}

    assert "replica.json" in paths
    assert "skills/demo/SKILL.md" in paths
    assert "replication/clone/episodes.jsonl" in paths
    assert "memory/self_model/identity.md" in paths
    assert "memory/lifecycle/events.jsonl" in paths
    # the full 120 MB log is NOT inside the clone — the tail is
    assert "memory/longterm_episodes.jsonl" not in paths

    tail = (temp_home / "replication" / "clone" / "episodes.jsonl").read_text(encoding="utf-8")
    assert len(tail.strip().splitlines()) == 3
    meta = json.loads((temp_home / "replica.json").read_text(encoding="utf-8"))
    assert meta["capacity"]["episodes_in_clone"] == 3
    assert meta["capacity"]["episodes_total"] == 6


def test_clone_envelope_round_trips_through_restore(temp_home, monkeypatch):
    monkeypatch.setattr(rep, "CLONE_EPISODES_TAIL", 3)
    key = rep.load_or_create_key()
    bundle, entries = rep.build_clone_bundle(base=temp_home)
    envelope = rep.seal(bundle, entries, key)

    header = json.loads(envelope.decode("utf-8"))["header"]
    assert header["format"] == 1 and header["encoding"] == "base64"

    target = temp_home / "restored"
    report = rep.restore(envelope, key, target)
    assert report["restored"] == len(entries)
    assert json.loads((target / "replica.json").read_text(encoding="utf-8"))["generation"] == 1


def test_hex_envelope_from_format_1_still_opens(temp_home):
    """A v1 envelope in the field must not be refused for being old."""
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM

    key = rep.load_or_create_key()
    bundle, entries = rep.build_bundle([temp_home / "memory"], base=temp_home)
    nonce = os.urandom(rep.NONCE_BYTES)
    header = {
        "format": 1, "cipher": "AES-256-GCM", "nonce": nonce.hex(),
        "entries": len(entries), "manifest_sha256": rep._manifest_digest(entries).hex(),
    }
    aad = json.dumps(header, sort_keys=True, separators=(",", ":")).encode("utf-8")
    old = json.dumps({
        "header": header,
        "ciphertext": AESGCM(key).encrypt(nonce, bundle, aad).hex(),
        "manifest": entries,
    }).encode("utf-8")

    got_bundle, got_entries, got_header = rep.open_sealed(old, key)
    assert got_bundle == bundle and len(got_entries) == len(entries)
    assert got_header["format"] == 1


def test_status_reports_the_clone_slot_separately(temp_home):
    rep.record_offsite({"ok": True, "object": "snapshots/clone-x.enc", "restored_files": 9,
                        "pedigree": {"generation": 3, "node_id": "abc"}}, kind="clone")
    state = rep.status()

    assert state["clone_ok"] is True
    assert state["clone_files"] == 9
    assert state["clone_generation"] == 3
    assert state["offsite_ok"] is False, "a clone record must not fake the fast snapshot"
    assert state["failure_domains"] == 1


def test_probe_names_the_clone_and_keeps_peers_zero(temp_home, monkeypatch):
    from agent import genesis_runtime as rt

    monkeypatch.setattr(rt, "_home", lambda: temp_home)
    rep.selftest()
    rep.record_offsite({"ok": True, "object": "snapshots/clone-x.enc", "restored_files": 5,
                        "pedigree": {"generation": 2}}, kind="clone")

    probe = rt._probe_replication()

    assert probe.verdict == rt.PARTIAL, "a clone copy is not a second machine"
    assert "clone replica verified" in probe.detail
    assert "generation 2" in probe.detail
    assert "peers=0" in probe.detail
