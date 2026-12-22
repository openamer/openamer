"""Tests for the vertrieb pack: leads, quotes and the discount gate."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "vertrieb"
CLI = SKILL_DIR / "scripts" / "vertrieb.py"
SPINE = ROOT / "skills" / "productivity" / "company-os" / "scripts" / "company.py"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")


def run(cli, *args):
    return subprocess.run([sys.executable, str(cli), *args],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def ws(tmp_path: Path):
    d = str(tmp_path / "firma")
    assert run(SPINE, "init", d).returncode == 0
    assert run(SPINE, "role", d, "vertrieb", "0").returncode == 0
    assert run(SPINE, "role", d, "chef", "0").returncode == 0
    assert run(CLI, "lead", d, "L1", "Kunde X GmbH", "5000").returncode == 0
    return d


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "vertrieb"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_small_discount_is_approved(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run(CLI, "quote", d, "L1", "5", "vertrieb")
    assert r.returncode == 0 and "ANGEBOT-L1 4750.00 EUR approved" in r.stdout
    t = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]["ANGEBOT-L1"]
    assert t["amount"] == 4750.0 and t["status"] == "approved"
    quote = (Path(d) / "quotes" / "L1.txt").read_text(encoding="utf-8")
    assert "5.0 %" in quote and "4750.00 EUR" in quote


def test_big_discount_needs_another_role(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run(CLI, "quote", d, "L1", "15", "vertrieb")
    assert "pending_approval" in r.stdout
    assert run(SPINE, "approve", d, "ANGEBOT-L1", "vertrieb").returncode == 3
    assert run(SPINE, "approve", d, "ANGEBOT-L1", "chef").returncode == 0
    t = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]["ANGEBOT-L1"]
    assert t["status"] == "approved" and t["amount"] == 4250.0


def test_pipeline_and_stage(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run(CLI, "quote", d, "L1", "5", "vertrieb")
    run(CLI, "lead", d, "L2", "Kunde Y AG", "2000")
    run(CLI, "quote", d, "L2", "15", "vertrieb")
    assert run(CLI, "stage", d, "L2", "lost").returncode == 0
    assert run(CLI, "stage", d, "L2", "erfunden").returncode == 2
    r = run(CLI, "pipeline", d)
    assert "L1" in r.stdout and "lost" in r.stdout
    assert r.stdout.strip().endswith("leads: 2, pipeline value: 5000.00")
    assert run(CLI, "quote", d, "L9", "5").returncode == 2
    assert run(CLI, "quote", d, "L1", "120").returncode == 2
    assert "chain OK" in run(SPINE, "audit", d).stdout
