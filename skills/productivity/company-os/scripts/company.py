#!/usr/bin/env python3
"""company-os: roles, approval gates, tamper-evident audit ledger.\n\nUsage:\n    python company.py init <dir>\n    python company.py role <dir> <name> <limit_eur>\n    python company.py task <dir> <id> <role> <amount> <title>\n    python company.py approve <dir> <id> <approver_role>\n    python company.py audit <dir>\n"""
import hashlib
import json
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


def cmd_task(d, tid, role, amount, title):
    co = _load(os.path.join(d, "company.json"), {"roles": {}})
    if role not in co["roles"]:
        print("unknown role " + role)
        return 2
    ts = _load(os.path.join(d, "tasks.json"), {"tasks": {}})
    limit = co["roles"][role]["limit"]
    need = limit > 0 and float(amount) > limit
    ts["tasks"][tid] = {"role": role, "amount": float(amount), "title": title,
                        "status": "pending_approval" if need else "approved"}
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "task", {"id": tid, "role": role, "amount": float(amount)})
    print("%s %s" % (tid, ts["tasks"][tid]["status"]))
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
    t["status"] = "approved"
    t["approved_by"] = approver
    _save(os.path.join(d, "tasks.json"), ts)
    audit_append(d, "approve", {"id": tid, "by": approver})
    print("%s approved by %s" % (tid, approver))
    return 0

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
        return cmd_task(d, argv[3], argv[4], argv[5], " ".join(argv[6:]))
    if cmd == "approve":
        return cmd_approve(d, argv[3], argv[4])
    if cmd == "audit":
        return cmd_audit(d)
    print(__doc__); return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
