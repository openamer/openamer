"""Retiring a species must be evidence, not a coin flip.

The arena record is cumulative and never reset. With the old rule
(`losses >= 3 and losses > wins`) a record of 0 wins and 3 losses was enough to
be retired -- and 0:3 happens in 12.5% of fair three-match records. Measured
2026-12-24: 312 of 312 quarantine entries were `arena-loses` and the population
fell 256 -> 52.
"""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

import pytest


REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "darwin_engine.py"


# Every path darwin_engine writes evolution state to. A test that patches only the
# four it happens to touch leaves the rest pointing at the live install, and the
# conftest guard then has to rescue it at runtime.
ARTIFACTS = ("HOME", "REPORTS_DIR", "FITNESS_FILE", "HISTORY_FILE", "REPORT_FILE",
             "PROBE_FILE", "TUNING_FILE", "LINEAGE_FILE", "ARENA_FILE", "OP_STATS_FILE",
             "SYNTHESIS_LOG", "HARVESTED_FILE", "PREDATION_LOG", "TRIAL_STATE_FILE",
             "CRON_JOBS_FILE")


@pytest.fixture
def engine(tmp_path, monkeypatch):
    spec = importlib.util.spec_from_file_location("darwin_under_test", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    sandbox = tmp_path / "sandbox"
    sandbox.mkdir()
    darwin = sandbox / "darwin"
    (darwin / "species").mkdir(parents=True)
    for name in ARTIFACTS:
        target = sandbox / name.lower()
        if name in ("HOME", "REPORTS_DIR"):
            target.mkdir(exist_ok=True)
        monkeypatch.setattr(mod, name, target, raising=False)
    monkeypatch.setattr(mod, "DARWIN_DIR", darwin)
    monkeypatch.setattr(mod, "POPULATION_FILE", sandbox / "population.json")
    monkeypatch.setattr(mod, "ROLLBACK_LOG", darwin / "rollback-log.json")
    monkeypatch.setattr(mod, "SKILLS_DIR", sandbox / "skills")
    return mod


def _individual(mod, name: str, wins: int, losses: int) -> str:
    """One installed species with a recorded arena balance."""
    species = mod.DARWIN_DIR / "species"
    (species / f"{name}.json").write_text(
        json.dumps({"status": "installed", "child": name}), encoding="utf-8")
    (species / name).mkdir()
    pop = json.loads(mod.POPULATION_FILE.read_text(encoding="utf-8")) if mod.POPULATION_FILE.exists() else {}
    pop[name] = {"wins": wins, "losses": losses}
    mod.POPULATION_FILE.write_text(json.dumps(pop), encoding="utf-8")
    return name


def test_three_losses_without_evidence_do_not_retire(engine):
    """0:3 is a coin-flip outcome, not a verdict on the species."""
    _individual(engine, "alpha", 0, 3)
    assert engine.retire_losers() == []


def test_a_clear_loser_over_enough_matches_is_retired(engine):
    _individual(engine, "beta", 1, 20)
    retired = engine.retire_losers()
    assert [r["name"] for r in retired] == ["beta"]


def test_an_even_record_over_many_matches_survives(engine):
    """45:55 is normal noise on a cumulative record, not a loser."""
    _individual(engine, "gamma", 45, 55)
    assert engine.retire_losers() == []
