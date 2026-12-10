"""A mesh title must survive the parser and the writer intact.

Two defects, both measured 2026-12-09 on this install:

1. ``insight_records`` split on ``[-\u2014\u2013]``. A hyphen inside the title was
   taken as the separator, so "Perform a read-only code review" reached the
   training set as "Share a lesson you learned: Perform a read", with the
   remainder ("only code review...") pushed into the answer turn. 103 of 344
   parsed titles were cut this way.

2. ``selflearn.record_learning`` cut titles with a hard ``title[:60]``, which
   ends inside a word: "Research self-improvement and self-reflection loops in
   AI agents" shipped as "...in AI ag".

A student trained on those rows learns to answer a broken question. These tests
pin the separator, the word-boundary clip, and the gate that keeps already
mangled legacy rows out of the dataset.
"""

from __future__ import annotations

import pytest

from openamer_cli.a2a.braindata import insight_records, title_looks_clipped
from openamer_cli.a2a.selflearn import _clip_title

EM = "\u2014"          # the separator the writer actually emits
BODY = "x" * 200       # long enough to pass the substance gate


def _question(tmp_path, line: str) -> str:
    mem = tmp_path / "mesh.md"
    mem.write_text(line + "\n", encoding="utf-8")
    recs = list(insight_records(mem))
    assert len(recs) == 1, f"expected one record from {line!r}"
    return recs[0].messages[1]["content"]


# --- the separator ---------------------------------------------------------

def test_hyphen_inside_the_title_does_not_split(tmp_path):
    q = _question(tmp_path, f"#mesh:auto: Perform a read-only code review {EM} {BODY}")
    assert "read-only" in q, f"title was cut at the hyphen: {q!r}"


def test_hyphenated_title_from_the_real_corpus(tmp_path):
    q = _question(tmp_path, f"#mesh:auto: Research self-improvement loops {EM} {BODY}")
    assert "self-improvement" in q


def test_em_dash_still_splits(tmp_path):
    q = _question(tmp_path, f"#mesh:auto: A plain title {EM} {BODY}")
    assert q.endswith("A plain title")


# --- the writer's clip -----------------------------------------------------

def test_writer_clips_at_a_word_boundary():
    out = _clip_title("Research self-improvement and self-reflection loops in AI agents now")
    assert out.endswith("\u2026")
    assert not out[:-1].rstrip().endswith("ag"), f"cut mid-word: {out!r}"
    assert len(out) <= 61


def test_writer_leaves_short_titles_alone():
    assert _clip_title("Short title") == "Short title"


def test_writer_collapses_newlines():
    assert _clip_title("two\nlines") == "two lines"


# --- the gate --------------------------------------------------------------

@pytest.mark.parametrize("title", [
    "Research self-improvement and self-reflection loops in AI ag",  # 60-char cut
    "Perform a read-",                                             # cut on a separator
])
def test_gate_rejects_a_clipped_title(title):
    assert title_looks_clipped(title) is True


@pytest.mark.parametrize("title", [
    "Research self-improvement loops in AI agents",
    "Build the thing.",
    "was brauchst du noch",
])
def test_gate_accepts_a_complete_title(title):
    assert title_looks_clipped(title) is False


def test_gate_skips_clipped_rows_and_counts_them(tmp_path):
    mem = tmp_path / "mesh.md"
    mem.write_text(
        f"#mesh:auto: Research self-improvement and reflection loops in AI ag {EM} {BODY}\n"
        f"#mesh:auto: Research self-improvement and reflection loops in AI agents {EM} {BODY}\n",
        encoding="utf-8")
    stats: dict = {}
    assert len(list(insight_records(mem, stats))) == 1
    assert stats["rejected"] == 1
