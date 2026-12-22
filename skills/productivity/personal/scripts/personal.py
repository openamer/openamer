#!/usr/bin/env python3
"""personal: employees, roster and leave requests on the company-os spine.

    python personal.py hire <dir> <name> <role>
    python personal.py roster <dir>
    python personal.py leave <dir> <name> <from YYYY-MM-DD> <to YYYY-MM-DD> [today]
"""
import importlib.util
import os
import sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
SPINE = os.path.normpath(os.path.join(HERE, "..", "..", "company-os", "scripts", "company.py"))


def spine():
    spec = importlib.util.spec_from_file_location("company_spine", SPINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _emp_path(d):
    return os.path.join(d, "employees.json")


def cmd_hire(d, name, role):
    sp = spine()
    co = sp._load(os.path.join(d, "company.json"), {"roles": {}})
    if role not in co["roles"]:
        print("unknown role %s - add it on the spine first" % role)
        return 2
    emp = sp._load(_emp_path(d), {"employees": {}})
    emp["employees"][name] = {"role": role}
    sp._save(_emp_path(d), emp)
    sp.audit_append(d, "hire", {"name": name, "role": role})
    print("employee %s -> %s" % (name, role))
    return 0


def cmd_roster(d):
    sp = spine()
    emp = sp._load(_emp_path(d), {"employees": {}})
    for name, e in sorted(emp["employees"].items()):
        print("%-20s %s" % (name, e["role"]))
    print("employees: %d" % len(emp["employees"]))
    return 0


def _overlap(tasks, name, start, end):
    for tid, t in tasks.items():
        if not tid.startswith("URLAUB-%s-" % name):
            continue
        s = tid[len("URLAUB-%s-" % name):]
        e = t.get("to") or s
        if s <= end and start <= e:
            return tid
    return None


def cmd_leave(d, name, start, end, today=None):
    sp = spine()
    emp = sp._load(_emp_path(d), {"employees": {}})
    if name not in emp["employees"]:
        print("unknown employee " + name)
        return 2
    if start > end:
        print("from is after to")
        return 2
    tpath = os.path.join(d, "tasks.json")
    ts = sp._load(tpath, {"tasks": {}})["tasks"]
    hit = _overlap(ts, name, start, end)
    if hit:
        print("overlap with " + hit)
        return 7
    days = (date.fromisoformat(end) - date.fromisoformat(start)).days + 1
    nid = "URLAUB-%s-%s" % (name, start)
    role = emp["employees"][name]["role"]
    sp.cmd_task(d, nid, role, "0", "Urlaub %s bis %s (%d Tage)" % (start, end, days), start, True)
    ts = sp._load(tpath, {"tasks": {}})
    ts["tasks"][nid]["to"] = end
    ts["tasks"][nid]["days"] = days
    sp._save(tpath, ts)
    sp.audit_append(d, "leave", {"id": nid, "from": start, "to": end, "days": days})
    print("%s %d days -> pending_approval" % (nid, days))
    return 0


USAGE = __doc__


def main(argv):
    if len(argv) < 3:
        print(USAGE)
        return 2
    cmd, d = argv[1], argv[2]
    if cmd == "hire":
        if len(argv) < 5:
            print(USAGE)
            return 2
        return cmd_hire(d, argv[3], argv[4])
    if cmd == "roster":
        return cmd_roster(d)
    if cmd == "leave":
        if len(argv) < 6:
            print(USAGE)
            return 2
        return cmd_leave(d, argv[3], argv[4], argv[5], argv[6] if len(argv) > 6 else None)
    print(USAGE)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
