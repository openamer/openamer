"""The gate must survive a dead provider.

Measured 2026-12-09: ``darwin_gate`` asked OpenRouter only. The account ran out
of credit, every call returned "HTTP Error 402: Payment Required", and 101 of
101 evolution ticks completed with zero approved and zero rejected while the
cron job still reported ``ok``. A full day of evolution was lost silently.

These tests pin the fallback without touching the network: the provider call is
monkeypatched, so they fail if the chain is ever removed again.
"""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import darwin_gate  # noqa: E402

PRIMARY_DOWN = (False, "HTTP Error 402: Payment Required")


class _FakeChain:
    """Stands in for the configured provider chain."""

    def __init__(self):
        self.calls = 0

    def chat_default(self, messages, max_tokens=400, escalate=True, **kw):
        self.calls += 1
        return "DECISION: APPROVE - fallback worked"

    def last_call_meta(self):
        return {"provider": "fallback-provider", "model": "fallback-model"}


@pytest.fixture
def chain(monkeypatch):
    fake = _FakeChain()
    monkeypatch.setattr(darwin_gate, "_load_model_config", lambda: fake)
    return fake


def test_falls_back_when_primary_fails(monkeypatch, chain):
    """A 402 from the primary must not end the tick as ERROR."""
    monkeypatch.setattr(darwin_gate, "ask_openrouter", lambda p, s="": PRIMARY_DOWN)

    ok, text, model = darwin_gate.ask_brain("decide this", "you are a gate")

    assert ok is True
    assert "APPROVE" in text
    assert model == "fallback-provider/fallback-model"
    assert chain.calls == 1


def test_primary_is_used_when_it_works(monkeypatch, chain):
    """No needless fallback: a healthy primary is not bypassed."""
    monkeypatch.setattr(darwin_gate, "ask_openrouter",
                        lambda p, s="": (True, "DECISION: REJECT - unsafe"))

    ok, text, model = darwin_gate.ask_brain("decide this", "")

    assert ok is True
    assert "REJECT" in text
    assert model == darwin_gate.GATE_MODEL
    assert chain.calls == 0, "fallback must not run when the primary answered"


def test_reports_failure_when_both_are_down(monkeypatch, chain):
    """Both providers dead -> False, with both errors preserved."""
    monkeypatch.setattr(darwin_gate, "ask_openrouter", lambda p, s="": PRIMARY_DOWN)

    def _boom(*a, **k):
        raise RuntimeError("fallback also down")

    monkeypatch.setattr(chain, "chat_default", _boom)

    ok, text, model = darwin_gate.ask_brain("decide this", "")

    assert ok is False
    assert "402" in text and "fallback also down" in text
    assert model == ""


def test_missing_model_config_does_not_crash(monkeypatch):
    """A missing sibling file degrades to the original error, never raises."""
    monkeypatch.setattr(darwin_gate, "ask_openrouter", lambda p, s="": (False, "no API key"))
    monkeypatch.setattr(darwin_gate, "_load_model_config", lambda: None)

    ok, text, model = darwin_gate.ask_brain("decide this", "")

    assert ok is False
    assert text == "no API key"
    assert model == ""


# --- the fallback must be reachable from the production entry point ----------
# ``ask_brain`` being correct is not enough: the gate acts on
# ``evaluate_proposal``. If that call site keeps asking the primary directly,
# the chain is dead code and the 2026-12-09 loss comes straight back.

def test_evaluate_proposal_uses_the_chain_and_names_who_answered(monkeypatch, chain):
    monkeypatch.setattr(darwin_gate, "ask_openrouter", lambda p, s="": PRIMARY_DOWN)

    verdict = darwin_gate.evaluate_proposal(
        "swarm-worker-1", "edit_file", "add a missing docstring",
    )

    assert chain.calls == 1, "the gate did not reach the configured chain"
    assert verdict["status"] == "APPROVE"
    assert verdict["evaluated_by"] == "fallback-provider/fallback-model", \
        "the verdict names a model that did not produce it"


def test_evaluate_proposal_errors_only_when_both_rungs_are_down(monkeypatch, chain):
    monkeypatch.setattr(darwin_gate, "ask_openrouter", lambda p, s="": PRIMARY_DOWN)

    def _boom(*a, **k):
        raise RuntimeError("fallback also down")

    monkeypatch.setattr(chain, "chat_default", _boom)

    verdict = darwin_gate.evaluate_proposal("swarm-worker-1", "edit_file", "x")

    assert verdict["status"] == "ERROR"
    assert "402" in verdict["reason"] and "fallback also down" in verdict["reason"]
