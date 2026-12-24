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


def test_a_different_item_count_is_not_compared(gate, monkeypatch, capsys):
    """23 items and 28 items are different instruments, not a capability loss."""
    gate.STATE.write_text(json.dumps({"history": [
        {"score": 0.89, "instrument": "local|28"},
        {"score": 0.90, "instrument": "local|28"},
        {"score": 0.89, "instrument": "local|28"},
    ]}), encoding="utf-8")
    run = {"overall_accuracy": 0.70, "harness_ok": True, "unscored": 0, "scored_items": 23}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0, out

def test_the_reference_is_the_median_not_the_peak(gate, monkeypatch, capsys):
    """One lucky run must not raise the bar every later run is judged against."""
    gate.STATE.write_text(json.dumps({"best_ever": 0.99, "history": [
        {"score": 0.85, "instrument": "unknown|28"},
        {"score": 0.86, "instrument": "unknown|28"},
        {"score": 0.85, "instrument": "unknown|28"},
    ]}), encoding="utf-8")
    run = {"overall_accuracy": 0.80, "harness_ok": True, "unscored": 0, "scored_items": 28}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 0, out

def test_a_median_reference_still_catches_a_real_drop(gate, monkeypatch, capsys):
    gate.STATE.write_text(json.dumps({"history": [
        {"score": 0.891, "instrument": "unknown|28"},
        {"score": 0.891, "instrument": "unknown|28"},
        {"score": 0.891, "instrument": "unknown|28"},
    ]}), encoding="utf-8")
    run = {"overall_accuracy": 0.700, "harness_ok": True, "unscored": 0, "scored_items": 28}
    code, out = _check(gate, monkeypatch, run, capsys)
    assert code == 1
    assert out["status"] == "regression"
    assert out["basis"] == "median"
    assert out["samples"] == 3
    assert out["delta"] == pytest.approx(-0.191, abs=1e-3)

def test_runs_are_recorded_and_the_history_stays_bounded(gate, monkeypatch, capsys):
    """The reference needs a history, and state.json must not grow without end."""
    run = {"overall_accuracy": 0.85, "harness_ok": True, "unscored": 0, "scored_items": 28}
    for _ in range(gate.HISTORY_LIMIT + 7):
        _check(gate, monkeypatch, run, capsys)
    history = _state(gate)["history"]
    assert len(history) == gate.HISTORY_LIMIT
    assert history[-1]["instrument"] == "unknown|28"
