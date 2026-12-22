"""Tests for the company-os daily report: one snapshot across all department packs."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "company-os"
CLI = SKILL_DIR / "scripts" / "company.py"
BUCH = ROOT / "skills" / "productivity" / "buchhaltung" / "scripts" / "buchhaltung.py"
VERT = ROOT / "skills" / "productivity" / "vertrieb" / "scripts" / "vertrieb.py"
PERS = ROOT / "skills" / "productivity" / "personal" / "scripts" / "personal.py"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")
TODAY = "2026-12-22"


def run(cli, *args):
    return subprocess.run([sys.executable, str(cli), *args],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def ws(tmp_path: Path) -> str:
    d = str(tmp_path / "firma")
    assert run(CLI, "init", d).returncode == 0
    for role, limit in (("buchhaltung", "500"), ("chef", "0"), ("vertrieb", "0"), ("personal", "0")):
        assert run(CLI, "role", d, role, limit).returncode == 0
    # buchhaltung: 3 dated open items + one undated + one above the role limit
    assert run(CLI, "task", d, "T-old", "buchhaltung", "120", "Rechnung alt", "--due", "2026-12-01").returncode == 0
    assert run(CLI, "task", d, "T-mid", "buchhaltung", "200", "Rechnung mittel", "--due", "2026-12-10").returncode == 0
    assert run(CLI, "task", d, "T-new", "buchhaltung", "300", "Rechnung neu", "--due", "2027-01-05").returncode == 0
    assert run(CLI, "task", d, "T-big", "buchhaltung", "9000", "Grossauftrag", "--due", "2026-12-15").returncode == 0
    # vertrieb: one open lead, one quote needing approval, one won
    assert run(VERT, "lead", d, "L1", "Kunde A", "1000").returncode == 0
    assert run(VERT, "lead", d, "L2", "Kunde B", "2000").returncode == 0
    assert run(VERT, "quote", d, "L1", "20", "vertrieb").returncode == 0
    assert run(VERT, "stage", d, "L2", "won").returncode == 0
    # personal: one pending leave, one approved leave covering TODAY
    assert run(PERS, "hire", d, "max", "buchhaltung").returncode == 0
    assert run(PERS, "hire", d, "lea", "vertrieb").returncode == 0
    assert run(PERS, "leave", d, "max", "2026-12-20", "2026-12-24", TODAY).returncode == 0
    assert run(PERS, "leave", d, "lea", "2027-01-10", "2027-01-12", TODAY).returncode == 0
    assert run(CLI, "approve", d, "URLAUB-max-2026-12-20", "chef").returncode == 0
    return d


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "company-os"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec
    assert "report" in text


def test_report_counts_match_the_packs(tmp_path: Path) -> None:
    d = ws(tmp_path)
    rep = json.loads(run(CLI, "report", d, TODAY, "--json").stdout)
    tasks = json.loads((Path(d) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    pending = sorted(t for t, v in tasks.items() if v["status"] == "pending_approval")
    assert rep["approvals"]["pending"] == len(pending)
    assert sorted(rep["approvals"]["ids"]) == pending
    assert "T-big" in rep["approvals"]["ids"]
    assert "URLAUB-lea-2027-01-10" in rep["approvals"]["ids"]
    overdue = sorted(t for t, v in tasks.items()
                     if v.get("due") and v["due"] < TODAY and v["status"] != "done")
    assert sorted(rep["overdue"]["ids"]) == overdue
    # accounting mirrors buchhaltung's own open/aging numbers
    buch = run(BUCH, "open", d, TODAY).stdout
    open_line = [ln for ln in buch.splitlines() if ln.startswith("open items:")][0]
    assert rep["accounting"]["open_items"] == int(re.search(r"open items: (\d+)", open_line).group(1))
    assert rep["accounting"]["open_sum"] == float(re.search(r"sum: ([\d.]+)", open_line).group(1))
    aging = run(BUCH, "aging", d, TODAY).stdout
    for b in ("current", "1-14", "15-30", "31+"):
        m = re.search(r"aging %s\s+(\d+) items\s+([\d.]+)" % re.escape(b), aging)
        assert rep["accounting"]["aging"][b]["items"] == int(m.group(1))
        assert rep["accounting"]["aging"][b]["sum"] == float(m.group(2))
    # pipeline: open value counts lead+quote only, won is reported separately
    leads = json.loads((Path(d) / "leads.json").read_text(encoding="utf-8"))["leads"]
    assert rep["pipeline"]["leads"] == len(leads)
    assert rep["pipeline"]["stages"]["won"]["value"] == 2000.0
    open_value = sum(float(l["value"]) for l in leads.values() if l["stage"] in ("lead", "quote"))
    assert rep["pipeline"]["open_value"] == round(open_value, 2)
    # leave: one pending, one (approved) on leave today
    assert rep["leave"]["pending_ids"] == ["URLAUB-lea-2027-01-10"]
    assert rep["leave"]["on_leave_today"] == ["URLAUB-max-2026-12-20"]
    assert rep["leave"]["employees"] == 2
    assert rep["audit"]["chain_ok"] is True and rep["audit"]["events"] > 0


def test_report_text_and_exit_code(tmp_path: Path) -> None:
    d = ws(tmp_path)
    r = run(CLI, "report", d, TODAY)
    assert r.returncode == 0
    assert r.stdout.splitlines()[0].startswith("COMPANY REPORT " + TODAY)
    assert re.search(r"approvals\s+pending: \d+", r.stdout)
    assert re.search(r"pipeline\s+leads: 2, open value: ", r.stdout)
    assert r.stdout.strip().splitlines()[-1].endswith("chain OK")


def test_report_is_read_only(tmp_path: Path) -> None:
    d = ws(tmp_path)
    root = Path(d)
    before = {p.name: (p.read_bytes(), p.stat().st_mtime_ns) for p in root.iterdir() if p.is_file()}
    assert run(CLI, "report", d, TODAY, "--json").returncode == 0
    assert run(CLI, "report", d, TODAY).returncode == 0
    after = {p.name: (p.read_bytes(), p.stat().st_mtime_ns) for p in root.iterdir() if p.is_file()}
    assert before == after


def test_broken_chain_is_reported_and_fails(tmp_path: Path) -> None:
    d = ws(tmp_path)
    ap = Path(d) / "audit.jsonl"
    lines = ap.read_text(encoding="utf-8").splitlines()
    lines[0] = lines[0].replace("init", "inix", 1)
    ap.write_text("\n".join(lines) + "\n", encoding="utf-8")
    rep = json.loads(run(CLI, "report", d, TODAY, "--json").stdout)
    assert rep["audit"]["chain_ok"] is False
    r = run(CLI, "report", d, TODAY)
    assert r.returncode == 1
    assert "chain BROKEN" in r.stdout


def test_report_on_empty_workspace(tmp_path: Path) -> None:
    d = str(tmp_path / "leer")
    assert run(CLI, "init", d).returncode == 0
    rep = json.loads(run(CLI, "report", d, TODAY, "--json").stdout)
    assert rep["approvals"]["pending"] == 0
    assert rep["accounting"]["open_items"] == 0
    assert rep["pipeline"]["leads"] == 0
    assert rep["leave"]["employees"] == 0
    assert run(CLI, "report", d, TODAY).returncode == 0


@pytest.mark.parametrize("bad", ["--json", "2026-13-40"])
def test_bad_input_does_not_crash(tmp_path: Path, bad: str) -> None:
    d = str(tmp_path / "leer")
    assert run(CLI, "init", d).returncode == 0
    r = run(CLI, "report", d, bad)
    assert r.returncode in (0, 1, 2)
    assert "Traceback" not in r.stderr
