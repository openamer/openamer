"""Opaque envelopes: publishable without publishing the inventory.

A plaintext envelope lists every path, size and sha256 — fine in a private vault,
a leak anywhere public. `seal(..., opaque=True)` seals the manifest too, so the
ciphertext can be replicated by anyone without revealing the tree it holds.
"""

from __future__ import annotations

import json

import pytest

from agent import replication as rep


@pytest.fixture()
def temp_home(tmp_path, monkeypatch):
    monkeypatch.setattr(rep, "_home", lambda: tmp_path)
    (tmp_path / "memory" / "self_model").mkdir(parents=True)
    (tmp_path / "memory" / "self_model" / "identity.md").write_text("# me\n", encoding="utf-8")
    (tmp_path / "config.yaml").write_text("model:\n  provider: test\n", encoding="utf-8")
    (tmp_path / "cron").mkdir()
    (tmp_path / "cron" / "jobs.json").write_text("[]", encoding="utf-8")
    return tmp_path


def _sealed(temp_home, opaque=True):
    key = rep.load_or_create_key()
    bundle, entries = rep.build_bundle([temp_home / "memory", temp_home / "config.yaml"], base=temp_home)
    return rep.seal(bundle, entries, key, opaque=opaque), entries, key


def test_opaque_envelope_round_trips(temp_home):
    envelope, entries, key = _sealed(temp_home)
    bundle, got, header = rep.open_sealed(envelope, key)
    assert [e["path"] for e in got] == [e["path"] for e in entries]
    assert header.get("opaque") is True
    assert len(bundle) > 0


def test_opaque_envelope_leaks_no_paths(temp_home):
    envelope, entries, _key = _sealed(temp_home)
    text = envelope.decode("utf-8")
    for entry in entries:
        assert entry["path"] not in text, f"path leaked: {entry['path']}"
        assert entry["sha256"] not in text, "file hash leaked"
    assert '"manifest"' not in json.loads(text), "plaintext manifest present"
    assert "manifest_ciphertext" in json.loads(text)


def test_opaque_wrong_key_is_refused(temp_home):
    envelope, _entries, _key = _sealed(temp_home)
    with pytest.raises(rep.IntegrityError):
        rep.open_sealed(envelope, b"\x02" * rep.KEY_BYTES)


def test_opaque_tampered_manifest_is_refused(temp_home):
    envelope, _entries, key = _sealed(temp_home)
    payload = json.loads(envelope.decode("utf-8"))
    raw = bytearray(__import__("base64").b64decode(payload["manifest_ciphertext"]))
    raw[0] ^= 0xFF
    payload["manifest_ciphertext"] = __import__("base64").b64encode(bytes(raw)).decode("ascii")
    with pytest.raises(rep.IntegrityError):
        rep.open_sealed(json.dumps(payload).encode("utf-8"), key)


def test_a_peer_accepts_an_opaque_envelope_without_a_key(temp_home):
    envelope, _entries, _key = _sealed(temp_home)
    report = rep.accept(envelope, store_dir=temp_home / "received")
    assert report["stored"] if "stored" in report else report is not None
    assert list((temp_home / "received").glob("replica-*.json"))
