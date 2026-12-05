"""close_gaps must honour the cognate hand table (i18n_hand/<locale>.json).

Regression: gaps_of() called is_real_gap() directly and never consulted the
hand table that i18n_audit_locales.py already treats as the authority for
cognates and loanwords. Every cognate ("Details", "Chat") therefore looked
like a gap and was re-sent to the model on every run -- the loop never
converged, and its writer destroyed plural ternaries in 34 catalogs.
"""
from __future__ import annotations

import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))

import i18n_close_gaps as cg  # noqa: E402

EN = {"a": "Details", "b": "Open the file menu"}
LEAVES = {p: {"kind": "string", "text": t} for p, t in EN.items()}


def test_cognate_in_the_hand_table_is_not_a_gap(monkeypatch):
    """'Details' is a cognate in the hand table -> only the real gap remains."""
    monkeypatch.setattr(cg, "leaves_of", lambda loc: LEAVES)
    monkeypatch.setattr(cg, "hand_table", lambda loc: {"a"})
    assert cg.gaps_of("xx", EN) == ["b"]


def test_without_the_hand_table_the_cognate_looks_like_a_gap(monkeypatch):
    """Pin the old behaviour: ignoring the hand table re-reports the cognate."""
    monkeypatch.setattr(cg, "leaves_of", lambda loc: LEAVES)
    monkeypatch.setattr(cg, "hand_table", lambda loc: set())
    assert cg.gaps_of("xx", EN) == ["a", "b"]
