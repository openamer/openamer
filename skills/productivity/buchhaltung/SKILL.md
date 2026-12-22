---
name: buchhaltung
description: "Use when invoices age or need a dunning letter."
version: 1.0.0
author: OpenAmer Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  openamer:
    tags: [accounting, invoices, dunning, aging, company, approvals]
    related_skills: [company-os, secretariat, e-rechnung, xlsx]
prerequisites:
  commands: [python]
---

# buchhaltung

## overview

Department pack #3 on the `company-os` spine: open items (tasks that carry an
amount), an aging report in four buckets, and dunning letters (Zahlungserinnerung
= level 1, Mahnung = level 2). Every dunning letter is a document plus an
approval-gated spine task - nothing leaves the house unapproved.

## when to use

- "Offene Posten", "Mahnwesen", "Mahnung schreiben", "wie alt sind die Rechnungen".
- Before a month-end report or when a customer did not pay.
- Not for: issuing an invoice (use `e-rechnung`), payment runs, bank access.

## setup

A company workspace from the spine with at least one amount-carrying task that has
a `due` date (the `secretariat` triage sets it from "zahlbar bis").

## installation

```bash
B=skills/productivity/buchhaltung/scripts/buchhaltung.py
python $B open ./firma 2026-12-22
python $B aging ./firma 2026-12-22
python $B dunning ./firma MAIL-e5 1 2026-12-22
python $B dunning ./firma MAIL-e5 2 2026-12-22
```

## usage

- `open` lists amount-carrying tasks that are not done, with `due` or `OVERDUE Nd`.
- `aging` puts them in `current` (not yet due), `1-14`, `15-30`, `31+` and sums
  count plus amount per bucket.
- `dunning <task> 1` writes `dunning/MAHN-<task>-L1.txt` and creates that task with
  `--approval` and a new due date 14 days out; level 2 uses 7 days.
- Level 2 refuses (exit 6) until level 1 exists for the same task; a second call
  for the same level refuses with exit 5.
- `tasks` without an amount or without `due` are ignored by aging.

## verification

- `aging` after one 21-day-overdue invoice -> `15-30  1 items`.
- A dunning task must be `pending_approval` and approve only from another role.
- `dunning <task> 2` before level 1 -> exit 6; repeated level 1 -> exit 5.
- `company.py audit ./firma` still prints `chain OK`.

## pitfalls

- Aging uses the calendar date; pass `today` explicitly in tests or reports.
- A dunning letter is plain text, not a legal document: check wording and deadlines
  before sending, and note that level 2 in Germany usually needs a set deadline.
- The new due date is today + 14 (level 1) or + 7 (level 2) days - it is a proposal,
  not a legal consequence of the original invoice.
- Tasks with an amount but no `due` never appear in aging.

## troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `unknown task` | typo or the task was created by another pack | `company.py list ./firma` |
| `already drafted` (exit 5) | that level exists | approve or drop the existing one |
| `level 2 needs MAHN-...-L1 first` | escalation out of order | run level 1 first |
| aging empty | no `due` on the tasks | set it via triage or `company.py task --due` |

## Exit criteria

Every overdue invoice shows in exactly one bucket, its dunning letter exists on
disk, the matching `MAHN-*` task is visibly `pending_approval`, and `audit` says
`chain OK`.
