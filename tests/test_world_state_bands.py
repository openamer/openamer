"""Contract tests for the World State Model's verdict bands.

The bug these pin (2026-12-24): the bands were 0.35/0.60 while the highest risk
this model had ever scored over 269 recorded steps was 0.315. Every prediction
collapsed into TRUST -- while 38.7% of those steps actually failed. A band above
the model's own output range is a dead verdict, and a predictor that can never
raise a warning is decoration.

No browser, no network: only the scoring module and its recorded outcomes.
"""
from __future__ import annotations

import importlib.util
import json
from pathlib import Path

import pytest

_REPO_ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location(
    "world_state_under_test", _REPO_ROOT / "scripts" / "world_state.py")
ws = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ws)

PRED_LOG = ws.STATE / "prediction_log.jsonl"
_RANK = {"TRUST": 0, "WATCH": 1, "HEAL_FIRST": 2}


def test_bands_are_ordered_and_cover_the_whole_range():
    assert 0 < ws.BAND_WATCH < ws.BAND_HEAL_FIRST < 1
    verdicts = [ws.verdict_for(i / 100) for i in range(101)]
    assert set(verdicts) == {"TRUST", "WATCH", "HEAL_FIRST"}, "dead verdict band"
    assert all(_RANK[a] <= _RANK[b] for a, b in zip(verdicts, verdicts[1:])), \
        "risk up must never lower the verdict"


def test_verdict_is_derived_from_risk_not_from_a_literal():
    assert ws.verdict_for(ws.BAND_HEAL_FIRST) == "HEAL_FIRST"
    assert ws.verdict_for(ws.BAND_WATCH) == "WATCH"
    assert ws.verdict_for(ws.BAND_WATCH - 1e-6) == "TRUST"
    assert ws.verdict_for(1.0) == "HEAL_FIRST"


@pytest.mark.skipif(not PRED_LOG.exists(), reason="no recorded predictions here")
def test_the_worst_step_this_model_produces_is_not_silently_trusted():
    """Empirical contract: the highest risk actually scored must escape TRUST,
    otherwise the warning system cannot fire on its own worst case."""
    risks = []
    for line in PRED_LOG.read_text(encoding="utf-8", errors="ignore").splitlines():
        try:
            risks.append(float(json.loads(line)["risk"]))
        except Exception:
            continue
    if len(risks) < 50:
        pytest.skip("not enough scored steps to judge the distribution")
    top = max(risks)
    assert ws.verdict_for(top) != "TRUST", (
        f"the worst observed risk ({top:.3f}) still reads TRUST: the bands sit "
        f"outside this model's output range (HEAL_FIRST >= {ws.BAND_HEAL_FIRST})")
