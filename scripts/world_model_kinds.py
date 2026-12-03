#!/usr/bin/env python3
"""Classify the failure reports in world_model.jsonl into real failure KINDS.

Why: 601 of 926 edges carry the same effect string ("needs investigation"),
so the target variable is constant and nothing can be predicted from it. Before
any model can learn, the input has to be a small closed set of kinds instead of
694 unique free-text sentences.

Output: reports/world_model_kinds.json with the per-kind counts and examples,
plus a check of whether the kinds already predict anything.
"""
import collections
import json
import os
import pathlib
import re

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
WM = HOME / "memory" / "world_model.jsonl"

# Ordered: first match wins. Each pattern is anchored on evidence words that
# actually occur in the corpus, not invented vocabulary.
KINDS = [
    ("crawl",       r"^competitor update|^if 'competitor"),
    ("rsi",         r"^rsi prediction"),
    ("test_fail",   r"test|pytest|assert|suite"),
    ("timeout",     r"timeout|timed out|deadline|hang"),
    ("disk",        r"\bdisk\b|no space|enospc|write error|storage"),
    ("memory",      r"\bram\b|memory|oom|out of memory"),
    ("network",     r"network|connection|socket|dns|http|curl|fetch"),
    ("permission",  r"permission|access denied|eacces|admin|elevat"),
    ("auth",        r"auth|token|credential|401|403|login|unauthor"),
    ("git",         r"\bgit\b|merge|rebase|worktree|branch"),
    ("import",      r"importerror|modulenotfound|no module|import "),
    ("syntax",      r"syntaxerror|syntax error|indentation|unexpected token"),
    ("config",      r"config|yaml|\.env|environment variable|setting"),
    ("build",       r"build|compile|electron|npm|webpack|bundle"),
    ("model",       r"model|llm|openrouter|provider|api rate|inference"),
    ("script",      r"script|watchdog|cron|job"),
]


def classify(cause: str) -> str:
    c = cause.lower().strip()
    for name, pat in KINDS:
        if re.search(pat, c):
            return name
    return "unclassified"


def main() -> int:
    rows = []
    dropped = 0
    for line in WM.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            r = json.loads(line)
        except Exception:
            dropped += 1
            continue
        if "cause" in r and "effect" in r:
            rows.append(r)
        else:
            dropped += 1

    kinds = collections.Counter(classify(r["cause"]) for r in rows)
    total = len(rows)

    print(f"edges={total}  unusable={dropped}")
    print(f"{'kind':14} {'count':>6} {'share':>7}")
    for k, n in kinds.most_common():
        print(f"{k:14} {n:>6} {n/total*100:>6.1f}%")

    # does the kind predict the effect at all?
    by_kind = collections.defaultdict(collections.Counter)
    for r in rows:
        by_kind[classify(r["cause"])][r["effect"].strip()] += 1

    print("\npredictive power per kind (distinct effects / dominant share):")
    summary = {}
    for k, n in kinds.most_common():
        eff = by_kind[k]
        dominant, cnt = eff.most_common(1)[0]
        summary[k] = {
            "count": n,
            "distinct_effects": len(eff),
            "dominant_effect": dominant,
            "dominant_share": round(cnt / n, 3),
        }
        print(f"  {k:14} n={n:>4} effects={len(eff):>3} dominant={cnt/n*100:>5.1f}%  {dominant[:44]}")

    out = HOME / "reports" / "world_model_kinds.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({
        "total_edges": total,
        "kinds": dict(kinds),
        "predictive": summary,
        "note": "dominant_share near 1.0 means the kind adds nothing: it maps to "
                "the same effect string as everything else.",
    }, indent=1), encoding="utf-8")
    print(f"\nwrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
