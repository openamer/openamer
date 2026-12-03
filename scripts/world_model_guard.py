#!/usr/bin/env python3
"""A world model that refuses to store non-experience.

Why this exists
---------------
Measured 2026-12-02 in memory/world_model.jsonl (926 edges):
  * 173 causes are web-scrape titles ("Competitor update: ..."), including
    advertising ("Unsere Werbepartner Einkaufen Ferienwohnungen") and
    unrelated pages ("Pomysły na rodzinne spotkania Dania na grilla").
  * 167 effects are scrape titles stored under "OpenAmer should evaluate:".
  * Several effects are the agent's OWN answers ("Answer: Here's a thinking
    analysis: 1. **Analyze User Input:**"), i.e. the store recorded its own
    output as a law of the world.
  * 167 causes contain "recurs" because a previous pass stored the model's own
    prediction ("If '<cause>' recurs, expect ...") back as a cause.
  * 601 effects are one of three placeholder sentences, so the target variable
    is constant and nothing can be predicted.

Net: roughly 16 of 926 edges carry information.

The rule this module enforces
-----------------------------
An edge is admitted only if it is an EXPERIENCE:
    cause  = something that happened  (an event, with a signal word)
    effect = something that followed  (a consequence, not a title/answer/verdict)
and it is not the model quoting itself.

This is deliberately strict. A world model that stores everything predicts
nothing; rejecting is the feature.
"""
from __future__ import annotations

import re

# Evidence that a cause is an EVENT rather than a document title.
EVENT_SIGNALS = re.compile(
    r"error|fail|timeout|timed out|refus|denied|crash|exit|exception|"
    r"unavailable|missing|corrupt|deadlock|stall|overflow|oom|throttl|"
    r"reject|conflict|regress|broken|hang|drift|mismatch",
    re.I,
)

# Things that look like content, not consequences.
CONTENT_MARKERS = re.compile(
    r"^\s*(answer|here'?s|here is|sure[,!]|okay[,!]|i |we |let me|"
    r"openamer should evaluate|competitor update|if '|pattern unclassified)",
    re.I,
)

# A consequence must read like something that follows, not like a headline.
CONSEQUENCE_SIGNALS = re.compile(
    r"implement|add |use |rotate|retry|backoff|lock|cleanup|reclaim|"
    r"restart|revert|pin|isolate|reduce|increase|avoid|prefer|"
    r"needs? |requires? |must |falls? |drops? |grows? |stops? |breaks?|"
    r"free space|no space|truncat|cascad|propagat|degrad|"
    r"produced? no|stale|stays? |remains? |skipped|left behind|"
    r"loses? |cannot |unable to|"
    r"install|return the|load the|log the|launch from|pass the|"
    r"reports? failure|retries|matching the",
    re.I,
)

PLACEHOLDERS = {
    "needs investigation and root-cause fix",
    "recurring failure needs root-cause fix before next run",
    "agent needs to fix root cause to prevent recurrence",
    "expect: needs investigation and root-cause fix",
}

MAX_CAUSE = 240
MAX_EFFECT = 400


def verdict(cause: str, effect: str) -> tuple[bool, str]:
    """Return (admitted, reason). Reason is the first failing rule."""
    c = (cause or "").strip()
    e = (effect or "").strip()
    if not c or not e:
        return False, "empty"
    if len(c) > MAX_CAUSE:
        return False, f"cause too long ({len(c)})"
    if len(e) > MAX_EFFECT:
        return False, f"effect too long ({len(e)})"
    if "recurs" in c.lower() or "recurs" in e.lower():
        return False, "self-quotation (recurs)"
    if re.search(r"pattern unclassified", c, re.I):
        return False, "classifier verdict stored as observation"
    if CONTENT_MARKERS.match(c):
        return False, "cause is content, not an event"
    if CONTENT_MARKERS.match(e):
        return False, "effect is content, not a consequence"
    if "should evaluate" in e.lower():
        return False, "effect is a reading list, not a consequence"
    if e.lower().strip() in PLACEHOLDERS:
        return False, "placeholder effect"
    if not EVENT_SIGNALS.search(c):
        return False, "cause carries no event signal"
    if not CONSEQUENCE_SIGNALS.search(e):
        return False, "effect carries no consequence signal"
    # a title often has a separator and a site name; require prose instead
    if e.count(" — ") or e.count(" | ") > 1:
        return False, "effect looks like a headline"
    return True, "ok"


def filter_edges(rows):
    """Split rows into (admitted, rejected) with the reason for each drop."""
    good, bad = [], []
    for r in rows:
        ok, why = verdict(r.get("cause", ""), r.get("effect", ""))
        if ok:
            good.append(r)
        else:
            bad.append((r, why))
    return good, bad
