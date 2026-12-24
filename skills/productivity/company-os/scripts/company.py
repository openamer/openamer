#!/usr/bin/env python3
"""company-os: roles, approval gates, tamper-evident audit ledger.

Usage:
    python company.py init <dir>
    python company.py role <dir> <name> <limit_eur>
    python company.py task <dir> <id> <role> <amount> <title> [--due YYYY-MM-DD] [--approval]
    python company.py approve <dir> <id> <approver_role>
    python company.py reject <dir> <id> <approver_role> --reason TEXT
    python company.py done <dir> <id> [--by ROLE] [--ref BELEG] [--date YYYY-MM-DD]
    python company.py list <dir> [today]
    python company.py report <dir> [today] [--json]
    python company.py audit <dir>
"""
import hashlib
import json
from datetime import date, datetime
import os
import sys


def _load(path, default):
    if not os.path.exists(path):
        return default
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def _save(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


def audit_path(d):
    return os.path.join(d, "audit.jsonl")


def chain_tail(d):
    p = audit_path(d)
    if not os.path.exists(p):
        return "0" * 64
    last = "0" * 64
    with open(p, encoding="utf-8") as fh:
        for line in fh:
            if line.strip():
                last = json.loads(line)["hash"]
    return last


def audit_append(d, action, payload):
    prev = chain_tail(d)
    rec = {"action": action, "payload": payload, "prev": prev}
    body = json.dumps(rec, sort_keys=True, ensure_ascii=False)
    rec["hash"] = hashlib.sha256(body.encode("utf-8")).hexdigest()
    with open(audit_path(d), "a", encoding="utf-8") as fh:
        fh.write(json.dumps(rec, sort_keys=True, ensure_ascii=False) + "\n")
    return rec["hash"]


def verify_chain(d):
    p = audit_path(d)
    prev = "0" * 64
    if not os.path.exists(p):
        return True, 0
    n = 0
    with open(p, encoding="utf-8") as fh:
        for i, line in enumerate(fh, 1):
            if not line.strip():
                continue
            rec = json.loads(line)
            body = json.dumps({"action": rec["action"], "payload": rec["payload"],
                               "prev": rec["prev"]}, sort_keys=True, ensure_ascii=False)
            if rec.get("prev") != prev or hashlib.sha256(body.encode()).hexdigest() != rec["hash"]:
                return False, i
            prev = rec["hash"]
            n += 1
    return True, n


def cmd_init(d):
    os.makedirs(d, exist_ok=True)
    _save(os.path.join(d, "company.json"), {"roles": {}})
    _save(os.path.join(d, "tasks.json"), {"tasks": {}})
    open(audit_path(d), "a", encoding="utf-8").close()
    audit_append(d, "init", {"dir": os.path.basename(d)})
    print("initialised " + d)


def cmd_role(d, name, limit):
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    co["roles"][name] = {"limit": float(limit)}
    _save(os.path.join(d, "company.json"), co)
    audit_append(d, "role", {"name": name, "limit": float(limit)})
    print("role %s limit %s" % (name, limit))


def cmd_task(d, tid, role, amount, title, due="", force_approval=False):
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    if role not in co["roles"]:
        print("unknown role " + role)
        return 2
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    limit = co["roles"][role]["limit"]
    need = force_approval or (limit > 0 and float(amount) > limit)
    ts["tasks"][tid] = {"role": role, "amount": float(amount), "title": title,
                        "due": due, "status": "pending_approval" if need else "approved"}
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "task", {"id": tid, "role": role, "amount": float(amount),
                             "due": due, "force_approval": bool(force_approval)})
    print("%s %s" % (tid, ts["tasks"][tid]["status"]))
    return 0


def cmd_list(d, today=None):
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    today = today or datetime.now().strftime("%Y-%m-%d")
    rows = sorted(ts["tasks"].items(), key=lambda kv: (kv[1].get("due") or "9999", kv[0]))
    for tid, t in rows:
        due = t.get("due") or "-"
        closed = t["status"] in ("done", "rejected")
        late = "OVERDUE" if t.get("due") and t["due"] < today and not closed else ""
        print("%-14s %-16s %-10s %10.2f  %s %s" % (tid, t["status"], due, t["amount"], late, t["title"]))
    print("tasks: %d, pending: %d, overdue: %d, closed: %d" % (
        len(rows), sum(1 for _, t in rows if t["status"] == "pending_approval"),
        sum(1 for _, t in rows if t.get("due") and t["due"] < today
            and t["status"] not in ("done", "rejected")),
        sum(1 for _, t in rows if t["status"] in ("done", "rejected"))))
    return 0


def cmd_approve(d, tid, approver):
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    t = ts["tasks"].get(tid)
    if not t:
        print("unknown task " + tid)
        return 2
    if approver not in co["roles"]:
        print("unknown approver " + approver)
        return 2
    if approver == t["role"]:
        print("REFUSED: four-eyes rule - %s cannot approve its own task" % approver)
        return 3
    if t["status"] != "pending_approval":
        print("REFUSED: %s is %s - only pending_approval can be approved"
              % (tid, t["status"]))
        return 4
    t["status"] = "approved"
    t["approved_by"] = approver
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "approve", {"id": tid, "by": approver})
    print("%s approved by %s" % (tid, approver))
    return 0


def cmd_reject(d, tid, approver, reason):
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    t = ts["tasks"].get(tid)
    if not t:
        print("unknown task " + tid)
        return 2
    if approver not in co["roles"]:
        print("unknown approver " + approver)
        return 2
    if not (reason or "").strip():
        print("reject needs --reason TEXT")
        return 2
    if t["status"] != "pending_approval":
        print("REFUSED: %s is %s - only pending_approval can be rejected"
              % (tid, t["status"]))
        return 4
    if approver == t["role"]:
        print("REFUSED: four-eyes rule - %s cannot reject its own task" % approver)
        return 3
    on = datetime.now().strftime("%Y-%m-%d")
    t["status"] = "rejected"
    t["rejected_by"] = approver
    t["rejected_on"] = on
    t["reject_reason"] = reason
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "reject", {"id": tid, "by": approver, "reason": reason, "on": on})
    print("%s rejected by %s on %s: %s" % (tid, approver, on, reason))
    return 0


def cmd_done(d, tid, by="", ref="", on=""):
    """Close a task: it leaves the open items, the aging buckets and the overdue list."""
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    t = ts["tasks"].get(tid)
    if not t:
        print("unknown task " + tid)
        return 2
    if by and by not in co["roles"]:
        print("unknown role " + by)
        return 2
    if t["status"] == "done":
        print("already done on %s" % t.get("done_on", "?"))
        return 4
    if t["status"] == "rejected":
        print("REFUSED: %s was rejected - file a new task instead" % tid)
        return 4
    on = on or datetime.now().strftime("%Y-%m-%d")
    t["status"] = "done"
    t["done_on"] = on
    t["done_by"] = by or "-"
    if ref:
        t["done_ref"] = ref
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "done", {"id": tid, "by": by or "-", "ref": ref, "on": on})
    print("%s done on %s%s" % (tid, on, " (ref %s)" % ref if ref else ""))
    return 0

BUCKETS = ("current", "1-14", "15-30", "31+")
LEAVE_PREFIX = "URLAUB-"


def _bucket(days):
    if days <= 0:
        return "current"
    if days <= 14:
        return "1-14"
    if days <= 30:
        return "15-30"
    return "31+"


def build_report(d, today=None):
    """Read-only snapshot across all packs; never writes to the workspace."""
    today = today or datetime.now().strftime("%Y-%m-%d")
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})["tasks"]
    leads = _load(os.path.join(d, "leads.json"), {"leads": {}})["leads"]
    employees = _load(os.path.join(d, "employees.json"), {"employees": {}})["employees"]
    pending, overdue = [], []
    aging = {b: {"items": 0, "sum": 0.0} for b in BUCKETS}
    open_items, open_sum, closed_items = 0, 0.0, 0
    for tid, t in sorted(ts.items()):
        status = t.get("status")
        if status == "pending_approval":
            pending.append(tid)
        due = t.get("due") or ""
        if due and due < today and status != "done":
            overdue.append(tid)
        if status == "done":
            closed_items += 1
        amount = float(t.get("amount") or 0)
        if amount <= 0 or status == "done":
            continue
        open_items += 1
        open_sum += amount
        if due:
            days = (date.fromisoformat(today) - date.fromisoformat(due)).days
            b = _bucket(days)
            aging[b]["items"] += 1
            aging[b]["sum"] += amount
    stages = {}
    for _lid, l in sorted(leads.items()):
        s = l.get("stage") or "lead"
        if s not in stages:
            stages[s] = {"leads": 0, "value": 0.0}
        stages[s]["leads"] += 1
        stages[s]["value"] += float(l.get("value") or 0)
    open_value = sum(stages[s]["value"] for s in ("lead", "quote") if s in stages)
    leave_pending, on_leave = [], []
    for tid, t in sorted(ts.items()):
        if not tid.startswith(LEAVE_PREFIX):
            continue
        start = t.get("due") or ""
        end = t.get("to") or start
        if t.get("status") == "pending_approval":
            leave_pending.append(tid)
        elif start and start <= today <= end:
            on_leave.append(tid)
    chain_ok, events = verify_chain(d)
    return {
        "date": today,
        "workspace": os.path.basename(os.path.abspath(d)),
        "approvals": {"pending": len(pending), "ids": pending},
        "overdue": {"count": len(overdue), "ids": overdue},
        "accounting": {"open_items": open_items, "open_sum": round(open_sum, 2),
                       "closed_items": closed_items,
                       "aging": {b: {"items": aging[b]["items"],
                                     "sum": round(aging[b]["sum"], 2)} for b in BUCKETS}},
        "pipeline": {"leads": len(leads), "open_value": round(open_value, 2),
                     "stages": {s: {"leads": v["leads"], "value": round(v["value"], 2)}
                                for s, v in sorted(stages.items())}},
        "leave": {"pending": len(leave_pending), "pending_ids": leave_pending,
                  "on_leave_today": on_leave, "employees": len(employees)},
        "audit": {"events": events, "chain_ok": chain_ok},
    }


def cmd_report(d, today=None, as_json=False):
    rep = build_report(d, today)
    a = rep["accounting"]
    if as_json:
        print(json.dumps(rep, ensure_ascii=False, indent=1))
    else:
        print("COMPANY REPORT %s (%s)" % (rep["date"], rep["workspace"]))
        ids = ", ".join(rep["approvals"]["ids"])
        print("approvals   pending: %d%s" % (rep["approvals"]["pending"],
                                             "  " + ids if ids else ""))
        ids = ", ".join(rep["overdue"]["ids"])
        print("overdue     tasks: %d%s" % (rep["overdue"]["count"], "  " + ids if ids else ""))
        print("accounting  open items: %d, sum: %.2f, closed: %d"
              % (a["open_items"], a["open_sum"], a["closed_items"]))
        for b in BUCKETS:
            print("  aging %-8s %3d items %12.2f" % (b, a["aging"][b]["items"],
                                                     a["aging"][b]["sum"]))
        p = rep["pipeline"]
        print("pipeline    leads: %d, open value: %.2f" % (p["leads"], p["open_value"]))
        for s in sorted(p["stages"]):
            print("  stage %-8s %3d leads %12.2f" % (s, p["stages"][s]["leads"],
                                                     p["stages"][s]["value"]))
        lv = rep["leave"]
        ids = ", ".join(lv["on_leave_today"])
        print("leave       pending: %d, on leave today: %d, employees: %d%s" % (
            lv["pending"], len(lv["on_leave_today"]), lv["employees"],
            "  " + ids if ids else ""))
        print("audit       %d events, chain %s" % (rep["audit"]["events"],
                                                  "OK" if rep["audit"]["chain_ok"] else "BROKEN"))
    return 0 if rep["audit"]["chain_ok"] else 1


def cmd_audit(d):
    ok, n = verify_chain(d)
    print("audit: %d events, chain %s" % (n, "OK" if ok else "BROKEN at line %d" % n))
    return 0 if ok else 1


def main(argv):
    if len(argv) < 3:
        print(__doc__)
        return 2
    cmd, d = argv[1], argv[2]
    if cmd == "init":
        cmd_init(d); return 0
    if cmd == "role":
        cmd_role(d, argv[3], argv[4]); return 0
    if cmd == "task":
        rest, due, force = [], "", False
        raw = argv[6:]
        i = 0
        while i < len(raw):
            if raw[i] == "--due" and i + 1 < len(raw):
                due = raw[i + 1]; i += 2; continue
            if raw[i] == "--approval":
                force = True; i += 1; continue
            rest.append(raw[i]); i += 1
        return cmd_task(d, argv[3], argv[4], argv[5], " ".join(rest), due, force)
    if cmd in ("list", "ls"):
        return cmd_list(d, argv[3] if len(argv) > 3 else None)
    if cmd == "approve":
        if len(argv) < 5:
            print(__doc__); return 2
        return cmd_approve(d, argv[3], argv[4])
    if cmd == "reject":
        if len(argv) < 5:
            print(__doc__); return 2
        reason, raw, i = "", argv[5:], 0
        while i < len(raw):
            if raw[i] == "--reason" and i + 1 < len(raw):
                reason = raw[i + 1]; i += 2; continue
            i += 1
        return cmd_reject(d, argv[3], argv[4], reason)
    if cmd in ("done", "close"):
        if len(argv) < 4:
            print(__doc__); return 2
        by, ref, on, raw, i = "", "", "", argv[4:], 0
        while i < len(raw):
            if raw[i] == "--by" and i + 1 < len(raw):
                by = raw[i + 1]; i += 2; continue
            if raw[i] == "--ref" and i + 1 < len(raw):
                ref = raw[i + 1]; i += 2; continue
            if raw[i] == "--date" and i + 1 < len(raw):
                on = raw[i + 1]; i += 2; continue
            i += 1
        return cmd_done(d, argv[3], by, ref, on)
    if cmd == "report":
        rest = argv[3:]
        as_json = "--json" in rest
        day = [a for a in rest if a != "--json"]
        return cmd_report(d, day[0] if day else None, as_json)
    if cmd == "audit":
        return cmd_audit(d)
    print(__doc__); return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
