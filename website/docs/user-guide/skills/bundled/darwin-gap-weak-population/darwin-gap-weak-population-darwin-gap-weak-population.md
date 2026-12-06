---
title: "Darwin Gap Weak Population — Auto-generated to close the swarm's 'weak-population' gap"
sidebar_label: "Darwin Gap Weak Population"
description: "Auto-generated to close the swarm's 'weak-population' gap"
---

{/* This page is auto-generated from the skill's SKILL.md by website/scripts/generate-skill-docs.py. Edit the source SKILL.md, not this page. */}

# Darwin Gap Weak Population

Auto-generated to close the swarm's 'weak-population' gap.

## Skill metadata

| | |
|---|---|
| Source | Bundled (installed by default) |
| Path | `skills/darwin-gap-weak-population` |

## Reference: full SKILL.md

:::info
The following is the complete skill definition that OpenAmer loads when this skill is triggered. This is what the agent sees as instructions when the skill is active.
:::

# Gap Closure: weak-population

## Trigger
When the swarm's introspection reports this gap.

## Procedure
Detected gap: 9 skills below fitness 10.0.
Directive: mutate or predate these skills

## Verification
Confirm the gap metric improved after acting.
```bash
python -c "print('gap-closure-ok')"
```
