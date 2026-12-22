"""Tests for the company-os spine: limits, four-eyes gate, audit chain."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "company-os"
CLI = SKILL_DIR / "scripts" / "company.py"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")


def run(*args):
    return subprocess.run([sys.executable, str(CLI), *args],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def ws(tmp_path: Path) -> str:
    d = str(tmp_path / "firma")
    assert run("init", d).returncode == 0
    assert run("role", d, "buchhaltung", "500").returncode == 0
    assert run("role", d, "chef", "0").returncode == 0
    return d


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "company-os"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_small_task_is_auto_approved(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run("task", d, "T0", "buchhaltung", "120", "Kleinkram")
    assert r.returncode == 0 and "approved" in r.stdout and "pending" not in r.stdout


def test_big_task_needs_approval_and_refuses_self(tmp_path: Path) -> None:
    d = ws(tmp_path)
    assert "pending_approval" in run("task", d, "T1", "buchhaltung", "4800", "Rechnung").stdout
    r = run("approve", d, "T1", "buchhaltung")
    assert r.returncode == 3 and "four-eyes" in r.stdout
    assert "approved by chef" in run("approve", d, "T1", "chef").stdout


def test_audit_chain_ok_and_detects_tampering(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run("task", d, "T1", "buchhaltung", "4800", "Rechnung")
    r = run("audit", d)
    assert r.returncode == 0 and "chain OK" in r.stdout
    p = Path(d) / "audit.jsonl"
    lines = p.read_text(encoding="utf-8").splitlines()
    rec = json.loads(lines[2])
    rec["payload"]["amount"] = 48.0
    lines[2] = json.dumps(rec, sort_keys=True, ensure_ascii=False)
    p.write_text("\n".join(lines) + "\n", encoding="utf-8")
    r = run("audit", d)
    assert r.returncode == 1 and "chain BROKEN at line 3" in r.stdout


def test_unknown_role_and_no_args(tmp_path: Path) -> None:
    d = ws(tmp_path)
    assert run("task", d, "T9", "praktikant", "10", "x").returncode == 2
    r = subprocess.run([sys.executable, str(CLI)], capture_output=True, text=True)
    assert r.returncode == 2 and "Usage" in r.stdout


def test_due_and_forced_approval_flags(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run("task", d, "T5", "chef", "0", "Antwort", "--approval", "--due", "2026-12-01")
    assert r.returncode == 0 and "pending_approval" in r.stdout
    tasks = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["T5"]["due"] == "2026-12-01" and tasks["T5"]["amount"] == 0.0
    assert tasks["T5"]["title"] == "Antwort"


def test_list_marks_overdue(tmp_path: Path) -> None:
    d = ws(tmp_path)
    run("task", d, "T1", "buchhaltung", "120", "alt", "--due", "2026-12-01")
    run("task", d, "T2", "chef", "0", "neu", "--due", "2026-12-30")
    r = run("list", d, "2026-12-22")
    assert r.returncode == 0
    lines = [l for l in r.stdout.splitlines() if l.startswith("T1") or l.startswith("T2")]
    assert "OVERDUE" in lines[0] and "OVERDUE" not in lines[1]
    assert r.stdout.strip().endswith("tasks: 2, pending: 0, overdue: 1")
