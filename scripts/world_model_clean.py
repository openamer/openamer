#!/usr/bin/env python3
"""Clean world_model.jsonl: drop self-referential noise, classify the rest.

Measured state before this script (926 edges):
  * 200 edges are competitor-crawl titles, not system experience
  * 167 causes contain the word "recurs" because an earlier pass stored
    "If '<cause>' recurs, expect ..." as a NEW cause -- the model feeding on
    its own output. Nested up to three levels deep.
  * 29 causes are literally "failure pattern unclassified" -- the classifier
    stored its own verdict as an observation.
  * 601 edges share one effect string, so the target is constant.
  * rsi_cycle.categorise() leaves 436 edges (47%) in "other" because it has no
    "script" kind, although 121 causes say "script failed"/"exited with code".

This script writes memory/world_model.clean.jsonl. The original is never
modified -- a backup is made first, and the clean file is a separate store so
both can be compared.
"""
import collections
import json
import os
import pathlib
import re
import shutil
import sys
from datetime import datetime, timezone

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
WM = HOME / "memory" / "world_model.jsonl"
CLEAN = HOME / "memory" / "world_model.clean.jsonl"

sys.path.insert(0, str(HOME / "scripts" / "training"))

# Additional kinds rsi_cycle.categorise() does not know but the corpus needs.
EXTRA = [
    ("script", r"\bscripts?\b|exited with code|data-collection|wrapper"),
    ("meta",   r"pattern unclassified|^if '.*recurs|\brecurs\b"),
]

STALE_EFFECTS = {
    "needs investigation and root-cause fix",
    "recurring failure needs root-cause fix before next run",
    "agent needs to fix root cause to prevent recurrence",
}


def is_self_referential(cause: str, effect: str) -> bool:
    """A cause that merely quotes a previous cause is not new information."""
    c = (cause or "").lower()
    e = (effect or "").lower()
    if "recurs" in c or "recurs" in e:
        return True
    if "pattern unclassified" in c:
        return True
    if c.startswith("if '") or c.startswith('if "'):
        return True
    if e.startswith("if '") or e.startswith('if "'):
        return True
    return False


def classify(cause: str) -> str:
    from rsi_cycle import categorise
    base = categorise(cause)
    if base != "other":
        return base
    t = re.sub(r"^(system error|error|warning)\s*:\s*", "", (cause or "").lower())
    for name, pat in EXTRA:
        if re.search(pat, t):
            return name
    return "other"


def main() -> int:
    if not WM.exists():
        print(f"missing {WM}")
        return 2

    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    backup = WM.with_name(f"world_model.jsonl.bak-{stamp}")
    shutil.copy2(WM, backup)
    print(f"backup: {backup.name}")

    kept, dropped_self, dropped_nopair = [], 0, 0
    for line in WM.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            r = json.loads(line)
        except Exception:
            dropped_nopair += 1
            continue
        cause, effect = r.get("cause", ""), r.get("effect", "")
        if not cause or not effect:
            dropped_nopair += 1
            continue
        if is_self_referential(cause, effect):
            dropped_self += 1
            continue
        r["kind_of"] = classify(cause)
        r["effect_stale"] = effect.strip().lower() in STALE_EFFECTS
        kept.append(r)

    CLEAN.write_text("\n".join(json.dumps(r, ensure_ascii=False) for r in kept) + "\n",
                     encoding="utf-8")

    print(f"\nedges in : 926")
    print(f"dropped  : {dropped_self} self-referential, {dropped_nopair} malformed")
    print(f"kept     : {len(kept)}  -> {CLEAN.name}")

    kinds = collections.Counter(r["kind_of"] for r in kept)
    print(f"\n{'kind':12} {'edges':>6} {'share':>7}")
    for k, n in kinds.most_common():
        print(f"{k:12} {n:>6} {n/len(kept)*100:>6.1f}%")

    stale = sum(1 for r in kept if r["effect_stale"])
    live = len(kept) - stale
    print(f"\neffect is a placeholder: {stale}/{len(kept)} ({stale/len(kept)*100:.1f}%)")
    print(f"edges with a REAL effect : {live}")

    by = collections.defaultdict(collections.Counter)
    for r in kept:
        by[r["kind_of"]][r["effect"].strip()] += 1
    print("\nkind -> can it predict the effect?")
    for k, n in kinds.most_common():
        eff = by[k]
        top, cnt = eff.most_common(1)[0]
        print(f"  {k:12} n={n:>4} distinct={len(eff):>3} dominant={cnt/n*100:>5.1f}%")

    out = HOME / "reports" / "world_model_clean_report.json"
    out.write_text(json.dumps({
        "original_edges": 926,
        "dropped_self_referential": dropped_self,
        "dropped_malformed": dropped_nopair,
        "kept": len(kept),
        "kinds": dict(kinds),
        "stale_effect_edges": stale,
        "real_effect_edges": live,
        "backup": backup.name,
    }, indent=1), encoding="utf-8")
    print(f"\nwrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
