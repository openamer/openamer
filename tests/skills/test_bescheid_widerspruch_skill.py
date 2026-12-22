"""Tests for the bescheid-widerspruch skill (deadline law + letter draft)."""
from __future__ import annotations

import datetime as dt
import importlib.util
import re
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "bescheid-widerspruch"
SCRIPTS = SKILL_DIR / "scripts"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")


def load(name):
    spec = importlib.util.spec_from_file_location(name, SCRIPTS / (name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture(scope="module")
def frist():
    return load("bescheid_frist")


@pytest.fixture(scope="module")
def text() -> str:
    return (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")


def test_frontmatter_and_sections(text: str) -> None:
    m = re.search(r"^---\n(.*?)\n---", text, re.DOTALL)
    fm = yaml.safe_load(m.group(1))
    assert fm["name"] == "bescheid-widerspruch"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_month_end_rolls_to_last_day(frist) -> None:
    assert frist.add_month(dt.date(2026, 1, 31)) == dt.date(2026, 2, 28)
    assert frist.add_month(dt.date(2028, 1, 31)) == dt.date(2028, 2, 29)
    assert frist.add_month(dt.date(2026, 12, 22)) == dt.date(2027, 1, 22)


def test_saturday_deadline_shifts_to_monday(frist) -> None:
    # 31 Jan 2026 -> 28 Feb 2026 (Saturday) -> Monday 2 Mar 2026
    assert frist.deadline(dt.date(2026, 1, 31), "monat") == dt.date(2026, 3, 2)


def test_christmas_holiday_chain(frist) -> None:
    # 26 Nov 2026 -> 26 Dec 2026 (Saturday) -> 28 Dec (Monday) stays
    assert frist.deadline(dt.date(2026, 11, 26), "monat") == dt.date(2026, 12, 28)


def test_two_week_bussgeld(frist) -> None:
    assert frist.deadline(dt.date(2026, 5, 13), "woche") == dt.date(2026, 5, 27)


def test_easter_is_computed(frist) -> None:
    assert frist.easter(2026) == dt.date(2026, 4, 5)
    assert frist.easter(2027) == dt.date(2027, 3, 28)
    assert dt.date(2026, 4, 3) in frist.holidays(2026)   # Karfreitag


def test_state_holiday_only_in_its_state(frist) -> None:
    assert dt.date(2026, 1, 6) in frist.holidays(2026, "by")
    assert dt.date(2026, 1, 6) not in frist.holidays(2026, "nw")


def test_cli_runs_without_args_and_exits_2() -> None:
    r = subprocess.run([sys.executable, str(SCRIPTS / "bescheid_frist.py")],
                       capture_output=True, text=True)
    assert r.returncode == 2 and "Usage" in r.stdout


def test_letter_carries_aktenzeichen_and_deadline(tmp_path: Path) -> None:
    out = tmp_path / "entwurf.md"
    r = subprocess.run([sys.executable, str(SCRIPTS / "widerspruch_entwurf.py"),
                        str(SCRIPTS / "sample_notice.json"), str(out)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    assert r.returncode == 0, r.stderr
    letter = out.read_text(encoding="utf-8")
    assert "12/34-5678/2026" in letter
    assert "Widerspruch" in letter
    assert "05.01.2027" in letter          # 2026-12-05 + 1 month
    assert "Akteneinsicht" in letter and "S 29 VwVfG" in letter
