#!/usr/bin/env python3
"""A world model that predicts and then checks itself.

The gap this closes
-------------------
The store now refuses noise (world_model_guard), but refusing noise is not a
model. A model has to say what happens NEXT and be wrong in measurable ways.

Three layers, all testable on the edges that survive the guard:

  admission   cause carries an event, effect carries a consequence   (done)
  structure   both sides map to closed classes instead of free text  (here)
  prediction  from cause class -> distribution over effect classes,
              scored leave-one-out, so a lucky constant cannot win

The point of the self-check
---------------------------
A predictor that always answers the most common class scores well on accuracy
and knows nothing. So every score is reported next to the majority-class
baseline. If the model does not beat that baseline, the honest reading is that
the structure is not there yet -- which is a result, not a failure.

Usage:
    python scripts/world_model_predict.py
"""
import collections
import json
import os
import pathlib
import sys

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
CLEAN = HOME / "memory" / "world_model.clean.jsonl"

sys.path.insert(0, str(HOME / "scripts"))
sys.path.insert(0, str(HOME / "scripts" / "training"))

# Effect classes: what KIND of consequence followed. Chosen to be small and
# closed, because a class per sentence is the defect being fixed.
EFFECT_CLASSES = [
    # Word boundaries matter: without them "use " matches inside "root-ca-use
    # fix", which scored the placeholder effect as "repaired". That bug made a
    # constant label look like a +0.231 lift.
    ("repaired",  r"\bimplement|\badd\b|\buse\b|\brotate\b|\bretry\b|\bbackoff\b|"
                  r"\block\b|\bcleanup\b|\breclaim\b|\brestart\b|\brevert\b|\bpin\b|"
                  r"\bisolate\b|free space|\bfixed\b|\bpatched\b"),
    ("degraded",  r"\bstale\b|\bslow\b|\btimeout\b|\bhang\b|\bdegrad|\breduc|\bdr(op|opp)"),
    ("failed",    r"\bfail|broke|\bcrash|\babort|\bexit|\breject|\brefus"),
    ("skipped",   r"\bskip|\bdefer\b|\bpostpone\b|not run|no result"),
    ("unknown",   r"."),
]


def effect_class(effect: str) -> str:
    import re
    t = (effect or "").lower()
    for name, pat in EFFECT_CLASSES:
        if re.search(pat, t):
            return name
    return "unknown"


def cause_class(cause: str) -> str:
    try:
        from rsi_cycle import categorise
        base = categorise(cause)
    except Exception:
        base = "other"
    if base != "other":
        return base
    import re
    t = re.sub(r"^(system error|error|warning)\s*:\s*", "", (cause or "").lower())
    for name, pat in (("script", r"\bscripts?\b|exited with code|data-collection"),
                      ("meta",   r"pattern unclassified|\brecurs\b")):
        if re.search(pat, t):
            return name
    return "other"


def load():
    if not CLEAN.exists():
        return []
    out = []
    for line in CLEAN.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            r = json.loads(line)
        except Exception:
            continue
        if r.get("cause") and r.get("effect"):
            out.append(r)
    return out


def main() -> int:
    rows = load()
    if not rows:
        print(f"no clean edges at {CLEAN}")
        return 2

    for r in rows:
        r["cc"] = cause_class(r["cause"])
        r["ec"] = effect_class(r["effect"])

    pairs = collections.Counter((r["cc"], r["ec"]) for r in rows)
    print(f"clean edges: {len(rows)}   distinct (cause_class, effect_class): {len(pairs)}\n")

    print("contingency (rows = caused, cols = effect):")
    ecs = [n for n, _ in EFFECT_CLASSES]
    hdr = "".join(f"{c:>10}" for c in ecs)
    print(f"{'':14}{hdr}")
    for cc in sorted({r["cc"] for r in rows}):
        cells = "".join(f"{pairs.get((cc, e), 0):>10}" for e in ecs)
        print(f"{cc:14}{cells}")

    # Leave-one-out prediction: for each edge, predict its effect class from
    # the remaining edges, using the most frequent effect for its cause class.
    correct = 0
    covered = 0
    detail = []
    for i, r in enumerate(rows):
        rest = rows[:i] + rows[i + 1:]
        same = collections.Counter(x["ec"] for x in rest if x["cc"] == r["cc"])
        if not same:
            detail.append((r["cc"], r["ec"], "-- none --", False))
            continue
        covered += 1
        pred = same.most_common(1)[0][0]
        hit = (pred == r["ec"])
        correct += hit
        detail.append((r["cc"], r["ec"], pred, hit))

    acc = correct / len(rows)
    cover = covered / len(rows)

    # Majority baseline: always predict the most common effect overall.
    glob = collections.Counter(r["ec"] for r in rows).most_common(1)[0]
    maj_acc = glob[1] / len(rows)

    print(f"\nleave-one-out accuracy : {acc:.3f}")
    print(f"majority-class baseline: {maj_acc:.3f}  (always '{glob[0]}')")
    print(f"edges the model could address: {cover:.1%}")
    lift = acc - maj_acc
    verdict = ("structure is present" if lift > 0.05 else
               "no lift over the baseline -- the classes do not predict yet")
    print(f"lift: {lift:+.3f}  ->  {verdict}")

    wrong = [d for d in detail if not d[3]][:8]
    if wrong:
        print("\nfirst mispredictions (cause_class, actual, predicted):")
        for cc, ec, pred, _ in wrong:
            print(f"  {cc:12} actual={ec:9} predicted={pred}")

    out = HOME / "reports" / "world_model_predict.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({
        "edges": len(rows),
        "accuracy": round(acc, 4),
        "majority_baseline": round(maj_acc, 4),
        "lift": round(lift, 4),
        "coverage": round(cover, 4),
        "verdict": verdict,
        "contingency": {f"{cc}|{ec}": n for (cc, ec), n in pairs.items()},
    }, indent=1), encoding="utf-8")
    print(f"\nwrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
