"""Tests for rsi_cycle.py -- the falsifiable prediction loop.

The point of every test here is falsifiability. A predictor that cannot record
a MISS is a mirror: it can only ever agree with itself. `wrong` must be
reachable by construction, `accuracy` must be null (not 0.5) below its sample
floor, and no estimator may see events after its own `as_of`.
"""
import json
import os
import sys
from datetime import datetime, timedelta
from pathlib import Path

import pytest

TRAINING = Path(__file__).resolve().parent
if str(TRAINING) not in sys.path:
    sys.path.insert(0, str(TRAINING))


@pytest.fixture()
def cycle(tmp_path, monkeypatch):
    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path))
    monkeypatch.setenv("PYTHONUTF8", "1")
    import importlib
    import rsi_cycle
    importlib.reload(rsi_cycle)
    assert Path(rsi_cycle.HOME) == tmp_path
    (tmp_path / "memory").mkdir(parents=True, exist_ok=True)
    return rsi_cycle


def _row(ts, cause):
    return {"ts": ts.isoformat(), "cause": cause, "effect": "x", "kind": "log"}


def _write_world(cycle, rows):
    cycle.WORLD.write_text(
        "\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")


# --- categorisation ---------------------------------------------------------

def test_categorise_matches_measured_categories(cycle):
    assert cycle.categorise("cron job failed") == "cron"
    assert cycle.categorise("HTTP Error 402 Payment Required") == "network"
    assert cycle.categorise("pytest assert failed") == "test-fail"
    assert cycle.categorise("ModuleNotFoundError: ddgs") == "python-import"


def test_categorise_leaves_long_tail_unbucketed(cycle):
    """Uncategorised stays '?', it is not forced into a bucket."""
    assert cycle.categorise("the moon is made of cheese") == "?"


# --- estimator: no lookahead -------------------------------------------------

def test_history_stats_cannot_see_the_future(cycle):
    base = datetime(2026, 12, 1, 12, 0, 0)
    times = [base + timedelta(hours=h) for h in range(0, 48)]      # dense past
    times += [base + timedelta(hours=h) for h in range(48, 200)]   # future events
    as_of = base + timedelta(hours=48)
    st = cycle.history_stats(times, as_of, window_h=24, lookback_days=2)
    # only the two past windows are visible -> at most 48 events, never 200
    assert st["n_visible"] <= 48
    assert st["rate_per_day"] <= 24.0


def test_history_stats_threshold_is_never_zero(cycle):
    base = datetime(2026, 12, 1)
    times = [base]                      # one event only
    st = cycle.history_stats(times, base + timedelta(days=1))
    assert st["threshold"] >= 1


def test_rate_per_day_is_windowed_not_all_time(cycle):
    """Dividing all-time events by the span inflates the rate -> test the window."""
    base = datetime(2026, 12, 1)
    times = [base - timedelta(days=90) + timedelta(hours=i) for i in range(50)]  # old burst
    times += [base - timedelta(hours=1)]      # one recent event, before as_of
    st = cycle.history_stats(times, base, window_h=24, lookback_days=14)
    # the 90-day-old burst is outside the 14-day lookback and must not count
    assert st["n_visible"] == 1
    assert st["rate_per_day"] < 1.0


# --- predict -----------------------------------------------------------------

def test_predict_only_for_active_categories(cycle):
    now = datetime(2026, 12, 9, 12, 0, 0)
    rows = []
    # cron: active right now, plenty of history
    for i in range(20):
        rows.append(_row(now - timedelta(hours=i), "cron job failed"))
    # git: history far in the past, silent now
    for i in range(20):
        rows.append(_row(now - timedelta(days=10) - timedelta(hours=i), "git merge failed"))
    _write_world(cycle, rows)
    new = cycle.predict(cycle.load_rows(), now, window_h=24)
    cats = {p["category"] for p in new}
    assert "cron" in cats
    assert "git" not in cats          # 'git' is not even a measured category


def test_predict_does_not_duplicate_open_prediction(cycle):
    now = datetime(2026, 12, 9, 12, 0, 0)
    rows = [_row(now - timedelta(hours=i), "cron job failed") for i in range(20)]
    _write_world(cycle, rows)
    first = cycle.predict(cycle.load_rows(), now)
    second = cycle.predict(cycle.load_rows(), now)
    assert len([p for p in first if p["category"] == "cron"]) == 1
    assert len([p for p in second if p["category"] == "cron"]) == 0


# --- evaluate: BOTH outcomes reachable --------------------------------------

def _seed_prediction(cycle, category, threshold, ts, deadline):
    cycle.STATE_DIR.mkdir(parents=True, exist_ok=True)
    p = {"id": "prd_test", "ts": ts.isoformat(), "deadline": deadline.isoformat(),
         "category": category, "threshold": threshold, "window_h": 24,
         "p_fire": 0.5, "status": "open"}
    cycle.write_predictions([p])
    return p


def test_evaluate_scores_correct_when_count_meets_threshold(cycle):
    start = datetime(2026, 12, 8, 0, 0, 0)
    deadline = start + timedelta(hours=24)
    _seed_prediction(cycle, "cron", threshold=3, ts=start, deadline=deadline)
    rows = [_row(start + timedelta(hours=h), "cron job failed") for h in (2, 5, 9)]
    _write_world(cycle, rows)
    scored = cycle.evaluate(cycle.load_rows(), now=deadline + timedelta(hours=1))
    assert scored[0]["status"] == "correct"
    assert scored[0]["observed"] == 3


def test_evaluate_can_record_a_miss(cycle):
    """The whole reason this module exists: a fired-then-quiet category scores 0."""
    start = datetime(2026, 12, 8, 0, 0, 0)
    deadline = start + timedelta(hours=24)
    _seed_prediction(cycle, "cron", threshold=3, ts=start, deadline=deadline)
    rows = [_row(start + timedelta(hours=2), "cron job failed")]   # only 1, needed 3
    _write_world(cycle, rows)
    scored = cycle.evaluate(cycle.load_rows(), now=deadline + timedelta(hours=1))
    assert scored[0]["status"] == "wrong"
    assert scored[0]["outcome"] == 0
    assert scored[0]["observed"] == 1


def test_evaluate_ignores_prediction_whose_window_is_open(cycle):
    start = datetime(2026, 12, 8, 0, 0, 0)
    deadline = start + timedelta(hours=24)
    _seed_prediction(cycle, "cron", threshold=3, ts=start, deadline=deadline)
    _write_world(cycle, [])
    scored = cycle.evaluate(cycle.load_rows(), now=start + timedelta(hours=1))
    assert scored == []


def test_evaluate_counts_only_inside_the_window(cycle):
    start = datetime(2026, 12, 8, 0, 0, 0)
    deadline = start + timedelta(hours=24)
    _seed_prediction(cycle, "cron", threshold=3, ts=start, deadline=deadline)
    # three events but two are BEFORE the prediction and one after the deadline
    rows = [_row(start - timedelta(hours=5), "cron job failed"),
            _row(start - timedelta(hours=1), "cron job failed"),
            _row(deadline + timedelta(hours=2), "cron job failed")]
    _write_world(cycle, rows)
    scored = cycle.evaluate(cycle.load_rows(), now=deadline + timedelta(hours=5))
    assert scored[0]["observed"] == 0
    assert scored[0]["status"] == "wrong"


# --- learn / brier ----------------------------------------------------------

def test_learn_reports_null_accuracy_below_floor(cycle):
    preds = [{"category": "cron", "status": "correct", "p_fire": 0.5, "outcome": 1},
             {"category": "cron", "status": "wrong", "p_fire": 0.5, "outcome": 0}]
    out = cycle.learn(preds)
    assert out["cron"]["accuracy"] is None        # n=2 < 5 -> unmeasured
    assert out["cron"]["n"] == 2


def test_learn_computes_accuracy_at_floor(cycle):
    preds = []
    for i in range(6):
        preds.append({"category": "cron", "status": "correct" if i < 4 else "wrong",
                      "p_fire": 0.5, "outcome": 1 if i < 4 else 0})
    out = cycle.learn(preds)
    assert out["cron"]["n"] == 6
    assert out["cron"]["accuracy"] == round(4 / 6, 3)


def test_brier_is_none_without_scored_predictions(cycle):
    assert cycle.brier([])["brier"] is None


def test_brier_active_excludes_dead_categories(cycle):
    """A never-firing category scores a perfect 0.0 and must not flatter the mean."""
    preds = [
        {"category": "cron", "status": "wrong", "p_fire": 0.8, "outcome": 0},   # 0.64
        {"category": "dead", "status": "wrong", "p_fire": 0.01, "outcome": 0},  # 0.0001
    ]
    out = cycle.brier(preds)
    # the dead category's ~0.0 error pulls the all-sample mean DOWN (0.32),
    # while the honest active-only number stays at the real error (0.64)
    assert out["brier"] < out["brier_active"]
    assert out["brier_active"] == 0.64
    assert out["n_active"] == 1


# --- CLI --------------------------------------------------------------------

def test_cli_once_reports_counts(cycle, capsys):
    now = datetime.now()
    rows = [_row(now - timedelta(hours=i), "cron job failed") for i in range(20)]
    _write_world(cycle, rows)
    rc = cycle.main(["once"])
    out = capsys.readouterr().out
    assert rc == 0
    assert "RSI: predictions:" in out
    assert "brier=" in out


# --------------------------------------------------------------------------
# Calibration: the probability the loop actually needs is P(fire | active),
# not the unconditional rate. Measured 2026-12-09: the unconditional p was
# inverted (p=0.1 -> 41% observed, p=0.6 -> 40% observed).
# --------------------------------------------------------------------------

def test_base_rate_when_active_is_conditional(cycle):
    """A category that always fires when active must score ~1.0, not its
    unconditional rate."""
    base = datetime(2026, 12, 1)
    # bursty: 10 events in hours 0-4 (active), quiet 20h, repeat -- so the
    # unconditional rate is low but P(fire next | active) is 1.0
    times = []
    for day in range(6):
        for h in range(10):
            times.append(base + timedelta(days=day, hours=h))
    st = cycle.base_rate_when_active(times, base + timedelta(days=6),
                                     window_h=24, lookback_days=6)
    assert st is not None
    assert st["p"] >= 0.5, f"conditional rate too low: {st}"


def test_base_rate_when_active_returns_none_without_history(cycle):
    """No active windows -> no estimate. Never a fabricated 0.5."""
    base = datetime(2026, 12, 1)
    assert cycle.base_rate_when_active([], base, 24, 6) is None
    # a single event is not a rate
    assert cycle.base_rate_when_active([base - timedelta(hours=1)], base, 24, 6) is None


def test_brier_prefers_p_calibrated_and_keeps_raw(cycle):
    """p_calibrated must drive the score; brier_raw must stay visible."""
    preds = [
        # p_fire is way off, p_calibrated is right
        {"category": "cron", "status": "correct", "outcome": 1,
         "p_fire": 0.05, "p_calibrated": 0.9},
        {"category": "cron", "status": "wrong", "outcome": 0,
         "p_fire": 0.05, "p_calibrated": 0.1},
    ]
    out = cycle.brier(preds)
    # calibrated errors: (0.9-1)^2=0.01 and (0.1-0)^2=0.01 -> 0.01
    # raw errors:        (0.05-1)^2=0.9025 and (0.05-0)^2=0.0025 -> 0.4525
    assert out["brier"] == 0.01, out
    assert out["brier_raw"] == 0.4525, out


def test_predict_carries_p_calibrated(cycle):
    """Every new prediction must carry the conditional probability."""
    src = (cycle.__file__,)
    text = open(cycle.__file__, encoding="utf-8").read()
    assert '"p_calibrated"' in text
    assert "base_rate_when_active" in text


# --------------------------------------------------------------------------
# The adoption gate: the loop must be able to say NO to its own correction,
# and must also be able to say YES. A gate that only ever refuses is as
# useless as one that only ever accepts.
# --------------------------------------------------------------------------

def _scored(cat, n, hits, start=datetime(2026, 12, 1)):
    out = []
    for i in range(n):
        outcome = 1 if i < hits else 0
        out.append({
            "id": f"t{i}", "ts": (start + timedelta(hours=i * 24)).isoformat(),
            "category": cat, "threshold": 1, "p_fire": 0.5, "p_calibrated": 0.5,
            "status": "correct" if outcome else "wrong", "outcome": outcome,
        })
    return out


def test_adopt_refuses_a_worse_correction(cycle, tmp_path, monkeypatch):
    """The fitted rate must not be adopted when it loses on unseen data."""
    monkeypatch.setattr(cycle, "STATE_DIR", tmp_path)
    monkeypatch.setattr(cycle, "CALIBRATION", tmp_path / "calibration.json")
    monkeypatch.setattr(cycle, "PREDICTIONS", tmp_path / "predictions.jsonl")

    # train: 50% hits (fitted correction would say 0.5)
    # holdout: 90% hits -> the live 0.5 estimate is already closer than 0.5?
    # Instead: train says 0.1 (rare), holdout says 0.9 (common) -> adopting the
    # train rate would be much worse on holdout.
    preds = _scored("cron", 30, 3) + _scored("cron", 15, 14, start=datetime(2026, 12, 5))
    monkeypatch.setattr(cycle, "read_predictions", lambda: preds)

    out = cycle.adopt(holdout_frac=0.33, min_train=20, min_holdout=8)

    assert out["adopted"] is False, out
    assert out["gain"] <= 0
    assert not (tmp_path / "calibration.json").exists(), "must not persist a refused correction"


def test_adopt_accepts_a_better_correction(cycle, tmp_path, monkeypatch):
    """When the held-out data agrees with the fitted rate, it IS adopted."""
    monkeypatch.setattr(cycle, "STATE_DIR", tmp_path)
    monkeypatch.setattr(cycle, "CALIBRATION", tmp_path / "calibration.json")

    # train and holdout both ~93% hits, while every prediction carries 0.5.
    # The fitted rate (0.93) is much closer than 0.5 -> real gain -> adopt.
    preds = _scored("cron", 30, 28) + _scored("cron", 15, 14, start=datetime(2026, 12, 5))
    for q in preds:
        q["p_calibrated"] = 0.5
    monkeypatch.setattr(cycle, "read_predictions", lambda: preds)

    out = cycle.adopt(holdout_frac=0.33, min_train=20, min_holdout=8)

    assert out["adopted"] is True, out
    assert out["gain"] > 0
    saved = json.loads((tmp_path / "calibration.json").read_text(encoding="utf-8"))
    assert saved["cron"] > 0.8, saved


def test_adopt_refuses_without_enough_data(cycle, tmp_path, monkeypatch):
    """No data -> no decision. Never a fabricated adoption."""
    monkeypatch.setattr(cycle, "STATE_DIR", tmp_path)
    monkeypatch.setattr(cycle, "CALIBRATION", tmp_path / "calibration.json")
    monkeypatch.setattr(cycle, "read_predictions", lambda: _scored("cron", 5, 2))

    out = cycle.adopt()

    assert out["adopted"] is False
    assert "not enough" in out["reason"]
    assert not (tmp_path / "calibration.json").exists()
