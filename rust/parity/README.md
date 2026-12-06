# Parity — the invisible-switch contract

**Mandate (2026-11-30, Damir):** *everything OpenAmer has today must also exist
and work in Rust, and nobody may notice the switch.*

This directory is how that mandate is turned from a wish into something provable.

## What "nobody notices" means — precisely

Nobody notices when the **externally observable contract is byte-for-byte
equivalent**. The contract is not "it feels the same". It is these surfaces:

| Surface | Contract that must not change | How it is measured |
|---|---|---|
| **CLI** | every `openamer <cmd>` exists, same name, same args, same observable output/exit code | `parity/inventory.py` → `cli.subcommands` (99 today) |
| **HTTP APIs** | same ports, same paths, same JSON response shape (`:8081` tool server, dashboard, webhook, remote-web, snapshot) | `http` block in the manifest |
| **Tool registry** | same tool names + parameter schemas the agent sees (10 on `:8081`, 126 in-process) | `openamer tools` + `:8081/health` |
| **On-disk formats** | same file paths + same file formats: `cron/jobs.json`, `memory/longterm_episodes.jsonl`, `world_model.jsonl`, `self_model/`, `memory/lifecycle/*`, `config.yaml`, `state.db` | `state` block in the manifest |
| **Skills** | every `SKILL.md` still loads and runs (1407 today) | count + load probe |
| **Behaviour** | same task in → same observable result out | conformance harness (below) |

If any row differs, someone *can* notice — so the switch is not allowed yet.

## The proof method: black-box conformance diff

We do **not** compare source code. We compare **behaviour of two binaries**:

```
for each probe in parity/probes/*:
    py  := run against Python-openamer   -> observed output
    rs  := run against Rust-openamer     -> observed output
    assert py == rs                      # diff must be empty
```

A probe is a black-box stimulus (a CLI invocation, an HTTP request, a file that
is written and read back). The switch is allowed only when the full probe set
diff is **empty** for a surface, and that surface's crate is marked `done` here.

This is why the port is incremental (strangler): each Rust crate replaces one
row of the table, and that row is only ticked when its probes are green against
both implementations.

## Manifest

`parity/manifest.json` is **generated, never edited**:

```bash
python openamer/parity/inventory.py --print
```

Every number in it carries the command that produced it. Re-run it any time the
system changes; the target moves with the system, automatically.

## Surface → crate map

| Surface (row above) | Rust crate | Status |
|---|---|---|
| embeddings / vector recall | `openamer-embed` | ✅ ported, verified |
| episodic memory recall | `openamer-core` | 🚧 first block |
| CLI dispatch (`openamer <cmd>`) | `openamer-cli` | ⬜ not started |
| tool registry (`:8081` + in-process) | `openamer-tools` | ⬜ not started |
| state / mission ledger | `openamer-store` | ⬜ not started |
| cron scheduler | `openamer-cron` | ⬜ not started |
| skills loader | `openamer-skills` | ⬜ not started |
| HTTP servers (dashboard/webhook/remote) | `openamer-web` | ⬜ not started |
| swarm / mesh node | `openamer-mesh` | ⬜ not started |
| desktop client | `openamer-desktop` (Tauri) | ⬜ not started |
| OS / kernel (DIR-04) | `openamer-os` | ⬜ not started |

## Current measured surface (generated)

See `manifest.json`. Snapshot at first generation:

- CLI subcommands: **99**
- tool server `:8081`: **10 tools**, alive
- cron jobs: **159 total / 52 active**
- skills: **1407** `SKILL.md`
- episodes: **8388** lines · missions: **19**

The port is **not** allowed to switch until every row above is `done` *and* the
probe diff is empty for it. Until then the Python original keeps running,
untouched.
