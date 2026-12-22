---
title: company-os
description: Use when one agent must run office work with approvals.
---

# company-os

**Description:** Use when one agent must run office work with approvals.
**Lines:** 90 | **Code:** 8 | **Dir:** `company-os`

---

---
name: company-os
description: "Use when one agent must run office work with approvals."
version: 1.0.0
author: OpenAmer Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  openamer:
    tags: [company, office, approvals, audit, roles, ledger]
    related_skills: [e-rechnung, google-workspace, xlsx]
prerequisites:
  commands: [python]
---

# company-os

## overview

The spine every other office skill hangs on: who may do what (roles and spending
limits), what needs a second pair of eyes (approval gate) and an append-only,
hash-chained audit ledger that proves what happened. Department skills
(secretariat, accounting, HR, sales) call into this spine instead of inventing
their own permissions.

## when to use

- The user asks for a whole company's office work: invoices, inbox, calendar,
  files, HR, "chef's work", "Sekretariat", "Büro".
- Any automation that spends money or touches personnel data needs a gate first.
- Not for: one-off document work without roles (use `docx`, `xlsx`, `e-rechnung`).

## setup

Python 3.10+, no dependencies. One directory per company workspace:
`company.json` (roles + limits), `tasks.json`, `audit.jsonl`.

## installation

```bash
python skills/productivity/company-os/scripts/company.py init ./firma
```

## usage

```bash
C=skills/productivity/company-os/scripts/company.py
python $C init ./firma
python $C role ./firma buchhaltung 500     # may commit up to 500 EUR alone
python $C role ./firma chef 0              # 0 = unlimited
python $C task ./firma T1 buchhaltung 4800 "Rechnung Kunde X"   # -> pending_approval
python $C approve ./firma T1 chef          # -> approved by chef
python $C audit ./firma                    # -> audit: N events, chain OK
python $C report ./firma 2026-12-22       # daily report across all packs
python $C report ./firma 2026-12-22 --json
```

- `task` above a role's limit lands in `pending_approval`; below it, `approved`.
- `approve` refuses the same role that owns the task (exit 3) - four-eyes rule.
- Every command appends a hash-chained record; `audit` recomputes the chain.
- `report` is read-only: pending approvals, overdue tasks, open items with the
  same aging buckets `buchhaltung aging` prints, pipeline leads/value by stage,
  leave (pending and out today) and the audit chain check. `--json` prints the
  same numbers as one JSON object; exit 1 means the chain is BROKEN.

## verification

- `python company.py audit <dir>` -> `chain OK` with the event count; a single
  edited byte in `audit.jsonl` -> `chain BROKEN at line N` and exit 1.
- Self-approval must print `REFUSED: four-eyes rule` and exit 3.
- A task under the role limit must be `approved` without any approval call.

## pitfalls

- The ledger hash covers `action`, `payload` and `prev` only. If you add fields
  to the record you must include them in the hash, or the chain stops meaning
  anything.
- `approve` checks *roles*, not natural persons. For real four-eyes you need two
  role names (e.g. `buchhaltung` and `chef`), never one role approving itself.
- 0 means "no limit" - never use 0 as "cannot approve".
- This spine is a gate, not a signature: it does not prove who typed the command.
  For legal signatures (e.g. e-invoices) a qualified signature is still required.

## troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `unknown role` | task/approve used a role that was never added | `role <dir> <name> <limit>` first |
| `chain BROKEN at line N` | audit.jsonl was edited by hand | restore the file; never hand-edit the ledger |
| `unknown task` | id typo | list tasks.json |

## Exit criteria

Company workspace exists; every money-moving task is either approved by a
different role or visibly `pending_approval`; `audit` prints `chain OK`; the
department skill that produced the task cites the task id in the audit ledger.
