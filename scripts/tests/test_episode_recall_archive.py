"""Archive tier of episode_recall — the Sep/Oct summaries must be reachable.

Why this file exists (2026-11-30):

The active store (`longterm_episodes.jsonl`) carries an embedding per episode,
so recall is vector-based. Everything older was compressed into
`compressed_episodes.jsonl` — one `summary` per episode, no embedding, the
original text replaced by an `original_hash`. The vector path therefore could
not see 53,540 summaries at all, and the failure was silent: a query about
September still returned a November hit, so recall looked healthy.

The first version of the fix used a fixed 2-shared-words floor. A one-word
query can never clear that, which made the tier unreachable for exactly the
queries that need it most — a project name, a term. Measured on the live
archive: `indiehackers` occurs in 821 summaries and returned 0 hits. That is
the regression test below.
"""
import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

import episode_recall as er  # noqa: E402


def _write(path: Path, rows: list[dict]) -> None:
    path.write_text(
        "\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n",
        encoding="utf-8",
    )


@pytest.fixture
def archive(tmp_path, monkeypatch):
    """A small archive with a duplicate line and one distinct summary."""
    p = tmp_path / "compressed_episodes.jsonl"
    _write(p, [
        {"ts": "2026-09-02T15:48:21", "kind": "brain_assistant",
         "summary": "Ich starte den Workflow: Zuerst pruefe ich den Login auf IndieHackers.",
         "original_hash": "aaa", "compressed_at": "2026-10-01"},
        # same text logged twice — must collapse to one hit
        {"ts": "2026-09-02T15:49:00", "kind": "brain_assistant",
         "summary": "Ich starte den Workflow: Zuerst pruefe ich den Login auf IndieHackers.",
         "original_hash": "bbb", "compressed_at": "2026-10-01"},
        {"ts": "2026-10-12T12:05:00", "kind": "metacognition",
         "summary": "Metacognition Report: das Gate war falsch verdrahtet.",
         "original_hash": "ccc", "compressed_at": "2026-10-13"},
        # a broken line must be skipped, not fatal
    ])
    p.write_text(p.read_text(encoding="utf-8") + "{not json}\n", encoding="utf-8")
    monkeypatch.setattr(er, "ARCHIVE", p)
    monkeypatch.setattr(er, "_ARCHIVE_CACHE", None)
    return p


def test_one_word_query_reaches_the_archive(archive):
    """Regression: a fixed 2-word floor made the tier unreachable for 1 word."""
    hits = er.rank_archive("indiehackers", 5)
    assert hits, "a one-word query must clear the floor"
    assert all(h["source"] == "archive" for h in hits)


def test_duplicate_summaries_collapse(archive):
    hits = er.rank_archive("indiehackers", 5)
    texts = [h["text"] for h in hits]
    assert len(texts) == len(set(texts)), "a line logged twice must appear once"


def test_two_word_query_still_requires_two_shared_words(archive):
    """The stricter floor survives where it is meaningful (2+ query words)."""
    assert er.rank_archive("metacognition quuxzznotaword", 5) == []


def test_two_word_query_matches_when_both_words_are_present(archive):
    hits = er.rank_archive("metacognition gate", 5)
    assert hits and hits[0]["overlap"] >= 2


def test_missing_archive_is_empty_not_fatal(tmp_path, monkeypatch):
    monkeypatch.setattr(er, "ARCHIVE", tmp_path / "nope.jsonl")
    monkeypatch.setattr(er, "_ARCHIVE_CACHE", None)
    assert er.load_archive() == []
    assert er.rank_archive("indiehackers", 3) == []


def test_rank_query_skips_archive_when_active_hits_are_strong(archive, monkeypatch):
    """A good current episode must not be crowded out by an old summary."""
    strong = [{"score": 1.0, "sim": 0.5, "overlap": 3,
               "ts": "2026-11-30T00:00:00", "kind": "note",
               "text": "windows installer release provenance", "topic": ["windows"]}]
    monkeypatch.setattr(er, "_nomic_rank", lambda q, k=5: None)  # this file pins the 384-dim tier
    monkeypatch.setattr(er, "_native_rank", lambda q, k: None)
    monkeypatch.setattr(er, "load_episodes", lambda limit=None: [])
    monkeypatch.setattr(er, "rank", lambda q, rows, k: strong)
    assert er.rank_query("windows installer release provenance", 5) == strong


def test_rank_query_appends_archive_when_active_is_thin(archive, monkeypatch):
    monkeypatch.setattr(er, "_nomic_rank", lambda q, k=5: None)  # this file pins the 384-dim tier
    monkeypatch.setattr(er, "_native_rank", lambda q, k: None)
    monkeypatch.setattr(er, "load_episodes", lambda limit=None: [])
    monkeypatch.setattr(er, "rank", lambda q, rows, k: [])
    hits = er.rank_query("indiehackers", 5)
    assert any(h.get("source") == "archive" for h in hits)


def test_archive_is_marked_in_rendered_output(archive, monkeypatch):
    hits = er.rank_archive("metacognition", 3)
    assert hits
    out = er.render("metacognition", hits, [])
    assert "ARCHIVE summary" in out


def test_no_archive_flag_disables_the_tier(archive, monkeypatch):
    monkeypatch.setattr(er, "_nomic_rank", lambda q, k=5: None)  # this file pins the 384-dim tier
    monkeypatch.setattr(er, "_native_rank", lambda q, k: None)
    monkeypatch.setattr(er, "load_episodes", lambda limit=None: [])
    monkeypatch.setattr(er, "rank", lambda q, rows, k: [])
    assert all(h.get("source") != "archive"
               for h in er.rank_query("indiehackers", 5, archive=False))
