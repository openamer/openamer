"""Invariants behind the real-code state-tracking claims.

These are the properties the reported numbers depend on. If any of them breaks,
the measurement in reports/struct_state_results.json is no longer interpretable --
which is exactly what happened four times on 2026-12-02 (bad target, inseparable
encoding, non-linear task, ambiguous phase). Each test pins one of those lessons.

Kept deliberately small: one short training run, no full experiment.
"""
from __future__ import annotations

import math
import pathlib
import random
import sys

import pytest

SCRIPTS = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SCRIPTS))

import calibrated_rotor_lab as cal  # noqa: E402
import state_tracking_lab as lab    # noqa: E402
import struct_state_lab as ssl      # noqa: E402


# --- the encoding must SEPARATE brackets -------------------------------------
# Measured failure: ord("(")/128 = 0.3125 vs ord(")")/128 = 0.3203 left even
# TRAIN accuracy at chance, because no linear layer could tell them apart.

def test_encode_separates_brackets_with_opposite_signs():
    assert ssl.encode("(") == 1.0
    assert ssl.encode(")") == -1.0
    assert ssl.encode("[") == 1.0
    assert ssl.encode("}") == -1.0
    assert ssl.encode("x") == 0.0
    assert abs(ssl.encode("(") - ssl.encode(")")) == 2.0


# --- the target must be LINEAR -----------------------------------------------
# Measured failure: the clamped balance max(0, d-1) is non-linear ("())" sums to
# -1 but balances to 0), so a phase accumulator scored 0.287 while an MLP scored
# 0.673 -- the task, not the mechanism, was broken.

def test_balance_is_a_linear_sum_not_a_clamped_counter():
    assert ssl.net_balance("((") == ssl.OFFSET + 2
    assert ssl.net_balance("))") == ssl.OFFSET - 2      # negative sums stay real
    assert ssl.net_balance("()") == ssl.OFFSET
    assert ssl.net_balance("(())(") == ssl.OFFSET + 1
    # linearity: sum of two windows equals the sum of concatenation
    a, b = "((", "))"
    assert (ssl.net_balance(a) - ssl.OFFSET) + (ssl.net_balance(b) - ssl.OFFSET) == (
        ssl.net_balance(a + b) - ssl.OFFSET)


# --- the counter ceiling must be exact ---------------------------------------
# If this is not 1.0 the task is unsolvable and every model number is noise.
# Measured failure: the first target was not derivable from the prefix alone and
# the ceiling was 0.000.

def test_counter_baseline_is_exact_on_the_encoded_sequence():
    for text in ("((()))", "(" * 5, ")" * 3, "()()", "((x))"):
        xs = [ssl.encode(c) for c in text]
        assert ssl.count_baseline(xs) == ssl.net_balance(text)


# --- the calibrated rotor must not learn its phase ---------------------------
# The whole point of RotorCalibrated is that the phase is the calibration.
# If params() leaked the phase, the comparison against the learned rotor would
# be meaningless.

def test_calibrated_rotor_keeps_its_phase_out_of_the_optimiser():
    model = cal.RotorCalibrated(1, 4, ssl.MAX_DEPTH + 1, random.Random(0), hidden_dim=4)
    trained = model.params()
    readout_only = model.readout.params()
    assert len(trained) == len(readout_only)
    w_before = list(model.Wt.data)
    lab.adam(model, [([1.0, -1.0, 1.0], ssl.OFFSET + 1)], 3, 0.5, "ce")
    assert model.Wt.data == w_before, "phase drifted during training"

    # and the phase is the calibrated increment
    expected = math.pi / 9
    assert model.Wt.data[0] == pytest.approx(expected)


# --- the rotor must actually learn the task ---------------------------------
# Small but decisive: on real-ish data the rotor should beat chance on the
# classes it trains on. This is the claim the report leans on.

def test_rotor_learns_the_running_sum_on_a_toy_prefix_set():
    rng = random.Random(5)
    data = []
    for _ in range(120):
        n = rng.randrange(1, 6)
        chars = "(" * n + ")" * rng.randrange(0, n + 1)
        data.append(([ssl.encode(c) for c in chars], ssl.net_balance(chars)))
    model = lab.Rotor(1, 8, ssl.MAX_DEPTH + 1, random.Random(1))
    # adam() shuffles with the global RNG, so seeding only the data and the
    # model is not enough: the test passed alone and failed in the shared run,
    # where another module had moved the global sequence. Measured 2026-12-02.
    random.seed(0)
    lab.adam(model, data, 30, 0.05, "ce")

    hits = sum(
        1 for xs, t in data
        if max(range(len(model.forward(xs))), key=lambda i: model.forward(xs)[i]) == t
    )
    assert hits / len(data) > 0.5, f"rotor did not beat chance: {hits}/{len(data)}"
