"""Fitness must separate used from unused skills.

Measured 2026-12-24 on the live install: reports/darwin-fitness.json scored
all 1598 skills above zero while only 35 had ever been used (usage > 0). The
1563 unused skills sat at median 12.5 / max 20.5, because three terms handed
out a perfect default to skills nobody had measured: cron health (absent ->
"ok", +5), probe (absent -> 1.0, +5) and verify (absent -> 1.0, +3) = 13
points of pure baseline. Selection then had nothing to select on:
quarantine() only fires at fitness <= 0 and never matched, while rankings fed
mutation from a population of ties.

Decision under test: an UNMEASURED skill may not hold positive fitness.
Fitness answers "what did this skill measurably contribute", not "does it
exist in good order". Structure (has scripts/, references/) and age are
recorded as facts, never as credit.
"""

import importlib.util
import json
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location(
    "darwin_engine", REPO / "scripts" / "darwin_engine.py")
darwin = importlib.util.module_from_spec(spec)
sys.modules["darwin_engine"] = darwin
spec.loader.exec_module(darwin)


@pytest.fixture
def sandbox(tmp_path, monkeypatch, darwin_sandbox):
    skills = tmp_path / "skills"
    for name in ("dead-skill", "probed", "verified", "failed"):
        d = skills / name
        d.mkdir(parents=True)
        (d / "SKILL.md").write_text(
            "# %s\n\n## Trigger\nWhen X.\n" % name, encoding="utf-8")
    reports = tmp_path / "reports"
    reports.mkdir()
    monkeypatch.setattr(darwin, "SKILLS_DIR", skills)
    monkeypatch.setattr(darwin, "REPORTS_DIR", reports)
    monkeypatch.setattr(darwin, "FITNESS_FILE", reports / "darwin-fitness.json")
    monkeypatch.setattr(darwin, "PROBE_FILE", reports / "darwin-probe.json")
    monkeypatch.setattr(darwin, "VERIFY_FILE", reports / "darwin-verify.json")
    monkeypatch.setattr(darwin, "HISTORY_FILE", reports / "darwin-history.jsonl")
    monkeypatch.setattr(darwin, "_session_skill_hits", lambda: {})
    monkeypatch.setattr(darwin, "_cron_skill_status", lambda: {})
    darwin_sandbox(darwin, tmp_path, monkeypatch)
    return skills


def _write(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload), encoding="utf-8")


def test_unmeasured_skill_holds_no_credit(sandbox):
    s = darwin.compute_fitness()["dead-skill"]
    assert s["measured"] is False
    assert s["fitness"] == 0


def test_declared_structure_is_recorded_but_not_credited(sandbox):
    d = sandbox / "dead-skill"
    (d / "scripts").mkdir()
    (d / "references").mkdir()
    (d / "references" / "note.md").write_text("x", encoding="utf-8")
    s = darwin.compute_fitness()["dead-skill"]
    assert s["structure"] > 0
    assert s["fitness"] == 0


def test_measured_probe_earns_credit(sandbox):
    _write(darwin.PROBE_FILE, {"skills": {"probed": {"score": 1.0}}})
    _write(darwin.VERIFY_FILE, {"skills": {"verified": {"score": 1.0}}})
    fit = darwin.compute_fitness()
    assert fit["probed"]["measured"] is True
    assert fit["probed"]["fitness"] == 5
    assert fit["verified"]["fitness"] == 3
    # a measured neighbour must not lift an unmeasured one
    assert fit["dead-skill"]["fitness"] == 0


def test_failed_probe_is_measurable_and_quarantinable(sandbox):
    _write(darwin.PROBE_FILE, {"skills": {"failed": {"score": 0.0}}})
    fit = darwin.compute_fitness()
    assert fit["failed"]["fitness"] == 0
    assert fit["failed"]["measured"] is True
    moved = darwin.quarantine(fit, threshold=0, dry_run=True)
    assert [m["skill"] for m in moved] == ["failed"]


def test_quarantine_never_convicts_an_unmeasured_skill(sandbox):
    fit = darwin.compute_fitness()
    assert fit["dead-skill"]["fitness"] == 0
    assert darwin.quarantine(fit, threshold=0, dry_run=True) == []


def test_trend_ignores_snapshots_from_an_older_formula(tmp_path, monkeypatch):
    hist = tmp_path / "history.jsonl"
    v = getattr(darwin, "FITNESS_FORMULA_VERSION", 1)
    rows = [
        {"when": "2026-12-01T00:00:00+00:00", "skills": {"dead-skill": 13.0}},
        {"when": "2026-12-24T00:00:00+00:00", "formula": v,
         "skills": {"dead-skill": 0.0}},
        {"when": "2026-12-25T00:00:00+00:00", "formula": v,
         "skills": {"dead-skill": 0.0}},
    ]
    hist.write_text("\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")
    monkeypatch.setattr(darwin, "HISTORY_FILE", hist)
    t = darwin.fitness_trend()
    assert t["skills"]["dead-skill"]["trend"] == "flat"
    assert t["population_delta"] == 0
