---
title: "Asi Core — Use for ASI Core: 5 tools, heartbeat, 14 subsystems, CLI"
sidebar_label: "Asi Core"
description: "Use for ASI Core: 5 tools, heartbeat, 14 subsystems, CLI"
---

{/* This page is auto-generated from the skill's SKILL.md by website/scripts/generate-skill-docs.py. Edit the source SKILL.md, not this page. */}

# Asi Core

Use for ASI Core: 5 tools, heartbeat, 14 subsystems, CLI.

## Skill metadata

| | |
|---|---|
| Source | Bundled (installed by default) |
| Path | `skills/asi-core` |

## Reference: full SKILL.md

:::info
The following is the complete skill definition that OpenAmer loads when this skill is triggered. This is what the agent sees as instructions when the skill is active.
:::

# ASI Core System

> **Correction, measured 2026-12-26.** `capability_inventory.json` reports **26 of 28** capabilities working (1 partial, 0 broken, 1 blocked) — not "16/16 proven"; `memory/asi_heartbeat.json` holds **14** subsystems (not 13); `cron/jobs.json` holds **178** jobs, **106** enabled; and the A2A transport is a **single-node prototype** whose peer set is empty. Counts below are the September/October 2026 snapshot.

## Capability audit: 26 of 28 working (measured 2026-12-26; the Sept 2026 audit said 16/16)

## Model Config (Geld sparen)
OpenRouter: $0 Balance. Weekly Limit reached.
**Default:** custom:openrouter → google/gemma-4-31b-it:free (FREE)
**Fallback:** Token Harbor free → local (lfm2.5:8b)

## Heartbeat — 14 subsystems (native engine, measured 2026-12-26)
a2a_server, darwin, swarm, a2a, learning, senses, system, security,
outreach, infra, meta, desktop, **cognition**, si_core.

**`cognition` ist NATIV** (`Subsystem(native=True)`, kein Cron dahinter): es
fährt den integrierten Kognitions-Zyklus `tools/asi/cognition.py` alle 30 min
über `native_map` (`"cognition_cycle.py" -> "tools.asi.cognition.cycle"`).
Ein Durchlauf nutzt **world model + prediction + self model** in EINEM Pass —
statt `predict_validate.py` und `self_model.py` getrennt im `learning`-Subsystem
zu ticken. Er schreibt `kind="correction"`-Kanten; vorher hatte das Weltmodell
168 Vorhersagen und **0 Korrekturen**.
CLI: `openamer asi cycle [--status|--limit N|--situation X --effect Y]`.

**Live-Kopie = der Install-Tree**, NICHT das Repo:
`~/AppData/Local/openamer-laptop/openamer-agent/tools/asi/heartbeat.py`.
Ein Fix im Repo wird erst live, wenn er dorthin kopiert wird (der
Runtime-Tree-Sync ist ff-only und überschreibt lokale Änderungen nicht).

**Ehrliche Verifikation statt Fassade.** Drei Bugs, gefixt 2026-10-11:
1. `_run_script` gab unbedingt `{"success": True}` zurück → ein Subsystem war
   grün, während seine Scripts scheiterten. Jetzt `_as_result()`: das
   `success`-Flag des Moduls gewinnt.
2. Die handgeschriebenen `scripts=[...]`-Listen waren gedriftet (Job-Namen,
   Args im Dateinamen). Jetzt leitet `_reconcile_scripts()` alles aus jobs.json
   über die `cron_ids` ab (id UND name).
3. Eine Subsystem-Kadenz für alle Scripts → hätte langsame Jobs gestürmt.
   Jetzt Per-Script-Kadenz aus dem Job-Schedule (interval oder cron-expr).

**Handoff-Regel:** Die Engine läuft ein Job-Script erst, wenn dessen Cron
RETIRED ist (enabled=false) und kein lebender Cron dieselbe Datei fährt
(Basename-Abgleich + WRAPPER_OWNED für den Growth-Loop-Wrapper). Sonst
doppelte Außenwirkung.

**Opt-in (dormant per Default):** Die Engine übernimmt NICHTS, bis
`memory/heartbeat-own.enabled` existiert (oder `OPENAMER_HEARTBEAT_OWN=1`).
So belebt ein Code-Change nie ungefragt schlafende Loops (inkl.
Security-Bots, die Deps patchen und PRs öffnen). Migration = bewusster
Schalter, kein Nebeneffekt.

**Befund 2026-10-11:** 24 Loops sind seit ~24. Sep disabled (Handoff-Versuch,
der nie funktionierte) → tot. Registry hätte sie nur mit Marker übernommen.

## Domain Mastery — 19/19 advanced+ (2 Milestones ✅)
1. ASI audit: 26 of 28 working (2026-12-26)
2. Domain-Mastery 19/19 advanced ✅
3. Benchmark-Suite — 0.0% (Free-Modell-Limit)
4. 1000 GitHub Stars — 13/1000 (measured 2026-12-26)
5. Desktop-App — missing

## Tools (5, in-process)
asi_status, asi_think (reasoning), asi_learn (subprocess), asi_remember (world model), asi_trigger

## CLI
openamer asi status|think|learn|remember|trigger|heartbeat

## A2A transport — single-node prototype (measured 2026-12-26)
Signed peer card and ask/answer transport exist; the peer set holds one node today.
Peer-Registrierung: directory/a2a/peers/\&lt;host>.json

## Wichtige Dateien
- tools/asi_core.py — 5 Tools
- tools/asi/heartbeat.py — 14 Subsysteme (2026-12-26)
- scripts/asi_heartbeat.py — Cron (5min)
- scripts/a2a_server.py — A2A Server
- scripts/asi_audit.py — capability audit (16-item list; see capability_inventory.json for the 28-item audit)
- openamer_cli/subcommands/asi.py — CLI
- docs/asi-core.md, docs/landing/index.html, directory/a2a/README.md

## Tests
test_registry.py: 44/44 passed
