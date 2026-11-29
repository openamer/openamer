"""Tests for the OAC supply verifier.

The verifier is only worth anything if it *fails* when the plan and the
deployed contract disagree. These tests prove both directions: a clean
tree passes, and an injected drift is caught with a specific message.
"""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "scripts"))

import verify_oac_supply as verifier  # noqa: E402


def test_clean_tree_passes():
    report = verifier.build_report(0.0)
    assert report["ok"] is True, report["problems"]
    assert report["problems"] == []


def test_allocation_closes_the_cap():
    report = verifier.build_report(0.0)
    assert report["max_supply"] == 9_000_000_000
    assert sum(a["amount"] for a in report["allocation"]) == 9_000_000_000


def test_contract_constants_are_parsed():
    source = verifier.GENESIS_SOL.read_text(encoding="utf-8")
    constants = verifier.parse_solidity_constants(source)
    assert constants["MAX_SUPPLY"] == 9_000_000_000
    assert constants["MINING_POOL_ALLOCATION"] == 6_750_000_000
    assert constants["TREASURY_ALLOCATION"] == 1_350_000_000
    assert constants["CREATOR_ALLOCATION"] == 900_000_000


def test_drift_in_treasury_is_caught():
    figures = verifier.plan_figures()
    constants = dict(verifier.parse_solidity_constants(
        verifier.GENESIS_SOL.read_text(encoding="utf-8")
    ))
    constants["TREASURY_ALLOCATION"] += 1
    problems = verifier.compare(figures, constants)
    assert len(problems) == 1
    assert "TREASURY_ALLOCATION" in problems[0]
    assert "+1" in problems[0]


def test_missing_constant_is_caught():
    figures = verifier.plan_figures()
    constants = dict(verifier.parse_solidity_constants(
        verifier.GENESIS_SOL.read_text(encoding="utf-8")
    ))
    del constants["CREATOR_ALLOCATION"]
    problems = verifier.compare(figures, constants)
    assert any("missing constant CREATOR_ALLOCATION" in p for p in problems)


def test_emission_curve_is_degressive_and_exact():
    curve = verifier.emission_curve()
    assert len(curve) == 8
    amounts = [c["amount"] for c in curve]
    # strictly decreasing: each cycle is half its predecessor (last absorbs residue)
    assert all(amounts[i] > amounts[i + 1] for i in range(len(amounts) - 1))
    for i in range(len(amounts) - 1):
        # integer division leaves at most a few OAC of residue, absorbed by the
        # final cycle (8 OAC out of 6.75 billion = 1.2e-9 relative error)
        assert abs(amounts[i] - 2 * amounts[i + 1]) <= 8
    assert sum(amounts) == 6_750_000_000


def test_circulating_never_exceeds_the_cap():
    curve = verifier.emission_curve()
    for year in (0, 1, 4, 8, 12, 16, 24, 31.9, 32, 33):
        assert verifier.circulating_at(curve, year) <= 6_750_000_000


def test_circulating_at_full_emission_is_the_pool():
    curve = verifier.emission_curve()
    assert verifier.circulating_at(curve, 32) == 6_750_000_000


def test_cli_exit_code_follows_the_verdict(capsys):
    assert verifier.main(["--json"]) == 0
    out = capsys.readouterr().out
    assert '"ok": true' in out


def test_year_report_is_monotonic():
    curve = verifier.emission_curve()
    values = [verifier.circulating_at(curve, y) for y in range(0, 33)]
    assert values == sorted(values)
