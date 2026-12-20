# ASI Core Deep-Dive: 5 Native Tools, One Heartbeat, and a Single-Node A2A Prototype

> **Correction, measured 2026-12-20.** The subtitle, section numbers and A2A claims below were corrected on 2026-12-20: heartbeat holds **14** subsystems, cron fleet is **175 jobs, 100 enabled**, capability audit is **26 of 28 working** (1 partial, 0 broken, 1 blocked), and the A2A transport is a **single-node prototype**. The 84-cron and 10-subsystem figures describe September 2026.

*Why OpenAmer's agent architecture dropped cron jobs for a heartbeat — and gave every instance a voice.*

OpenAmer is an open-source AI agent (Apache 2.0) that runs entirely local on Windows. This post is a technical walkthrough of the ASI Core architecture — the layer that makes the agent autonomous, verifiable, and able to coordinate with other instances.

## 1. Five native ASI tools — in-process, no subprocess

Most agent frameworks shell out for everything. Every tool call pays process-spawn cost, loses the error context, and can't share memory with the reasoning loop.

OpenAmer's ASI tools run **in-process**:

- **think** — recursive reasoning loop with outcome prediction
- **learn** — extract patterns from failures into a persistent learning store
- **remember** — vector memory with episodic recall
- **trigger** — event the subsystems directly (no cron roundtrip)
- **heartbeat** — the 14-subsystem pulse (below)

No subprocess = no serialization overhead, structured errors stay structured, and tool results are immediately part of the reasoning context.

## 2. One heartbeat over 14 subsystems, alongside a 175-job cron fleet

OpenAmer grew to 84 scheduled cron jobs — and they failed in the worst way: silently. A failed outreach run reported green because the exit code was checked after a pipe (`cmd | tail; echo $?` measures tail, not cmd). Sixteen jobs went down on a single day and nobody noticed for hours.

The fix was architectural: one **heartbeat** that drives 14 subsystems on a fixed cadence — darwin, swarm, a2a, learning, senses, system, security, outreach, infra, meta, a2a_server, desktop, cognition, si_core. Each subsystem reports its state honestly into the pulse; failures surface as facts, not exit codes.

The lesson generalizes: **an agent that lies to itself about success will confidently do the wrong thing forever.** Every claimed outcome gets re-verified by a separate subsystem before it's written to memory.

## 3. A2A transport: a single-node prototype

A signed peer card and a transport exist; measured 2026-12-20 the peer set holds one node, so "every instance talks to every other" is not true yet.

- Instances advertise capabilities and state over the mesh
- Tasks route to the instance best suited for them (GPU vs. laptop)
- Shared learnings propagate: what one instance learns, all can use
- Capability audit (capability_inventory.json, measured 2026-12-20): 26 of 28 working — 1 partial, 0 broken, 1 blocked

Try it locally:

```bash
openamer asi status      # subsystem + mesh state
openamer asi think "..." # recursive reasoning
openamer asi learn       # extract learnings from logs
openamer asi remember q  # episodic recall
openamer asi heartbeat   # force a pulse
```

## Status

Everything above is running 24/7 on a single Windows laptop (20W-class goal: it should stay lean). The repo is Apache 2.0:

**https://github.com/openamer/openamer**

Feedback, PRs, and star-ratings welcome — especially from anyone running multi-agent setups.
