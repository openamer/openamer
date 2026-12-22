#!/usr/bin/env python3
"""vertrieb: leads, quotes and a discount gate on the company-os spine.

    python vertrieb.py lead <dir> <id> <name> <value>
    python vertrieb.py quote <dir> <id> <discount_pct> [role]
    python vertrieb.py stage <dir> <id> <stage>
    python vertrieb.py pipeline <dir>
"""
import contextlib
import importlib.util
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SPINE = os.path.normpath(os.path.join(HERE, "..", "..", "company-os", "scripts", "company.py"))
MAX_DISCOUNT = 10.0


def spine():
    spec = importlib.util.spec_from_file_location("company_spine", SPINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _leads(d):
    return os.path.join(d, "leads.json")


def cmd_lead(d, lid, name, value):
    sp = spine()
    books = sp._load(_leads(d), {"leads": {}})
    books["leads"][lid] = {"name": name, "value": float(value), "stage": "lead", "quote": ""}
    sp._save(_leads(d), books)
    sp.audit_append(d, "lead", {"id": lid, "value": float(value)})
    print("lead %s %s %.2f" % (lid, name, float(value)))
    return 0


def cmd_quote(d, lid, discount, role="vertrieb"):
    sp = spine()
    co = sp._load(os.path.join(d, "company.json"), {"roles": {}})
    if role not in co["roles"]:
        print("unknown role " + role)
        return 2
    books = sp._load(_leads(d), {"leads": {}})
    if lid not in books["leads"]:
        print("unknown lead " + lid)
        return 2
    disc = float(discount)
    if disc < 0 or disc > 100:
        print("discount must be 0..100")
        return 2
    lead = books["leads"][lid]
    net = round(lead["value"] * (1 - disc / 100.0), 2)
    need = disc > MAX_DISCOUNT
    qid = "ANGEBOT-" + lid
    folder = os.path.join(d, "quotes")
    os.makedirs(folder, exist_ok=True)
    path = os.path.join(folder, lid + ".txt")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("Angebot %s\n\nKunde: %s\nListenpreis: %.2f EUR\nRabatt: %.1f %%\nAngebotspreis: %.2f EUR\n"
                 % (qid, lead["name"], lead["value"], disc, net))
    status = "pending_approval" if need else "approved"
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        sp.cmd_task(d, qid, role, str(net), "Angebot %s (%s)" % (lid, lead["name"]), "", need)
    status = buf.getvalue().split()[-1]
    lead["stage"] = "quote"
    lead["quote"] = qid
    lead["net"] = net
    sp._save(_leads(d), books)
    sp.audit_append(d, "quote", {"id": qid, "lead": lid, "discount": disc, "net": net, "approval": need})
    print("%s %.2f EUR %s" % (qid, net, status))
    return 0


def cmd_stage(d, lid, stage):
    sp = spine()
    books = sp._load(_leads(d), {"leads": {}})
    if lid not in books["leads"]:
        print("unknown lead " + lid)
        return 2
    if stage not in ("lead", "quote", "won", "lost"):
        print("stage must be lead|quote|won|lost")
        return 2
    books["leads"][lid]["stage"] = stage
    sp._save(_leads(d), books)
    sp.audit_append(d, "stage", {"id": lid, "stage": stage})
    print("%s -> %s" % (lid, stage))
    return 0


def cmd_pipeline(d):
    sp = spine()
    books = sp._load(_leads(d), {"leads": {}})
    total = 0.0
    for lid, l in sorted(books["leads"].items()):
        total += l["value"] if l["stage"] != "lost" else 0.0
        print("%-8s %-14s %-6s %10.2f  %s" % (lid, l["name"], l["stage"], l["value"], l.get("quote") or "-"))
    print("leads: %d, pipeline value: %.2f" % (len(books["leads"]), total))
    return 0


USAGE = __doc__


def main(argv):
    if len(argv) < 3:
        print(USAGE)
        return 2
    cmd, d = argv[1], argv[2]
    if cmd == "lead":
        if len(argv) < 6:
            print(USAGE)
            return 2
        return cmd_lead(d, argv[3], argv[4], argv[5])
    if cmd == "quote":
        if len(argv) < 5:
            print(USAGE)
            return 2
        return cmd_quote(d, argv[3], argv[4], argv[5] if len(argv) > 5 else "vertrieb")
    if cmd == "stage":
        return cmd_stage(d, argv[3], argv[4])
    if cmd == "pipeline":
        return cmd_pipeline(d)
    print(USAGE)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
