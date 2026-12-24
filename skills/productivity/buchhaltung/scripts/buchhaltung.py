#!/usr/bin/env python3
"""buchhaltung: open items by age and dunning (Mahnwesen) on the company-os spine.

    python buchhaltung.py aging <dir> [today]
    python buchhaltung.py open <dir> [today]
    python buchhaltung.py dunning <dir> <task_id> <level 1|2> [today]
"""
import importlib.util
import os
import sys
from datetime import date, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
SPINE = os.path.normpath(os.path.join(HERE, "..", "..", "company-os", "scripts", "company.py"))
BUCKETS = ("current", "1-14", "15-30", "31+")
LEVELS = {1: ("Zahlungserinnerung", 14), 2: ("Mahnung", 7)}


def spine():
    spec = importlib.util.spec_from_file_location("company_spine", SPINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _tasks(sp, company):
    return sp._load(os.path.join(company, "tasks.json"), {"tasks": {}})["tasks"]


def _overdue(t, today):
    due = t.get("due") or ""
    if not due:
        return None
    return (date.fromisoformat(today) - date.fromisoformat(due)).days


def bucket(days):
    if days <= 0:
        return "current"
    if days <= 14:
        return "1-14"
    if days <= 30:
        return "15-30"
    return "31+"


def cmd_open(company, today=None):
    sp = spine()
    today = today or date.today().isoformat()
    rows = []
    for tid, t in sorted(_tasks(sp, company).items()):
        if float(t.get("amount") or 0) <= 0 or t["status"] in ("done", "rejected"):
            continue
        d = _overdue(t, today)
        rows.append((tid, t, d))
    for tid, t, d in rows:
        tag = "OVERDUE %dd" % d if d and d > 0 else ("due %s" % (t.get("due") or "-"))
        print("%-16s %10.2f  %-14s %s" % (tid, t["amount"], tag, t["title"]))
    print("open items: %d, sum: %.2f" % (len(rows), sum(t["amount"] for _, t, _ in rows)))
    return 0


def cmd_aging(company, today=None):
    sp = spine()
    today = today or date.today().isoformat()
    sums = {b: 0.0 for b in BUCKETS}
    counts = {b: 0 for b in BUCKETS}
    for tid, t in sorted(_tasks(sp, company).items()):
        if float(t.get("amount") or 0) <= 0 or t["status"] in ("done", "rejected"):
            continue
        d = _overdue(t, today)
        if d is None:
            continue
        b = bucket(d)
        sums[b] += float(t["amount"])
        counts[b] += 1
        print("%-16s %10.2f  %-8s %s" % (tid, t["amount"], b, t["title"]))
    for b in BUCKETS:
        print("aging %-8s %3d items %12.2f" % (b, counts[b], sums[b]))
    return 0


def cmd_dunning(company, tid, level, today=None):
    sp = spine()
    today = today or date.today().isoformat()
    level = int(level)
    if level not in LEVELS:
        print("unknown level %s (1 or 2)" % level)
        return 2
    ts = _tasks(sp, company)
    if tid not in ts:
        print("unknown task " + tid)
        return 2
    t = ts[tid]
    if float(t.get("amount") or 0) <= 0:
        print("task %s carries no amount - nothing to dun" % tid)
        return 2
    if t.get("status") in ("done", "rejected"):
        print("task %s is %s - nothing to dun" % (tid, t["status"]))
        return 7
    if t.get("status") != "approved":
        print("REFUSED: task %s is %s - only an approved invoice can be dunned"
              % (tid, t.get("status")))
        return 7
    nid = "MAHN-%s-L%d" % (tid, level)
    if nid in ts:
        print("already drafted: " + nid)
        return 5
    if level == 2 and ("MAHN-%s-L1" % tid) not in ts:
        print("level 2 needs MAHN-%s-L1 first" % tid)
        return 6
    label, days = LEVELS[level]
    new_due = (date.fromisoformat(today) + timedelta(days=days)).isoformat()
    d = _overdue(t, today) or 0
    text = ("%s\n\nBetreff: %s zu %s\n\nSehr geehrte Damen und Herren,\n\n"
            "unsere Rechnung ueber %.2f EUR (Az.: %s) ist seit %d Tagen faellig "
            "(Faelligkeit %s).\nBitte ueberweisen Sie den Betrag bis %s.\n\n"
            "Mit freundlichen Gruessen\n") % (label, label, tid, float(t["amount"]), tid, max(d, 0),
                                              t.get("due") or "-", new_due)
    folder = os.path.join(company, "dunning")
    os.makedirs(folder, exist_ok=True)
    path = os.path.join(folder, nid + ".txt")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    sp.cmd_task(company, nid, "buchhaltung", "0", "%s zu %s" % (label, tid), new_due, True)
    sp.audit_append(company, "dunning", {"id": nid, "task": tid, "level": level, "due": new_due})
    print("dunning %s -> %s pending_approval" % (nid, path))
    return 0


USAGE = __doc__


def main(argv):
    if len(argv) < 3:
        print(USAGE)
        return 2
    cmd, d = argv[1], argv[2]
    if cmd == "open":
        return cmd_open(d, argv[3] if len(argv) > 3 else None)
    if cmd == "aging":
        return cmd_aging(d, argv[3] if len(argv) > 3 else None)
    if cmd == "dunning":
        if len(argv) < 5:
            print(USAGE)
            return 2
        return cmd_dunning(d, argv[3], argv[4], argv[5] if len(argv) > 5 else None)
    print(USAGE)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
