"""nomic tier of episode_recall - the in-turn recall must see the 768-dim store.

Measured 2026-12-27 on the 50 labelled questions (memory-eval-set.jsonl):
episode_recall.rank_query answered recall@5 1/50 (0.02), median 5.0 s per call
(max 12.3 s), and skipped 6457 of 7309 episodes - their vectors are 768-dim
nomic and rank() skips every vector whose dim differs from its 384-dim query.
The nomic index the same questions answer 12/50 in 0.08 s.
"""
import sys
import types
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
SCRIPTS = REPO / "scripts"
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

import episode_recall as er  # noqa: E402


def test_nomic_tier_is_preferred_when_it_answers(monkeypatch):
    fake = types.ModuleType("longterm_memory")
    fake.query = lambda q, k=5: [(0.91, {"ts": "2026-12-01T10:00:00", "kind": "note",
                                          "text": "Der Cache leert sich beim Start."})]
    monkeypatch.setitem(sys.modules, "longterm_memory", fake)

    def boom(*a, **k):
        raise AssertionError("the 384-dim path must not run when nomic answers")

    monkeypatch.setattr(er, "rank", boom)
    hits = er.rank_query("warum leert sich der cache beim start", 5, archive=False)
    assert hits and hits[0]["tier"] == "nomic"
    assert hits[0]["text"].startswith("Der Cache")
    assert hits[0]["overlap"] >= 1


def test_falls_back_to_old_path_when_nomic_module_is_missing(monkeypatch):
    monkeypatch.setitem(sys.modules, "longterm_memory", None)
    calls = []

    def fake_rank(query, rows, k):
        calls.append(query)
        return [{"text": "alter Treffer", "overlap": 3, "ts": "", "sim": 0.1, "kind": "", "score": 1.0, "topic": []}]

    monkeypatch.setattr(er, "_native_rank", lambda q, k: None)
    monkeypatch.setattr(er, "load_episodes", lambda: [])
    monkeypatch.setattr(er, "rank", fake_rank)
    hits = er.rank_query("irgendwas", 5, archive=False)
    assert calls == ["irgendwas"]
    assert hits[0]["text"] == "alter Treffer"


def test_env_switch_disables_nomic_tier(monkeypatch):
    monkeypatch.setenv("OPENAMER_RECALL_NOMIC", "0")
    fake = types.ModuleType("longterm_memory")
    fake.query = lambda q, k=5: (_ for _ in ()).throw(AssertionError("disabled tier must not query"))
    monkeypatch.setitem(sys.modules, "longterm_memory", fake)
    monkeypatch.setattr(er, "_native_rank", lambda q, k: None)
    monkeypatch.setattr(er, "load_episodes", lambda: [])
    monkeypatch.setattr(er, "rank", lambda q, rows, k: [])
    assert er.rank_query("irgendwas", 5, archive=False) == []
