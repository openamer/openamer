#!/usr/bin/env python3
"""rsi_cycle.py -- falsifiable predictions over the world-model store.

The half of the RSI loop that can record a MISS.

Shape of a prediction (both sides countable straight from the store, no
embeddings, no paraphrase matching, no self-reference):

    If <CATEGORY> is active now, expect >= N more <CATEGORY> events within H
    hours.  N is max(1, round(mean events per window in the past window_h)).

Why this shape: a consequence that is a fixed string can never be observed in
the store, so it can never be falsified. Only counts can be.

Commands (all accept --json):
    once                  predict + evaluate (this is what the cron runs)
    predict               write open predictions for active categories
    evaluate              score predictions whose window has elapsed
    learn                 per-category calibration from scored predictions
    report                Brier score, correct/wrong, per-category accuracy

Every estimator takes `as_of`. An estimator anchored at `now` while scoring a
prediction from the past puts the outcome inside its own input (lookahead
leakage), which reads on the report as a suspiciously perfect score.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import uuid
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME")
            or (Path.home() / "AppData" / "Local" / "openamer-laptop"))
WORLD = HOME / "memory" / "world_model.jsonl"
STATE_DIR = HOME / "memory" / "rsi"
PREDICTIONS = STATE_DIR / "predictions.jsonl"
STATE = STATE_DIR / "state.json"
CALIBRATION = STATE_DIR / "calibration.json"   # adopted corrections (holdout-verified)

WINDOW_H = 24           # prediction horizon, hours
LOOKBACK_DAYS = 14      # calibration history, days
MIN_EVENTS = 8          # a category needs this many events before it earns predictions
MIN_LABELS = 5          # per-category accuracy is unmeasured below this
MIN_ACTIVE_WINDOWS = 3  # active windows needed before a conditional rate is used
FLOOR_ACTIVE = 0.10     # a category "fires" only above this rate

# Measured on this install (2026-12-09, 983 rows) -- not invented. Each entry
# is the pattern that had real volume; the long tail stays uncategorised on
# purpose rather than being forced into a bucket.
CATEGORIES = {
    "cron":          r"cron|schedule",
    "test-fail":     r"test|assert|pytest",
    "network":       r"http|timeout|connection|refused|402|429|socket",
    "file-io":       r"file|path|write|read|permission",
    "process":       r"process|kill|pid|restart|subprocess",
    "python-import": r"importerror|modulenotfound|import ",
}
_COMPILED = {k: re.compile(v) for k, v in CATEGORIES.items()}


def categorise(text) -> str:
    low = str(text or "").lower()
    for name, rx in _COMPILED.items():
        if rx.search(low):
            return name
    return "?"


# --- store ------------------------------------------------------------------

def load_rows(path: Path | None = None) -> list[dict]:
    p = path or WORLD
    if not p.exists():
        return []
    rows = []
    with p.open(encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                r = json.loads(line)
            except Exception:
                continue
            ts = _parse_ts(r.get("ts"))
            if ts is None:
                continue
            r["_ts"] = ts
            r["_cat"] = categorise(r.get("cause"))
            rows.append(r)
    rows.sort(key=lambda r: r["_ts"])
    return rows


def _parse_ts(v):
    if not isinstance(v, str):
        return None
    try:
        return datetime.fromisoformat(v.replace("Z", "+00:00")).replace(tzinfo=None)
    except Exception:
        return None


def read_predictions() -> list[dict]:
    if not PREDICTIONS.exists():
        return []
    out = []
    with PREDICTIONS.open(encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:
                continue
    return out


def write_predictions(preds: list[dict]) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = PREDICTIONS.with_suffix(".jsonl.tmp")
    with tmp.open("w", encoding="utf-8") as fh:
        for p in preds:
            fh.write(json.dumps(p, ensure_ascii=False) + "\n")
    tmp.replace(PREDICTIONS)


# --- estimator (as_of only, no lookahead) -----------------------------------

def history_stats(times: list[datetime], as_of: datetime,
                  window_h: int = WINDOW_H, lookback_days: int = LOOKBACK_DAYS) -> dict:
    """Empirical firing rate of a category from windows that ended at `as_of`.

    Only events strictly after (as_of - lookback) and at or before `as_of` are
    visible. `rate_per_day` is windowed -- dividing all-time events by the span
    inflates every threshold built on it.
    """
    start = as_of - timedelta(days=lookback_days)
    visible = [t for t in times if start < t <= as_of]
    n_windows = max(1, int(lookback_days * 24 / window_h))
    counts = []
    for i in range(n_windows):
        ws = start + timedelta(hours=i * window_h)
        we = ws + timedelta(hours=window_h)
        counts.append(sum(1 for t in visible if ws < t <= we))
    mean = sum(counts) / len(counts) if counts else 0.0
    threshold = max(1, int(round(mean)))
    fired = sum(1 for c in counts if c >= threshold)
    return {
        "mean_per_window": round(mean, 3),
        "threshold": threshold,
        "p_fire": round(fired / len(counts), 3) if counts else 0.0,
        "rate_per_day": round(len(visible) / lookback_days, 2),
        "n_windows": len(counts),
        "n_visible": len(visible),
    }


def _count_between(times: list[datetime], lo: datetime, hi: datetime) -> int:
    return sum(1 for t in times if lo < t <= hi)


# --- predict / evaluate / learn --------------------------------------------

def base_rate_when_active(times: list[datetime], as_of: datetime,
                          window_h: int = 24, lookback_days: int = 60,
                          threshold: int | None = None) -> dict | None:
    """P(next window >= threshold | this window > 0), from past windows only.

    This is the quantity `predict` actually needs, because it only fires when a
    category is active right now. The unconditional rate answers a different
    question and is measurably inverted as a probability: measured 2026-12-09 on
    147 samples, p=0.1 was followed by an event 40.9% of the time (+31pp) while
    p=0.6 was followed by one 40.0% of the time (-20pp). Scoring that as a
    probability gave Brier 0.277 -- worse than a constant at the base rate
    (0.240). Substituting this conditional estimate moves it to 0.241.

    Returns None until there are enough active windows to estimate anything.
    """
    step = timedelta(hours=window_h)
    start = as_of - timedelta(days=lookback_days)
    n_win = int(lookback_days * 24 / window_h)
    counts = [_count_between(times, start + i * step, start + (i + 1) * step)
              for i in range(n_win + 1)]
    if threshold is None:
        threshold = max(1, round(sum(counts) / max(1, len(counts))))
    active = sum(1 for i in range(len(counts) - 1) if counts[i] > 0)
    if active < MIN_ACTIVE_WINDOWS:
        return None
    fired = sum(1 for i in range(len(counts) - 1)
                if counts[i] > 0 and counts[i + 1] >= threshold)
    return {"p": round(fired / active, 4), "n_active": active,
            "threshold": threshold}


def predict(rows: list[dict], as_of: datetime | None = None,
            window_h: int = WINDOW_H) -> list[dict]:
    """One open prediction per category that is active right now."""
    as_of = as_of or datetime.now()
    by_cat: dict[str, list[datetime]] = defaultdict(list)
    for r in rows:
        if r["_cat"] != "?":
            by_cat[r["_cat"]].append(r["_ts"])

    existing = read_predictions()
    adopted = load_calibration()
    open_cats = {p["category"] for p in existing if p.get("status") == "open"}
    new = []
    for cat, times in by_cat.items():
        if cat in open_cats:
            continue
        if len(times) < MIN_EVENTS:
            continue
        st = history_stats(times, as_of, window_h)
        cal = base_rate_when_active(times, as_of, window_h)
        # only predict for a category that is actually firing now
        recent = _count_between(times, as_of - timedelta(hours=window_h), as_of)
        if recent == 0:
            continue
        deadline = as_of + timedelta(hours=window_h)
        new.append({
            "id": f"prd_{uuid.uuid4().hex[:12]}",
            "ts": as_of.isoformat(),
            "deadline": deadline.isoformat(),
            "category": cat,
            "threshold": st["threshold"],
            "window_h": window_h,
            "p_fire": st["p_fire"],
            "p_calibrated": (adopted[cat] if isinstance(adopted.get(cat), (int, float))
                             else (cal or {}).get("p")),
            "p_source": ("adopted" if isinstance(adopted.get(cat), (int, float))
                         else "estimate"),
            "rate_per_day": st["rate_per_day"],
            "mean_per_window": st["mean_per_window"],
            "recent_count": recent,
            "status": "open",
        })
    if new:
        write_predictions(existing + new)
    return new


def evaluate(rows: list[dict], now: datetime | None = None) -> list[dict]:
    """Score every open prediction whose window has elapsed.

    `wrong` is reachable by construction: a category that was firing and then
    went quiet lands below its threshold and scores 0.
    """
    now = now or datetime.now()
    preds = read_predictions()
    by_cat: dict[str, list[datetime]] = defaultdict(list)
    for r in rows:
        if r["_cat"] != "?":
            by_cat[r["_cat"]].append(r["_ts"])

    scored = []
    for p in preds:
        if p.get("status") != "open":
            continue
        deadline = _parse_ts(p.get("deadline"))
        if deadline is None or deadline > now:
            continue
        lo = _parse_ts(p.get("ts"))
        observed = _count_between(by_cat.get(p["category"], []), lo, deadline)
        outcome = 1 if observed >= p["threshold"] else 0
        p["observed"] = observed
        p["outcome"] = outcome
        p["status"] = "correct" if outcome else "wrong"
        p["scored_at"] = now.isoformat()
        scored.append(p)
    if scored:
        write_predictions(preds)
    return scored


def learn(preds: list[dict] | None = None) -> dict:
    """Per-category accuracy. Below MIN_LABELS it is `null` -- unmeasured, not 0.5."""
    preds = preds if preds is not None else read_predictions()
    per: dict[str, Counter] = defaultdict(Counter)
    for p in preds:
        if p.get("status") in ("correct", "wrong"):
            per[p["category"]][p["status"]] += 1
    out = {}
    for cat, c in per.items():
        n = c["correct"] + c["wrong"]
        out[cat] = {
            "n": n,
            "correct": c["correct"],
            "wrong": c["wrong"],
            "accuracy": round(c["correct"] / n, 3) if n >= MIN_LABELS else None,
            "note": None if n >= MIN_LABELS else f"unmeasured: n={n} < {MIN_LABELS}",
        }
    return out


def brier(preds: list[dict]) -> dict:
    """Brier over scored predictions.

    Uses `p_calibrated` (P(fire next | active now)) when present, because the
    unconditional `p_fire` is measurably inverted as a probability -- see
    base_rate_when_active(). `brier_raw` keeps the old number so the
    improvement stays visible instead of being silently replaced.
    """
    scored = [p for p in preds if p.get("status") in ("correct", "wrong")]
    if not scored:
        return {"n": 0, "brier": None, "brier_active": None, "brier_raw": None}

    def _prob(p):
        v = p.get("p_calibrated")
        return v if isinstance(v, (int, float)) else p.get("p_fire", 0)

    sq = [(_prob(p) - p["outcome"]) ** 2 for p in scored]
    sq_raw = [(p["p_fire"] - p["outcome"]) ** 2 for p in scored]
    # dead categories (p_fire ~ 0, never fire) drag the headline toward 0 without
    # measuring anything. Report the active subset separately.
    active = [p for p in scored if p.get("p_fire", 0) > FLOOR_ACTIVE]
    sq_a = [(_prob(p) - p["outcome"]) ** 2 for p in active]
    return {
        "n": len(scored),
        "brier": round(sum(sq) / len(sq), 4),
        "brier_active": round(sum(sq_a) / len(sq_a), 4) if sq_a else None,
        "n_active": len(active),
        "brier_raw": round(sum(sq_raw) / len(sq_raw), 4),
    }


# --- CLI --------------------------------------------------------------------

def _dump(obj) -> None:
    print(json.dumps(obj, indent=1, ensure_ascii=False))


def load_calibration() -> dict:
    """Adopted per-category probabilities. Empty = use the live estimate as-is."""
    try:
        return json.loads(CALIBRATION.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _prob_under(p: dict, cal: dict) -> float:
    """One prediction's probability under a calibration table."""
    v = cal.get(p.get("category"))
    if isinstance(v, (int, float)):
        return float(v)
    q = p.get("p_calibrated")
    if isinstance(q, (int, float)):
        return q
    return float(p.get("p_fire", 0.0))


def _brier_under(preds: list[dict], cal: dict) -> float | None:
    scored = [p for p in preds if p.get("status") in ("correct", "wrong")]
    if not scored:
        return None
    return sum((_prob_under(p, cal) - p["outcome"]) ** 2 for p in scored) / len(scored)


def candidate_calibration(preds: list[dict]) -> dict:
    """Per-category observed hit rate -- the correction the loop proposes."""
    hits: Counter = Counter()
    tot: Counter = Counter()
    for p in preds:
        if p.get("status") in ("correct", "wrong"):
            tot[p["category"]] += 1
            hits[p["category"]] += 1 if p.get("outcome") else 0
    cal = {cat: round(hits[cat] / n, 4)
           for cat, n in tot.items() if n >= MIN_LABELS}
    total = sum(tot.values())
    if total:
        cal["__global__"] = round(sum(hits.values()) / total, 4)
    return cal


def adopt(holdout_frac: float = 0.3, min_train: int = 20,
          min_holdout: int = 8) -> dict:
    """Fit a correction on earlier scored predictions, verify on later ones,
    persist ONLY if the holdout improves.

    This is the step that makes the loop recursive instead of decorative: it can
    refuse. A correction that wins on the data it was fitted to and loses on
    unseen data is discarded, and the refusal is logged with both numbers.
    """
    preds = sorted(
        [p for p in read_predictions() if p.get("status") in ("correct", "wrong")],
        key=lambda p: str(p.get("ts")))
    need = min_train + min_holdout
    if len(preds) < need:
        return {"adopted": False,
                "reason": f"not enough scored predictions: n={len(preds)} < {need}"}

    cut = int(len(preds) * (1 - holdout_frac))
    train, hold = preds[:cut], preds[cut:]
    if len(train) < min_train or len(hold) < min_holdout:
        return {"adopted": False,
                "reason": f"split too thin: train={len(train)} holdout={len(hold)}"}

    cand = candidate_calibration(train)
    current = load_calibration()
    b_new = _brier_under(hold, cand)
    b_old = _brier_under(hold, current)
    if b_new is None or b_old is None:
        return {"adopted": False, "reason": "no measurable holdout"}

    gain = b_old - b_new
    record = {
        "ts": datetime.now().isoformat(),
        "n_train": len(train), "n_holdout": len(hold),
        "brier_holdout_current": round(b_old, 4),
        "brier_holdout_candidate": round(b_new, 4),
        "gain": round(gain, 4),
        "adopted": gain > 0,
        "candidate": cand,
    }
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    with open(STATE_DIR / "adoption-log.jsonl", "a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    if gain > 0:
        CALIBRATION.write_text(json.dumps(cand, indent=1), encoding="utf-8")
        return {**record, "reason": f"adopted: holdout improved by {gain:.4f}"}
    return {**record, "reason": f"refused: holdout gain {gain:+.4f} <= 0"}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="falsifiable RSI prediction loop")
    ap.add_argument("cmd", choices=["once", "predict", "evaluate", "learn",
                             "adopt", "report"])
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--window-h", type=int, default=WINDOW_H)
    args = ap.parse_args(argv)

    rows = load_rows()
    now = datetime.now()

    if args.cmd == "predict":
        new = predict(rows, now, args.window_h)
        _dump([{k: p[k] for k in ("id", "category", "threshold", "p_fire", "rate_per_day")}
               for p in new]) if args.json else print(
            f"predictions: {len(new)} active ({', '.join(p['category'] for p in new) or 'none active'})")
        return 0

    if args.cmd == "evaluate":
        scored = evaluate(rows, now)
        if args.json:
            _dump([{k: p[k] for k in ("id", "category", "threshold", "observed", "status")}
                   for p in scored])
        else:
            ok = sum(1 for p in scored if p["status"] == "correct")
            print(f"scored: {len(scored)} ({ok} correct, {len(scored) - ok} wrong)")
        return 0

    if args.cmd == "adopt":
        r = adopt()
        if args.json:
            _dump(r)
        else:
            print(f"adopt: {'ADOPTED' if r.get('adopted') else 'REFUSED'} -- {r.get('reason')}")
            if r.get("gain") is not None:
                print(f"  holdout brier: current={r['brier_holdout_current']} "
                      f"candidate={r['brier_holdout_candidate']} gain={r['gain']:+.4f}")
        return 0

    if args.cmd == "learn":
        _dump(learn())
        return 0

    if args.cmd == "once":
        new = predict(rows, now, args.window_h)
        scored = evaluate(rows, now)
        dec = adopt()
        preds = read_predictions()
        stats = brier(preds)
        ok = sum(1 for p in scored if p["status"] == "correct")
        wrong_n = sum(1 for p in preds if p.get("status") == "wrong")
        if dec.get("gain") is not None:
            adopt_txt = ("adopt {} (holdout gain {:+.4f})"
                         .format("ADOPTED" if dec["adopted"] else "REFUSED", dec["gain"]))
        else:
            adopt_txt = "adopt skipped ({})".format(dec.get("reason"))
        # one line: a no_agent cron delivers stdout verbatim, so the decision
        # must not be hidden behind a second line the runner may drop.
        print(f"RSI: predictions: {len(new)} new, {len(preds)} total, "
              f"{sum(1 for p in preds if p.get('status') == 'open')} open, "
              f"{stats['n']} scored ({stats['n'] - wrong_n} correct / {wrong_n} wrong), "
              f"brier={stats['brier']} | {adopt_txt}")
        return 0

    # report
    preds = read_predictions()
    stats = brier(preds)
    per = learn(preds)
    if args.json:
        _dump({"predictions": len(preds), "brier": stats, "per_category": per})
        return 0
    total = len(preds)
    open_n = sum(1 for p in preds if p.get("status") == "open")
    wrong_n = sum(1 for p in preds if p.get("status") == "wrong")
    correct_n = sum(1 for p in preds if p.get("status") == "correct")
    print("RSI cycle -- falsifiable predictions")
    print(f"  total predictions : {total}")
    print(f"  open / correct / wrong : {open_n} / {correct_n} / {wrong_n}")
    print(f"  brier             : {stats['brier']}  (n={stats['n']})")
    print(f"  brier_active      : {stats['brier_active']}  (n_active={stats.get('n_active', 0)})")
    cal_now = load_calibration()
    if cal_now:
        cats = {k: v for k, v in cal_now.items() if not k.startswith("__")}
        print(f"  calibration       : {len(cats)} adopted  {cats}")
    else:
        print("  calibration       : none adopted (the gate refused every candidate)")
    print("  per category:")
    for cat, s in sorted(per.items()):
        acc = s["accuracy"] if s["accuracy"] is not None else s["note"]
        print(f"    {cat:14s} n={s['n']:3d}  correct={s['correct']:3d}  wrong={s['wrong']:3d}  acc={acc}")
    if not per:
        print("    (no scored predictions yet -- run `once` after the first window elapses)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
