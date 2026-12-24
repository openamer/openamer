"""Tests for the secretariat pack: mail triage -> gated tasks -> calendar."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / "skills" / "productivity" / "secretariat"
CLI = SKILL_DIR / "scripts" / "secretariat.py"
SPINE = ROOT / "skills" / "productivity" / "company-os" / "scripts" / "company.py"
SECTIONS = ("overview", "when to use", "setup", "installation", "usage",
            "verification", "pitfalls", "troubleshooting")

MAILS = {
    "a1.eml": ("Rechnung 2026-118", "Anbei die Rechnung ueber 4.800,00 EUR, zahlbar bis 30.12.2026. IBAN DE00."),
    "b2.eml": ("Termin Besprechung", "Wann passt ein Meeting? Vorschlag 2026-12-23."),
    "c3.eml": ("Newsletter Dezember", "Unsubscribe hier. Angebote des Monats."),
    "d4.eml": ("Anfrage Unterlagen", "Bitte senden Sie uns die Unterlagen zu."),
}


def run(cli, *args):
    return subprocess.run([sys.executable, str(cli), *args],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def ws(tmp_path: Path):
    comp = str(tmp_path / "firma")
    inbox = tmp_path / "inbox"
    inbox.mkdir()
    assert run(SPINE, "init", comp).returncode == 0
    assert run(SPINE, "role", comp, "buchhaltung", "500").returncode == 0
    assert run(SPINE, "role", comp, "chef", "0").returncode == 0
    for fn, (subj, body) in MAILS.items():
        (inbox / fn).write_text(
            "From: kunde@example.com\nSubject: %s\n\n%s\n" % (subj, body), encoding="utf-8")
    return comp, str(inbox)


def test_frontmatter_and_sections() -> None:
    text = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = yaml.safe_load(re.search(r"^---\n(.*?)\n---", text, re.DOTALL).group(1))
    assert fm["name"] == "secretariat"
    assert len(fm["description"]) <= 60
    for sec in SECTIONS:
        assert re.search(r"^##\s+" + re.escape(sec), text, re.MULTILINE), sec


def test_triage_classifies_and_gates(tmp_path: Path) -> None:
    comp, inbox = ws(tmp_path)
    r = run(CLI, "triage", comp, inbox, "buchhaltung")
    assert r.returncode == 0, r.stderr
    rows = {m["file"]: m for m in json.loads((Path(inbox) / "triage.json").read_text(encoding="utf-8"))["mails"]}
    assert rows["a1.eml"]["category"] == "invoice"
    assert rows["a1.eml"]["amount"] == 4800.0
    assert rows["a1.eml"]["status"] == "pending_approval"
    assert rows["b2.eml"]["category"] == "appointment" and rows["b2.eml"]["wish_date"] == "2026-12-23"
    assert rows["c3.eml"]["category"] == "newsletter" and not rows["c3.eml"]["task"]
    assert rows["d4.eml"]["category"] == "request" and not rows["d4.eml"]["task"]
    tasks = json.loads((Path(comp) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["MAIL-a1"]["status"] == "pending_approval"
    assert "chain OK" in run(SPINE, "audit", comp).stdout


def test_slots_skip_booked_and_booking_refuses_overlap(tmp_path: Path) -> None:
    comp, _ = ws(tmp_path)
    assert "10:00-10:30" in run(CLI, "slots", comp, "2026-12-23", "30").stdout
    assert run(CLI, "book", comp, "2026-12-23", "10:00", "30", "Besprechung Kunde").returncode == 0
    assert "10:00-10:30" not in run(CLI, "slots", comp, "2026-12-23", "30").stdout
    r = run(CLI, "book", comp, "2026-12-23", "10:15", "30", "Kollision")
    assert r.returncode == 4 and "slot busy" in r.stdout


def test_ics_and_audit_after_writes(tmp_path: Path) -> None:
    comp, inbox = ws(tmp_path)
    run(CLI, "triage", comp, inbox, "buchhaltung")
    run(CLI, "book", comp, "2026-12-23", "10:00", "30", "Besprechung Kunde")
    out = Path(comp) / "kalender.ics"
    assert run(CLI, "ics", comp, str(out)).returncode == 0
    ics = out.read_text(encoding="utf-8")
    assert ics.count("BEGIN:VEVENT") == 1 and "DTSTART:20261223T100000" in ics
    r = run(SPINE, "audit", comp)
    assert r.returncode == 0 and "chain OK" in r.stdout


def test_unknown_role_and_usage(tmp_path: Path) -> None:
    comp, inbox = ws(tmp_path)
    assert run(CLI, "triage", comp, inbox, "praktikant").returncode == 2
    r = subprocess.run([sys.executable, str(CLI)], capture_output=True, text=True)
    assert r.returncode == 2 and "secretariat" in r.stdout


def test_draft_is_gated_and_never_auto_sent(tmp_path: Path) -> None:
    comp, inbox = ws(tmp_path)
    run(CLI, "triage", comp, inbox, "buchhaltung")
    r = run(CLI, "draft", comp, inbox, "a1.eml", "chef")
    assert r.returncode == 0 and "MAIL-a1-REPLY pending_approval" in r.stdout
    draft = (Path(comp) / "drafts" / "a1.txt").read_text(encoding="utf-8")
    assert "2026-12-30" in draft and "Rechnung 2026-118" in draft
    assert run(SPINE, "approve", comp, "MAIL-a1-REPLY", "chef").returncode == 3
    assert run(SPINE, "approve", comp, "MAIL-a1-REPLY", "buchhaltung").returncode == 0
    assert run(CLI, "draft", comp, inbox, "c3.eml", "chef").stdout.startswith("no reply drafted")


def test_invoice_due_date_is_tracked(tmp_path: Path) -> None:
    comp, inbox = ws(tmp_path)
    run(CLI, "triage", comp, inbox, "buchhaltung")
    tasks = json.loads((Path(comp) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["MAIL-a1"]["due"] == "2026-12-30"
    r = run(SPINE, "list", comp, "2026-12-31")
    assert "OVERDUE" in r.stdout and "tasks: 1, pending: 1" in r.stdout
    assert "chain OK" in run(SPINE, "audit", comp).stdout


def test_import_imap_refuses_without_credentials(tmp_path: Path, monkeypatch) -> None:
    comp, _ = ws(tmp_path)
    for k in ("IMAP_HOST", "IMAP_USER", "IMAP_PASS"):
        monkeypatch.delenv(k, raising=False)
    r = run(CLI, "import-imap", comp, "INBOX", str(tmp_path / "dl"))
    assert r.returncode == 2 and "no IMAP credentials" in r.stdout
    assert not (tmp_path / "dl").exists()


def test_import_imap_writes_eml_with_fake_server(tmp_path: Path, monkeypatch) -> None:
    import importlib.util
    import types

    comp, inbox = ws(tmp_path)
    raw = b"From: kunde@example.com\nSubject: Rechnung 9\n\nRechnung ueber 90,00 EUR, zahlbar bis 2027-01-15.\n"
    calls = {}

    class FakeBox:
        def __init__(self, host):
            calls["host"] = host

        def login(self, u, p):
            calls["login"] = (u, p)

        def select(self, folder, readonly=False):
            calls["folder"] = (folder, readonly)

        def search(self, charset, crit):
            return "OK", [b"1 2"]

        def fetch(self, i, spec):
            return "OK", [(b"1 (RFC822)", raw)]

        def logout(self):
            calls["logout"] = True

    fake = types.SimpleNamespace(IMAP4_SSL=FakeBox)
    monkeypatch.setitem(sys.modules, "imaplib", fake)
    monkeypatch.setenv("IMAP_HOST", "imap.example.com")
    monkeypatch.setenv("IMAP_USER", "u")
    monkeypatch.setenv("IMAP_PASS", "p")
    spec = importlib.util.spec_from_file_location("secretariat_mod", CLI)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    out = tmp_path / "dl"
    assert mod.cmd_import_imap(comp, "INBOX", str(out), "10") == 0
    assert sorted(p.name for p in out.iterdir()) == ["imap-1.eml", "imap-2.eml"]
    assert calls["host"] == "imap.example.com" and calls["folder"] == ("INBOX", True)
    assert calls["logout"] is True
    # the downloaded mails are triageable
    assert run(CLI, "triage", comp, str(out), "buchhaltung").returncode == 0
    assert run(CLI, "draft", comp, str(out), "imap-1.eml", "chef").returncode == 0
    assert "chain OK" in run(SPINE, "audit", comp).stdout


def test_retriage_never_reopens_a_gate(tmp_path: Path) -> None:
    """A second triage run must not reset an approval or a closed task."""
    comp, inbox = ws(tmp_path)
    assert run(CLI, "triage", comp, inbox, "buchhaltung").returncode == 0
    assert run(SPINE, "approve", comp, "MAIL-a1", "chef").returncode == 0
    assert run(CLI, "triage", comp, inbox, "buchhaltung").returncode == 0
    tasks = json.loads((Path(comp) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["MAIL-a1"]["status"] == "approved"
    assert tasks["MAIL-a1"]["approved_by"] == "chef"
    assert run(SPINE, "done", comp, "MAIL-a1", "--by", "chef").returncode == 0
    assert run(CLI, "triage", comp, inbox, "buchhaltung").returncode == 0
    tasks = json.loads((Path(comp) / "tasks.json").read_text(encoding="utf-8"))["tasks"]
    assert tasks["MAIL-a1"]["status"] == "done"
    assert run(SPINE, "audit", comp).returncode == 0
