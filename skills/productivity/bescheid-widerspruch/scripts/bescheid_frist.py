#!/usr/bin/env python3
"""German official-notice deadline calculator (Widerspruchsfrist, Klagefrist).

Usage:
    python bescheid_frist.py <zugang YYYY-MM-DD> <monat|woche> [state]

    monat   one month   (Widerspruch VwGO / AO, Klage nach Bescheid)
    woche   two weeks   (Bussgeldbescheid)
    state   bw by be bb hb hh he mv ni nw rp sl sn st sh th eu

Rules: S 187 I BGB (service day not counted), S 188 II/III BGB (same day
next month; shorter month -> its last day), S 193 BGB (ends on Saturday,
Sunday or public holiday -> next working day).
"""
from __future__ import annotations

import datetime as dt
import sys

FIXED = {"01-01", "05-01", "10-03", "12-25", "12-26"}
STATE_DAY = {
    "01-06": {"bw", "by", "st"},
    "08-15": {"by", "sl"},
    "10-31": {"bb", "hb", "hh", "mv", "ni", "sn", "st", "sh", "th"},
    "11-01": {"bw", "by", "nw", "rp", "sl"},
}

def easter(year: int) -> dt.date:
    """Anonymous Gregorian algorithm (Meeus/Jones/Butcher)."""
    a = year % 19
    b, c = divmod(year, 100)
    d, e = divmod(b, 4)
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    day = ((h + l - 7 * m + 114) % 31) + 1
    return dt.date(year, month, day)


def holidays(year: int, state: str = "eu") -> dict:
    """Public holidays as {date: name}. state='eu' = nationwide only."""
    e = easter(year)
    out = {}
    for md in FIXED:
        m, d = (int(x) for x in md.split("-"))
        out[dt.date(year, m, d)] = md
    out[e - dt.timedelta(days=2)] = "Karfreitag"
    out[e] = "Ostersonntag"
    out[e + dt.timedelta(days=1)] = "Ostermontag"
    out[e + dt.timedelta(days=39)] = "Christi Himmelfahrt"
    out[e + dt.timedelta(days=50)] = "Pfingstmontag"
    if state in ("bw", "by", "he", "nw", "rp", "sl"):
        out[e + dt.timedelta(days=60)] = "Fronleichnam"
    for md, states in STATE_DAY.items():
        if state in states:
            m, d = (int(x) for x in md.split("-"))
            out[dt.date(year, m, d)] = md
    return out


def add_month(d: dt.date) -> dt.date:
    """S 188 II/III BGB: same day next month, else the month's last day."""
    y, m = (d.year + 1, 1) if d.month == 12 else (d.year, d.month + 1)
    nxt = dt.date(y + (m == 12 and 0), m, 1)
    last = (nxt.replace(day=28) + dt.timedelta(days=4)).replace(day=1) - dt.timedelta(days=1)
    return d.replace(year=y, month=m, day=min(d.day, last.day))


def shift(d: dt.date, state: str = "eu") -> dt.date:
    """S 193 BGB: Saturday/Sunday/holiday -> next working day."""
    h = holidays(d.year, state) | holidays(d.year + 1, state)
    while d.weekday() >= 5 or d in h:
        d += dt.timedelta(days=1)
    return d


def deadline(zugang: dt.date, kind: str = "monat", state: str = "eu") -> dt.date:
    if kind == "monat":
        end = add_month(zugang)
    elif kind == "woche":
        end = zugang + dt.timedelta(days=14)
    else:
        raise ValueError("kind must be monat or woche")
    return shift(end, state)


def main(argv) -> int:
    if len(argv) < 3:
        print(__doc__)
        return 2
    zugang = dt.date.fromisoformat(argv[1])
    kind = argv[2].lower()
    state = (argv[3] if len(argv) > 3 else "eu").lower()
    end = deadline(zugang, kind, state)
    raw = add_month(zugang) if kind == "monat" else zugang + dt.timedelta(days=14)
    note = "" if raw == end else " (S 193 BGB: shifted from %s)" % raw.isoformat()
    print("Zugang %s -> Fristende %s%s" % (zugang.isoformat(), end.isoformat(), note))
    print("Tage ab heute: %d" % (end - dt.date.today()).days)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
