#!/usr/bin/env python3
"""Draft a German Widerspruch letter from a JSON record of an official notice.

Usage:
    python widerspruch_entwurf.py notice.json out.md

notice.json keys (all optional except authority + aktenzeichen):
    authority, aktenzeichen, bescheid_date, zugang (YYYY-MM-DD),
    subject, claimant {name, address}, grounds [str], request_akteneinsicht (bool)

The deadline is computed, never typed: pass `zugang` and the letter carries the
S 193 BGB shifted date with the rule that produced it.
"""
from __future__ import annotations

import datetime as dt
import json
import sys

from bescheid_frist import deadline


def render(n: dict) -> str:
    who = n.get("claimant") or {}
    lines = []
    if who.get("name"):
        lines += [who["name"], who.get("address", ""), ""]
    lines += [n.get("authority", "[Behoerde]"), "", dt.date.today().strftime("%d.%m.%Y"), ""]
    head = "# Widerspruch"
    lines += [head, ""]
    lines.append("**Betreff:** Widerspruch gegen %s vom %s" % (n.get("subject", "den Bescheid"),
                                                              n.get("bescheid_date", "[Datum]")))
    if n.get("aktenzeichen"):
        lines.append("**Aktenzeichen:** %s" % n["aktenzeichen"])
    lines.append("")
    lines.append("Sehr geehrte Damen und Herren,")
    lines.append("")
    lines.append("gegen den oben genannten Bescheid lege ich hiermit fristgerecht "
                 "**Widerspruch** ein.")
    if n.get("zugang"):
        z = dt.date.fromisoformat(n["zugang"])
        end = deadline(z, n.get("frist", "monat"), n.get("state", "eu"))
        lines.append("")
        lines.append("Der Bescheid ist am %s zugegangen; die Widerspruchsfrist endet "
                     "damit am **%s** (S 187 I, S 188 II, S 193 BGB)."
                     % (z.strftime("%d.%m.%Y"), end.strftime("%d.%m.%Y")))
    lines.append("")
    lines.append("Ich beantrage, den Bescheid aufzuheben%s."
                 % (" und die Vollziehung auszusetzen" if n.get("suspend") else ""))
    lines.append("")
    if n.get("request_akteneinsicht", True):
        lines += ["Zugleich beantrage ich Akteneinsicht in die vollstaendigen Verwaltungsvorgaenge "
                  "und bitte um Uebersendung der Aktenauszuege (S 29 VwVfG).", ""]
    if n.get("grounds"):
        lines.append("**Begruendung (vorlaeufig):**")
        lines.append("")
        for i, g in enumerate(n["grounds"], 1):
            lines.append("%d. %s" % (i, g))
        lines.append("")
        lines.append("Die Begruendung wird nach Akteneinsicht ergaenzt.")
        lines.append("")
    lines += ["Mit freundlichen Gruessen,", "", who.get("name", "[Name]"), ""]
    lines.append("<!-- Entwurf, keine Rechtsberatung. Frist und Sachverhalt pruefen. -->")
    return "\n".join(lines)


def main(argv) -> int:
    if len(argv) < 3:
        print(__doc__)
        return 2
    n = json.load(open(argv[1], encoding="utf-8"))
    open(argv[2], "w", encoding="utf-8").write(render(n))
    print("written", argv[2])
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
