"""The gate must never call a broken measurement a capability regression.

Measured 2026-12-05, `scripts/rsi_gate.py check` (cron 05:30):

    {"ok": true, "action": "check", "status": "regression",
     "best_ever": 0.935, "now": 0.726, "delta": -0.209, "tolerance": 0.09}

Nothing had regressed. The benchmark had sent `max_tokens: 50`, a reasoning
model spent the whole budget thinking, 7 of 23 knowledge items came back empty,
and the empty answers were scored as wrong. The gate then compared a
truncation-shaped number against a record and called the difference a loss of
capability.

Two things had to change together, and this file pins both:

* the benchmark reports `harness_ok` (see tests/scripts/test_benchmark_harness.py);
* the gate refuses to compare a run that is not `harness_ok`, answering
  `measurement_invalid` instead of `regression`.

It also pins the tolerance: 0.09 rests on a measured spread of 0.043 across four
post-fix runs, after an earlier 0.25 was set from a spread that was really the
truncation defect showing up as noise.
"""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "rsi_gate.py"


@pytest.fixture
def gate(tmp_path, monkeypatch):
    spec = importlib.util.spec_from_file_location("rsi_gate_under_test", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    assert spec.loader is not None
    spec.loader.exec_module(mod)

    gate_dir = tmp_path / "rsi_gate"
    gate_dir.mkdir(parents=True)
    monkeypatch.setattr(mod, "GATE_DIR", gate_dir)
    monkeypatch.setattr(mod, "SNAP_DIR", gate_dir / "snapshot")
    monkeypatch.setattr(mod, "STATE", gate_dir / "state.json")
    return mod


def _check(gate, monkeypatch, run, capsys, score=None):
    monkeypatch.setattr(gate, "_bench_run", lambda: run)
    argv = ["rsi_gate.py", "check"]
    if score is not None:
        argv += ["--score", str(score)]
    monkeypatch.setattr(sys, "argv", argv)
    code = gate.main()
    raw = capsys.readouterr().out.strip()
    # Silence is the healthy verdict: "holding" and "new_best" print nothing
    # unless --verbose, so an empty buffer is a result, not a failure.
    return code, (json.loads(raw.splitlines()[-1]) if raw else {})


def _state(gate) -> dict:
    return json.loads(gate.STATE.read_text(encoding="utf-8"))


def test_an_unreliable_run_is_not_compared_to_the_record(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.90}), encoding="utf-8")
    run = {"overall_accuracy": 0.72, "harness_ok": False, "unscored": 7, "scored_items": 21}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 2
    assert out["status"] == "measurement_invalid"
    assert out["unscored"] == 7
    assert "regression" not in json.dumps(out)
    # the record must survive a broken run untouched
    assert _state(gate)["best_ever"] == 0.90


def test_a_holding_run_is_silent_and_exits_zero(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.891}), encoding="utf-8")
    run = {"overall_accuracy": 0.870, "harness_ok": True, "unscored": 0, "scored_items": 28}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    assert out == {}


def test_a_real_drop_is_still_reported(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.891}), encoding="utf-8")
    run = {"overall_accuracy": 0.700, "harness_ok": True, "unscored": 0, "scored_items": 28}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 1
    assert out["status"] == "regression"
    assert out["delta"] == pytest.approx(-0.191, abs=1e-3)


def test_a_new_best_replaces_the_record(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.80}), encoding="utf-8")
    run = {"overall_accuracy": 0.891, "harness_ok": True, "unscored": 0, "scored_items": 28}
    code, _ = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    assert _state(gate)["best_ever"] == pytest.approx(0.891)


def test_the_tolerance_rests_on_the_measured_post_fix_spread(gate):
    """0.043 observed; the gate sits above it and below a revert-worthy drop."""
    assert gate.DEFAULT_TOLERANCE == pytest.approx(0.09)
    assert gate.DEFAULT_TOLERANCE > 0.043


def test_an_explicit_score_skips_the_harness(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.891}), encoding="utf-8")

    def boom():
        raise AssertionError("--score must not run the benchmark")

    monkeypatch.setattr(gate, "_bench_run", boom)
    monkeypatch.setattr(sys, "argv", ["rsi_gate.py", "check", "--score", "0.891"])
    assert gate.main() == 0

# --- median verdicts (2026-12-22 noise measurement) -------------------------
#
# Eight quick runs on the local instrument that day:
#   0.632 0.596 0.689 0.847 0.650 0.650 0.663 0.624
# single-run range 0.251, median 0.650; three-run medians never fell more than
# 0.039 below their own peak. The cases below are those measured numbers.


def test_item_set_luck_does_not_cry_regression(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps(
        {"best_ever": 0.65, "best_median": 0.65, "history": [0.650, 0.663]}), encoding="utf-8")
    run = {"overall_accuracy": 0.624, "harness_ok": True, "unscored": 0, "scored_items": 38}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    assert out == {}
    assert _state(gate)["history"] == [0.650, 0.663, 0.624]


def test_a_lucky_draw_does_not_raise_the_record(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps(
        {"best_ever": 0.65, "best_median": 0.65, "history": [0.650, 0.663]}), encoding="utf-8")
    run = {"overall_accuracy": 0.847, "harness_ok": True, "unscored": 0, "scored_items": 43}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    st = _state(gate)
    assert st["best_median"] == pytest.approx(0.663)  # median(0.650, 0.663, 0.847)
    assert st["best_ever"] == pytest.approx(0.663)    # not the raw 0.847 draw


def test_one_unlucky_run_is_absorbed_by_the_median(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps(
        {"best_ever": 0.689, "best_median": 0.689, "history": [0.650, 0.650]}), encoding="utf-8")
    run = {"overall_accuracy": 0.45, "harness_ok": True, "unscored": 0, "scored_items": 38}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    assert out == {}


def test_two_low_runs_still_report_a_regression(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps(
        {"best_ever": 0.689, "best_median": 0.689, "history": [0.650, 0.470]}), encoding="utf-8")
    run = {"overall_accuracy": 0.45, "harness_ok": True, "unscored": 0, "scored_items": 38}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 1
    assert out["status"] == "regression"
    assert out["now"] == pytest.approx(0.470)  # the median, not the 0.45 sample
    assert out["delta"] == pytest.approx(-0.219, abs=1e-3)
    assert out["history"] == [0.650, 0.470, 0.450]


def test_history_keeps_only_the_last_three_runs(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"best_ever": 0.65}), encoding="utf-8")
    for score in (0.61, 0.62, 0.63, 0.64):
        _check(gate, monkeypatch, {}, capsys, score=score)
    assert _state(gate)["history"] == [0.62, 0.63, 0.64]


def test_a_different_item_count_is_a_different_instrument(gate, monkeypatch, capsys):
    """23 items and 28 items do not share a scale, so they share no verdict."""
    gate.STATE.write_text(json.dumps({
        "best_median": 0.89, "history": [0.89, 0.90, 0.89],
        "history_instrument": "local|28",
    }), encoding="utf-8")
    run = {"overall_accuracy": 0.70, "harness_ok": True, "unscored": 0,
           "scored_items": 23, "backend": "local"}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0, out
    st = _state(gate)
    assert st["history"] == [0.70]
    assert st["history_instrument"] == "local|23"


def test_each_instrument_keeps_its_own_record(gate, monkeypatch, capsys):
    """Switching sets must not erase the record the other set earned."""
    gate.STATE.write_text(json.dumps({
        "best_median": 0.90, "history": [0.90, 0.90, 0.90],
        "history_instrument": "local|38",
        "best_median_by_instrument": {"local|38": 0.90},
    }), encoding="utf-8")
    run = {"overall_accuracy": 0.70, "harness_ok": True, "unscored": 0,
           "scored_items": 23, "backend": "local"}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0, out
    st = _state(gate)
    assert st["best_median_by_instrument"]["local|38"] == pytest.approx(0.90)


def test_returning_to_a_set_still_owes_its_record(gate, monkeypatch, capsys):
    """A fresh history is not a wiped record: the old set is judged again."""
    gate.STATE.write_text(json.dumps({
        "best_median": 0.90, "history": [0.70], "history_instrument": "local|23",
        "best_median_by_instrument": {"local|38": 0.90, "local|23": 0.70},
    }), encoding="utf-8")
    for score in (0.89, 0.90):
        run = {"overall_accuracy": score, "harness_ok": True, "unscored": 0,
               "scored_items": 38, "backend": "local"}
        code, _ = _check(gate, monkeypatch, run, capsys)
    assert code == 0
    # One low run is absorbed by the median of three; two of them are a regression.
    for score in (0.60, 0.60):
        run = {"overall_accuracy": score, "harness_ok": True, "unscored": 0,
               "scored_items": 38, "backend": "local"}
        code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 1
    assert out["status"] == "regression"
