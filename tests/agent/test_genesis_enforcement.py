"""The constitution as a system-wide control layer, not a prompt block.

What this file pins, in order:

* all 24 directives -- each one has a contract in the runtime, a registered
  probe, an honest status derived from that probe (never inflated), and the
  same text the shipped tree carries;
* context assembly -- the prompt block comes from the VERSIONED constitution,
  so an amendment reaches the next turn, and an unverifiable store renders the
  restricted-mode banner instead of a confident list of rules;
* the tool gate -- a direct write into the constitution store, a write that
  drops a protected number, and any mutation in restricted mode are refused,
  with the refusal in an audit ledger;
* subagents -- the child prompt carries the same block, so there is no way to
  spawn an agent without Genesis context;
* restart -- the integrity check runs again and leaves an event behind.
"""

from __future__ import annotations

import json
import sys
import time
from pathlib import Path
from unittest.mock import MagicMock

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from agent import directive_constitution as const  # noqa: E402
from agent import genesis_directives as gd  # noqa: E402
from agent import genesis_runtime as rt  # noqa: E402


# --------------------------------------------------------------------------- #
# helpers
# --------------------------------------------------------------------------- #
@pytest.fixture(scope="module")
def measured():
    """One measurement of all 24 directives, shared by the parametrized test."""
    return {row["id"]: row for row in rt.measure()}


def _seed(tmp_path: Path, monkeypatch) -> Path:
    """A temp version store that the runtime reads instead of the real one."""
    directory = tmp_path / "constitution"
    const.ensure_genesis(directory)
    monkeypatch.setattr(const, "constitution_dir", lambda: directory)
    rt._SNAPSHOT["fingerprint"] = None
    rt._SNAPSHOT["value"] = None
    return directory


def _gate():
    return const.GateAttestation(True, "pytest: test_genesis_enforcement.py rc=0", 1_800_000_000.0)


def _rewrite(directives, directive_id: str, rule: str):
    return [const.DirectiveText(d.id, d.title, rule, d.scope) if d.id == directive_id else d
            for d in directives]


def _make_agent(*, genesis: bool = True):
    """Mirror of the agent stub in test_genesis_directives (builder surface)."""
    agent = MagicMock()
    agent.api_mode = "chat_completions"
    agent.platform = "linux"
    agent.model = "test-model"
    agent.provider = "test"
    agent.valid_tool_names = []
    agent.tools = []
    agent.session_id = "sess-genesis"
    agent.pass_session_id = False
    agent.load_soul_identity = False
    agent.skip_context_files = True
    agent.context_compressor = None
    agent._genesis_directives = genesis
    agent._task_completion_guidance = True
    agent._parallel_tool_call_guidance = True
    agent._tool_use_enforcement = False
    agent._memory_enabled = False
    agent._user_profile_enabled = False
    agent._memory_manager = None
    agent._memory_store = None
    agent._platform_hint_overrides = {}
    agent._kanban_worker_guidance = None
    agent.environment_probe = False
    agent.coding_context = ""
    agent.goal_engine = None
    agent.runtime_cwd = None
    agent.file_safety = None
    agent.get_toolset_for_tool = None
    agent._emit_status = lambda *a, **k: None
    agent._cached_system_prompt = None
    agent._cached_system_prompt_static = None
    return agent


# --------------------------------------------------------------------------- #
# the 24 directives: one integration test each
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("directive", gd.GENESIS_DIRECTIVES, ids=lambda d: d.id)
def test_directive_integration_contract(directive, measured) -> None:
    """Every directive is measured by a registered probe and reported honestly.

    This is the integration contract, not a claim of enforcement: the status
    may only be what the probe measured, ``implemented`` may only come from a
    ``satisfied`` probe, and the contract must name the surface that owns it
    plus the gate that is still closed and what opens it.
    """
    contracts = {c.id: c for c in rt.CONTRACTS}
    assert directive.id in contracts, f"{directive.id} has no runtime contract"
    contract = contracts[directive.id]
    assert contract.probe in rt._PROBES, f"{directive.id}: probe {contract.probe!r} not registered"
    assert contract.gate.strip(), f"{directive.id}: no gate named"
    assert contract.unblocks.strip(), f"{directive.id}: no unblock condition"
    assert contract.integration.strip(), f"{directive.id}: no owning surface named"

    row = measured[directive.id]
    assert row["status"] == rt.STATUS_BY_VERDICT[row["verdict"]], "status inflated vs verdict"
    if row["status"] == "implemented":
        assert row["verdict"] == rt.SATISFIED, f"{directive.id}: implemented without a satisfied probe"
    assert row["measured"].strip(), f"{directive.id}: measured without a detail"


def test_the_runtime_reads_the_same_constitution_as_the_repository(monkeypatch) -> None:
    """Live store == shipped text until an amendment says otherwise."""
    directory = Path(const.constitution_dir())
    if not const.versions(directory):
        pytest.skip("no live store on this machine")
    live = const.load_current(directory)
    assert [d.id for d in live] == [d.id for d in gd.GENESIS_DIRECTIVES]
    assert const.canonical_hash(live) == const.canonical_hash(const.genesis_directives())


# --------------------------------------------------------------------------- #
# context assembly
# --------------------------------------------------------------------------- #
def test_the_prompt_block_comes_from_the_versioned_constitution(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    block = rt.context_block()
    assert "Constitution: v0001" in block, "the prompt block must name the version it read"
    assert f"content hash {const.canonical_hash(const.load_current(directory))[:12]}" in block
    assert "DIR-24" in block


def test_an_amendment_reaches_the_next_prompt(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    before = rt.context_block()
    assert "AMENDED-MARKER" not in before
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " AMENDED-MARKER.")
    outcome = const.apply_change(const.REPAIR, candidate, "test amendment", "P-1", directory, _gate())
    assert outcome.ok, outcome.problems

    after = rt.context_block()
    assert "AMENDED-MARKER" in after, "an amendment never reached the prompt block"
    assert "Constitution: v0002" in after


def test_the_system_prompt_carries_the_versioned_block(monkeypatch) -> None:
    from agent.system_prompt import build_system_prompt

    prompt = build_system_prompt(_make_agent())
    assert "Genesis Directives" in prompt
    assert "Constitution: v" in prompt, "the prompt must carry the live constitution header"


def test_operator_switch_still_removes_the_block() -> None:
    from agent.system_prompt import build_system_prompt

    assert "Genesis Directives" not in build_system_prompt(_make_agent(genesis=False))


# --------------------------------------------------------------------------- #
# the tool gate
# --------------------------------------------------------------------------- #
def test_a_direct_write_into_the_constitution_store_is_refused() -> None:
    verdict = rt.decide_tool_call(
        "write_file",
        {"path": str(Path(const.constitution_dir()) / "v0009.json"), "content": "{}"},
    )
    assert verdict["decision"] == "deny"
    assert verdict["rule"] == "DIR-16"


def test_a_shell_command_touching_the_ledger_is_refused() -> None:
    verdict = rt.decide_tool_call("terminal", {"command": "echo x >> memory/genesis/constitution/chain.jsonl"})
    assert verdict["decision"] == "deny"
    assert verdict["rule"] == "DIR-16"


def test_dropping_a_protected_number_is_refused(tmp_path) -> None:
    target = tmp_path / "genesis_directives.py"
    target.write_text('CAP = "9,000,000,000"  # OAC cap\n', encoding="utf-8")
    verdict = rt.decide_tool_call("write_file", {"path": str(target), "content": 'CAP = "1"\n'})
    assert verdict["decision"] == "deny"
    assert verdict["rule"] == "DIR-03/20/22"
    assert "9,000,000,000" in verdict["reason"]


def test_keeping_the_protected_number_is_allowed(tmp_path) -> None:
    target = tmp_path / "genesis_directives.py"
    target.write_text('CAP = "9,000,000,000"  # OAC cap\n', encoding="utf-8")
    verdict = rt.decide_tool_call(
        "write_file", {"path": str(target), "content": 'CAP = "9,000,000,000"  # unchanged\n'}
    )
    assert verdict["decision"] == "allow"


def test_a_patch_that_removes_the_number_is_refused(tmp_path) -> None:
    target = tmp_path / "oac_genesis.py"
    target.write_text('CAP = "9,000,000,000"\n', encoding="utf-8")
    verdict = rt.decide_tool_call(
        "patch", {"path": str(target), "old_string": 'CAP = "9,000,000,000"', "new_string": 'CAP = "1"'}
    )
    assert verdict["decision"] == "deny"


def test_a_report_that_mentions_the_cap_is_not_refused(tmp_path) -> None:
    verdict = rt.decide_tool_call(
        "write_file",
        {"path": str(tmp_path / "REPORT.md"), "content": "the cap is 9,000,000,000 OAC"},
    )
    assert verdict["decision"] == "allow", "prose about the cap is not a change to it"


def test_an_ordinary_write_is_allowed() -> None:
    assert rt.decide_tool_call("write_file", {"path": "notes/todo.md", "content": "hi"})["decision"] == "allow"


def test_a_refusal_lands_in_the_audit_ledger(tmp_path, monkeypatch) -> None:
    monkeypatch.setattr(rt, "state_dir", lambda: tmp_path)
    message = rt.gate_tool_call("terminal", {"command": "rm memory/genesis/constitution/*"})
    assert message, "the gate must return a block message"
    ledger = tmp_path / "violations.jsonl"
    assert ledger.exists()
    row = json.loads(ledger.read_text(encoding="utf-8").splitlines()[-1])
    assert row["rule"] == "DIR-16"
    assert row["tool"] == "terminal"


def test_the_gate_fails_closed_when_it_breaks(monkeypatch, tmp_path) -> None:
    monkeypatch.setattr(rt, "state_dir", lambda: tmp_path)

    def boom(*args, **kwargs):
        raise RuntimeError("gate exploded")

    monkeypatch.setattr(rt, "decide_tool_call", boom)
    message = rt.gate_tool_call("write_file", {"path": "x", "content": "y"})
    assert message and "refused" in message, "a broken gate must not open silently"


# --------------------------------------------------------------------------- #
# restricted mode
# --------------------------------------------------------------------------- #
def _break_store(directory: Path) -> None:
    newest = sorted(directory.glob("v[0-9][0-9][0-9][0-9].json"))[-1]
    record = json.loads(newest.read_text(encoding="utf-8"))
    record["directives"][0]["rule"] = record["directives"][0]["rule"] + " tampered"
    newest.write_text(json.dumps(record), encoding="utf-8")


def test_a_tampered_store_puts_the_instance_in_restricted_mode(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    assert rt.constitution_snapshot(force=True)["ok"] is True
    _break_store(directory)
    snapshot = rt.constitution_snapshot(force=True)
    assert snapshot["ok"] is False
    assert snapshot["problems"], "a tampered store must name a problem"
    assert rt.restricted_mode() is True


def test_restricted_mode_banner_replaces_the_rules(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    _break_store(directory)
    block = rt.context_block()
    assert "RESTRICTED MODE" in block
    assert "DIR-24" not in block, "an unverified constitution must not be presented as the rules"
    assert "openamer genesis --repair" in block


def test_restricted_mode_refuses_mutations_and_allows_reads(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    _break_store(directory)
    rt.constitution_snapshot(force=True)
    denied = rt.decide_tool_call("write_file", {"path": "notes.md", "content": "x"})
    assert denied["decision"] == "deny"
    assert denied["rule"] == "restricted-mode"
    allowed = rt.decide_tool_call("read_file", {"path": "notes.md"})
    assert allowed["decision"] == "allow"


def test_an_unseeded_store_is_seeded_and_verified(tmp_path, monkeypatch) -> None:
    """A fresh install is not a broken one: it is seeded, then verified."""
    directory = tmp_path / "constitution"
    monkeypatch.setattr(const, "constitution_dir", lambda: directory)
    rt._SNAPSHOT["fingerprint"] = None
    rt._SNAPSHOT["value"] = None
    snapshot = rt.constitution_snapshot(force=True)
    assert snapshot["ok"] is True
    assert snapshot["version"] == 1
    assert snapshot["count"] == 24


# --------------------------------------------------------------------------- #
# subagents
# --------------------------------------------------------------------------- #
def test_a_subagent_prompt_carries_the_constitution() -> None:
    from tools.delegate_tool import _build_child_system_prompt

    prompt = _build_child_system_prompt("do the thing", "some context", workspace_path="C:/tmp")
    assert "Genesis Directives" in prompt, "a subagent would start without Genesis context"
    assert "DIR-01" in prompt


def test_a_subagent_prompt_carries_the_restricted_banner_when_the_store_is_broken(
    tmp_path, monkeypatch
) -> None:
    from tools.delegate_tool import _build_child_system_prompt

    directory = _seed(tmp_path, monkeypatch)
    _break_store(directory)
    prompt = _build_child_system_prompt("do the thing")
    assert "RESTRICTED MODE" in prompt


# --------------------------------------------------------------------------- #
# restart and recovery
# --------------------------------------------------------------------------- #
def test_a_restart_rechecks_the_constitution_and_records_it(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    events = tmp_path / "events.jsonl"
    monkeypatch.setattr(rt, "events_path", lambda: events)
    monkeypatch.setattr(rt, "_STARTUP", {"done": False, "result": None})

    # A restart is a fresh process: cache gone, check must run again.
    rt._SNAPSHOT["fingerprint"] = None
    rt._SNAPSHOT["value"] = None
    result = rt.startup_check(force=True)
    assert result["ok"] is True
    assert result["version"] == 1
    row = json.loads(events.read_text(encoding="utf-8").splitlines()[-1])
    assert row["kind"] == "startup_integrity"
    assert row["count"] == 24
    assert row["restricted"] is False


def test_a_restart_survives_an_amendment(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " after-restart")
    assert const.apply_change(const.REPAIR, candidate, "amend", "P-2", directory, _gate()).ok
    rt._SNAPSHOT["fingerprint"] = None
    rt._SNAPSHOT["value"] = None
    snapshot = rt.constitution_snapshot(force=True)
    assert snapshot["ok"] and snapshot["version"] == 2
    assert "after-restart" in rt.context_block()


def test_repair_recovers_a_broken_store(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path, monkeypatch)
    _break_store(directory)
    assert rt.constitution_snapshot(force=True)["ok"] is False

    outcome = rt.repair_store()
    assert outcome["ok"] and outcome["action"] == "reseeded"
    snapshot = rt.constitution_snapshot(force=True)
    assert snapshot["ok"] is True and snapshot["version"] == 1
    quarantined = Path(outcome["quarantined"])
    assert quarantined.is_dir(), "the broken store is evidence, not garbage"
    assert (quarantined / "chain.jsonl").exists()
