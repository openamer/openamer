"""Tests for the buchhaltung pack: aging buckets and dunning on the spine."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "buchhaltung"
CLI = SKILL_DIR / "scripts" / "buchhaltung.py"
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
    # due 2026-12-01 -> 21 days overdue on 2026-12-22 (bucket 15-30)
    run(SPINE, "task", d, "T-old", "buchhaltung", "120", "Rechnung alt", "--due", "2026-12-01")
    # due 2026-12-10 -> 12 days (bucket 1-14)
    run(SPINE, "task", d, "T-mid", "buchhaltung", "200", "Rechnung mittel", "--due", "2026-12-10")
    # due 2027-01-05 -> not yet due (current)
    run(SPINE, "task", d, "T-new", "buchhaltung", "300", "Rechnung neu", "--due", "2027-01-05")
    # no due date -> ignored by aging
    run(SPINE, "task", d, "T-nodue", "buchhaltung", "50", "ohne Frist")
    return d


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "buchhaltung"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_aging_buckets(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run(CLI, "aging", d, "2026-12-22")
    assert r.returncode == 0
    assert "T-old" in r.stdout and "15-30" in r.stdout
    assert re.search(r"aging current\s+1 items\s+300\.00", r.stdout)
    assert re.search(r"aging 1-14\s+1 items\s+200\.00", r.stdout)
    assert re.search(r"aging 15-30\s+1 items\s+120\.00", r.stdout)
    assert re.search(r"aging 31\+\s+0 items\s+0\.00", r.stdout)
    assert "T-nodue" not in r.stdout


def test_open_items_sum(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run(CLI, "open", d, "2026-12-22")
    assert "OVERDUE 21d" in r.stdout
    assert r.stdout.strip().endswith("open items: 4, sum: 670.00")


def test_dunning_levels_are_gated(tmp_path: Path) -> None:
    d = ws(tmp_path)
    assert run(CLI, "dunning", d, "T-old", "2", "2026-12-22").returncode == 6
    r = run(CLI, "dunning", d, "T-old", "1", "2026-12-22")
    assert r.returncode == 0 and "MAHN-T-old-L1 pending_approval" in r.stdout
    letter = (Path(d) / "dunning" / "MAHN-T-old-L1.txt").read_text(encoding="utf-8")
    assert "120.00 EUR" in letter and "2027-01-05" in letter
    assert run(CLI, "dunning", d, "T-old", "1", "2026-12-22").returncode == 5
    assert run(CLI, "dunning", d, "T-old", "2", "2026-12-22").returncode == 0
    tasks = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["MAHN-T-old-L1"]["status"] == "pending_approval"
    assert tasks["MAHN-T-old-L1"]["due"] == "2027-01-05"
    assert tasks["MAHN-T-old-L2"]["due"] == "2026-12-29"
    assert run(SPINE, "approve", d, "MAHN-T-old-L1", "buchhaltung").returncode == 3
    assert run(SPINE, "approve", d, "MAHN-T-old-L1", "chef").returncode == 0
    assert "chain OK" in run(SPINE, "audit", d).stdout


def test_dunning_refuses_amountless_and_unknown(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run(SPINE, "task", d, "T-zero", "buchhaltung", "0", "nur Text", "--approval")
    assert run(CLI, "dunning", d, "T-zero", "1", "2026-12-22").returncode == 2
    assert run(CLI, "dunning", d, "T-nope", "1", "2026-12-22").returncode == 2
    assert subprocess.run([sys.executable, str(CLI)], capture_output=True, text=True).returncode == 2


def test_closed_task_leaves_aging_and_cannot_be_dunned(tmp_path: Path) -> None:
    d = ws(tmp_path)
    before = run(CLI, "aging", d, "2026-12-22")
    assert re.search(r"aging 15-30\s+1 items\s+120\.00", before.stdout)
    assert run(SPINE, "done", d, "T-old", "--by", "buchhaltung").returncode == 0
    after = run(CLI, "aging", d, "2026-12-22")
    assert re.search(r"aging 15-30\s+0 items\s+0\.00", after.stdout)
    r = run(CLI, "dunning", d, "T-old", "1", "2026-12-22")
    assert r.returncode == 7 and "nothing to dun" in r.stdout


def test_dunning_refuses_an_unapproved_invoice(tmp_path: Path) -> None:
    d = ws(tmp_path)
    # 4800 EUR is above the 500 EUR limit -> pending_approval, not approved yet
    assert "pending_approval" in run(SPINE, "task", d, "T-big", "buchhaltung", "4800",
                                     "Grosse Rechnung", "--due", "2026-11-01").stdout
    r = run(CLI, "dunning", d, "T-big", "1", "2026-12-22")
    assert r.returncode == 7 and "only an approved invoice can be dunned" in r.stdout
