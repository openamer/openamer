"""The benchmark must not score its own truncation as the model's ignorance.

Measured 2026-12-05: the RSI gate (`scripts/rsi_gate.py check`, cron 05:30) reported

    {"status": "regression", "best_ever": 0.935, "now": 0.726, "delta": -0.209}

and the model had not changed. `score_answer_gpt` sent `max_tokens: 50`. A
reasoning model spends that budget thinking and returns `content: ""` with
`finish_reason: "length"`; 7 of 23 knowledge items came back empty and the
empty string was scored as a wrong answer.

Same question, same hour, two budgets:

    max_tokens=50  -> content "" (finish=length, 50 completion tokens)
    max_tokens=512 -> "Gross Domestic Product" (finish=stop, 4 completion tokens)

So a request too small to hold an answer was being read as a missing capability.
Three invariants follow, and this file pins them:

1. no answer is not a wrong answer -- `correct` is None and the item is counted
   as unscored, not as incorrect;
2. a truncated reply is retried with a budget that can actually hold an answer;
3. a run full of unscored items reports `harness_ok: false` so the gate can
   refuse to compare it with `best_ever`.
"""
from __future__ import annotations

import importlib.util
import io
import json
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "benchmark.py"


@pytest.fixture(scope="module")
def mod():
    sys.path.insert(0, str(REPO / "scripts"))
    spec = importlib.util.spec_from_file_location("benchmark_under_test", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def _reply(content: str, finish: str = "stop") -> bytes:
    return json.dumps({
        "choices": [{"message": {"content": content}, "finish_reason": finish}],
    }).encode()


class _Recorder:
    """Stands in for urlopen and remembers the max_tokens of every request."""

    def __init__(self, replies: list[bytes]):
        self.replies = replies
        self.budgets: list[int] = []

    def __call__(self, req, timeout=None):
        body = json.loads(req.data.decode())
        self.budgets.append(body["max_tokens"])
        payload = self.replies.pop(0)
        return io.BytesIO(payload)


def test_a_reasoning_model_gets_a_budget_that_can_hold_an_answer(mod, monkeypatch):
    """512 is the first try: 50 was spent entirely on reasoning (measured)."""
    rec = _Recorder([_reply("Gross Domestic Product")])
    monkeypatch.setattr(mod.urllib.request, "urlopen", rec)
    out = mod.score_answer_gpt("What is GDP?", "Gross Domestic Product")
    assert out["correct"] is True
    assert rec.budgets == [512], rec.budgets


def test_a_truncated_reply_is_retried_with_a_larger_budget(mod, monkeypatch):
    rec = _Recorder([_reply("", "length"), _reply("Gross Domestic Product")])
    monkeypatch.setattr(mod.urllib.request, "urlopen", rec)
    out = mod.score_answer_gpt("What is GDP?", "Gross Domestic Product")
    assert rec.budgets == [512, 2048], rec.budgets
    assert out["correct"] is True
    assert out["answer"] == "gross domestic product"


def test_no_answer_is_unscored_rather_than_wrong(mod, monkeypatch):
    """The exact defect: empty content must not become correct=False."""
    rec = _Recorder([_reply("", "length"), _reply("", "length")])
    monkeypatch.setattr(mod.urllib.request, "urlopen", rec)
    out = mod.score_answer_gpt("What is GDP?", "Gross Domestic Product")
    assert out["correct"] is None
    assert out["correct"] is not False
    assert out["harness_error"].startswith("empty content")
    assert out["finish_reason"] == "length"


def test_an_unscored_item_leaves_the_denominator(mod, monkeypatch):
    """accuracy must be correct/scored, never correct/total."""
    answers = iter([
        {"correct": True, "answer": "a", "expected": "a"},
        {"correct": None, "answer": "", "expected": "b", "harness_error": "empty"},
        {"correct": False, "answer": "c", "expected": "d"},
    ])
    monkeypatch.setattr(mod, "score_answer_gpt", lambda q, a: next(answers))
    selection = {
        "items": {"d": [{"q": "q1", "a": "a"}, {"q": "q2", "a": "b"}, {"q": "q3", "a": "d"}]},
        "set_id": "s", "item_ids": ["1", "2", "3"], "exhausted": False,
        "health": {"total": 3, "fresh": 3, "min_used": 0, "max_used": 0, "exhausted": False},
    }
    monkeypatch.setattr(mod.benchmark_items, "select_items", lambda *a, **k: selection)
    res = mod.run_knowledge_benchmark(quick=True)
    assert res["total"] == 3
    assert res["unscored"] == 1
    assert res["scored"] == 2
    assert res["accuracy"] == pytest.approx(0.5)


def test_a_run_full_of_unscored_items_is_marked_unreliable(mod, monkeypatch):
    """10% is the line: above it the run is not a measurement of the model."""
    knowledge = {"type": "knowledge", "questions": {}, "correct": 1, "total": 10,
                 "unscored": 1, "scored": 9, "accuracy": 1 / 9, "set_id": "s",
                 "item_ids": [], "pool_exhausted": False,
                 "pool_health": {"total": 10, "fresh": 10, "min_used": 0,
                                 "max_used": 0, "exhausted": False}}
    reasoning = {"type": "reasoning", "tasks": [], "correct": 1, "total": 2,
                 "unscored": 0, "scored": 2, "accuracy": 0.5}
    monkeypatch.setattr(mod, "run_knowledge_benchmark", lambda *a, **k: dict(knowledge))
    monkeypatch.setattr(mod, "run_reasoning_benchmark", lambda: dict(reasoning))
    monkeypatch.setattr(mod, "load_results", lambda: {"runs": [], "sets": [], "best": {}})
    monkeypatch.setattr(mod, "save_results", lambda results: None)

    ok = mod.run_full(quick=True)
    assert ok["unscored"] == 1
    assert ok["scored_items"] == 11
    assert ok["harness_ok"] is True  # 1 of 12 is under the 10% line

    knowledge["unscored"] = 5
    knowledge["scored"] = 5
    knowledge["accuracy"] = 1 / 5
    monkeypatch.setattr(mod, "run_knowledge_benchmark", lambda *a, **k: dict(knowledge))
    bad = mod.run_full(quick=True)
    assert bad["harness_ok"] is False
    assert bad["unscored"] == 5


def test_the_record_excludes_runs_the_harness_broke(mod, monkeypatch):
    """best_ever must not be set by a run that could not answer."""
    broken = {"overall_accuracy": 0.99, "harness_ok": False,
              "knowledge": {"accuracy": 0.98}, "reasoning": {"accuracy": 1.0}}
    sound = {"overall_accuracy": 0.70, "harness_ok": True,
             "knowledge": {"accuracy": 0.60}, "reasoning": {"accuracy": 0.8}}
    monkeypatch.setattr(mod, "run_knowledge_benchmark",
                        lambda *a, **k: {"type": "knowledge", "questions": {}, "correct": 0,
                                         "total": 0, "unscored": 0, "scored": 0,
                                         "accuracy": 0.0, "set_id": "s", "item_ids": [],
                                         "pool_exhausted": False,
                                         "pool_health": {"total": 0, "fresh": 0,
                                                         "min_used": 0, "max_used": 0,
                                                         "exhausted": False}})
    monkeypatch.setattr(mod, "run_reasoning_benchmark",
                        lambda: {"type": "reasoning", "tasks": [], "correct": 0,
                                 "total": 0, "unscored": 0, "scored": 0, "accuracy": 0.0})
    store = {"runs": [broken, sound], "sets": [], "best": {}}
    monkeypatch.setattr(mod, "load_results", lambda: json.loads(json.dumps(store)))
    monkeypatch.setattr(mod, "save_results", lambda results: store.update(results))

    mod.run_full(quick=True)
    assert store["best"]["overall"] == pytest.approx(0.70)
