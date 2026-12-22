"""Tests for the personal pack: employee roster and gated leave requests."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "personal"
CLI = SKILL_DIR / "scripts" / "personal.py"
SPINE = ROOT / "skills" / "productivity" / "company-os" / "scripts" / "company.py"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")


def run(cli, *args):
    return subprocess.run([sys.executable, str(cli), *args],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def ws(tmp_path: Path):
    d = str(tmp_path / "firma")
    assert run(SPINE, "init", d).returncode == 0
    assert run(SPINE, "role", d, "buchhaltung", "500").returncode == 0
    assert run(SPINE, "role", d, "chef", "0").returncode == 0
    return d


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "personal"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_hire_requires_spine_role(tmp_path: Path) -> None:
    d = ws(tmp_path)
    assert run(CLI, "hire", d, "Anna", "buchhaltung").returncode == 0
    assert run(CLI, "hire", d, "Bert", "praktikant").returncode == 2
    r = run(CLI, "roster", d)
    assert "Anna" in r.stdout and "buchhaltung" in r.stdout
    assert r.stdout.strip().endswith("employees: 1")
    employees = json.loads((Path(d) / "employees.json").read_text(encoding="utf-8"))["employees"]
    assert employees == {"Anna": {"role": "buchhaltung"}}


def test_leave_is_gated_and_counts_days(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run(CLI, "hire", d, "Anna", "buchhaltung")
    r = run(CLI, "leave", d, "Anna", "2027-01-04", "2027-01-08")
    assert r.returncode == 0 and "5 days" in r.stdout
    t = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]["URLAUB-Anna-2027-01-04"]
    assert t["status"] == "pending_approval" and t["days"] == 5
    assert t["to"] == "2027-01-08" and t["due"] == "2027-01-04"
    assert run(SPINE, "approve", d, "URLAUB-Anna-2027-01-04", "buchhaltung").returncode == 3
    assert run(SPINE, "approve", d, "URLAUB-Anna-2027-01-04", "chef").returncode == 0


def test_leave_overlap_and_bad_input(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run(CLI, "hire", d, "Anna", "buchhaltung")
    assert run(CLI, "leave", d, "Anna", "2027-01-04", "2027-01-08").returncode == 0
    r = run(CLI, "leave", d, "Anna", "2027-01-07", "2027-01-12")
    assert r.returncode == 7 and "overlap with URLAUB-Anna-2027-01-04" in r.stdout
    assert run(CLI, "leave", d, "Anna", "2027-01-12", "2027-01-09").returncode == 2
    assert run(CLI, "leave", d, "Carl", "2027-01-04", "2027-01-05").returncode == 2
    assert "chain OK" in run(SPINE, "audit", d).stdout
