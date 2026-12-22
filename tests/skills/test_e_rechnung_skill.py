"""Smoke + behaviour tests for the e-rechnung (XRechnung) skill.

Validates the skill contract and exercises the real path: build an invoice from
the shipped sample, schema-validate it, then tamper with the total and prove the
validator rejects it.
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

SKILL_DIR = Path(__file__).resolve().parents[2] / "skills" / "productivity" / "e-rechnung"
GEN = SKILL_DIR / "scripts" / "generate_invoice.py"
VAL = SKILL_DIR / "scripts" / "validate_invoice.py"
SAMPLE = SKILL_DIR / "scripts" / "sample_invoice.json"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")


@pytest.fixture(scope="module")
def skill_text() -> str:
    return (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")


@pytest.fixture(scope="module")
def frontmatter(skill_text: str) -> dict:
    m = re.search(r"^---\n(.*?)\n---", skill_text, re.DOTALL)
    assert m, "SKILL.md missing YAML frontmatter"
    return yaml.safe_load(m.group(1))


def test_skill_dir_and_files_exist() -> None:
    assert (SKILL_DIR / "SKILL.md").is_file()
    assert GEN.is_file() and VAL.is_file() and SAMPLE.is_file()


def test_frontmatter_contract(frontmatter: dict) -> None:
    assert frontmatter["name"] == "e-rechnung"
    desc = frontmatter["description"]
    assert len(desc) <= 60, f"description too long: {len(desc)}"
    for key in ("version", "author", "license"):
        assert frontmatter.get(key), f"missing {key}"
    meta = (frontmatter.get("metadata") or {}).get("openamer") or {}
    assert meta.get("tags") and meta.get("related_skills")


def test_required_sections(skill_text: str) -> None:
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), skill_text, re.MULTILINE), f"missing ## {sec}"


def test_scripts_compile() -> None:
    for script in (GEN, VAL):
        r = subprocess.run([sys.executable, "-m", "py_compile", str(script)],
                           capture_output=True, text=True)
        assert r.returncode == 0, r.stderr


def test_skill_mentions_openamer_cli(skill_text: str) -> None:
    assert "openamer" in skill_text


def test_generate_and_validate(tmp_path: Path) -> None:
    pytest.importorskip("lxml")
    out = tmp_path / "RE-2026-0001.xml"
    r = subprocess.run([sys.executable, str(GEN), str(SAMPLE), str(out)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    assert r.returncode == 0, r.stderr
    assert "1779.80" in r.stdout and "243.16" in r.stdout and "2022.96" in r.stdout
    xml = out.read_text(encoding="utf-8")
    assert "xrechnung_3.0" in xml and "380" in xml and "BuyerReference" in xml

    v = subprocess.run([sys.executable, str(VAL), str(out)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    if v.returncode != 0 and "urllib" in v.stderr.lower():
        pytest.skip("validator config download unavailable: " + v.stderr[-200:])
    assert v.returncode == 0, v.stdout + v.stderr
    assert "VERDICT: VALID" in v.stdout


def test_validator_rejects_tampered_total(tmp_path: Path) -> None:
    pytest.importorskip("lxml")
    out = tmp_path / "ok.xml"
    r = subprocess.run([sys.executable, str(GEN), str(SAMPLE), str(out)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    assert r.returncode == 0, r.stderr
    bad = tmp_path / "bad.xml"
    bad.write_text(out.read_text(encoding="utf-8").replace(">2022.96<", ">1999.00<"), encoding="utf-8")
    v = subprocess.run([sys.executable, str(VAL), str(bad)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    assert v.returncode == 1, v.stdout + v.stderr
    assert "VERDICT: INVALID" in v.stdout and "PayableAmount" in v.stdout
