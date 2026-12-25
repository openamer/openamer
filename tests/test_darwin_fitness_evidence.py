"""Fitness must be earned by evidence, not by staying silent.

Measured 2026-12-24 on this install (reports/darwin-fitness.json,
darwin-probe.json, darwin-verify.json over 1593 skills):

* 1593 of 1593 skills had fitness > 0 while only 35 had ever recorded a usage --
  the two outcome terms alone hand out 8 points before anything is observed.
* 1037 skills name no artifact at all; every one of them scored the FULL probe
  score 1.0. The 289 skills that do name files averaged 0.648, and 115 of them
  scored below 1.0 -- so declaring something checkable lowered your fitness.
* The verify harness executed a command for 12 of 1127 skills. The other 1115
  were "unmeasurable" and all scored 1.0, i.e. no verification was worth exactly
  as much as a passing one.
* Consequence: 868 of the 1558 unused skills ranked above the lowest-used skill,
  and spearman(fitness, usage) was 0.246. A selection signal that cannot
  separate a used skill from an unused one cannot select.

Decision (2026-12-24): an outcome that was never measured contributes NOTHING.
Silence earns no points -- it is not a perfect score. Measured evidence still
pays in full, a claim that only partly resolves pays in part, and a failing
verification pays nothing (never a negative: the engine already re-checks rather
than deletes, and a punish-silence rule would reward the declaration instead).
"""

from __future__ import annotations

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


def _make_skill(skills: Path, name: str) -> None:
    """A skill with a fixed structure, so only the outcome terms can differ."""
    d = skills / name
    (d / "scripts").mkdir(parents=True)
    (d / "references").mkdir()
    (d / "SKILL.md").write_text(
        f"# {name}\n\n## Trigger\nRun when X.\n", encoding="utf-8")
    (d / "scripts" / "run.py").write_text("print(1)\n", encoding="utf-8")
    (d / "references" / "notes.md").write_text("notes\n", encoding="utf-8")


@pytest.fixture
def world(tmp_path, monkeypatch, darwin_sandbox):
    """Three skills, identical structure, no usage -- only evidence differs."""
    skills = tmp_path / "skills"
    reports = tmp_path / "reports"
    reports.mkdir(parents=True)
    for name in ("silent", "evidenced", "partial"):
        _make_skill(skills, name)

    # Nothing was ever used, nothing ran on cron: usage and health are flat.
    monkeypatch.setattr(darwin, "_session_skill_hits", lambda: {})
    monkeypatch.setattr(darwin, "_cron_skill_status", lambda: {})

    monkeypatch.setattr(darwin, "SKILLS_DIR", skills)
    monkeypatch.setattr(darwin, "DARWIN_DIR", tmp_path / "darwin")
    monkeypatch.setattr(darwin, "POPULATION_FILE", tmp_path / "darwin" / "population.json")
    monkeypatch.setattr(darwin, "REPORTS_DIR", reports)
    monkeypatch.setattr(darwin, "FITNESS_FILE", reports / "darwin-fitness.json")
    monkeypatch.setattr(darwin, "PROBE_FILE", reports / "darwin-probe.json")
    monkeypatch.setattr(darwin, "VERIFY_FILE", reports / "darwin-verify.json")

    # "silent" is absent from both reports -- it named nothing and declared
    # nothing, which is exactly how 1037 live skills look.
    (reports / "darwin-probe.json").write_text(json.dumps({"skills": {
        "evidenced": {"refs": 2, "ok": 2, "score": 1.0, "missing": []},
        "partial": {"refs": 2, "ok": 1, "score": 0.5, "missing": ["x.py"]},
    }}), encoding="utf-8")
    (reports / "darwin-verify.json").write_text(json.dumps({"skills": {
        "evidenced": {"declared": True, "executed": True, "passed": True,
                      "score": 1.0, "reason": "ran"},
        "partial": {"declared": True, "executed": False, "passed": None,
                    "score": 1.0, "reason": "no verification section"},
    }}), encoding="utf-8")

    darwin_sandbox(darwin, tmp_path, monkeypatch)
    return darwin.compute_fitness()


def test_unmeasured_outcome_earns_no_points(world):
    """Silence must not be worth the same as a fully measured outcome."""
    assert world["silent"]["fitness"] < world["evidenced"]["fitness"]
    gap = round(world["evidenced"]["fitness"] - world["silent"]["fitness"], 2)
    assert gap == 8.0, (
        "evidence must pay exactly the probe (5) + verify (3) weight; "
        f"gap was {gap}"
    )


def test_partial_evidence_pays_in_part(world):
    """A claim that only half resolves earns half, not the full five."""
    gap = round(world["partial"]["fitness"] - world["silent"]["fitness"], 2)
    assert gap == 2.5, f"half a resolving claim must pay 2.5, paid {gap}"


def test_scores_record_whether_the_outcome_was_measured(world):
    """The report has to say which fitness is evidence and which is silence."""
    assert world["silent"]["measured"] == {"probe": False, "verify": False}
    assert world["evidenced"]["measured"] == {"probe": True, "verify": True}
    assert world["partial"]["measured"] == {"probe": True, "verify": False}, \
        "an unexecuted verification is not a measurement"
