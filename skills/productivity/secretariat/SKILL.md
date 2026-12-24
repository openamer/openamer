---
name: secretariat
description: "Use when triaging mail into gated tasks and dates."
version: 1.0.0
author: OpenAmer Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  openamer:
    tags: [secretary, inbox, triage, calendar, approvals, company]
    related_skills: [company-os, google-workspace, e-rechnung, xlsx]
prerequisites:
  commands: [python]
---

# secretariat

## overview

Department pack #1 on top of the `company-os` spine: read a mailbox folder, decide
what each message is (invoice / appointment / newsletter / request), turn invoices
into spend-gated tasks and appointments into calendar slots, then export ICS.
No network, no credentials, stdlib only.

## when to use

- "Sort my inbox", "Sekretariat", "Posteingang triagieren", "Termin vorschlagen".
- A mailbox export (`*.eml`) must become tasks a second role has to approve.
- Not for: sending mail (there is no send path, by design) or anything that needs a
  real mail account beyond read-only IMAPS; not for invoices themselves (use
  `e-rechnung`).

## setup

A company workspace created by the spine: `python company.py init ./firma` plus at
least one role (`buchhaltung` for invoices, `chef` to approve above the limit).
Calendar lives in `calendar.json` inside the same workspace.

## installation

```bash
S=skills/productivity/secretariat/scripts/secretariat.py
python $S triage ./firma ./inbox buchhaltung
python $S slots ./firma 2026-12-23 30
python $S book ./firma 2026-12-23 10:00 30 "Besprechung Kunde"
python $S ics ./firma ./firma/kalender.ics
python $S draft ./firma ./inbox a1.eml chef
IMAP_HOST=imap.example.com IMAP_USER=u IMAP_PASS=... python $S import-imap ./firma INBOX ./inbox 50
```

## usage

- `triage` reads every `*.eml` in the folder, prints one line per mail
  (`file  category  amount  status|wish_date  subject`), writes `triage.json` next
  to the mails and creates one spine task per invoice (id `MAIL-<file stem>`).
  An invoice above the role limit lands in `pending_approval`, below it `approved`;
  a `zahlbar bis` / `fÃ¤llig am` date becomes the task's `due` field (see `company.py list`).
  Re-running `triage` over the same folder is idempotent: an existing `MAIL-*` task
  keeps its state, so a repeated run never re-opens an approved or closed invoice.
- `draft` writes a reply draft to `<company>/drafts/<stem>.txt` and creates a
  `MAIL-<stem>-REPLY` task with `--approval`, so it stays `pending_approval` until a
  different role approves it. There is no `send` command - by design, never.
- `slots` lists free 30-minute grid starts between 09:00 and 17:00 that fit
  `minutes` without overlapping a booked event.
- `book` refuses an overlap with exit 4 and writes the booking plus an audit record.
- `ics` exports the calendar as a plain `VCALENDAR` (local times, no timezone).
- `import-imap` reads the last N mails of a folder over IMAPS and writes them as
  `imap-<n>.eml` into a directory, so `triage` runs on them unchanged. Credentials
  come from `IMAP_HOST`, `IMAP_USER`, `IMAP_PASS`; missing ones make it refuse
  (exit 2) without opening a connection. It is read-only (`select(..., readonly=True)`).
- Every command that changes state appends to the spine's `audit.jsonl`.

## verification

- `python company.py audit ./firma` -> `chain OK` after triage + book.
- An invoice of 4800 EUR under a 500 EUR role limit must print `pending_approval`.
- `book` twice in the same slot -> second call exit 4 and `slot busy`.
- `ics` output must contain one `BEGIN:VEVENT` per booked event.
- `import-imap` without credentials -> exit 2 and no connection attempt; with a fake
  IMAP server it writes one `.eml` per fetched message.
- A draft for a mail the same role wrote must be refused by `approve` (exit 3).

## pitfalls

- Classification is keyword-based, not a model: a mail that says "Rechnung" in a
  quote becomes an invoice. Check `triage.json` before approving anything.
- Amount parsing expects German or English notation with `EUR`/`â‚¬`; a bare number
  without currency yields 0.0 and therefore no task.
- The wish date is only a hint from the text (`2026-12-23` or `23.12.2026`); it is
  never booked automatically.
- `book` compares local naive datetimes - a calendar with timezones needs more.
- Triage overwrites `triage.json` in the mail folder; the audit ledger keeps the count.

## troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `unknown role` | role never added on the spine | `company.py role ./firma buchhaltung 500` |
| `no free slot` (exit 1) | day full or `minutes` larger than the 09:00-17:00 window | shorter meeting or another day |
| `slot busy` (exit 4) | overlap with a booked event | pick a start from `slots` |
| no task for an invoice | amount not recognised | amount needs `EUR`/`â‚¬` in the text |

## Exit criteria

Every invoice in the folder is a spine task that is either `approved` (below the
limit) or visibly `pending_approval`; the appointment mails carry a wish date; the
calendar holds only non-overlapping events; `audit` prints `chain OK`.
