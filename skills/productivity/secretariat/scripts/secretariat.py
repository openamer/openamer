#!/usr/bin/env python3
"""secretariat: inbox triage -> approval-gated tasks -> calendar slots.

Sits on the company-os spine: roles, spend limits, four-eyes gate, hash-chained audit.
stdlib only, no network.
"""
import contextlib
import importlib.util
import io
import json
import os
import re
import sys
from datetime import datetime, timedelta
from email import policy
from email.parser import BytesParser

HERE = os.path.dirname(os.path.abspath(__file__))
SPINE = os.path.normpath(os.path.join(HERE, "..", "..", "company-os", "scripts", "company.py"))

CATEGORY_PATTERNS = (
    ("invoice", re.compile(r"rechnung|invoice|zahlbar|zahlungsziel|iban", re.I)),
    ("appointment", re.compile(r"termin|besprechung|meeting|wann passt|einladung|rueckruf|r\u00fcckruf", re.I)),
    ("newsletter", re.compile(r"newsletter|abmelden|unsubscribe", re.I)),
)
AMOUNT_RE = re.compile(r"(?:EUR|\u20ac)\s*([0-9][0-9.]*(?:,[0-9]{2})?)|([0-9][0-9.]*(?:,[0-9]{2})?)\s*(?:EUR|\u20ac)")
DATE_DE = re.compile(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b")
DATE_ISO = re.compile(r"\b(\d{4})-(\d{2})-(\d{2})\b")
DAY_START, DAY_END, GRID = 9 * 60, 17 * 60, 30


def spine():
    spec = importlib.util.spec_from_file_location("company_spine", SPINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def parse_amount(text):
    m = AMOUNT_RE.search(text)
    if not m:
        return 0.0
    raw = m.group(1) or m.group(2)
    return float(raw.replace(".", "").replace(",", "."))


def parse_wish_date(text):
    m = DATE_ISO.search(text)
    if m:
        return "%s-%s-%s" % m.groups()
    m = DATE_DE.search(text)
    if m:
        d, mo, y = m.groups()
        return "%s-%02d-%02d" % (y, int(mo), int(d))
    return ""


DUE_RE = re.compile(r"(?:zahlbar bis|f\u00e4llig am|faellig am|due(?: by| date)?)\s*([0-9]{1,2}\.[0-9]{1,2}\.[0-9]{4}|[0-9]{4}-[0-9]{2}-[0-9]{2})", re.I)


def parse_due(text):
    m = DUE_RE.search(text)
    return parse_wish_date(m.group(1)) if m else ""


TEMPLATES = {
    "invoice": "Betreff: Re: {subject}\n\nSehr geehrte Damen und Herren,\n\nvielen Dank f\u00fcr Ihre Rechnung. Wir pr\u00fcfen sie und \u00fcberweisen den Betrag bis {due}.\nAz.: {tid}\n",
    "appointment": "Betreff: Re: {subject}\n\nSehr geehrte Damen und Herren,\n\nvielen Dank f\u00fcr Ihre Terminanfrage. Der vorgeschlagene Termin {wish} ist vorgemerkt; das Zeitfenster best\u00e4tigen wir Ihnen gesondert.\nAz.: {tid}\n",
    "request": "Betreff: Re: {subject}\n\nSehr geehrte Damen und Herren,\n\nvielen Dank f\u00fcr Ihre Anfrage. Wir k\u00fcmmern uns und melden uns zeitnah.\nAz.: {tid}\n",
}


def classify(text):
    for name, rx in CATEGORY_PATTERNS:
        if rx.search(text):
            return name
    return "request"


def read_mail(path):
    with open(path, "rb") as fh:
        msg = BytesParser(policy=policy.default).parse(fh)
    part = msg.get_body(preferencelist=("plain",))
    body = part.get_content() if part else ""
    return {"from": str(msg.get("From", "")), "subject": str(msg.get("Subject", "")), "body": body}


def cmd_triage(company, maildir, role="buchhaltung"):
    sp = spine()
    co = sp._load(os.path.join(company, "company.json"), {"roles": {}})
    if role not in co["roles"]:
        print("unknown role " + role)
        return 2
    ts = sp._load(os.path.join(company, "tasks.json"), {"tasks": {}})["tasks"]
    rows = []
    for fn in sorted(os.listdir(maildir)):
        if not fn.lower().endswith(".eml"):
            continue
        m = read_mail(os.path.join(maildir, fn))
        text = m["subject"] + "\n" + m["body"]
        cat = classify(text)
        amount = parse_amount(text) if cat == "invoice" else 0.0
        wish = parse_wish_date(text) if cat == "appointment" else ""
        row = {"file": fn, "category": cat, "amount": amount, "wish_date": wish,
               "from": m["from"], "subject": m["subject"], "task": "", "status": ""}
        if cat == "invoice" and amount > 0:
            tid = "MAIL-" + os.path.splitext(fn)[0]
            row["task"] = tid
            if tid in ts:
                row["status"] = ts[tid]["status"]      # re-triage never re-opens a gate
            else:
                buf = io.StringIO()
                with contextlib.redirect_stdout(buf):
                    sp.cmd_task(company, tid, role, str(amount), "Rechnung " + fn, parse_due(text))
                row["status"] = buf.getvalue().split()[-1]
                ts[tid] = {"status": row["status"]}
        rows.append(row)
        print("%-14s %-11s %9.2f %-16s %s" % (fn, cat, amount, row["status"] or wish, m["subject"]))
    sp._save(os.path.join(maildir, "triage.json"), {"mails": rows})
    sp.audit_append(company, "triage", {"maildir": os.path.basename(maildir.rstrip("\\/")), "mails": len(rows)})
    print("triage: %d mails, %d tasks" % (len(rows), sum(1 for r in rows if r["task"])))
    return 0


def _cal_path(company):
    return os.path.join(company, "calendar.json")


def _busy(sp, company, day):
    ev = sp._load(_cal_path(company), {"events": []})["events"]
    out = []
    for e in ev:
        s = datetime.fromisoformat(e["start"])
        if s.strftime("%Y-%m-%d") != day:
            continue
        a = s.hour * 60 + s.minute
        out.append((a, a + int(e["minutes"])))
    return out


def _h(hhmm):
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)


def cmd_slots(company, day, minutes):
    sp = spine()
    minutes = int(minutes)
    busy = _busy(sp, company, day)
    free, cur = [], DAY_START
    while cur + minutes <= DAY_END:
        if all(cur + minutes <= a or cur >= b for a, b in busy):
            free.append("%02d:%02d" % (cur // 60, cur % 60))
        cur += GRID
    if not free:
        print("no free slot for %d min on %s" % (minutes, day))
        return 1
    print(" ".join("%s-%02d:%02d" % (s, (_h(s) + minutes) // 60, (_h(s) + minutes) % 60) for s in free))
    return 0


def cmd_book(company, day, hhmm, minutes, title):
    sp = spine()
    minutes = int(minutes)
    start = datetime.fromisoformat(day + "T" + hhmm)
    end = start + timedelta(minutes=minutes)
    cal = sp._load(_cal_path(company), {"events": []})
    for e in cal["events"]:
        s = datetime.fromisoformat(e["start"])
        e_end = s + timedelta(minutes=int(e["minutes"]))
        if start < e_end and s < end:
            print("slot busy: %s (%s, %d min)" % (e["title"], e["start"], e["minutes"]))
            return 4
    cal["events"].append({"start": start.isoformat(timespec="minutes"), "minutes": minutes, "title": title})
    cal["events"].sort(key=lambda e: e["start"])
    sp._save(_cal_path(company), cal)
    sp.audit_append(company, "book", {"start": start.isoformat(timespec="minutes"), "minutes": minutes, "title": title})
    print("booked %s %s +%dmin %s" % (day, hhmm, minutes, title))
    return 0


def cmd_ics(company, out):
    sp = spine()
    cal = sp._load(_cal_path(company), {"events": []})
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OpenAmer//secretariat//EN"]
    for e in cal["events"]:
        s = datetime.fromisoformat(e["start"])
        en = s + timedelta(minutes=int(e["minutes"]))
        lines += ["BEGIN:VEVENT", "DTSTART:" + s.strftime("%Y%m%dT%H%M%S"),
                  "DTEND:" + en.strftime("%Y%m%dT%H%M%S"), "SUMMARY:" + e["title"], "END:VEVENT"]
    lines.append("END:VCALENDAR")
    with open(out, "w", encoding="utf-8", newline="\r\n") as fh:
        fh.write("\n".join(lines) + "\n")
    print("ics: %d events -> %s" % (len(cal["events"]), out))
    return 0


def cmd_draft(company, maildir, filename, author="chef"):
    sp = spine()
    co = sp._load(os.path.join(company, "company.json"), {"roles": {}})
    if author not in co["roles"]:
        print("unknown role " + author)
        return 2
    path = os.path.join(maildir, filename)
    if not os.path.exists(path):
        print("unknown mail " + filename)
        return 2
    m = read_mail(path)
    text = m["subject"] + "\n" + m["body"]
    cat = classify(text)
    if cat == "newsletter":
        print("no reply drafted for newsletter: " + filename)
        return 0
    stem = os.path.splitext(filename)[0]
    tid = "MAIL-%s-REPLY" % stem
    body = TEMPLATES[cat].format(subject=m["subject"], due=parse_due(text) or "Kurzfrist",
                                 wish=parse_wish_date(text) or "Ihres Vorschlags", tid=tid)
    drafts = os.path.join(company, "drafts")
    os.makedirs(drafts, exist_ok=True)
    out = os.path.join(drafts, stem + ".txt")
    with open(out, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(body)
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        sp.cmd_task(company, tid, author, "0", "Antwort an " + m["from"], "", True)
    sp.audit_append(company, "draft", {"id": tid, "file": stem + ".txt", "category": cat})
    print("draft %s -> %s %s" % (out, tid, buf.getvalue().split()[-1]))
    return 0


def cmd_import_imap(company, folder, outdir, limit="50"):
    host = os.environ.get("IMAP_HOST")
    user = os.environ.get("IMAP_USER")
    password = os.environ.get("IMAP_PASS")
    if not (host and user and password):
        print("no IMAP credentials: set IMAP_HOST, IMAP_USER, IMAP_PASS (nothing was contacted)")
        return 2
    import imaplib
    os.makedirs(outdir, exist_ok=True)
    box = imaplib.IMAP4_SSL(host)
    box.login(user, password)
    box.select(folder, readonly=True)
    _typ, data = box.search(None, "ALL")
    ids = data[0].split()[-int(limit):]
    n = 0
    for i in ids:
        _typ, msg = box.fetch(i, "(RFC822)")
        raw = msg[0][1]
        with open(os.path.join(outdir, "imap-%s.eml" % i.decode()), "wb") as fh:
            fh.write(raw)
        n += 1
    box.logout()
    spine().audit_append(company, "imap_import", {"folder": folder, "mails": n})
    print("imported %d mails -> %s" % (n, outdir))
    return 0


USAGE = __doc__ + """
  triage <company> <maildir> [role]        classify *.eml, create gated tasks
  slots <company> <YYYY-MM-DD> <minutes>   free slots 09:00-17:00
  book <company> <YYYY-MM-DD> <HH:MM> <minutes> <title>
  ics <company> <out.ics>                  export the calendar
  draft <company> <maildir> <file.eml> [role]  reply draft as an approval-gated task
  import-imap <company> <folder> <outdir> [limit]  fetch *.eml via IMAP_HOST/IMAP_USER/IMAP_PASS
"""


def main(argv):
    if len(argv) < 3:
        print(USAGE)
        return 2
    cmd, company = argv[1], argv[2]
    if cmd == "triage":
        if len(argv) < 4:
            print(USAGE)
            return 2
        return cmd_triage(company, argv[3], argv[4] if len(argv) > 4 else "buchhaltung")
    if cmd == "slots":
        return cmd_slots(company, argv[3], argv[4])
    if cmd == "book":
        return cmd_book(company, argv[3], argv[4], argv[5], " ".join(argv[6:]))
    if cmd == "ics":
        return cmd_ics(company, argv[3])
    if cmd == "import-imap":
        if len(argv) < 5:
            print(USAGE)
            return 2
        return cmd_import_imap(company, argv[3], argv[4], argv[5] if len(argv) > 5 else "50")
    if cmd == "draft":
        if len(argv) < 5:
            print(USAGE)
            return 2
        return cmd_draft(company, argv[3], argv[4], argv[5] if len(argv) > 5 else "chef")
    print(USAGE)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
