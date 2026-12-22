---
title: bescheid-widerspruch
description: Use when a German official notice (Bescheid) needs a reply.
---

# bescheid-widerspruch

**Description:** Use when a German official notice (Bescheid) needs a reply.
**Lines:** 108 | **Code:** 5 | **Dir:** `bescheid-widerspruch`

---

---
name: bescheid-widerspruch
description: "Use when a German official notice (Bescheid) needs a reply."
version: 1.0.0
author: OpenAmer Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  openamer:
    tags: [Bescheid, Widerspruch, Frist, Verwaltung, Germany, legal-draft]
    related_skills: [docx, pdf, e-rechnung]
prerequisites:
  commands: [python]
---

# bescheid-widerspruch (Frist + Widerspruch)

## overview

Reads a German official notice (Bescheid, Gebuehrenbescheid, Bussgeldbescheid,
Steuerbescheid) and does the two things people get wrong by hand: it computes
the appeal deadline by statute and it drafts the Widerspruch letter.

Two scripts, both testable: `bescheid_frist.py` (S 187 I, S 188 II/III and
S 193 BGB, German public holidays incl. Easter-dependent ones) and
`widerspruch_entwurf.py` (letter from a small JSON record).

## when to use

- The user pastes/drops a Bescheid and asks "was muss ich tun", "Frist",
  "Widerspruch", "Einspruch".
- Also for: Bussgeldbescheid (2 weeks), Steuerbescheid (Einspruch, 1 month).
- Not for: court judgments (Berufung/Revision), asylum cases (Klagefrist often
  2 weeks, no Vorverfahren), or anything outside German procedural law.

## setup

Python 3.10+. No third-party packages: the deadline engine is stdlib only.

## installation

```bash
python bescheid_frist.py 2026-12-05 monat by      # dry check
python -c "import bescheid_frist"                 # module importable
```

## usage

1. Read the notice and take the **Zugangsdatum** (date it reached the mailbox),
   not the Bescheiddatum. If unknown: assume 3 days after the date on the letter
   (S 41 II VwVfG, only for postal delivery inside Germany) and say so.
2. Pick the period from the Rechtsbehelfsbelehrung printed on the notice, not
   from this skill:
   - Widerspruch gegen Verwaltungsakt: 1 Monat
   - Bussgeldbescheid: 2 Wochen
   - Steuerbescheid (Einspruch): 1 Monat
3. Compute it:

```bash
python scripts/bescheid_frist.py 2026-12-05 monat by   # Zugang, Typ, Bundesland
# Zugang 2026-12-05 -> Fristende 2027-01-05
```

4. Draft the letter:

```bash
python scripts/widerspruch_entwurf.py notice.json entwurf.md
```

`notice.json` (see `scripts/sample_notice.json`): authority, aktenzeichen,
bescheid_date, zugang, subject, claimant{name,address}, grounds[], suspend,
request_akteneinsicht.

## verification

- `python bescheid_frist.py 2026-01-31 monat` must end on 2026-03-02
  (31 Jan -> 28 Feb, a Saturday, shifted by S 193 BGB).
- `python bescheid_frist.py 2026-12-22 monat` must end on 2027-01-22.
- The generated letter must contain the Aktenzeichen and the computed deadline.
- Run `pytest tests/skills/test_bescheid_widerspruch_skill.py`.

## pitfalls

- **Never count from the Bescheiddatum.** The clock starts with delivery; the
  letter may carry a later "Zugangsdatum" stamp.
- The day of service does not count (S 187 I BGB) - the period starts the next
  day but the *end* date is the same day-number next month (S 188 II).
- Month-end: 31 Jan + 1 month = 28/29 Feb, then S 193 shift if it is a weekend.
- S 193 BGB uses the holiday rule of the **place of the authority**, not the
  user's home state - ask for the Bundesland and pass it.
- Easter-dependent holidays (Karfreitag, Ostermontag, Christi Himmelfahrt,
  Pfingstmontag) move every year: use `easter()` in the module, never a table.
- Not legal advice: the draft has placeholders and a visible reminder comment.

## troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `ValueError: kind must be monat or woche` | wrong type argument | pass monat or woche |
| letter shows `[Datum]` / `[Behoerde]` | JSON key missing | fill authority, bescheid_date |
| deadline looks one day early | counted from Bescheiddatum | use the Zugangsdatum |
| state code ignored | uppercase/typo | use lowercase code, e.g. `nw` |

## Exit criteria

Deadline printed with the rule that shifted it, letter on disk containing
Aktenzeichen + deadline, and the reminder that the user must verify the
Rechtsbehelfsbelehrung and facts before sending.
