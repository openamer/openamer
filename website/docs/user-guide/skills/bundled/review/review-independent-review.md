---
title: "Independent Review — Autonomous independent review workflow for kanban tasks"
sidebar_label: "Independent Review"
description: "Autonomous independent review workflow for kanban tasks"
---

{/* This page is auto-generated from the skill's SKILL.md by website/scripts/generate-skill-docs.py. Edit the source SKILL.md, not this page. */}

# Independent Review

Autonomous independent review workflow for kanban tasks.

## Skill metadata

| | |
|---|---|
| Source | Bundled (installed by default) |
| Path | `skills/review/independent-review` |

## Reference: full SKILL.md

:::info
The following is the complete skill definition that OpenAmer loads when this skill is triggered. This is what the agent sees as instructions when the skill is active.
:::

## Trigger
This skill activates when a task titled "Independent review" is assigned to the default profile.

## Usage
When invoked, the skill will:
1. Inspect the task body for PR reference and tests to run.
2. Execute the specified test files using `scripts/run_tests.sh` in a hermetic environment.
3. Collect test pass/fail counts and artifact paths.
4. Submit a kanban_complete with a concise summary and metadata of results.

## Note
The skill is intended for internal review only; it must not alter production crons or configs.
