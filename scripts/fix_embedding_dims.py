#!/usr/bin/env python3
# encoding: utf-8
"""Repair episodes whose stored vector lives in a different embedding space.

Why (measured 2026-11-30):

The active store is 384-dim (scripts/embeddings.py, deterministic char-n-gram,
some rows served by the Rust cdylib). But 388 of 1,771 episodes carried
768-dim vectors — the nomic-embed-text space used by scripts/training/*. The
two are not comparable: embeddings.cosine() used to `zip()` them, which
truncated the 768 to 384 and returned a plausible, wrong score. Recall was
silently blind to those 388 rows.

The repair is cheap and lossless because embed() is deterministic and the
`text` is still there: recompute 384-dim from the text. No episode is dropped.

    python scripts/fix_embedding_dims.py --dry-run     # report only
    python scripts/fix_embedding_dims.py               # rewrite in place

Writes atomically (staging file + os.replace) so a killed run cannot leave a
half-written store. Never touches rows that are already the target dimension.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import uuid
from collections import Counter
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

HOME = Path(os.environ.get("OPENAMER_HOME")
            or (Path.home() / "AppData" / "Local" / "openamer-laptop"))
STORE = HOME / "memory" / "longterm_episodes.jsonl"


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dry-run", action="store_true",
                    help="report the dimension histogram and what would change")
    ap.add_argument("--store", default=str(STORE))
    args = ap.parse_args(argv)

    store = Path(args.store)
    if not store.exists():
        print(f"no store at {store}")
        return 1

    from embeddings import embed, EMBED_DIM  # noqa: E402

    rows: list[dict] = []
    bad_lines = 0
    with store.open(encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                bad_lines += 1

    dims = Counter(len(r["embedding"]) for r in rows if r.get("embedding"))
    targets = [r for r in rows
               if r.get("embedding") and len(r["embedding"]) != EMBED_DIM]
    textless = [r for r in targets if not r.get("text")]

    print(json.dumps({
        "store": str(store),
        "rows": len(rows),
        "unparseable_lines": bad_lines,
        "dims_before": {str(k): v for k, v in sorted(dims.items())},
        "target_dim": EMBED_DIM,
        "to_recompute": len(targets),
        "of_those_without_text": len(textless),
        "dry_run": args.dry_run,
    }, indent=1))

    if args.dry_run or not targets:
        return 0

    fixed = failed = skipped = 0
    for row in targets:
        text = row.get("text")
        if not text:
            # No text, no honest vector. Leave the row as it is; the loader
            # skips mismatched dimensions rather than inventing a score.
            skipped += 1
            continue
        try:
            vec = embed(text)
        except Exception:
            failed += 1
            continue
        if not vec or len(vec) != EMBED_DIM:
            failed += 1
            continue
        row["embedding"] = vec
        fixed += 1

    staging = store.with_suffix(f".{os.getpid()}.{uuid.uuid4().hex[:8]}.new")
    with staging.open("w", encoding="utf-8") as fh:
        for row in rows:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")
    os.replace(staging, store)

    after = Counter(len(r["embedding"]) for r in rows if r.get("embedding"))
    print(json.dumps({"fixed": fixed, "failed": failed, "without_text": skipped,
                      "dims_after": {str(k): v for k, v in sorted(after.items())},
                      "written": str(store)}, indent=1))
    return 0 if failed == 0 else 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
