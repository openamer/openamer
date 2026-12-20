#!/usr/bin/env python3
"""rsi_cycle.py -- falsifiable predictions over the world-model store.

The half of the RSI loop that can record a MISS.

Shape of a prediction (both sides countable straight from the store, no
embeddings, no paraphrase matching, no self-reference):

    If <CATEGORY> is active now, expect >= N more <CATEGORY> events within H
    hours (past: R per 24h).  N is max(1, the empirical mean events per window).

Why this shape: a consequence that is a fixed string can never be observed in
the store, so it can never be falsified.  Only counts can be.

The outcome has three reachable values:

    correct   count >= N
    wrong     count <  N          <-- the signal that did not exist before
    open      window has not elapsed yet

Two estimators, both past-only:
  * history_stats / base_rate -- empirical window counting.  The Poisson model
    (1 - exp(-rate*H)) was measured against this store and lost: failures here
    arrive in bursts, so a rate-derived probability is overconfident exactly in
    the categories that matter.
  * base_rate_when_active -- P(fire next | active now), which is the quantity
    predict() actually needs.  Measured 2026-12-09 on 147 samples: p=0.1 was
    followed by an event 40.9% of the time (+31pp) while p=0.6 was followed by
    one 40.0% of the time (-20pp).  Scoring that as a probability gave Brier
    0.277 -- worse than a constant at the base rate (0.240).  Substituting the
    conditional estimate moves it to 0.241.

Nothing measured here is frozen on faith.  There are two gates and either one
may refuse:
  * backtest() walks the store forward, fits a per-category multiplier on the
    past half and adopts it only when it wins on the half it was not fitted on.
  * adopt() fits P(outcome) on the scored ledger and persists it only when the
    holdout Brier improves.  A refusal is logged, never silently dropped.

The ledger (LEDGER) holds one row per prediction.  evaluate() rewrites it in
place, because append-only would let an "open" copy and a "wrong" copy of the
same id coexist and make every downstream count double.

Commands:
    report      brier, correct/wrong, per-category accuracy, next to act on
    predict     write open predictions for the categories that are active
    evaluate    score the predictions whose window has elapsed
    learn       per-category calibration from scored predictions
    select      rank open predictions by expected value
    backtest    walk-forward replay with no lookahead leakage
    adopt       fit + holdout-verify a per-category probability correction
    sweep       model selection over trailing-window lengths
    once        predict + evaluate + learn + adopt + report

Every estimator takes `as_of`.  An estimator anchored at `now` while scoring a
prediction from the past puts the outcome inside its own input (lookahead
leakage), which reads on the report as a suspiciously perfect score.

Self-test (hermetic -- no Ollama, no network, temp dirs):
    python test_rsi_cycle.py
"""
from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

# world_model sits next to this file and is imported lazily (see load_edges) so
# a test can stub the store without Ollama.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# --- paths ------------------------------------------------------------------
HOME = Path(os.environ.get("OPENAMER_HOME")
            or (Path.home() / "AppData" / "Local" / "openamer-laptop"))
STATE_DIR = HOME / "memory" / "rsi"
LEDGER = STATE_DIR / "predictions.jsonl"        # one row per prediction
CALIBRATION = STATE_DIR / "calibration.json"    # sections: ledger, model, ...
ADOPTION_LOG = STATE_DIR / "adoption-log.jsonl"

MIN_SAMPLE = 5             # below this a per-category accuracy is "unmeasured"
DEFAULT_HORIZON_H = 24     # prediction window
BASE_RATE_DAYS = 14        # history window used to derive the base rate
ACTIVE_LOOKBACK_DAYS = 60  # window for P(fire next | active now)
MIN_ACTIVE_WINDOWS = 3     # active windows needed before a conditional rate is used
FLOOR_ACTIVE = 0.10        # a category "fires" only above this rate

# --- categorising -----------------------------------------------------------
# The signal table was not invented: it was fitted to the 549 facts actually in
# the store on 2026-10-31 and then checked against the counts it produced
# (other 261, competitor 120, timeout 62, test 56, memory 18, cron 12, build 9,
# learn 4, network 4, git 2, disk 1).  Order matters -- first match wins, so the
# specific signals must precede the generic ones.
_SIGNALS = [
    ("disk",       r"no space|disk full|speicherplatz|enospc|out of space"),
    ("memory",     r"memoryerror|out of memory|oom|killed|ram |ram:|swap"),
    ("permission", r"permissionerror|permission denied|access is denied|winerror 5|winerror 32"),
    ("import",     r"modulenotfound|importerror|attributeerror|no module named|typeerror"),
    # "timed out" is the phrasing real logs use ("Timed out after 600s"); the
    # bare "timeout" alternative alone missed it and the fact fell into "other".
    ("timeout",    r"timeout|timed out|deadline exceeded|took longer than"),
    ("network",    r"connection refused|connection reset|dns|ssl|socket|http error|urlerror|max retries"),
    ("build",      r"\bbuild\b|compile|linker|msb\d|error ts\d|typescript error"),
    ("test",       r"\btests?\b|pytest|failed \d+|assert|suite"),
    ("git",        r"\bgit\b|merge conflict|rebase|push rejected|cherry-pick|detached head"),
    ("cron",       r"\bcron\b|scheduled job|autotest|wrapper"),
    ("competitor", r"competitor update|competitor:"),
    ("learn",      r"active-learning|learning loop|world_explore|internet_learn|self_test|meta_learn"),
]

# Categories whose recurrence is a fact of the world rather than a defect this
# agent can fix.  Select ranks them but never proposes action on them.
NON_ACTIONABLE = {"competitor"}


def categorise(text) -> str:
    """Map a cause/effect string to one of the measured categories."""
    t = str(text or "").lower()
    # "System error: <X>" -- the prefix carries no signal, the payload does.
    t = re.sub(r"^(system error|error|warning)\s*:\s*", "", t)
    for name, pat in _SIGNALS:
        if re.search(pat, t):
            return name
    return "other"


# --- io ---------------------------------------------------------------------
def _now() -> datetime.datetime:
    return datetime.datetime.now()


def _parse_ts(value):
    """Naive local datetime, or None.  Every comparison in this module is naive."""
    if not value:
        return None
    try:
        return datetime.datetime.fromisoformat(str(value).replace("Z", "+00:00")).replace(tzinfo=None)
    except Exception:
        return None


def _read_jsonl(path: Path):
    if not path.exists():
        return []
    out = []
    with open(path, "r", encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:
                continue
    return out


def _append_jsonl(path: Path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "a", encoding="utf-8", newline="\n") as fh:
        for row in rows:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")


def _write_json(path: Path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, indent=1, ensure_ascii=False)


def read_predictions():
    return _read_jsonl(LEDGER)


def write_predictions(preds):
    """Rewrite the ledger atomically -- one row per prediction, outcome updated."""
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    tmp = LEDGER.with_suffix(".jsonl.tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        for row in preds:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")
    os.replace(tmp, LEDGER)


def _outcome(row) -> str:
    """'open' | 'correct' | 'wrong' for one ledger row.

    Two ledger generations live in the same file: the Select/Evaluate/Learn
    ledger stores `outcome` as a word, the later scoring loop stored `status` as
    the word and `outcome` as 0/1.  Reading only one of them silently drops
    half the history, so both are accepted, and a scored row is written back
    with both fields agreeing so a re-run cannot score it twice.
    """
    status = row.get("status")
    if status in ("open", "correct", "wrong"):
        return status
    outcome = row.get("outcome")
    if outcome in ("open", "correct", "wrong"):
        return outcome
    if outcome in (1, 1.0) or outcome is True:
        return "correct"
    if outcome in (0, 0.0) or outcome is False:
        return "wrong"
    return "open"


def _outcome01(row) -> float:
    return 1.0 if _outcome(row) == "correct" else 0.0


# --- the store --------------------------------------------------------------
def load_edges():
    """All world-model edges. Imported lazily so tests can stub without Ollama."""
    import world_model as wm
    return wm._load()


def _facts(edges):
    return [e for e in edges if e.get("kind", "fact") == "fact"]


def _cat_of(edge) -> str:
    return categorise(f"{edge.get('cause', '')} {edge.get('effect', '')}")


def _count_category(facts, category, start=None, end=None) -> int:
    """Distinct observed edges of `category` inside [start, end].

    Counts edges, not dup_count: a duplicate counter is 'we saw this exact
    string again', which is a property of one edge, not a new observation in
    time.  Recency is what the window is about.
    """
    n = 0
    for e in facts:
        if _cat_of(e) != category:
            continue
        ts = _parse_ts(e.get("ts"))
        if ts is None:
            continue
        if start is not None and ts <= start:
            continue
        if end is not None and ts > end:
            continue
        n += 1
    return n


def _cat_times(facts, category):
    """Timestamps of one category, ascending -- what the window loops walk."""
    out = []
    for e in facts:
        if _cat_of(e) != category:
            continue
        ts = _parse_ts(e.get("ts"))
        if ts is not None:
            out.append(ts)
    out.sort()
    return out


def _oldest(facts, as_of):
    best = None
    for f in facts:
        ts = _parse_ts(f.get("ts"))
        if ts is not None and ts <= as_of and (best is None or ts < best):
            best = ts
    return best


def base_rate(facts, category, days=BASE_RATE_DAYS, as_of=None):
    """Observed occurrences per 24h for a category, over `days` ending at `as_of`.

    `as_of` defaults to now, but a backtest MUST pass the prediction timestamp.
    Anchoring the window to `now` while scoring a prediction made 14 days ago
    is lookahead leakage: the "base rate" then contains the very events the
    prediction is supposed to be judged against, and the measured lift comes
    out as a confident 0.000 for the wrong reason.

    Returns (rate_per_day, n_observed, span_days).  `n_observed` is reported so
    a caller can tell "0.0 events/day" (quiet) from "no history" (unknown).
    """
    as_of = as_of or _now()
    start = as_of - datetime.timedelta(days=days)
    n = _count_category(facts, category, start=start, end=as_of)
    # Use the observed span rather than the nominal window when the store is
    # younger than `days` -- otherwise a 3-day-old install reports a rate
    # diluted by 11 days that never existed.
    oldest = _oldest(facts, as_of)
    span = float(days)
    if oldest is not None:
        span = max(0.5, min(float(days), (as_of - oldest).total_seconds() / 86400.0))
    return (n / span if span else 0.0), n, round(span, 2)


def history_stats(facts, category, as_of=None, horizon_h=DEFAULT_HORIZON_H,
                  days=BASE_RATE_DAYS):
    """Empirical, past-only estimate of how often `category` fires.

    The Poisson model (`1 - exp(-rate*H)`) was measured against this store and
    lost: failures here arrive in bursts, so a rate-derived Poisson probability
    is overconfident exactly in the categories that matter (competitor: Brier
    0.408 vs 0.25 for a constant 0.5).  Counting real past windows instead of
    assuming a distribution needs no such assumption and cannot be overconfident
    by construction -- if a category fired in 12 of 100 past windows, p is 0.12.

    Returns
      p_fire        empirical P(>=1 event within horizon_h), past windows only
      mean_count    mean event count per horizon window (drives the threshold)
      n_windows     how many past windows the estimate rests on
      rate_per_day  events / 24h over the same span
      span_days     how much history actually existed (young installs shrink)
    """
    as_of = as_of or _now()
    cat_facts = [f for f in facts if _cat_of(f) == category]
    oldest = _oldest(facts, as_of)
    if oldest is None:
        span_days = float(days)
    else:
        span_days = min(float(days), max(0.5, (as_of - oldest).total_seconds() / 86400.0))

    empty = {"p_fire": None, "mean_count": None, "n_windows": 0,
             "rate_per_day": 0.0, "span_days": round(span_days, 2)}
    if not cat_facts:
        return empty

    start = as_of - datetime.timedelta(days=span_days)
    n_hours = max(2, int((as_of - start).total_seconds() // 3600) + 1)

    # hourly counts over [start, as_of]
    counts = [0] * (n_hours + 1)
    for f in cat_facts:
        ts = _parse_ts(f.get("ts"))
        if ts is None or ts <= start or ts > as_of:
            continue
        idx = int((ts - start).total_seconds() // 3600)
        if 0 <= idx < n_hours:
            counts[idx] += 1

    # prefix sums -> O(1) count for any window
    pref = [0] * (n_hours + 2)
    for i in range(n_hours + 1):
        pref[i + 1] = pref[i] + counts[i]

    def window(a, b):                      # events in hours [a, b)
        b = min(b, n_hours + 1)
        return pref[b] - pref[a] if b > a else 0

    H = max(1, int(round(horizon_h)))
    # Events INSIDE the window.  Using len(cat_facts) here counted the whole
    # history while dividing by the window span, which reported 18.21/24h for a
    # category that actually ran 1.50/24h and inflated every threshold built on
    # it.  `counts` already covers exactly [start, as_of].
    n_events = sum(counts)
    rate = round(n_events / span_days, 3) if span_days else 0.0

    # every window that ENDS at or before `as_of` is legitimate evidence
    n_win = max(0, (n_hours + 1) - H)
    if n_win <= 0:
        # not a full horizon of history yet -> rate only, no probability claim
        return {"p_fire": None, "mean_count": None, "n_windows": 0,
                "rate_per_day": rate, "span_days": round(span_days, 2)}

    fired = 0
    total = 0
    for j in range(n_win):
        c = window(j, j + H)
        total += c
        if c >= 1:
            fired += 1
    return {
        "p_fire": round(fired / n_win, 3),
        "mean_count": round(total / n_win, 3),
        "n_windows": n_win,
        "rate_per_day": rate,
        "span_days": round(span_days, 2),
    }


def _count_between(times, lo, hi) -> int:
    """Events with lo < ts <= hi.  Half-open on the left so a fact sitting
    exactly on the prediction timestamp cannot satisfy it."""
    return sum(1 for t in times if lo < t <= hi)


def base_rate_when_active(facts, category, as_of=None, horizon_h=DEFAULT_HORIZON_H,
                          days=ACTIVE_LOOKBACK_DAYS, threshold=None):
    """P(next window >= threshold | this window > 0), from past windows only.

    This is the quantity `predict` actually needs, because it only fires when a
    category is active right now.  The unconditional rate answers a different
    question and is measurably inverted as a probability: measured 2026-12-09 on
    147 samples, p=0.1 was followed by an event 40.9% of the time (+31pp) while
    p=0.6 was followed by one 40.0% of the time (-20pp).  Scoring that as a
    probability gave Brier 0.277 -- worse than a constant at the base rate
    (0.240).  Substituting this conditional estimate moves it to 0.241.

    Returns None until there are enough active windows to estimate anything.
    """
    as_of = as_of or _now()
    times = _cat_times(facts, category)
    if not times:
        return None
    step = datetime.timedelta(hours=horizon_h)
    start = as_of - datetime.timedelta(days=days)
    n_win = int(days * 24 / horizon_h)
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


def threshold_for(rate_per_day, horizon_h, mean_count=None):
    """Events we demand to call the pattern 'still running'.

    Prefers the empirical mean count per window (history_stats.mean_count);
    falls back to the rate projection when no window history exists.  Minimum
    1 -- a prediction of ">= 0 events" is not a prediction.
    """
    if mean_count is not None:
        return max(1, int(round(mean_count)))
    expected = rate_per_day * (horizon_h / 24.0)
    return max(1, int(round(expected)))


# --- predict ----------------------------------------------------------------
def predict(horizon_h=DEFAULT_HORIZON_H, min_rate=0.1, mirror=True, edges=None):
    """Propose one falsifiable prediction per active category.

    Skips categories whose measured rate is below `min_rate` (their threshold
    would be a coin flip) and categories already carrying an OPEN prediction.
    """
    edges = load_edges() if edges is None else edges
    facts = _facts(edges)
    open_cats = {p.get("category") for p in read_predictions() if _outcome(p) == "open"}

    model_corr = _active_correction()
    adopted = load_calibration()
    candidates = {}
    for cat in {_cat_of(f) for f in facts}:
        st = history_stats(facts, cat, horizon_h=horizon_h)
        if st["rate_per_day"] >= min_rate:
            candidates[cat] = st

    made = []
    now = _now()
    for cat, st in sorted(candidates.items(), key=lambda kv: -kv[1]["rate_per_day"]):
        if cat in open_cats:
            continue
        n_thr = threshold_for(st["rate_per_day"], horizon_h, st["mean_count"])
        p_raw = st["p_fire"]
        p_fire = None if p_raw is None else round(
            min(0.98, max(0.02, p_raw * model_corr.get(cat, 1.0))), 3)
        # Prefer a holdout-adopted probability, then the conditional estimate,
        # then the raw empirical one.  `p_source` records which was used, so a
        # later reader cannot mistake an estimate for a calibrated number.
        cond = base_rate_when_active(facts, cat, as_of=now, horizon_h=horizon_h)
        if isinstance(adopted.get(cat), (int, float)):
            p_cal, p_src, p_n = float(adopted[cat]), "adopted", cond and cond["n_active"]
        elif cond is not None:
            p_cal, p_src, p_n = cond["p"], "conditional", cond["n_active"]
        else:
            p_cal, p_src, p_n = p_fire, "estimate", None
        row = {
            "id": f"{now.strftime('%Y%m%dT%H%M%S')}-{cat}",
            "ts": now.isoformat(),
            "category": cat,
            "horizon_h": horizon_h,
            "threshold": n_thr,
            "p_fire": p_fire,
            "p_fire_raw": p_raw,
            "p_calibrated": p_cal,
            "p_source": p_src,
            "p_n_active": p_n,
            "correction": round(model_corr.get(cat, 1.0), 3),
            "base_rate_per_day": st["rate_per_day"],
            "base_rate_n": st["n_windows"],
            "base_rate_span_days": st["span_days"],
            "claim": (
                f"If '{cat}' is active, expect >= {n_thr} more '{cat}' events within "
                f"{horizon_h}h (past: {st['rate_per_day']:.2f}/24h, "
                f"fired in {('?' if p_fire is None else format(p_fire, '.0%'))} of "
                f"{st['n_windows']} windows over {st['span_days']:.1f}d)."
            ),
            "outcome": "open",
            "count": None,
        }
        made.append(row)

    if made:
        _append_jsonl(LEDGER, made)
        if mirror:
            try:
                import world_model as wm
                for row in made:
                    wm.observe("RSI prediction window opened", row["claim"],
                               kind="prediction",
                               confidence=row["p_fire"] if row["p_fire"] is not None else 0.5)
            except Exception as exc:      # embedding/Ollama down must not lose the ledger
                print(f"[rsi] mirrored to world model: FAILED ({exc})", file=sys.stderr)
    return made


# --- evaluate ---------------------------------------------------------------
def evaluate(edges=None, ledger=None, persist=True):
    """Score every prediction whose window has elapsed -- including misses.

    This is the half of the loop that did not exist: `wrong` is a reachable
    outcome here.
    """
    edges = load_edges() if edges is None else edges
    facts = _facts(edges)
    ledger = read_predictions() if ledger is None else ledger

    now = _now()
    scored = []
    for row in ledger:
        if _outcome(row) != "open":
            continue
        start = _parse_ts(row.get("ts"))
        if start is None:
            continue
        hours = float(row.get("horizon_h", row.get("window_h", DEFAULT_HORIZON_H)))
        end = start + datetime.timedelta(hours=hours)
        if now < end:                       # window still open -> unmeasured, not a win
            continue
        count = _count_category(facts, row["category"], start=start, end=end)
        row["count"] = count
        row["outcome"] = "correct" if count >= int(row["threshold"]) else "wrong"
        if "status" in row:                 # keep the two fields from disagreeing
            row["status"] = row["outcome"]
        row["evaluated_at"] = now.isoformat()
        scored.append(row)

    if scored and persist:
        write_predictions(ledger)
    return scored


# --- backtest ---------------------------------------------------------------
def backtest(days=14, horizon_h=DEFAULT_HORIZON_H, min_rate=0.1, step_h=1, edges=None,
             fit_frac=0.5, persist=False):
    """Walk-forward replay: propose at t, score at t+H, using ONLY facts <= t.

    Without this the loop cannot be judged today -- every freshly proposed
    prediction needs its window to elapse first.  The replay gives a measured
    hit rate now, with no lookahead leakage: `history_stats(..., as_of=t)` and
    the outcome window both sit strictly on the far side of the decision point.

    Two numbers, and the difference between them matters:

      brier          mean over ALL samples.  Categories that never fire (cron,
                     import, network at 0.0000 each) contribute a perfect score
                     and drag the mean down -- a headline this good is mostly an
                     artifact of dead categories.
      brier_active   mean over categories whose fired_rate > 0.1.  This is the
                     honest one.

    Learning is fitted on the first `fit_frac` of the walk and measured on the
    rest.  Fitting a per-category correction on the same rows you then report
    would be in-sample and prove nothing, so `holdout.*` is the number that
    counts.
    """
    edges = load_edges() if edges is None else edges
    facts = _facts(edges)
    stamps = sorted(ts for ts in (_parse_ts(f.get("ts")) for f in facts) if ts is not None)
    if len(stamps) < 2:
        return {"status": "not enough history", "samples": 0}

    now = _now()
    start = max(stamps[0] + datetime.timedelta(days=1), now - datetime.timedelta(days=days))
    cats = sorted({_cat_of(f) for f in facts})
    H = datetime.timedelta(hours=horizon_h)

    samples = []
    t = start
    step = datetime.timedelta(hours=step_h)
    while t + H <= now:
        past = [f for f in facts if (_parse_ts(f.get("ts")) or now) <= t]
        for cat in cats:
            st = history_stats(past, cat, as_of=t, horizon_h=horizon_h)   # <-- as_of=t
            if st["rate_per_day"] < min_rate or st["p_fire"] is None:
                continue
            end = t + H
            count = _count_category(facts, cat, start=t, end=end)
            samples.append({
                "t": t.isoformat(),
                "cat": cat,
                "p": st["p_fire"],                       # empirical, past-only
                "o": 1.0 if count >= 1 else 0.0,
                "count": count,
                "thr": threshold_for(st["rate_per_day"], horizon_h, st["mean_count"]),
                "persisted": 1.0 if _count_category(
                    past, cat, start=t - datetime.timedelta(hours=24), end=t) >= 1 else 0.0,
            })
        t += step

    if not samples:
        return {"status": "no samples", "samples": 0}

    # ---- split: fit corrections on the past half, judge on the recent half
    mid = samples[len(samples) // 2]["t"] if len(samples) > 1 else samples[0]["t"]
    if fit_frac <= 0:
        train, test = [], samples
    else:
        train = [s for s in samples if s["t"] < mid]
        test = [s for s in samples if s["t"] >= mid]

    corrections = {}
    if train:
        by = {}
        for s in train:
            slot = by.setdefault(s["cat"], [0.0, 0.0, 0])
            slot[0] += s["p"]
            slot[1] += s["o"]
            slot[2] += 1
        for cat, (psum, osum, n) in by.items():
            mean_p, fired = psum / n, osum / n
            if mean_p >= 0.02:                 # too rare to correct on noise
                corrections[cat] = max(0.2, min(3.0, fired / mean_p))
    # ADOPTION GATE.  Measured 2026-10-31 on this store: freezing a correction
    # fitted on the past half made the held-out Brier WORSE by 0.0130 (-0.0254
    # on the active categories) -- this store is non-stationary and the trailing
    # estimator was already adapting.  A correction is therefore only adopted
    # when it earns its place on data it was NOT fitted on.
    def _score(rows, apply_correction):
        tot = n = 0.0
        per = {}
        for s in rows:
            p = s["p"]
            if apply_correction:
                p = min(0.98, max(0.02, p * corrections.get(s["cat"], 1.0)))
            bs = (p - s["o"]) ** 2
            tot += bs
            n += 1
            slot = per.setdefault(s["cat"], {"n": 0, "brier": 0.0, "p": 0.0,
                                             "o": 0.0, "correct": 0, "fired": 0,
                                             "thr": 0.0})
            slot["n"] += 1
            slot["brier"] += bs
            slot["p"] += p
            slot["o"] += s["o"]
            slot["thr"] += s["thr"]
            slot["correct"] += 1 if s["count"] >= s["thr"] else 0
            slot["fired"] += 1 if s["o"] >= 1 else 0
        for slot in per.values():
            k = slot["n"]
            slot["brier"] = round(slot["brier"] / k, 4)
            slot["mean_p"] = round(slot["p"] / k, 3)
            slot["fired_rate"] = round(slot["o"] / k, 3)
            slot["hit_rate"] = round(slot["correct"] / k, 3)
            slot["mean_threshold"] = round(slot["thr"] / k, 2)
            for key in ("p", "o", "correct", "fired", "thr"):
                slot.pop(key, None)
        return round(tot / n, 4), per

    raw_all, raw_per = _score(samples, False)
    act = {c: v for c, v in raw_per.items() if v["fired_rate"] > 0.1}
    raw_active = round(sum(v["brier"] for v in act.values()) / len(act), 4) if act else None

    out = {
        "status": "backtested",
        "window_days": days,
        "horizon_h": horizon_h,
        "samples": len(samples),
        "brier": raw_all,
        "brier_active": raw_active,
        "brier_naive": 0.25,
        "brier_persistence": round(sum((s["persisted"] - s["o"]) ** 2 for s in samples) / len(samples), 4),
        "hit_rate": round(sum(1 for s in samples if s["count"] >= s["thr"]) / len(samples), 3),
        "fired_rate": round(sum(s["o"] for s in samples) / len(samples), 3),
        "active_categories": sorted(act),
        "per_category": {k: v for k, v in sorted(raw_per.items(),
                                                 key=lambda kv: -kv[1]["fired_rate"])},
    }
    if train and test:
        b_raw, per_raw = _score(test, False)
        b_cor, per_cor = _score(test, True)
        gain = round(b_raw - b_cor, 4)
        adopt = bool(persist and corrections and gain > 0)
        if persist:
            _update_calibration("model", {
                "generated": now.isoformat(),
                "fit_samples": len(train),
                "horizon_h": horizon_h,
                "window_days": days,
                "adopted": adopt,
                "holdout_gain": gain,
                # only a correction that passed its own holdout may be used live
                "correction": {k: round(v, 3) for k, v in corrections.items()} if adopt else {},
                "rejected_correction": ({} if adopt else
                                        {k: round(v, 3) for k, v in corrections.items()}),
            })
        act_t = [c for c, v in per_cor.items() if v["fired_rate"] > 0.1]
        out["holdout"] = {
            "train_samples": len(train),
            "test_samples": len(test),
            "brier_raw": b_raw,
            "brier_corrected": b_cor,
            "gain": gain,
            "adopted": adopt,
            "brier_active_raw": round(sum(per_raw[c]["brier"] for c in act_t) / len(act_t), 4) if act_t else None,
            "brier_active_corrected": round(sum(per_cor[c]["brier"] for c in act_t) / len(act_t), 4) if act_t else None,
            "correction": {k: round(v, 3) for k, v in sorted(corrections.items())},
            "per_category": per_cor,
        }
    return out


# --- learn ------------------------------------------------------------------
def learn(ledger=None, persist=True):
    """Per-category calibration -- replaces the single global 0.30 scalar.

    A category is only given a number once it has MIN_SAMPLE scored
    predictions.  Below that the entry stays `accuracy: null` and is reported
    as unmeasured; inventing a 0.5 prior here would be exactly the kind of
    fabricated metric this install refuses to report.
    """
    ledger = read_predictions() if ledger is None else ledger
    table = {}
    for row in ledger:
        cat = row.get("category", "other")
        slot = table.setdefault(cat, {"correct": 0, "wrong": 0, "open": 0})
        slot[_outcome(row)] += 1

    out = {}
    for cat, slot in sorted(table.items()):
        n = slot["correct"] + slot["wrong"]
        out[cat] = {
            "scored": n,
            "correct": slot["correct"],
            "wrong": slot["wrong"],
            "open": slot["open"],
            # Laplace-smoothed so a 1/1 category is not reported as 100%.
            "accuracy": round((slot["correct"] + 1) / (n + 2), 3) if n >= MIN_SAMPLE else None,
            "measured": n >= MIN_SAMPLE,
        }
    if persist:
        _update_calibration("ledger", {"min_sample": MIN_SAMPLE, "generated": _now().isoformat(),
                                       "categories": out})
    return out


# --- brier / holdout adoption (the second gate) -----------------------------
def brier(preds):
    """Brier over scored predictions.

    Uses `p_calibrated` (P(fire next | active now), or a holdout-adopted
    probability) when present, because the unconditional `p_fire` is measurably
    inverted as a probability -- see base_rate_when_active().  `brier_raw` keeps
    the old number so the improvement stays visible instead of being silently
    replaced.
    """
    scored = [p for p in preds if _outcome(p) in ("correct", "wrong")]
    if not scored:
        return {"n": 0, "brier": None, "brier_active": None, "brier_raw": None}

    def _prob(p):
        v = p.get("p_calibrated")
        return float(v) if isinstance(v, (int, float)) else float(p.get("p_fire") or 0.0)

    sq = [(_prob(p) - _outcome01(p)) ** 2 for p in scored]
    sq_raw = [(float(p.get("p_fire") or 0.0) - _outcome01(p)) ** 2 for p in scored]
    # dead categories (p_fire ~ 0, never fire) drag the headline toward 0 without
    # measuring anything. Report the active subset separately.
    active = [p for p in scored if float(p.get("p_fire") or 0.0) > FLOOR_ACTIVE]
    sq_a = [(_prob(p) - _outcome01(p)) ** 2 for p in active]
    return {
        "n": len(scored),
        "brier": round(sum(sq) / len(sq), 4),
        "brier_active": round(sum(sq_a) / len(sq_a), 4) if sq_a else None,
        "n_active": len(active),
        "brier_raw": round(sum(sq_raw) / len(sq_raw), 4),
    }


def _prob_under(p, cal):
    """One prediction's probability under a calibration table."""
    v = cal.get(p.get("category"))
    if isinstance(v, (int, float)):
        return float(v)
    q = p.get("p_calibrated")
    if isinstance(q, (int, float)):
        return float(q)
    return float(p.get("p_fire") or 0.0)


def _brier_under(preds, cal):
    scored = [p for p in preds if _outcome(p) in ("correct", "wrong")]
    if not scored:
        return None
    return sum((_prob_under(p, cal) - _outcome01(p)) ** 2 for p in scored) / len(scored)


def candidate_calibration(preds):
    """Per-category observed hit rate -- the correction the loop proposes."""
    hits = Counter()
    tot = Counter()
    for p in preds:
        if _outcome(p) in ("correct", "wrong"):
            tot[p.get("category", "other")] += 1
            hits[p.get("category", "other")] += 1 if _outcome(p) == "correct" else 0
    cal = {cat: round(hits[cat] / n, 4)
           for cat, n in tot.items() if n >= MIN_SAMPLE}
    total = sum(tot.values())
    if total:
        cal["__global__"] = round(sum(hits.values()) / total, 4)
    return cal


def adopt(holdout_frac=0.3, min_train=20, min_holdout=8):
    """Fit a correction on earlier scored predictions, verify on later ones,
    persist ONLY if the holdout improves.

    This is the step that makes the loop recursive instead of decorative: it can
    refuse.  A correction that wins on the data it was fitted to and loses on
    unseen data is discarded, and the refusal is logged with both numbers.
    """
    preds = sorted([p for p in read_predictions() if _outcome(p) in ("correct", "wrong")],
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
        "ts": _now().isoformat(),
        "n_train": len(train), "n_holdout": len(hold),
        "brier_holdout_current": round(b_old, 4),
        "brier_holdout_candidate": round(b_new, 4),
        "gain": round(gain, 4),
        "adopted": gain > 0,
        "candidate": cand,
    }
    _append_jsonl(ADOPTION_LOG, [record])

    if gain > 0:
        _update_calibration("probability", {
            "adopted": True, "probabilities": cand,
            "holdout_gain": round(gain, 4), "generated": record["ts"],
        })
        return {**record, "reason": f"adopted: holdout improved by {gain:.4f}"}
    _update_calibration("probability", {
        "adopted": False, "probabilities": {}, "candidate": cand,
        "holdout_gain": round(gain, 4), "generated": record["ts"],
    })
    return {**record, "reason": f"refused: holdout gain {gain:+.4f} <= 0"}


# --- calibration file -------------------------------------------------------
def _calibration(section=None):
    """Read the calibration file.  Three sections can live in it:

      ledger       per-category accuracy of scored predictions (learn())
      model        per-category probability correction fitted by backtest()
      probability  per-category P(correct) fitted by adopt()
    """
    try:
        data = json.loads(CALIBRATION.read_text(encoding="utf-8"))
    except Exception:
        return {}
    if section is None:
        return data
    return data.get(section, {}) or {}


def _active_correction():
    """The per-category correction, but ONLY if its own holdout adopted it.

    Reading `correction` without checking `adopted` is how a rejected
    calibration leaks into live predictions: the gate wrote `adopted: false`
    and emptied `correction`, but an older file (or a stale run) still carried
    numbers, and `other` came out at p=98% for a category that fires 71% of the
    time.  Adoption is the gate; this is the only way to read it.
    """
    model = _calibration("model") or {}
    if not model.get("adopted"):
        return {}
    return model.get("correction", {}) or {}


def load_calibration():
    """Adopted per-category probabilities. Empty = use the live estimate as-is."""
    section = _calibration("probability") or {}
    if not section.get("adopted"):
        return {}
    probs = section.get("probabilities") or {}
    return {k: float(v) for k, v in probs.items()
            if isinstance(v, (int, float)) and not str(k).startswith("__")}


def _update_calibration(section, payload):
    """Merge one section without clobbering the others."""
    data = _calibration() or {}
    data[section] = payload
    data.setdefault("generated", _now().isoformat())
    data["updated"] = _now().isoformat()
    _write_json(CALIBRATION, data)
    return data


# --- select -----------------------------------------------------------------
def select(k=5, edges=None, ledger=None):
    """Rank OPEN predictions by expected value -- the step that was missing.

    EV = observed_rate(24h) x calibrated_confidence(category) x recency_weight

    Where a category has no calibration yet the confidence is reported as
    null and the row is marked `uncalibrated`; it is still ranked (on rate x
    recency) so a brand-new install is not silently actionless.
    """
    edges = load_edges() if edges is None else edges
    facts = _facts(edges)
    ledger = read_predictions() if ledger is None else ledger
    cal = (_calibration("ledger") or {}).get("categories", {})
    model_corr = _active_correction()
    adopted = load_calibration()

    now = _now()
    rows = []
    for row in ledger:
        if _outcome(row) != "open":
            continue
        cat = row.get("category", "other")
        rate, _, _ = base_rate(facts, cat)
        st = history_stats(facts, cat)
        p_raw = st["p_fire"]
        p_live = None if p_raw is None else min(0.98, max(0.02, p_raw * model_corr.get(cat, 1.0)))
        conf = (cal.get(cat) or {}).get("accuracy")
        age_h = 0.0
        ts = _parse_ts(row.get("ts"))
        if ts:
            age_h = max(0.0, (now - ts).total_seconds() / 3600.0)
        recency = 1.0 / (1.0 + age_h / 24.0)      # half weight after one day
        # Expected value uses the LEARNED probability when we have one; the
        # ledger accuracy is a second, independent signal that only exists
        # after real predictions have been scored.
        if isinstance(adopted.get(cat), (int, float)):
            strength = adopted[cat]
        else:
            strength = p_live if p_live is not None else (conf if conf is not None else 1.0)
        ev = rate * strength * recency
        rows.append({
            "id": row.get("id"),
            "category": cat,
            "rate_per_day": round(rate, 3),
            "confidence": conf,
            "p_fire_raw": p_raw,
            "p_fire_calibrated": None if p_live is None else round(p_live, 3),
            "recency_weight": round(recency, 3),
            "expected_value": round(ev, 4),
            "actionable": cat not in NON_ACTIONABLE,
            "claim": row.get("claim"),
            "uncalibrated": conf is None,
        })
    rows.sort(key=lambda r: (-r["actionable"], -r["expected_value"]))
    return rows[:k]


# --- report -----------------------------------------------------------------
def report():
    ledger = read_predictions()
    cal = (_calibration("ledger") or {}).get("categories", {})
    model = _calibration("model") or {}
    probs = load_calibration()
    open_rows = [r for r in ledger if _outcome(r) == "open"]
    cor = sum(1 for r in ledger if _outcome(r) == "correct")
    wro = sum(1 for r in ledger if _outcome(r) == "wrong")
    n = cor + wro
    stats = brier(ledger)
    print("RSI cycle -- %s" % _now().isoformat(timespec="seconds"))
    print("  predictions: %d total | %d open | %d scored (%d correct, %d wrong)"
          % (len(ledger), len(open_rows), n, cor, wro))
    if n:
        print("  hit rate: %.1f%% (Laplace-smoothed %.1f%%)"
              % (100.0 * cor / n, 100.0 * (cor + 1) / (n + 2)))
        print("  brier: %s (raw %s) | brier_active: %s over %s predictions"
              % (stats["brier"], stats["brier_raw"], stats["brier_active"],
                 stats.get("n_active")))
    else:
        print("  hit rate: unmeasured (no prediction has elapsed yet)")
    if cal:
        print("  per category:")
        for cat, s in sorted(cal.items(), key=lambda kv: -(kv[1]["scored"] or 0)):
            acc = "unmeasured" if s["accuracy"] is None else f"{100 * s['accuracy']:.0f}%"
            print("    %-12s scored=%-3d correct=%-3d wrong=%-3d acc=%s"
                  % (cat, s["scored"], s["correct"], s["wrong"], acc))
    if model.get("adopted"):
        print("  model correction ADOPTED (holdout gain %+.4f, %s samples, horizon %sh):" %
              (model.get("holdout_gain") or 0, model.get("fit_samples"), model.get("horizon_h")))
        print("    " + "  ".join(f"{k}={v:g}" for k, v in sorted((model.get("correction") or {}).items())))
    elif model:
        print("  model correction REJECTED by its own holdout (gain %+.4f) -- using raw empirical p"
              % (model.get("holdout_gain") if model.get("holdout_gain") is not None else 0))
    if probs:
        print("  probability calibration ADOPTED for %d categories:" % len(probs))
        print("    " + "  ".join(f"{k}={v:.3f}" for k, v in sorted(probs.items())))
    top = select(k=3)
    if top:
        print("  next to act on:")
        for r in top:
            tag = "" if r["actionable"] else " [not actionable]"
            p_txt = "unmeasured" if r["p_fire_calibrated"] is None else f"{100 * r['p_fire_calibrated']:.0f}%"
            print("    EV %.3f  %-12s p=%-10s%s" % (r["expected_value"], r["category"], p_txt, tag))
    return {"total": len(ledger), "open": len(open_rows), "correct": cor, "wrong": wro}


# --- cli --------------------------------------------------------------------
def _dump(obj) -> None:
    print(json.dumps(obj, indent=1, ensure_ascii=False))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("action", nargs="?", default="report",
                    choices=["report", "predict", "evaluate", "learn", "select",
                             "backtest", "adopt", "sweep", "once"])
    ap.add_argument("-k", type=int, default=5)
    ap.add_argument("--horizon", type=int, default=DEFAULT_HORIZON_H)
    ap.add_argument("--days", type=int, default=BASE_RATE_DAYS)
    ap.add_argument("--fit", action="store_true", help="persist the fitted per-category correction")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--sweep-days", type=int, nargs="+", default=[3, 7, 14, 21])
    ap.add_argument("--no-wm", action="store_true", help="do not mirror predictions into the world model")
    args = ap.parse_args(argv)

    if args.action == "sweep":
        # Model selection that PRESERVES adaptivity: the trailing window length
        # is the one knob that does not fight a non-stationary store.  Judged on
        # the held-out half only.
        rows = []
        for d in args.sweep_days:
            bt = backtest(days=d, horizon_h=args.horizon, step_h=6, fit_frac=0.5)
            h = bt.get("holdout") or {}
            rows.append((d, h.get("brier_raw"), h.get("brier_active_raw"),
                         bt.get("brier"), bt.get("samples")))
        print("%6s %10s %14s %10s %8s" % ("days", "holdout", "holdout_active", "all", "samples"))
        for d, hb, ha, ba, ns in rows:
            print("%6d %10s %14s %10s %8s" % (
                d, "-" if hb is None else f"{hb:.4f}",
                "-" if ha is None else f"{ha:.4f}",
                "-" if ba is None else f"{ba:.4f}", ns))
        best = [r for r in rows if r[2] is not None]
        if best:
            win = min(best, key=lambda r: r[2])
            print(f"\nbest trailing window by holdout-active Brier: {win[0]}d ({win[2]:.4f})")
        return 0

    if args.action == "backtest":
        bt = backtest(days=args.days, horizon_h=args.horizon, persist=args.fit)
        if args.fit:
            h = bt.get("holdout") or {}
            print(f"[rsi] fitted correction on {h.get('train_samples')} samples -> "
                  f"{CALIBRATION}", file=sys.stderr)
        _dump(bt)
        return 0

    if args.action == "select":
        for r in select(k=args.k):
            print(json.dumps(r, ensure_ascii=False))
        return 0

    if args.action in ("predict", "once"):
        made = predict(horizon_h=args.horizon, mirror=not args.no_wm)
        print(f"[rsi] proposals: {len(made)}")
        for row in made:
            print("   ", row["claim"])
    if args.action in ("evaluate", "once"):
        scored = evaluate()
        print(f"[rsi] scored: {len(scored)} "
              f"({sum(1 for s in scored if s['outcome'] == 'correct')} correct, "
              f"{sum(1 for s in scored if s['outcome'] == 'wrong')} wrong)")
    if args.action in ("learn", "once"):
        table = learn()
        print(f"[rsi] calibration: {len(table)} categories, "
              f"{sum(1 for v in table.values() if v['measured'])} measured")
    if args.action == "adopt":
        res = adopt()
        if args.json:
            _dump(res)
        else:
            print(f"[rsi] probability calibration: "
                  f"{'ADOPTED' if res.get('adopted') else 'REFUSED'} -- {res.get('reason')}")
        return 0
    if args.action in ("report", "once"):
        report()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
