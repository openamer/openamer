"""``a2a announce --registry``: stage for a private registry, upload to HF.

Reported on issue #522: ``openamer a2a announce`` had no way to target a
private registry (a Hugging Face dataset) — it only wrote to the local publish
dir and told the operator to commit to the public GitHub directory. These tests
pin the registry-reference normalisation, the upload path (mocked HfApi), and
the CLI output for the three cases: no registry, registry without a token,
registry with a token.
"""
from __future__ import annotations

import json
import sys
import types
from types import SimpleNamespace

import pytest

from openamer_cli.a2a import core, registry


# --- registry reference normalisation ---------------------------------------

@pytest.mark.parametrize("value,expected", [
    ("owner/team-registry",
     "https://huggingface.co/datasets/owner/team-registry/resolve/main"),
    ("https://huggingface.co/datasets/owner/team-registry",
     "https://huggingface.co/datasets/owner/team-registry/resolve/main"),
    ("https://huggingface.co/datasets/owner/team-registry/resolve/main",
     "https://huggingface.co/datasets/owner/team-registry/resolve/main"),
    ("https://huggingface.co/datasets/owner/team-registry/resolve/dev",
     "https://huggingface.co/datasets/owner/team-registry/resolve/dev"),
    ("https://huggingface.co/datasets/owner/team-registry/tree/main",
     "https://huggingface.co/datasets/owner/team-registry/resolve/main"),
    ("https://example.org/registry/", "https://example.org/registry"),
])
def test_registry_base_normalises_dataset_ids_and_urls(value, expected):
    assert registry.registry_base(value) == expected


def test_hf_dataset_target_only_for_hf_dataset_urls():
    assert registry.hf_dataset_target(
        "https://huggingface.co/datasets/owner/team-registry/resolve/main"
    ) == ("owner/team-registry", "main")
    assert registry.hf_dataset_target(
        "https://huggingface.co/datasets/owner/team-registry"
    ) == ("owner/team-registry", "main")
    assert registry.hf_dataset_target("https://example.org/registry") is None
    assert registry.hf_dataset_target(
        "https://raw.githubusercontent.com/openamer/openamer/main/directory/a2a"
    ) is None


def test_announcement_url_is_base_plus_fingerprint():
    assert registry.announcement_url("https://x/registry/", "abc123") == \
        "https://x/registry/abc123.json"


# --- upload path -------------------------------------------------------------

def _announcement(tmp_path):
    store = core.IdentityStore(tmp_path)
    ident = store.ensure_identity()
    return registry.Announcement.create(
        private_key=store.private_key(), fingerprint=ident.fingerprint,
        public_key=ident.public_key, name="node",
        endpoints=["https://x"], capabilities=["task.sum"],
    )


def _fake_hf(monkeypatch, api_cls):
    """Install a stand-in ``huggingface_hub`` module (not installed in CI)."""
    mod = types.ModuleType("huggingface_hub")
    mod.HfApi = api_cls
    monkeypatch.setitem(sys.modules, "huggingface_hub", mod)


def test_upload_to_hf_dataset_calls_upload_file(tmp_path, monkeypatch):
    ann = _announcement(tmp_path)
    calls = {}

    class FakeApi:
        def __init__(self, token=None):
            calls["token"] = token

        def upload_file(self, **kw):
            calls.update(kw)

    _fake_hf(monkeypatch, FakeApi)
    base = "https://huggingface.co/datasets/owner/team-registry/resolve/main"

    res = registry.publish_announcement(ann, base, token="hf_test")

    assert res.ok is True
    assert res.url == f"{base}/{ann.fingerprint}.json"
    assert calls["token"] == "hf_test"
    assert calls["repo_id"] == "owner/team-registry"
    assert calls["repo_type"] == "dataset"
    assert calls["revision"] == "main"
    assert calls["path_in_repo"] == f"{ann.fingerprint}.json"
    body = json.loads(calls["path_or_fileobj"].decode("utf-8"))
    assert body["fingerprint"] == ann.fingerprint
    assert body["signature"] == ann.signature


def test_upload_without_token_says_so(tmp_path):
    ann = _announcement(tmp_path)
    base = "https://huggingface.co/datasets/owner/team-registry/resolve/main"

    res = registry.publish_announcement(ann, base, token=None)

    assert res.ok is False
    assert "no token" in res.reason
    assert res.url == f"{base}/{ann.fingerprint}.json"


def test_non_hf_registry_falls_back_to_manual_commit(tmp_path):
    ann = _announcement(tmp_path)

    res = registry.publish_announcement(
        ann, "https://raw.githubusercontent.com/openamer/openamer/main/directory/a2a",
        token="tok")

    assert res.ok is False and "by hand" in res.reason


def test_upload_failure_is_a_reason_not_a_crash(tmp_path, monkeypatch):
    ann = _announcement(tmp_path)

    class FakeApi:
        def __init__(self, token=None):
            pass

        def upload_file(self, **kw):
            raise RuntimeError("401 Unauthorized")

    _fake_hf(monkeypatch, FakeApi)
    res = registry.publish_announcement(
        ann, "https://huggingface.co/datasets/owner/team-registry/resolve/main",
        token="hf_bad")

    assert res.ok is False
    assert "upload failed" in res.reason and "401 Unauthorized" in res.reason


def test_missing_huggingface_hub_is_a_reason(tmp_path, monkeypatch):
    ann = _announcement(tmp_path)
    monkeypatch.setitem(sys.modules, "huggingface_hub", None)  # -> ImportError
    res = registry.publish_announcement(
        ann, "https://huggingface.co/datasets/owner/team-registry/resolve/main",
        token="hf_test")
    assert res.ok is False and "huggingface_hub" in res.reason


# --- CLI flow ----------------------------------------------------------------

def _run_announce(monkeypatch, tmp_path, capsys, *, registry_ref=None, token=None):
    from openamer_cli.subcommands import a2a as a2a_cmd

    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path))
    monkeypatch.delenv("A2A_REGISTRY_TOKEN", raising=False)
    monkeypatch.delenv("HF_TOKEN", raising=False)
    monkeypatch.setattr(a2a_cmd, "_team_registry_from_config", lambda: "")
    args = SimpleNamespace(name="node", endpoints=["https://x"],
                           capabilities=["task.sum"], registry=registry_ref,
                           token=token)
    rc = a2a_cmd._cmd_announce(args)
    return rc, capsys.readouterr().out


def test_announce_without_registry_keeps_github_hint(tmp_path, capsys, monkeypatch):
    rc, out = _run_announce(monkeypatch, tmp_path, capsys)

    assert rc == 0
    assert "To publish on GitHub" in out
    assert "registry    :" not in out
    # the announcement really was staged
    staged = list((tmp_path / "a2a" / "publish").glob("*.json"))
    assert len(staged) == 1


def test_announce_with_registry_and_no_token_prints_the_target(tmp_path, capsys, monkeypatch):
    rc, out = _run_announce(monkeypatch, tmp_path, capsys,
                            registry_ref="owner/team-registry")

    assert rc == 0
    assert "registry    : https://huggingface.co/datasets/owner/team-registry/resolve/main" in out
    assert "target      : https://huggingface.co/datasets/owner/team-registry/resolve/main/" in out
    assert "not uploaded: no token" in out
    assert "Commit the staged file to the registry by hand as:" in out


def test_announce_with_registry_and_token_publishes(tmp_path, capsys, monkeypatch):
    uploaded = {}

    class FakeApi:
        def __init__(self, token=None):
            uploaded["token"] = token

        def upload_file(self, **kw):
            uploaded.update(kw)

    _fake_hf(monkeypatch, FakeApi)
    rc, out = _run_announce(monkeypatch, tmp_path, capsys,
                            registry_ref="https://huggingface.co/datasets/owner/team-registry",
                            token="hf_test")

    assert rc == 0
    assert "published   : https://huggingface.co/datasets/owner/team-registry/resolve/main/" in out
    assert uploaded["repo_id"] == "owner/team-registry"
    assert uploaded["token"] == "hf_test"


def test_team_registry_from_config_is_used_when_no_flag(tmp_path, capsys, monkeypatch):
    from openamer_cli.subcommands import a2a as a2a_cmd

    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path))
    monkeypatch.delenv("A2A_REGISTRY_TOKEN", raising=False)
    monkeypatch.delenv("HF_TOKEN", raising=False)
    monkeypatch.setattr(a2a_cmd, "_team_registry_from_config",
                        lambda: "owner/team-registry")
    args = SimpleNamespace(name="node", endpoints=None, capabilities=None,
                           registry=None, token=None)

    rc = a2a_cmd._cmd_announce(args)
    out = capsys.readouterr().out

    assert rc == 0
    assert "registry    : https://huggingface.co/datasets/owner/team-registry/resolve/main" in out


def test_announce_parser_accepts_registry_and_token():
    import argparse
    from openamer_cli.subcommands.a2a import build_a2a_parser

    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers()
    build_a2a_parser(sub)

    ns = parser.parse_args(["a2a", "announce", "--registry", "owner/team-registry",
                            "--token", "tok"])
    assert ns.registry == "owner/team-registry" and ns.token == "tok"

    ns = parser.parse_args(["a2a", "announce"])
    assert ns.registry is None and ns.token is None
