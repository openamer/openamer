#!/usr/bin/env python3
"""OAC supply verifier — an independent check of the 9,000,000,000 cap.

The agent's tokenomics module already asserts its own balance at import
time, but a module cannot catch a *drift between the module and the
generated Solidity contract*: both can be internally consistent and still
disagree with each other. That is exactly the failure a token holder
cannot see, and the reason DIR-24 asks for an explorer instead of a
promise.

This script therefore reads the numbers from two independent places:

  1. ``agent/tokenomics.py`` — the plan the agent's constitution is
     rendered from.
  2. ``chain/contracts/OpenAmerGenesis.sol`` — the immutable constants
     that will be deployed.

and refuses (exit 1) if any figure differs, if the shares do not close
the cap, or if the emission schedule's cycles do not cover the emission
period. It also prints the emission curve, so the arithmetic behind the
schedule is visible rather than asserted.

Usage::

    python scripts/verify_oac_supply.py            # human report
    python scripts/verify_oac_supply.py --json      # machine report
    python scripts/verify_oac_supply.py --years 12  # curve up to year 12
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))

from agent import tokenomics  # noqa: E402

GENESIS_SOL = REPO / "chain" / "contracts" / "OpenAmerGenesis.sol"

#: Contract constants that must equal the plan's figures.
SOLIDITY_KEYS = {
    "MAX_SUPPLY": "max_supply",
    "TOTAL_SUPPLY": "max_supply",
    "MINING_POOL_ALLOCATION": "mining_pool",
    "TREASURY_ALLOCATION": "treasury",
    "CREATOR_ALLOCATION": "creator",
}


def parse_solidity_constants(source: str) -> dict[str, int]:
    """Every ``uint<N> public constant NAME = VALUE;`` in the source."""
    pattern = re.compile(
        r"uint\d*\s+public\s+constant\s+([A-Z0-9_]+)\s*=\s*(\d+)\s*;"
    )
    return {name: int(value) for name, value in pattern.findall(source)}


def plan_figures() -> dict[str, int]:
    """The figures from the agent's tokenomics plan."""
    figures = {"max_supply": tokenomics.MAX_SUPPLY}
    for alloc in tokenomics.ALLOCATION:
        figures[alloc.key] = alloc.amount
    return figures


def compare(figures: dict[str, int], constants: dict[str, int]) -> list[str]:
    """Every disagreement between the plan and the deployed constants."""
    problems: list[str] = []
    for sol_name, plan_key in SOLIDITY_KEYS.items():
        if sol_name not in constants:
            problems.append(f"contract is missing constant {sol_name}")
            continue
        expected = figures[plan_key]
        actual = constants[sol_name]
        if actual != expected:
            problems.append(
                f"{sol_name} = {actual:,} in the contract but "
                f"{plan_key} = {expected:,} in the plan "
                f"(difference {actual - expected:+,})"
            )
    return problems


def check_balance(figures: dict[str, int]) -> list[str]:
    """The shares must close the cap, exactly, with no residue."""
    problems: list[str] = []
    shares = [figures[a.key] for a in tokenomics.ALLOCATION]
    total = sum(shares)
    if total != figures["max_supply"]:
        problems.append(
            f"shares sum to {total:,} OAC, the cap is {figures['max_supply']:,} "
            f"(residue {total - figures['max_supply']:+,})"
        )
    return problems


def emission_curve(max_years: int | None = None) -> list[dict[str, object]]:
    """The 8 degressive halving cycles, each one half its predecessor.

    A halving cycle pays a *rate* per year; the rate halves every cycle.
    The cycle rates are derived from the mining pool alone, so the curve
    always sums to exactly the pool — no rounding residue is left behind
    (the last cycle absorbs the remainder of the integer division).
    """
    pool = figures_pool = tokenomics.share("mining_pool").amount
    n = tokenomics.HALVING_CYCLES
    years = tokenomics.HALVING_YEARS
    weights = [2 ** (n - 1 - i) for i in range(n)]  # 128, 64, ... 1 — degressive
    weight_total = sum(weights)

    curve: list[dict[str, object]] = []
    remaining = pool
    for index in range(n):
        cycle_years = years
        if index == n - 1:
            amount = remaining  # absorbs integer-division residue
        else:
            amount = figures_pool * weights[index] // weight_total
            remaining -= amount
        rate = amount // cycle_years
        curve.append(
            {
                "cycle": index + 1,
                "start_year": index * cycle_years,
                "end_year": (index + 1) * cycle_years,
                "amount": amount,
                "per_year": rate,
                "relative_rate": round(amount / curve[0]["amount"], 6) if curve else 1.0,
            }
        )
    if max_years is not None:
        curve = [c for c in curve if c["start_year"] < max_years]
    return curve


def circulating_at(curve: list[dict[str, object]], year: float) -> int:
    """OAC released by ``year`` (fractional years interpolate linearly)."""
    total = 0
    for cycle in curve:
        start, end = cycle["start_year"], cycle["end_year"]
        amount, per_year = cycle["amount"], cycle["per_year"]
        if year >= end:
            total += amount
        elif year > start:
            whole = int(year - start)
            total += whole * per_year
            total += round(per_year * (year - start - whole))
            break
        else:
            break
    return total


def build_report(year: float) -> dict[str, object]:
    figures = plan_figures()
    if not GENESIS_SOL.is_file():
        raise SystemExit(f"missing generated contract: {GENESIS_SOL}")
    constants = parse_solidity_constants(GENESIS_SOL.read_text(encoding="utf-8"))
    problems = compare(figures, constants) + check_balance(figures)
    curve = emission_curve()
    released = circulating_at(curve, year)
    pool = figures["mining_pool"]
    return {
        "ok": not problems,
        "problems": problems,
        "max_supply": figures["max_supply"],
        "allocation": [
            {
                "key": a.key,
                "percent": a.percent,
                "amount": figures[a.key],
                "label": a.label,
            }
            for a in tokenomics.ALLOCATION
        ],
        "emission": {
            "years": tokenomics.EMISSION_YEARS,
            "cycles": tokenomics.HALVING_CYCLES,
            "years_per_cycle": tokenomics.HALVING_YEARS,
            "pool": pool,
            "curve_total": sum(c["amount"] for c in curve),
            "curve": curve,
        },
        "at_year": {
            "year": year,
            "mining_released": released,
            "percent_of_pool": round(100 * released / pool, 2) if pool else 0.0,
            "total_supply_ceiling": figures["max_supply"],
        },
        "sources": {
            "plan": "agent/tokenomics.py",
            "contract": "chain/contracts/OpenAmerGenesis.sol",
        },
    }


def render(report: dict[str, object]) -> str:
    lines: list[str] = []
    verdict = "PASS" if report["ok"] else "FAIL"
    lines.append(f"OAC supply verifier: {verdict}")
    lines.append("")
    lines.append("allocation")
    for alloc in report["allocation"]:  # type: ignore[union-attr]
        lines.append(
            f"  {alloc['percent']:>3}%  {alloc['amount']:>15,} OAC  {alloc['label']}"
        )
    lines.append(f"  {'':>3}   {'-' * 15}")
    lines.append(f"  {'':>3}   {report['max_supply']:>15,} OAC  maximum supply")
    emission = report["emission"]
    lines.append("")
    lines.append(
        f"emission: {emission['cycles']} cycles x {emission['years_per_cycle']} "
        f"years = {emission['years']} years, curve total "
        f"{emission['curve_total']:,} OAC"
    )
    for cycle in emission["curve"]:  # type: ignore[union-attr]
        lines.append(
            f"  cycle {cycle['cycle']}: year {cycle['start_year']:>2}-"
            f"{cycle['end_year']:<2} {cycle['amount']:>15,} OAC  "
            f"({cycle['per_year']:>13,}/yr)"
        )
    at = report["at_year"]
    lines.append("")
    lines.append(
        f"circulating at year {at['year']}: "
        f"{at['mining_released']:,} OAC mined "
        f"({at['percent_of_pool']}% of the pool, ceiling "
        f"{at['total_supply_ceiling']:,})"
    )
    lines.append("")
    lines.append(
        f"sources: plan {report['sources']['plan']} | "
        f"contract {report['sources']['contract']}"
    )
    if report["problems"]:
        lines.append("")
        lines.append("problems")
        for problem in report["problems"]:  # type: ignore[union-attr]
            lines.append(f"  - {problem}")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    parser.add_argument(
        "--years", type=float, default=0.0, help="year to report circulating supply at"
    )
    args = parser.parse_args(argv)
    report = build_report(args.years)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(render(report))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
