"""Invariants of the predictive layer.

The trap this guards against, measured 2026-12-02: scored over all 589 clean
edges the predictor reached 0.954 while the majority baseline was 0.723 -- a
lift of +0.231 that came entirely from placeholder effects collapsing into
"unknown". Over edges with a real effect the lift was +0.005. A predictor that
looks good because the label is constant is the defect, not the fix.
"""
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import world_model_predict as P


def test_effect_classes_are_a_closed_set():
    assert [n for n, _ in P.EFFECT_CLASSES][-1] == "unknown", \
        "the fallback must be last, or it swallows everything before it is reached"


def test_placeholder_effect_does_not_land_in_a_meaningful_class():
    """'Needs investigation' must not be scored as 'repaired'."""
    assert P.effect_class("Needs investigation and root-cause fix") == "unknown"


def test_repair_phrases_are_recognised():
    assert P.effect_class("Implement exponential backoff with jitter") == "repaired"
    assert P.effect_class("Add proper locking or use atomic operations") == "repaired"


def test_failure_and_degradation_are_distinguished():
    assert P.effect_class("the job failed with exit code 1") == "failed"
    assert P.effect_class("what it maintains stays stale until a run succeeds") == "degraded"


def test_cause_classes_reuse_the_measured_classifier():
    """The predictor must not invent a second taxonomy."""
    assert P.cause_class("ModuleNotFoundError: No module named pytest") == "import"
    assert P.cause_class("Timed out after 600s") == "timeout"


def test_unknown_cause_stays_other_rather_than_guessing():
    assert P.cause_class("The swarm is healthy today") == "other"


def test_a_constant_label_cannot_beat_its_own_baseline():
    """If every effect is the same class, lift must be exactly zero."""
    rows = [{"cc": "timeout", "ec": "unknown"} for _ in range(10)]
    ok = 0
    for i, r in enumerate(rows):
        rest = rows[:i] + rows[i + 1:]
        same = [x["ec"] for x in rest if x["cc"] == r["cc"]]
        if same:
            ok += (max(set(same), key=same.count) == r["ec"])
    acc = ok / len(rows)
    baseline = 1.0                      # the constant class is always right
    assert acc == baseline, "a constant label must score exactly the baseline"
    assert acc - baseline == 0.0, "and therefore carry no lift"
