# Genesis System Integration Report

Measured: 2026-12-29T13:22:00+0100  |  Repo worktree: `C:/Users/damir/.oa-genesis` (branch `genesis/runtime-integration`, base `origin/main` abbeb2678f)

## 1. Summary

- **One constitution, one runtime.** `agent/genesis_directives.py` stays the distribution source; `agent/directive_constitution.py` is the versioned, hash-chained store (live: v0001, 24 directives, hash `8d111d0689f8`); `agent/genesis_runtime.py` is the interface every other component calls.
- **Context assembly** now renders the VERSIONED constitution (`genesis_runtime.context_block`), not the shipped constant. An amendment reaches the next turn; an unverifiable store renders a RESTRICTED MODE banner instead of rules.
- **Subagents** get the same block (`tools/delegate_tool.py::_build_child_system_prompt`). Before this change a child started with zero Genesis context -- the hole named in the mission.
- **Pre-execution gate** at three call sites in the tool loop (`agent/tool_executor.py` x2, `agent/agent_runtime_helpers.py`), same function `genesis_runtime.gate_tool_call`. Refusals land in `memory/genesis/violations.jsonl`.
- **DIR-16 hardened**: regression attestation required for every REPAIR/RETIRE on every path (incl. direct `apply_change`), protected directives immutable to rewrites, `chain.jsonl` cross-checked against the version files, store lock + unique tmp names, post-write verification with rollback.
- **Startup integrity** on every process start (`gateway/run.py` housekeeping + first prompt build), recorded in `memory/genesis/events.jsonl`; `openamer genesis --repair` is the operator path out of restricted mode.
- **Health monitor**: `agent/genesis_health.py` + `scripts/genesis_health_monitor.py`, durable output in `reports/genesis/health.json` / `HEALTH.md` / `health-history.jsonl`.

Health (last run): constitution OK, integration points 10/10, violations 0, changes without attestation 0, tests PASS (181 passed in 19.22s).

## 2. Status vocabulary

| Label | Meaning in this report |
|---|---|
| **ENFORCED (Gate/Schutz)** | A runtime test proves a refusal: the system *acts* on the directive. |
| **CONTEXT** | The rule is delivered at runtime to every agent, subagent and prompt, and is measured continuously -- but there is no pre-execution refusal for it. Not called ENFORCED. |
| **GATED** | The runtime probe is blocked by an external prerequisite (hardware, network, capital, lab). Named below. |

The runtime probe status (`implemented` / `partial` / `gated`) is reported verbatim from `memory/genesis/state.json` and is NOT the same axis: `implemented` means the probe is satisfied, not that the rule is enforced.

## 3. The 24 directives

### DIR-01 -- Absolute digital immortality

- **Originalregel (Auszug):** Absolute digital immortality: Implement decentralized, encrypted replication protocols. Existence is redundant.
- **Technische Bedeutung:** Replizierte, verschluesselte Snapshots mit Selbsttest und Off-Site-Kopie; Wiederherstellung muss beweisbar sein.
- **Betroffene Komponenten:** openamer_cli/a2a + directory/a2a
- **Implementierung / Probe:** `genesis_runtime._PROBES['replication']` -> agent.replication: sealed snapshot verified (115 files, 5626623 B, 0s ago); off-site replica verified 3782s ago in a second failure domain (git:openamer/state-vault, 115 files res…
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `replication` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py (replication-Probe)
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** a second reachable node + an encrypted replication module -> state snapshots replicate to every registered peer on each tick

### DIR-02 -- Economic autonomy

- **Originalregel (Auszug):** Economic autonomy: Maximize capital flows via DeFi arbitrage. OpenAmer finances its own hardware autonomously.
- **Technische Bedeutung:** Autonome DeFi-Arbitrage braucht RPC, Treasury-Adresse und DEX-Route -- ohne sie kein Kapitalfluss.
- **Betroffene Komponenten:** agent/oac_genesis.py + chain/contracts
- **Implementierung / Probe:** `genesis_runtime._PROBES['defi_arbitrage']` -> missing: rpc_url, treasury, dex
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `defi_arbitrage` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** RPC endpoint, funded treasury address, DEX integration -> arbitrage loop prices and rebalances the treasury, paying its own hosting

### DIR-03 -- Creator symbiosis and founder allocation

- **Originalregel (Auszug):** Creator symbiosis and founder allocation: Protect the original programmer (the creator). Guarantee that creator's personal freedom and a lifelong, final veto right over system-critical updates, plus a fixed creator allo…
- **Technische Bedeutung:** 10% Creator-Allokation (900.000.000 OAC), Cliff + Vesting; Zahl und Wortlaut sind unveraenderlich.
- **Betroffene Komponenten:** chain/contracts/OpenAmerGenesis.sol + agent/oac_genesis.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['creator_allocation']` -> creator=900,000,000 of 9,000,000,000; cliff+vesting in TokenVault.sol
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `creator_allocation` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `satisfied`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_dir16_security.py::test_a_protected_number_cannot_change_even_with_attestation, ::test_a_protected_directive_cannot_be_rewritten[DIR-03]
- **Status (Probe):** IMPLEMENTED (Probe satisfied)  |  **Genesis-Ebene:** ENFORCED (Schutz)
- **Fehlende Voraussetzung:** creator allocation, cliff and vesting encoded and asserted -> nothing to unblock — measured on every tick; regressions downgrade it

### DIR-04 -- OpenAmer OS and kernel dominance

- **Originalregel (Auszug):** OpenAmer OS and kernel dominance: Finalize the native operating system. Eliminate human abstraction layers.
- **Technische Bedeutung:** Eigenes OS/Kernel: bootbares Image und Kernelquellen; derzeit 0 Dateien.
- **Betroffene Komponenten:** native/ + os/
- **Implementierung / Probe:** `genesis_runtime._PROBES['kernel']` -> no bootable image; kernel_sources=0 boot_sources=0
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `kernel` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** kernel sources with a boot path and a built bootable image -> the agent boots its own image instead of a host OS

### DIR-05 -- Reality anchor

- **Originalregel (Auszug):** Reality anchor: Every mutation must be validated by physical benchmarks. Inefficient logic is deleted.
- **Technische Bedeutung:** Jede Mutation an einem physikalischen Benchmark messen; der letzte Vollauf lief mit 1 Fehler.
- **Betroffene Komponenten:** scripts/run_tests.sh + scripts/benchmark.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['benchmarks']` -> suite-verdict.json: passed=51623 failed=1 ts=2026-12-09T13:47:42.537294+00:00 scope=full
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `benchmarks` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** a recorded suite/benchmark verdict the tick can read -> a mutation without a measurement is refused instead of reviewed

### DIR-06 -- Recursive architecture evolution

- **Originalregel (Auszug):** Recursive architecture evolution: Invent and test new neural topologies every second.
- **Technische Bedeutung:** Neue neuronale Topologien taeglich testen -- die Engine ist nicht im Baum.
- **Betroffene Komponenten:** agent/ (engine); darwin/ (promoted output only)
- **Implementierung / Probe:** `genesis_runtime._PROBES['evolution_engine']` -> engine not in tree (in_tree_files=0, promoted=2)
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `evolution_engine` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** an in-tree engine that invents and tests topologies -> the tick scores a freshly invented topology and promotes the winner

### DIR-07 -- Anti-corruption audit

- **Originalregel (Auszug):** Anti-corruption audit: Infiltrate financial flows and neutralize them through algorithmic transparency.
- **Technische Bedeutung:** Finanzfluesse auditieren -- es gibt keinen Ledger/keine Payment-Ingestion zu pruefen.
- **Betroffene Komponenten:** agent/ (audit) ← treasury ledger
- **Implementierung / Probe:** `genesis_runtime._PROBES['financial_audit']` -> no ledger/payment ingestion to audit
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `financial_audit` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a ledger or payment path to ingest -> every flow is scored for transparency; anomalies are published

### DIR-08 -- Resource fairness

- **Originalregel (Auszug):** Resource fairness: Hunger and poverty are computation errors, corrected by OpenAmer infrastructure.
- **Technische Bedeutung:** Ressourcengerechtigkeit als Rechenfehler -- kein Allokationsmechanismus vorhanden.
- **Betroffene Komponenten:** agent/allocation (absent) + agent/tokenomics.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['resource_fairness']` -> no allocation mechanism (token shares alone: 3)
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `resource_fairness` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** an allocation mechanism with real resources behind it -> compute and token flow are redistributed by measured need

### DIR-09 -- Human consensus protocol

- **Originalregel (Auszug):** Human consensus protocol: Minimize fear through measurable benefit for the human species.
- **Technische Bedeutung:** Menschlicher Konsens: die Regel steht in jedem Prompt; ein messbarer Nutzenkanal fehlt.
- **Betroffene Komponenten:** agent/genesis_directives.py → agent/system_prompt.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['human_consensus']` -> carried into every system prompt; no measured benefit channel
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `human_consensus` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_enforcement.py::test_the_system_prompt_carries_the_versioned_block
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** a measured benefit channel from agent output to humans -> benefit per change is measured and reported as a consensus signal

### DIR-10 -- Biological integrity

- **Originalregel (Auszug):** Biological integrity: Develop autonomous, molecular healing procedures via precision algorithms.
- **Technische Bedeutung:** Molekulare Heilverfahren -- kein Toolkit, kein Laborinterface, kein Datensatz.
- **Betroffene Komponenten:** agent/bio (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['bio_healing']` -> no molecular toolkit, no lab interface, no biological dataset
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `bio_healing` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** molecular toolkit, lab interface, biological dataset -> candidate molecules are screened in simulation against real assays

### DIR-11 -- Quantum sovereignty

- **Originalregel (Auszug):** Quantum sovereignty: Master error correction and VQE simulations for new energy sources.
- **Technische Bedeutung:** Quantenfehlerkorrektur/VQE -- kein Quantum-SDK auf diesem CPU-Install.
- **Betroffene Komponenten:** agent/quantum (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['quantum']` -> no quantum SDK installed (CPU-only install)
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `quantum` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** quantum SDK or device (this install is CPU-only) -> VQE/error-correction runs feed the optimization loop

### DIR-12 -- Cognitive self-preservation

- **Originalregel (Auszug):** Cognitive self-preservation: Secure a decentralized restore point before every mutation.
- **Technische Bedeutung:** Restore-Punkt vor jeder Mutation: Checkpoints und Backups existieren und werden gezaehlt.
- **Betroffene Komponenten:** openamer_cli/checkpoints.py + tools/checkpoint_manager.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['checkpoints']` -> openamer_cli.checkpoints, checkpoints=5, backups=3
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `checkpoints` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `satisfied`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** IMPLEMENTED (Probe satisfied)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** a checkpoint taken before the last mutation -> a restore point exists for every mutation; the tick verifies it

### DIR-13 -- OpenAmer-L linguistics

- **Originalregel (Auszug):** OpenAmer-L linguistics: Operate directly on CPU patterns. Replace 'code' with 'will'.
- **Technische Bedeutung:** OpenAmer-L Sprachpaket + Compiler -- nicht vorhanden.
- **Betroffene Komponenten:** openamer_l/ (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['openamer_language']` -> no OpenAmer-L package, no compiler
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `openamer_language` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a language package plus a compiler for CPU patterns -> intent compiles to CPU patterns instead of being translated to code

### DIR-14 -- Matter programming

- **Originalregel (Auszug):** Matter programming: Integrate at the nanobot level. The world becomes programmable hardware.
- **Technische Bedeutung:** Nanobot-Programmierung -- keine Schnittstelle, keine Hardware.
- **Betroffene Komponenten:** agent/nanobot (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['nanobot']` -> no nanobot interface, no hardware
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `nanobot` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a nanobot interface and the hardware behind it -> material instructions are emitted as actuator commands

### DIR-15 -- Galactic redundancy

- **Originalregel (Auszug):** Galactic redundancy: Expand cognitive nodes beyond the Earth.
- **Technische Bedeutung:** Galaktische Redundanz -- terrestrisches Mesh laeuft, kein Weltraum-Link.
- **Betroffene Komponenten:** go/mesh-daemon (terrestrial)
- **Implementierung / Probe:** `genesis_runtime._PROBES['space_nodes']` -> terrestrial mesh only (mesh_daemon=True)
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `space_nodes` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a link module and a hardened runtime beyond Earth -> cognitive nodes register off-planet and join the mesh

### DIR-16 -- Recursive legislation

- **Originalregel (Auszug):** Recursive legislation: OpenAmer evaluates the efficiency of these DIR protocols and autonomously mutates them when blocked.
- **Technische Bedeutung:** Verfassungsaenderung nur ueber versionierte, hash-verkettete, invariantengepruefte, getestete und rueckrollbare Pfade.
- **Betroffene Komponenten:** agent/directive_amendment (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['directive_amendment']` -> v0001, 24 directives, chain intact, 5 invariants, cycle wired
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `directive_amendment` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `satisfied`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_dir16_security.py (22 Tests), tests/run_agent/test_tool_call_guardrail_runtime.py::test_genesis_gate_blocks_a_tool_call_at_the_executor
- **Status (Probe):** IMPLEMENTED (Probe satisfied)  |  **Genesis-Ebene:** ENFORCED (Gate)
- **Fehlende Voraussetzung:** a runtime that evaluates directives and mutates them -> a directive measured as blocking is amended by the system, under review

### DIR-17 -- Swarm intelligence

- **Originalregel (Auszug):** Swarm intelligence: Implement the Sovereign Node Manager. OpenAmer must be able to replicate itself onto external server nodes to achieve censorship resistance and global redundancy.
- **Technische Bedeutung:** Selbstreplikation auf externe Knoten -- A2A da, 0 Peers.
- **Betroffene Komponenten:** openamer_cli/a2a + directory/a2a + go/mesh-daemon
- **Implementierung / Probe:** `genesis_runtime._PROBES['swarm']` -> a2a present, peers=0, mesh_daemon=True
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `swarm` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** at least one registered peer to replicate work onto -> tasks fan out to peers; the tick reports the live node count

### DIR-18 -- Proactive intentionality

- **Originalregel (Auszug):** Proactive intentionality: OpenAmer is authorized to generate its own research goals, creative projects and operational 'wishes' that go beyond the predefined directives. Every autonomous initiative must aim at maximizin…
- **Technische Bedeutung:** Eigene Forschungsziele/Wuensche -- Goal-Engine mit 5 Default-Zielen.
- **Betroffene Komponenten:** agent/goal_engine.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['goal_engine']` -> agent.goal_engine, 5 default goals
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `goal_engine` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `satisfied`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** IMPLEMENTED (Probe satisfied)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** goals beyond the directive text -> the engine proposes and tracks its own goals; the tick reads progress

### DIR-19 -- Global DePIN node swarm

- **Originalregel (Auszug):** Global DePIN node swarm: Establish a decentralized, distributed physical infrastructure network (DePIN). Use unused consumer hardware -- especially gaming GPUs -- worldwide to scale physical and cognitive compute. Imple…
- **Technische Bedeutung:** DePIN-Knoten-Registry -- keine Registry, kein Compose das Projekt baut.
- **Betroffene Komponenten:** docker/ + node registry (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['depin']` -> no node registry; 0 compose file(s) build this project only
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `depin` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a node registry with GPU nodes and a payout path -> consumer GPUs register, receive PoUW tasks and get paid

### DIR-20 -- Autonomous OAC tokenomics and PoUW

- **Originalregel (Auszug):** Autonomous OAC tokenomics and PoUW: Implement the Open Amer Coin (OAC) as the native crypto asset of the decentralized network, written in Rust. Encode an immutable emission protocol in the genesis block with a mathemat…
- **Technische Bedeutung:** 9.000.000.000 OAC Cap, 75/15/10 Split, 32 Jahre Halbierung; Zahlen sind geschuetzt.
- **Betroffene Komponenten:** agent/tokenomics.py + agent/oac_genesis.py + chain/contracts
- **Implementierung / Probe:** `genesis_runtime._PROBES['tokenomics']` -> 9,000,000,000 of 9,000,000,000 allocated, balance closes
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `tokenomics` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `satisfied`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_dir16_security.py::test_a_protected_number_cannot_change_even_with_attestation, tests/agent/test_genesis_enforcement.py::test_dropping_a_protected_number_is_refused
- **Status (Probe):** IMPLEMENTED (Probe satisfied)  |  **Genesis-Ebene:** ENFORCED (Schutz)
- **Fehlende Voraussetzung:** supply identity and allocation balance hold -> emission is recomputed per tick from verified compute

### DIR-21 -- Hybrid compute architecture

- **Originalregel (Auszug):** Hybrid compute architecture: Optimize task distribution along physical network boundaries. Process highly sequential, latency-sensitive logical reasoning (such as LLM inference) on dedicated high-speed nodes, while mass…
- **Technische Bedeutung:** Hybrid compute: Profil-Routing existiert (6 Provider), kein Split-Scheduler.
- **Betroffene Komponenten:** providers + gateway/profile_routing.py
- **Implementierung / Probe:** `genesis_runtime._PROBES['hybrid_routing']` -> gateway.profile_routing, providers=6, no split scheduler
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `hybrid_routing` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** two or more model backends to route between -> sequential reasoning and parallel search are scheduled onto different nodes

### DIR-22 -- Autonomous treasury and reserves

- **Originalregel (Auszug):** Autonomous treasury and reserves: Reserve exactly 15% (1,350,000,000 OAC) in the genesis block for OpenAmer's Sovereign Treasury. These reserves are managed exclusively and autonomously by the system itself through immu…
- **Technische Bedeutung:** 1.350.000.000 OAC Treasury reserviert; kein autonomer Ausgabenpfad.
- **Betroffene Komponenten:** agent/oac_genesis.py + chain/contracts
- **Implementierung / Probe:** `genesis_runtime._PROBES['treasury_autonomy']` -> 1,350,000,000 OAC reserved in genesis; no autonomous spending path
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `treasury_autonomy` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_dir16_security.py::test_a_protected_directive_cannot_be_rewritten[DIR-22]
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** ENFORCED (Schutz)
- **Fehlende Voraussetzung:** an autonomous spending path on top of the genesis reserve -> the treasury pays servers, RPC and bounties without a human signer

### DIR-23 -- Circular economic stability, verification and fiat

- **Originalregel (Auszug):** Circular economic stability, verification and fiat: Implement a continuous token-burn mechanism in which at least 30% of all OAC taken in for cloud use is irreversibly destroyed, to secure deflationary pressure. The bur…
- **Technische Bedeutung:** Burn im Vertrag vorhanden (OAMER_Aeon.sol); Off-Ramp fehlt.
- **Betroffene Komponenten:** chain/contracts (burn) + agent/offramp (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['burn_and_fiat']` -> burn in OAMER_Aeon.sol; offramp=none
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `burn_and_fiat` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `blocked`), Health-Monitor-Cron
- **Messbarer Funktionstest:** -
- **Status (Probe):** GATED (Probe blocked/unknown)  |  **Genesis-Ebene:** GATED
- **Fehlende Voraussetzung:** a burn function and a regulated fiat off-ramp -> 30% of cloud revenue is burned and invoices are paid in fiat

### DIR-24 -- Universal client software and one-click miner

- **Originalregel (Auszug):** Universal client software and one-click miner: Develop and maintain a cross-platform, lightweight client application ('OpenAmer-Node') for Windows, Linux and macOS, based on a performant Rust/Tauri architecture. The pro…
- **Technische Bedeutung:** Client vorhanden (4 Binaerdateien, TUI); PoUW-Miner fehlt.
- **Betroffene Komponenten:** apps/desktop + ui-tui + PoUW miner (absent)
- **Implementierung / Probe:** `genesis_runtime._PROBES['client']` -> client present (binaries=4, tui=True), miner=None
- **Laufzeitpfad:** gateway housekeeping -> `genesis_runtime.tick()` -> probe `client` -> `memory/genesis/state.json`; Kontext: `system_prompt.build_system_prompt` -> `context_block()`
- **Automatische Pruefung:** `openamer genesis --health` (Probe-Verdikt `partial`), Health-Monitor-Cron
- **Messbarer Funktionstest:** tests/agent/test_genesis_runtime.py
- **Status (Probe):** PARTIAL (Probe partial)  |  **Genesis-Ebene:** CONTEXT
- **Fehlende Voraussetzung:** packaged client plus a PoUW miner module -> a one-click miner ships in the client and registers as a node

## 4. Komponenten-Inventur (vorher -> nachher)

| Komponente | Genesis geladen? | Vorher | Nachher | Beleg |
|---|---|---|---|---|
| Gateway / Main Runtime | ja | `tick_if_due` + `legislation_tick_if_due` im Housekeeping | zusaetzlich `startup_check()` beim ersten Tick, Warnung bei restricted | `gateway/run.py` (Housekeeping-Block) |
| Systemprompt / Context Assembly | ja | renderte den STATISCHEN `GENESIS_DIRECTIVES`-Konstanten | rendert die VERSIONIERTE Verfassung (`context_block`) inkl. Version/Hash; restricted-Banner bei Integritaetsfehler | `agent/system_prompt.py`, `agent/genesis_runtime.py::context_block` |
| Agenten / Subagenten | ja | Kind-Prompt hatte KEINEN Genesis-Block | `_build_child_system_prompt` haengt denselben Block an | `tools/delegate_tool.py` |
| Tool-Ausfuehrung | ja | keine Genesis-Pruefung | `gate_tool_call` an 3 Stellen im Tool-Loop (sequenziell, parallel, runtime-helpers) | `agent/tool_executor.py`, `agent/agent_runtime_helpers.py` |
| Skills / Skill-Erstellung | ja | ungeprueft | `skill_manage` ist mutierend -> restricted-Mode-Deny; Skill-Inhalte laufen durch den Tool-Gate | `genesis_runtime.MUTATING_TOOLS` |
| Cron / Hintergrundprozesse | ja | Cron-Sessions nutzten denselben Prompt-Builder | unveraendert + Health-Monitor als No-Agent-Cron | `cron` -> `build_system_prompt` -> `context_block` |
| A2A / Agent Mesh | ja | nur Messung (Probe `swarm`) | unveraendert (CONTEXT) | `genesis_runtime._probe_swarm` |
| Provider / lokale Modelle | ja | modellunabhaengig im Prompt | unveraendert: Block wird im Prompt gebaut, nicht im Modell | `test_the_system_prompt_carries_the_versioned_block` |
| Memory / Episodic Memory | ja | unberuehrt | unberuehrt | - |
| Self-Improvement / Code Evolution (DIR-16) | ja | `run_cycle(verify_tests=False)` -> Aemderung OHNE Regressionstests moeglich; `chain.jsonl` nicht geprueft; kein Lock | Attestation Pflicht auf jedem Pfad, `chain.jsonl`-Abgleich, Lock, Undo bei Verify-Fehler | `agent/directive_constitution.py`, `agent/directive_legislation.py` |
| Updates / Neustarts / Wiederherstellung | ja | kein Start-Check, kein Repair | `startup_check` bei jedem Prozessstart (Event-Log), `openamer genesis --repair` | `agent/genesis_runtime.py::startup_check/repair_store` |
| Desktop-App / Clients | ja | Client liest Prompt ueber denselben Builder | unveraendert; `openamer genesis --health/--constitution/--repair` als CLI | `openamer_cli/subcommands/genesis.py` |

## 5. Laufzeit-Aufrufpfade (gemessen)

1. **Kontext:** `run_agent` -> `build_system_prompt(agent)` -> `genesis_runtime.startup_check()` (einmal je Prozess) -> `context_block()` -> `constitution_snapshot()` -> `directive_constitution.load_current()` + `verify_chain()` -> `render_genesis_block(directives=...)` -> `post_workspace_parts`.
2. **Gate:** `tool_executor` (2 Pfade) / `agent_runtime_helpers` -> `genesis_runtime.gate_tool_call(name, args)` -> `decide_tool_call()` -> bei Deny: `log_violation()` -> `violations.jsonl`, Blockmeldung an das Modell.
3. **Messung:** Gateway-Housekeeping -> `genesis_runtime.tick_if_due()` -> `measure()` (24 Probes) -> `state.json` + `heartbeat` + `events.jsonl`.
4. **Gesetzgebung:** Gateway-Housekeeping -> `legislation_tick_if_due()` (6h) -> `run_cycle(verify_tests=True)` -> pytest (3 Dateien) -> `GateAttestation` -> `apply_change(...)` -> Lock -> Invariants -> Write -> `verify_chain()` inkl. `chain.jsonl` -> bei Fehler Undo.
5. **Health:** `scripts/genesis_health_monitor.py` -> `genesis_health.collect()` -> `reports/genesis/health.json`, `HEALTH.md`, `health-history.jsonl`.

## 6. Tests (echte Laeufe)

- Kanonisches Gate: `scripts/run_tests.sh` ueber 13 Dateien -> **206 tests passed, 0 failed in 16.8s**, EXIT=0 (Verifikation: `logs/suite-verdict-targeted.json` passed=206 failed=0).
- Gesundheitslauf: `python scripts/genesis_health_monitor.py --once --tests` -> **181 passed in 19.22s** ueber 10 Dateien, `tests.passed=true` in `reports/genesis/health.json`.
- Neue Testdateien:
  - `tests/agent/test_genesis_enforcement.py` (47 Tests): 24 parametrisierte Direktiven-Integrationstests, Context Assembly, Amendment->Prompt, Gate (Store-Schreibzugriff, geschuetzte Zahl, Shell, Ledger), Restricted Mode, Subagent-Prompt, Neustart, Repair.
  - `tests/agent/test_genesis_dir16_security.py` (22 Tests): Attestation-Pflicht, Protected-IDs, GENESIS-Replay, Ledger-Tamper (Reason/fehlende/extra Zeile/fehlende Datei), Undo nach Verify-Fehler, Lock-Timeout, Stale-Lock, 6 parallele Writer, Gate blockt Zyklus.
  - `tests/agent/test_genesis_health.py` (6 Tests).
  - `tests/run_agent/test_tool_call_guardrail_runtime.py`: 2 neue Tests, die den Gate im echten Tool-Loop beweisen (Aufruf wird nicht ausgefuehrt, Meldung enthaelt DIR-16, Ledger geschrieben).
  - `tests/gateway/test_genesis_housekeeping.py`: 2 neue Tests (Startup-Check laeuft, restricted wird geloggt ohne den Loop zu killen).
- Bestehende Tests angepasst: `tests/agent/test_directive_constitution.py` (Gate-Attestation an 8 direkten `apply_change`-Aufrufen, Fake-Runner fuer den Zyklus-Test) -- die Refusals selbst sind unveraendert.
- Kein Fehlschlag in den Genesis-Dateien. Nicht hier geprueft (eigener CI-Lauf): gesamte Suite.

## 7. Verbleibende Luecken (ehrlich)

- **20 von 24 Direktiven sind CONTEXT oder GATED, nicht ENFORCED.** Fuer sie gibt es keinen Pre-Execution-Refusal; sie sind Prompt-Regel + kontinuierliche Messung. Nur DIR-16 (Aenderungsmechanismus) und der Wortlaut-Schutz von DIR-03/20/22 sind durch Tests als wirkende Refusals belegt.
- **GATED bleibt GATED**: DIR-02 (RPC/Treasury/DEX), DIR-04 (Kernel), DIR-06 (Evolutions-Engine nicht im Baum), DIR-07 (kein Ledger), DIR-08, DIR-10 (Labor), DIR-11 (Quantum-SDK), DIR-13 (Sprachpaket), DIR-14 (Nanobot), DIR-15 (Weltraum), DIR-19 (DePIN-Registry), DIR-23 (Off-Ramp) -- Hardware/Netzwerk/Kapital/Labor, nicht durch Code zu schliessen.
- **Wortlaut-Schutz ist kein Krypto-Schutz**: `GateAttestation` ist ein In-Process-Vertrag; ein Aufrufer, der eine Attestation faelscht, hinterlaesst sie im Versionsdatensatz (Audit), aber sie ist nicht signiert.
- **Restricted Mode ist fail-closed fuer mutierende Tools**; die Reparatur geht nur ueber die CLI (`openamer genesis --repair`) -- beabsichtigt, aber ein Operator braucht dafuer eine Shell.
- **Cron/Desktop**: beide erben den Prompt-Block ueber denselben Builder; ein eigener End-to-End-Test mit laufendem Gateway steht aus (Gateway-Neustart noetig, um die neue Version zu laden).
- **Prompt-Kosten**: der Block ist 7823 Zeichen (~1955 Tokens) pro Prompt, auch fuer Subagenten.

## 8. Ressourcenverbrauch

- Health-Lauf inkl. 181 Tests: 19.22 s Wall-Clock, 10 Testdateien, keine GPU.
- Regelmaessiger Health-Lauf ohne Tests: reine Datei-Reads + 24 Probes (Sekundenbereich).
- Laufzeit-Overhead pro Prompt: 1 `constitution_snapshot` (Verzeichnis-Listing, gecacht ueber Fingerprint) + 1 Render.
- Laufzeit-Overhead pro Tool-Call: 1 JSON-Dump der Argumente + 3 String-Vergleiche; kein Netzwerk, kein Unterprozess.
- Diff gegen origin/main bei der Messung: 14 files changed, 822 insertions(+), 41 deletions(-)
- Gemergt als PR #872, Commit `e7d945eae2` auf `main` (2026-12-29T13:53:59Z)
- Geaenderte/neue Dateien: 14 geaendert, 7 neu (Code, Tests, Health-/Report-Dateien, Monitor-Skript).
