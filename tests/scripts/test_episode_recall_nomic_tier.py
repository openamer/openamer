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


def test_archive_is_skipped_when_the_nomic_tier_is_full(monkeypatch):
    """A semantic hit shares no words; the old overlap clause fired on every query.

    Measured 2026-12-27: the archive lookup (0.4-0.6 s over 53k summaries) ran on
    nearly every turn because nomic hits carry overlap 0, turning 0.09 s into
    0.69 s per recall.
    """
    hits = [{"text": f"treffer {i}", "overlap": 0, "sim": 0.9, "ts": "", "kind": "", "topic": []}
            for i in range(5)]
    monkeypatch.setattr(er, "_nomic_rank", lambda q, k=5: hits)

    def boom(*a, **k):
        raise AssertionError("archive must not be consulted when the nomic tier returned k hits")

    monkeypatch.setattr(er, "rank_archive", boom)
    assert er.rank_query("semantische frage", 5) == hits


def test_archive_is_still_consulted_when_the_nomic_tier_is_short(monkeypatch):
    monkeypatch.setattr(er, "_nomic_rank", lambda q, k=5: [{"text": "einer", "overlap": 0, "sim": 0.5}])
    monkeypatch.setattr(er, "rank_archive", lambda q, k: [{"text": "alt", "source": "archive", "overlap": 1}])
    hits = er.rank_query("frage", 5)
    assert [h["text"] for h in hits] == ["einer", "alt"]


def _hit_pair(seen, q):
    seen.append(q)
    return [(0.9, {"ts": "2026-12-01T00:00:00", "kind": "note", "text": "ein Treffer"})]


def test_expansion_is_off_by_default(monkeypatch):
    """The expansion tier costs a local LLM call - it must be opt-in."""
    seen = []
    fake = types.ModuleType("longterm_memory")
    fake.query = lambda q, k=5: _hit_pair(seen, q)
    monkeypatch.setitem(sys.modules, "longterm_memory", fake)
    monkeypatch.delenv("OPENAMER_RECALL_EXPAND", raising=False)
    er.rank_query("frage", 5, archive=False)
    assert seen == ["frage"]


def test_expansion_feeds_the_embedded_query_when_switched_on(monkeypatch):
    seen = []
    fake = types.ModuleType("longterm_memory")
    fake.query = lambda q, k=5: _hit_pair(seen, q)
    monkeypatch.setitem(sys.modules, "longterm_memory", fake)
    monkeypatch.setenv("OPENAMER_RECALL_EXPAND", "1")
    monkeypatch.setattr(
        er, "_expand_query",
        lambda q: "english: the cache is cleared on start\nkeywords: cache, start",
    )
    er.rank_query("warum leert sich der cache beim start", 5, archive=False)
    assert len(seen) == 1
    assert seen[0].startswith("warum leert sich der cache beim start\n")
    assert "keywords: cache, start" in seen[0]


def _fake_lm():
    fake = types.ModuleType("longterm_memory")
    fake.query = lambda q, k=5: [(0.9, {"text": "plain nomic hit", "ts": "2026-12-01", "kind": "note"})]
    return fake


def test_rerank_tier_wins_over_the_plain_nomic_tier(monkeypatch):
    """Default: the rerank tier answers when it can (17/50 vs 12/50 measured)."""
    monkeypatch.setitem(sys.modules, "longterm_memory", _fake_lm())
    monkeypatch.delenv("OPENAMER_RECALL_RERANK", raising=False)
    sentinel = [{"text": "reranked", "tier": "rerank", "overlap": 0, "sim": 1.0}]
    monkeypatch.setattr(er, "_rerank_rank", lambda q, k=5: sentinel)
    hits = er.rank_query("frage", 5, archive=False)
    assert hits and hits[0]["tier"] == "rerank"


def test_rerank_can_be_switched_off(monkeypatch):
    monkeypatch.setitem(sys.modules, "longterm_memory", _fake_lm())
    monkeypatch.setenv("OPENAMER_RECALL_RERANK", "0")

    def boom(*a, **k):
        raise AssertionError("rerank must not run when switched off")

    monkeypatch.setattr(er, "_rerank_rank", boom)
    hits = er.rank_query("frage", 5, archive=False)
    assert hits and hits[0]["tier"] == "nomic"


def test_rerank_failure_falls_back_to_the_nomic_tier(monkeypatch):
    monkeypatch.setitem(sys.modules, "longterm_memory", _fake_lm())
    monkeypatch.delenv("OPENAMER_RECALL_RERANK", raising=False)

    def boom(*a, **k):
        raise RuntimeError("frame unavailable")

    monkeypatch.setattr(er, "_rerank_rank", boom)
    hits = er.rank_query("frage", 5, archive=False)
    assert hits and hits[0]["tier"] == "nomic"
