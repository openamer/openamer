"""``openamer setup team`` — the optional team-registry wizard step (#522).

The step writes the ``team:`` block that ``openamer a2a announce`` reads
(``team.registry_repo`` is the default ``--registry``). When a Hugging Face
token and ``huggingface_hub`` are available it verifies the token and offers
to create the private registry dataset — nothing is created without an
explicit yes.
"""

from __future__ import annotations

import argparse
import sys
import types

import pytest

from openamer_cli import setup as setup_mod
from openamer_cli.subcommands.setup import build_setup_parser


# --- helpers -----------------------------------------------------------------


def _no_hf(monkeypatch):
    """Force ``import huggingface_hub`` to raise ImportError."""
    monkeypatch.setitem(sys.modules, "huggingface_hub", None)


def _fake_hf(monkeypatch, api_cls):
    mod = types.ModuleType("huggingface_hub")
    mod.HfApi = api_cls
    monkeypatch.setitem(sys.modules, "huggingface_hub", mod)


def _no_env_token(monkeypatch):
    monkeypatch.setattr(setup_mod, "get_env_value", lambda key: None)
    monkeypatch.setattr(setup_mod, "save_env_value", lambda key, value: None)


def _drive(
    monkeypatch,
    *,
    yes=True,
    create=True,
    repo="team/registry",
    name="laptop",
    role="vision",
    token="",
):
    """Install scripted prompt functions; returns the recorded interactions."""
    calls = {"yesno": [], "prompts": [], "choices": [], "saved": []}

    def fake_yes_no(question, default=True):
        calls["yesno"].append((question, default))
        if "create it as a private dataset" in question:
            return create
        return yes

    def fake_prompt(question, default="", password=False):
        calls["prompts"].append((question, default, password))
        if question.startswith("Registry dataset"):
            return repo
        if question.startswith("Node name"):
            return name
        if question.startswith("Hugging Face token"):
            return token
        return default

    def fake_choice(question, choices, default=0):
        calls["choices"].append((question, list(choices), default))
        return choices.index(role) if role in choices else default

    monkeypatch.setattr(setup_mod, "prompt_yes_no", fake_yes_no)
    monkeypatch.setattr(setup_mod, "prompt", fake_prompt)
    monkeypatch.setattr(setup_mod, "prompt_choice", fake_choice)
    monkeypatch.setattr(
        setup_mod, "save_env_value", lambda k, v: calls["saved"].append((k, v))
    )
    return calls


def _fake_api(
    monkeypatch,
    *,
    whoami_name="damir",
    repo_exists=False,
    whoami_raises=False,
    create_raises=False,
):
    calls = []

    class FakeHfApi:
        def __init__(self, token=None):
            calls.append(("init", {"token": token}))

        def whoami(self):
            calls.append(("whoami", {}))
            if whoami_raises:
                raise RuntimeError("401 Unauthorized")
            return {"name": whoami_name}

        def repo_info(self, **kw):
            calls.append(("repo_info", kw))
            if repo_exists:
                return {"id": kw.get("repo_id")}
            raise RuntimeError("404 Repository not found")

        def create_repo(self, **kw):
            calls.append(("create_repo", kw))
            if create_raises:
                raise RuntimeError("403 Forbidden")
            return {"id": kw.get("repo_id")}

    _fake_hf(monkeypatch, FakeHfApi)
    return calls


# --- parser / section registration -------------------------------------------


def test_setup_parser_accepts_team_section():
    parser = argparse.ArgumentParser(prog="openamer")
    sub = parser.add_subparsers(dest="command")

    def handler(args):  # pragma: no cover - identity only
        return None

    build_setup_parser(sub, cmd_setup=handler)
    ns = parser.parse_args(["setup", "team"])
    assert ns.section == "team"
    assert ns.func is handler


def test_team_is_a_setup_section():
    keys = [k for k, _, _ in setup_mod.SETUP_SECTIONS]
    assert "team" in keys


# --- config block -------------------------------------------------------------


def test_declined_answer_disables_and_keeps_existing_block(monkeypatch):
    _drive(monkeypatch, yes=False)
    config = {"team": {"enabled": True, "registry_repo": "old/registry"}}

    setup_mod.setup_team(config)

    assert config["team"] == {"enabled": False, "registry_repo": "old/registry"}


def test_enabled_path_writes_team_block(monkeypatch, capsys):
    _no_env_token(monkeypatch)
    _no_hf(monkeypatch)
    _drive(monkeypatch, repo="team/registry", name="laptop", role="vision")

    config = {}
    setup_mod.setup_team(config)

    assert config["team"] == {
        "enabled": True,
        "registry_repo": "team/registry",
        "node_name": "laptop",
        "role": "vision",
    }
    out = capsys.readouterr().out
    assert "openamer a2a announce" in out


def test_invalid_registry_keeps_previous_value(monkeypatch):
    _no_env_token(monkeypatch)
    _no_hf(monkeypatch)
    _drive(monkeypatch, repo="not a repo id!", role="denken")
    config = {
        "team": {
            "enabled": False,
            "registry_repo": "old/registry",
            "node_name": "old-node",
            "role": "denken",
        }
    }

    setup_mod.setup_team(config)

    assert config["team"]["enabled"] is True
    assert config["team"]["registry_repo"] == "old/registry"


def test_empty_registry_returns_without_enabling(monkeypatch):
    _no_env_token(monkeypatch)
    _no_hf(monkeypatch)
    _drive(monkeypatch, repo="")
    config = {}

    setup_mod.setup_team(config)

    assert not config.get("team", {}).get("enabled")


def test_none_role_is_stored_as_empty_string(monkeypatch):
    _no_env_token(monkeypatch)
    _no_hf(monkeypatch)
    _drive(monkeypatch, role="(none)")
    config = {}

    setup_mod.setup_team(config)

    assert config["team"]["role"] == ""


# --- token + live HF check ---------------------------------------------------


def test_env_token_is_reused_and_private_dataset_is_created(monkeypatch):
    monkeypatch.setattr(
        setup_mod,
        "get_env_value",
        lambda key: "hf_test" if key == "HF_TOKEN" else None,
    )
    saved = []
    monkeypatch.setattr(
        setup_mod, "save_env_value", lambda k, v: saved.append((k, v))
    )
    api_calls = _fake_api(monkeypatch, repo_exists=False)
    driven = _drive(monkeypatch, create=True, token="")

    config = {}
    setup_mod.setup_team(config)

    # The token from the environment is reused — not prompted for.
    assert all("Hugging Face token" not in p[0] for p in driven["prompts"])
    assert ("init", {"token": "hf_test"}) in api_calls
    assert ("whoami", {}) in api_calls
    create = [c for c in api_calls if c[0] == "create_repo"]
    assert create == [(
        "create_repo",
        {
            "repo_id": "team/registry",
            "repo_type": "dataset",
            "private": True,
            "exist_ok": True,
        },
    )]
    assert saved == []  # nothing to save — token came from the environment
    # The token never lands in the config.
    assert "hf_test" not in repr(config)


def test_existing_dataset_is_found_not_recreated(monkeypatch):
    monkeypatch.setattr(
        setup_mod,
        "get_env_value",
        lambda key: "hf_test" if key == "HF_TOKEN" else None,
    )
    api_calls = _fake_api(monkeypatch, repo_exists=True)
    _drive(monkeypatch)

    setup_mod.setup_team({})

    assert any(c[0] == "repo_info" for c in api_calls)
    assert not any(c[0] == "create_repo" for c in api_calls)


def test_declined_create_leaves_dataset_alone(monkeypatch):
    monkeypatch.setattr(
        setup_mod,
        "get_env_value",
        lambda key: "hf_test" if key == "HF_TOKEN" else None,
    )
    api_calls = _fake_api(monkeypatch, repo_exists=False)
    _drive(monkeypatch, create=False)

    setup_mod.setup_team({})

    assert not any(c[0] == "create_repo" for c in api_calls)


def test_bad_token_warns_but_keeps_config(monkeypatch):
    monkeypatch.setattr(
        setup_mod,
        "get_env_value",
        lambda key: "hf_bad" if key == "HF_TOKEN" else None,
    )
    api_calls = _fake_api(monkeypatch, whoami_raises=True)
    _drive(monkeypatch)

    config = {}
    setup_mod.setup_team(config)

    assert config["team"]["enabled"] is True
    assert ("whoami", {}) in api_calls
    assert not any(c[0] == "repo_info" for c in api_calls)


def test_pasted_token_is_saved_to_env_and_not_config(monkeypatch):
    monkeypatch.setattr(setup_mod, "get_env_value", lambda key: None)
    _fake_api(monkeypatch, repo_exists=True)
    driven = _drive(monkeypatch, token="hf_pasted")

    config = {}
    setup_mod.setup_team(config)

    assert driven["saved"] == [("HF_TOKEN", "hf_pasted")]
    assert "hf_pasted" not in repr(config)


def test_missing_huggingface_hub_only_warns(monkeypatch):
    monkeypatch.setattr(
        setup_mod,
        "get_env_value",
        lambda key: "hf_test" if key == "HF_TOKEN" else None,
    )
    _no_hf(monkeypatch)
    _drive(monkeypatch)

    config = {}
    setup_mod.setup_team(config)  # must not raise

    assert config["team"]["enabled"] is True
