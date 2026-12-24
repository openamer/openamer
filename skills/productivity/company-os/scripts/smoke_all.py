#!/usr/bin/env python3
"""smoke_all: drive the whole Company-OS - spine plus all five department packs.

    python smoke_all.py [workdir]

Creates a throwaway workspace, runs every documented command once and asserts the
observable behaviour: spend gate, four-eyes rule, approval and rejection state
machine, closing a task with `done`, dunning levels, aging buckets, pipeline,
leave, the daily report and the tamper-evident audit chain. One PASS/FAIL line per
check, exit 0 only if every check passed. stdlib only, no network, no arguments
needed - this is the "is Company-OS complete and working" test.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SK = os.path.dirname(os.path.dirname(HERE))  # .../skills/productivity
DEFAULT_DIR = os.path.join(tempfile.gettempdir(), "company-os-smoke")
DIR = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DIR
results = []


def run(script, *args, expect=0):
    cmd = [sys.executable, os.path.join(SK, script)] + [str(a) for a in args]
    p = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    return p.returncode, (p.stdout or "") + (p.stderr or "")


def check(name, cond, detail=""):
    results.append((name, bool(cond), detail.strip()[:300]))
    print(("PASS  " if cond else "FAIL  ") + name + (("  | " + detail.strip()[:300]) if detail.strip() else ""))


def main():
    if os.path.isdir(DIR):
        shutil.rmtree(DIR)
    C = "company-os/scripts/company.py"
    BH = "buchhaltung/scripts/buchhaltung.py"
    rc, out = run(C, "init", DIR)
    check("init workspace", rc == 0 and os.path.isfile(os.path.join(DIR, "company.json")), out)

    for role, limit in (("chef", 0), ("buchhaltung", 500), ("sekretariat", 0), ("personal", 0), ("vertrieb", 0)):
        rc, out = run(C, "role", DIR, role, limit)
        check("role %s limit=%s" % (role, limit), rc == 0, out)

    # --- Pack 3 accounting: invoice above the role limit must need approval
    rc, out = run(C, "task", DIR, "R1", "buchhaltung", "4800", "Rechnung Kunde X", "--due", "2026-11-20")
    tasks = json.load(open(os.path.join(DIR, "tasks.json"), encoding="utf-8"))["tasks"]
    check("invoice > limit -> pending_approval", tasks["R1"]["status"] == "pending_approval", out)

    rc, out = run(C, "task", DIR, "R2", "buchhaltung", "180", "Kleinbetrag", "--due", "2026-12-10")
    tasks = json.load(open(os.path.join(DIR, "tasks.json"), encoding="utf-8"))["tasks"]
    check("invoice <= limit -> approved (no gate)", tasks["R2"]["status"] == "approved", out)

    rc, out = run(C, "approve", DIR, "R1", "buchhaltung")
    check("four-eyes: owner role cannot approve (rc=3)", rc == 3 and "REFUSED" in out, out)
    rc, out = run(C, "approve", DIR, "R1", "chef")
    tasks = json.load(open(os.path.join(DIR, "tasks.json"), encoding="utf-8"))["tasks"]
    check("chef approves -> approved", rc == 0 and tasks["R1"]["status"] == "approved", out)

    # --- aging buckets against a fixed "today"
    rc, out = run("buchhaltung/scripts/buchhaltung.py", "aging", DIR, "2026-12-24")
    check("aging buckets 31+ / 1-14", rc == 0 and "aging 31+" in out and "aging 1-14" in out, out)

    rc, out = run("buchhaltung/scripts/buchhaltung.py", "open", DIR, "2026-12-24")
    check("open items list + sum", rc == 0 and "open items: 2" in out and "4980.00" in out, out)

    # --- dunning level chain
    rc, out = run("buchhaltung/scripts/buchhaltung.py", "dunning", DIR, "R1", "2", "2026-12-24")
    check("dunning L2 blocked without L1 (rc=6)", rc == 6, out)
    rc, out = run("buchhaltung/scripts/buchhaltung.py", "dunning", DIR, "R1", "1", "2026-12-24")
    check("dunning L1 -> MAHN-R1-L1", rc == 0 and os.path.isfile(os.path.join(DIR, "dunning", "MAHN-R1-L1.txt")), out)
    rc, out = run("buchhaltung/scripts/buchhaltung.py", "dunning", DIR, "R1", "2", "2026-12-24")
    check("dunning L2 -> MAHN-R1-L2", rc == 0 and os.path.isfile(os.path.join(DIR, "dunning", "MAHN-R1-L2.txt")), out)
    rc, out = run("buchhaltung/scripts/buchhaltung.py", "dunning", DIR, "R1", "1", "2026-12-24")
    check("dunning L1 twice refused (rc=5)", rc == 5, out)
    tasks = json.load(open(os.path.join(DIR, "tasks.json"), encoding="utf-8"))["tasks"]
    check("MAHN tasks forced pending_approval",
          tasks["MAHN-R1-L1"]["status"] == "pending_approval" and tasks["MAHN-R1-L2"]["status"] == "pending_approval",
          json.dumps({k: v["status"] for k, v in tasks.items()}))

    # --- Pack 1 secretariat: triage real .eml files
    mail = os.path.join(DIR, "_mail")
    os.makedirs(mail, exist_ok=True)
    mails = {
        "m1.eml": "From: kunde@example.com\nTo: office@firma.de\nSubject: Rechnung 2026-77\nDate: Mon, 22 Dec 2026 09:00:00 +0100\n\nBitte Rechnung ueber 1200 EUR bis 2026-12-30 begleichen.\n",
        "m2.eml": "From: bewerber@example.com\nTo: office@firma.de\nSubject: Bewerbung als Entwickler\nDate: Mon, 22 Dec 2026 10:00:00 +0100\n\nMeine Bewerbung liegt bei.\n",
        "m3.eml": "From: partner@example.com\nTo: office@firma.de\nSubject: Termin naechste Woche\nDate: Mon, 22 Dec 2026 11:00:00 +0100\n\nKoennen wir uns Dienstag treffen?\n",
    }
    for n, body in mails.items():
        open(os.path.join(mail, n), "w", encoding="utf-8", newline="\n").write(body)
    S = "secretariat/scripts/secretariat.py"
    rc, out = run(S, "triage", DIR, mail, "sekretariat")
    check("triage 3 mails -> gated tasks", rc == 0 and "3" in out, out)
    rc, out = run(S, "slots", DIR, "2026-12-29", "60")
    check("slots lists a window", rc == 0 and "09:00" in out, out)
    rc, out = run(S, "book", DIR, "2026-12-29", "09:00", "60", "Kundentermin")
    check("book slot", rc == 0, out)
    ics = os.path.join(DIR, "cal.ics")
    rc, out = run(S, "ics", DIR, ics)
    check("ics export", rc == 0 and os.path.isfile(ics) and "BEGIN:VCALENDAR" in open(ics, encoding="utf-8").read(), out)
    rc, out = run(S, "draft", DIR, mail, "m1.eml", "sekretariat")
    check("reply draft gated", rc == 0 and "pending_approval" in out, out)
    run(C, "approve", DIR, "MAIL-m1-REPLY", "chef")
    rc, out = run(S, "triage", DIR, mail, "sekretariat")
    tasks = json.load(open(os.path.join(DIR, "tasks.json"), encoding="utf-8"))["tasks"]
    check("re-triage keeps the approval",
          tasks["MAIL-m1-REPLY"]["status"] == "approved" and tasks["MAIL-m1"]["status"] == "approved", out)

    # --- Pack 4 personal
    P = "personal/scripts/personal.py"
    rc, out = run(P, "hire", DIR, "Anna Muster", "buchhaltung")
    check("hire employee", rc == 0, out)
    rc, out = run(P, "roster", DIR)
    check("roster lists employee", rc == 0 and "Anna Muster" in out, out)
    rc, out = run(P, "leave", DIR, "Anna Muster", "2026-12-24", "2026-12-31", "2026-12-24")
    check("leave request gated", rc == 0 and ("pending_approval" in out or "approval" in out), out)

    # --- Pack 5 vertrieb: discount gate
    V = "vertrieb/scripts/vertrieb.py"
    rc, out = run(V, "lead", DIR, "L1", "Grosskunde AG", "25000")
    check("lead created", rc == 0, out)
    rc, out = run(V, "quote", DIR, "L1", "20", "vertrieb")
    check("quote 20% discount gated (no self-approve)", "REFUSED" in out or "pending_approval" in out or rc != 0, out)
    rc, out = run(V, "stage", DIR, "L1", "quote")
    check("stage update", rc == 0, out)
    rc, out = run(V, "pipeline", DIR)
    check("pipeline shows lead", rc == 0 and "Grosskunde" in out, out)

    # --- spine views
    rc, out = run(C, "list", DIR, "2026-12-24")
    check("list marks OVERDUE", rc == 0 and "OVERDUE" in out, out)
    rc, out = run(C, "report", DIR, "2026-12-24")
    check("report mentions every pack",
          rc == 0 and "COMPANY REPORT" in out and "approvals" in out and "pending:" in out and "open items" in out and "pipeline" in out
          and "leave" in out and "employees:" in out, out)
    rc, outj = run(C, "report", DIR, "2026-12-24", "--json")
    ok = False
    try:
        j = json.loads(outj)
        ok = isinstance(j, dict) and len(j) > 0
    except Exception:
        pass
    check("report --json parses", rc == 0 and ok, outj[:200])
    # --- close the loop: paid -> done leaves the open items; reject closes the gate
    def _total(txt):
        return sum(float(m) for m in re.findall(r"aging \S+\s+\d+ items\s+([\d.]+)", txt))

    rc, before = run(BH, "aging", DIR, "2026-12-24")
    rc, out = run(C, "done", DIR, "R1", "--by", "buchhaltung", "--ref", "Kontoauszug 12/2026")
    check("done closes a paid invoice", rc == 0 and "done on" in out, out)
    rc, after = run(BH, "aging", DIR, "2026-12-24")
    check("closed invoice leaves aging", _total(after) < _total(before),
          "%.2f -> %.2f" % (_total(before), _total(after)))
    rc, out = run(C, "done", DIR, "R1")
    check("done twice refused (rc=4)", rc == 4, out)
    rc, out = run(BH, "dunning", DIR, "R1", "1", "2026-12-24")
    check("closed invoice cannot be dunned (rc=7)", rc == 7, out)
    rc, out = run(C, "reject", DIR, "ANGEBOT-L1", "vertrieb", "--reason", "x")
    check("reject refuses the owning role (rc=3)", rc == 3 and "four-eyes" in out, out)
    rc, out = run(C, "reject", DIR, "ANGEBOT-L1", "chef", "--reason", "Rabatt zu hoch")
    check("reject closes the gate", rc == 0 and "rejected by chef" in out, out)

    rc, out = run(C, "audit", DIR)
    check("audit chain OK", rc == 0 and "chain OK" in out, out)

    # --- tamper detection
    led = os.path.join(DIR, "audit.jsonl")
    lines = open(led, encoding="utf-8").read().splitlines()
    rec = json.loads(lines[1])
    rec["payload"]["tampered"] = True
    lines[1] = json.dumps(rec, sort_keys=True)
    open(led, "w", encoding="utf-8", newline="\n").write("\n".join(lines) + "\n")
    rc, out = run(C, "audit", DIR)
    check("tamper -> chain BROKEN, rc=1", rc == 1 and "BROKEN" in out, out)

    npass = sum(1 for _, ok_, _ in results if ok_)
    print("\n%d/%d checks passed" % (npass, len(results)))
    return 0 if npass == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
