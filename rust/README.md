# OpenAmer hot-path islands, in Rust

This directory holds the parts of OpenAmer that are ported to Rust — and only
those. It is deliberately **not** a rewrite of the system.

## The verdict (measured 2026-11-30)

OpenAmer stays Python at its core. Rust is used as **islands on the hot path**,
behind a C ABI (`cdylib` + `ctypes`), so a caller cannot tell the difference:
same function signatures, same results, and a pure-Python fallback that takes
over the moment a shared library is missing.

A responsibility is ported here only when **all three** hold:

1. it is on a hot path (runs every turn, or on every request), and
2. it is **>= 5x faster** *or* saves **>= 200 MB RAM** (measured, not assumed), and
3. **behavioural parity is proven** against the Python original.

Bit-exactness is required only where bits are the contract (RNG seeds, hashes,
serialisation). Everywhere else the gate is behavioural: identical ordering and
scores within 1e-12 — which is what a caller can actually observe.

| Crate | Python original | Measured speed-up | Parity |
|---|---|---|---|
| `openamer-embed` | `scripts/embeddings.py` | **10.3x** | max abs. diff **1.4e-16** (~1 ULP), ranking identical |
| `openamer-recall` | `scripts/episode_recall.py` (load + rank) | **22.0x** (3.34 s -> 0.15 s per turn) | score/sim diff **0.0**, hit order identical |
| `openamer-core` | research crate (episodic store) | — | 4 unit tests |

Both gates are runnable from the repository root:

```bash
python scripts/verify_embed_parity.py
python scripts/verify_recall_parity.py
```

`openamer-recall` ranks the binary index built by `scripts/recall_index.py`,
which keeps the same vectors and texts in three append-friendly files under
`memory/recall_index/` so the per-turn path becomes a mmap plus a native rank
instead of a 74 MB `json.loads`.

## Build

```bash
cargo build --release
cargo test
./target/release/openamer-embed --selftest    # determinism, norm, empty, semantic ordering
./target/release/openamer-recall --selftest   # tokenizer + rank ordering
```

Then place the shared libraries where the Python hot path looks for them:

```
openamer/lib/openamer_embed.dll     # (or .so / .dylib on Linux/macOS)
openamer/lib/openamer_recall.dll
```

`rust/lib/` and `rust/target/release/` are also searched. Without the
libraries, `scripts/embeddings.py` and `scripts/episode_recall.py` fall back to
numpy / pure Python — slower, same results. Nothing breaks.

## Why not a full rewrite

The bottleneck of OpenAmer is not Python — it is LLM/API latency. A full port is
months of work with a behavioural risk in every module, for a few percent of CPU
that is not the constraint. The islands are the honest version: measured,
parity-proven, and removable.

## Crates

- `openamer-embed` — the deterministic char-n-gram embedding + cosine.
- `openamer-recall` — the episodic recall rank over the binary index built by
  `scripts/recall_index.py`.
- `openamer-core` — research crate (episodic store with semantic search).

Planned (not started): `openamer-store` (state.db / mission ledger),
`openamer-cron`, `openamer-skills`, `openamer-mesh`, `openamer-gateway`,
`openamer-cli`, `openamer-os` — each only if it passes the rule above.
