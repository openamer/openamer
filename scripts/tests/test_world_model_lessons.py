"""The mined lessons must survive the guard and stay retrievable.

These six were read out of memory/longterm_episodes.jsonl, not generated. Each
test pins one property: that the lesson passes admission, and that the pair is
specific enough to be found again by a query about the same failure.
"""
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import world_model_guard as G
import world_model_lessons as L


def test_lessons_exist_and_are_pairs():
    assert len(L.LESSONS) >= 6
    for cause, effect in L.LESSONS:
        assert cause and effect
        assert len(cause) > 20, "a cause has to name the failure"
        assert len(effect) > 20, "an effect has to name the repair"


@pytest.mark.parametrize("cause,effect", L.LESSONS)
def test_every_lesson_passes_admission(cause, effect):
    ok, why = G.verdict(cause, effect)
    assert ok, f"refused ({why}): {cause[:60]}"


def test_the_repeated_numpy_lesson_names_both_halves():
    """Five occurrences in one month -- this is the one that must stay specific."""
    hits = [(c, e) for c, e in L.LESSONS if "test_vector_memory" in c]
    assert hits, "the NumPy lesson is missing"
    cause, effect = hits[0]
    assert "ImportError" in cause
    assert "cp" in effect, "the repair must name the wheel-tag mismatch"


def test_lessons_are_not_placeholders():
    for cause, effect in L.LESSONS:
        assert "needs investigation" not in effect.lower()
        assert "should evaluate" not in effect.lower()
