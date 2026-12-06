"""Invariants of the Phase Accumulator (the generalising architecture).

The claim in reports/phase_accumulator_results.json rests on four properties.
Each test pins one, so a later refactor cannot silently invalidate the number.
Deliberately tiny: no real corpus, no long training.
"""
from __future__ import annotations

import math
import pathlib
import sys

import pytest

SCRIPTS = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SCRIPTS))

import phase_accumulator_lab as pa  # noqa: E402

TOKENS = ["(", ")", "[", "]"]


def make(span: int = 64) -> pa.PhaseAccumulator:
    return pa.PhaseAccumulator(TOKENS, span=span)


# --- composition must be exact and order-free for an abelian state -----------
# Angle addition commutes, so the state after a word must not depend on how the
# word was split. If this breaks, the "exact composition" claim is gone.

def test_composition_is_exact_and_order_independent():
    m = make()
    m.theta[m.index["("]] = 0.0982
    m.theta[m.index[")"]] = -0.0982
    whole = m.rotate("(()")
    parts = m.rotate("(") + m.rotate("()")
    assert whole == pytest.approx(parts, abs=1e-12)
    # 24 accumulations must not drift, unlike a squashed recurrent state
    many = m.rotate("(" * 500 + ")" * 500)
    assert many == pytest.approx(0.0, abs=1e-12)


# --- the readout must be geometric, not learned -----------------------------
# atan2 recovers the phase, so the output can leave the trained range. This is
# the entire reason generalisation is possible; a softmax head cannot do it.

def test_readout_recovers_integers_outside_the_trained_range():
    m = make(span=64)
    delta = m.delta
    m.theta[m.index["("]] = delta          # exactly one unit per token
    m.theta[m.index[")"]] = -delta
    for n in (0, 1, 3, 7, 15, 25):         # 25 is far beyond any training range
        assert m.predict("(" * n) == pytest.approx(n, abs=1e-9)
        assert m.predict("(" * n + ")" * n) == pytest.approx(0.0, abs=1e-9)


# --- the span limit must be a known, documented boundary --------------------
# Honest limit: atan2 wraps at +-pi, so |sum| < span/2 resolves. Past that the
# output aliases. The test pins the boundary so nobody claims it away.

def test_span_limit_aliases_beyond_half_the_span():
    m = make(span=16)                       # resolves |sum| < 8
    m.theta[m.index["("]] = m.delta
    assert m.predict("(" * 7) == pytest.approx(7, abs=1e-9)
    # sum == span/2 lands exactly on pi: atan2 still reports pi, so 8 survives
    assert m.predict("(" * 8) == pytest.approx(8, abs=1e-9)
    # one past it wraps around and the value aliases -- this is the real limit
    assert m.predict("(" * 9) == pytest.approx(-7, abs=1e-6)


# --- training must recover the algebra, not memorise examples --------------
# One parameter per token type is only impressive if it lands on +-1. A model
# that memorised words would not generalise to unseen lengths.

def test_fit_learns_unit_angles_and_generalises_to_unseen_lengths():
    m = make(span=64)
    train = [("(" * n, n) for n in range(0, 4)] + [(")" * n, -n) for n in range(0, 4)]
    train += [("(" * a + ")" * a, 0) for a in range(0, 4)]
    m.fit(train, epochs=400, lr=0.5)

    assert m.theta[m.index["("]] / m.delta == pytest.approx(1.0, abs=0.02)
    assert m.theta[m.index[")"]] / m.delta == pytest.approx(-1.0, abs=0.02)

    # lengths never seen: 5..12
    for n in range(5, 13):
        assert round(m.predict("(" * n)) == n
        assert round(m.predict("(" * n + ")" * n)) == 0


# --- unknown tokens must be neutral, not silently wrong --------------------
def test_unknown_tokens_do_not_move_the_state():
    m = make()
    m.theta[m.index["("]] = m.delta
    m.theta[m.index[")"]] = -m.delta
    # 'x' is not a token, so only the brackets may count: 3 open, 2 close -> 1
    assert m.predict("(((x))") == pytest.approx(1.0, abs=1e-9)
    assert m.predict("x") == pytest.approx(0.0, abs=1e-9)
