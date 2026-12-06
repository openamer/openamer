#!/usr/bin/env python3
"""RSI Gate — make the benchmark an OBJECTIVE, not just a log.

Why this exists (measured 2026-10-10 on openamer-laptop):
    `scripts/benchmark.py` already runs a FIXED question set, appends every run to
    `memory/benchmarks.json`, and even flags dimension regressions. But NOTHING
    ever ACTED on that flag: the score was recorded and ignored, so the
    self-improvement loop had no objective and could not compound. Measured: the
    SI ledger's pass rate was flat-to-declining (last-20 = 10% vs lifetime 29.7%)
    and every SI agent sat at generation 1.

    This closes the loop: snapshot the files a self-modification may touch, take a
    benchmark baseline, and after the change, KEEP it only if the score holds or
    improves — otherwise RESTORE the snapshot. That is the difference between a
    loop that runs and a loop that improves.

Contract (keep-or-revert):
    begin   — copy the protected files to the snapshot dir, record the baseline
              score (from the benchmark, or an explicit --score).
    decide  — take the current score (benchmark or --score). If it dropped by
              more than --tolerance vs. the baseline, restore the snapshot and
              report `reverted`; else report `kept` and record the new baseline.

Noise caveat (honest, unmeasured-pending): the quick benchmark's knowledge
dimension is n≈23 questions, so ONE question ≈ 0.043. The default tolerance is
0.09 ≈ two questions, chosen so normal run-to-run noise does not thrash the gate.
A real noise floor has not been measured yet — if the gate fires spuriously, raise
--tolerance; if it never fires, lower it.

Usage:
    python scripts/rsi_gate.py begin  --files scripts/superintelligence_core.py
    ... let the change happen ...
    python scripts/rsi_gate.py decide            # keep or revert, with evidence
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
import time
from pathlib import Path

HOME = Path(os.environ.get(
    "OPENAMER_HOME",
    str(Path.home() / "AppData" / "Local" / "openamer-laptop"),
))
SCRIPTS = HOME / "scripts"
GATE_DIR = HOME / "memory" / "rsi_gate"
SNAP_DIR = GATE_DIR / "snapshot"
STATE = GATE_DIR / "state.json"

DEFAULT_TOLERANCE = 0.09  # above the measured post-fix noise floor, see below

# NOISE FLOOR, RE-MEASURED 2026-12-05 (second measurement; the first was wrong).
#
# First attempt (same day, before the harness fix): three quick runs scored
#   0.726 / 0.748 / 0.548  -> spread 0.200
# and the tolerance was raised to 0.25 on that basis. That reading was an
# artefact: `max_tokens: 50` left a reasoning model with no room to answer, so
# 7 of 23 knowledge items came back empty and each run's score measured how many
# requests were truncated, not how good the model was. A gate tuned to 0.25
# against that noise is blind -- a real regression would have had to exceed a
# quarter of the scale.
#
# Second measurement, after the budget fix (512, retried at 2048) and with
# `harness_ok` guarding the record -- four consecutive runs, same host/backend:
#   0.891 / 0.848 / 0.891 / 0.891  -> spread 0.043, unscored 0 in every run
# One knowledge question is 1/23 = 0.043 in the knowledge dimension, i.e. 0.022
# of the overall score, so 0.043 is two questions disagreeing between runs --
# item-set difficulty, not host noise. 0.09 sits above that and below a drop
# worth reverting for (~4 questions).
#
# Limit of this number: the pool allows about 8 quick runs (95 items x
# MAX_ITEM_EXPOSURES=2 / 23 items per run) before it is exhausted, so n is
# small. Re-measure once the pool is replenished; a gate that never fires is as
# useless as one that always does.


def _die(msg: str, code: int = 2) -> None:
    print(json.dumps({"ok": False, "reason": msg}))
    raise SystemExit(code)


def _bench_run() -> dict:
    """Run the fixed benchmark and return the whole result record."""
    sys.path.insert(0, str(SCRIPTS))
    import benchmark  # type: ignore
    return benchmark.run_full(quick=True)


def _bench_score() -> float:
    """Run the fixed benchmark and return its overall accuracy (0..1).

    Imports benchmark.py rather than re-implementing it — the question set and
    scoring stay in ONE place.
    """
    r = _bench_run()
    acc = r.get("overall_accuracy")
    if acc is None:
        _die("benchmark returned no overall_accuracy (backend unreachable?)")
    return float(acc)


def _load_state() -> dict | None:
    if not STATE.exists():
        return None
    try:
        return json.loads(STATE.read_text(encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return None


def _save_state(d: dict) -> None:
    GATE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = STATE.with_name(STATE.name + f".tmp{os.getpid()}")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, STATE)


def cmd_begin(args) -> int:
    files = [Path(p) for p in args.files.split(",") if p.strip()]
    if not files:
        _die("begin needs --files")
    if SNAP_DIR.exists():
        shutil.rmtree(SNAP_DIR)
    SNAP_DIR.mkdir(parents=True, exist_ok=True)
    manifest = []
    for f in files:
        if not f.is_absolute():
            f = (HOME / f).resolve()
        if not f.exists():
            _die(f"protected file does not exist: {f}")
        dst = SNAP_DIR / f.name
        shutil.copy2(f, dst)
        manifest.append({"path": str(f), "snap": str(dst), "sha": _sha(f)})
    baseline = float(args.score) if args.score is not None else _bench_score()
    _save_state({
        "baseline": baseline, "files": manifest, "tolerance": args.tolerance,
        "begun_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
    })
    print(json.dumps({"ok": True, "action": "begin", "baseline": baseline,
                      "protected": [m["path"] for m in manifest],
                      "ts": time.strftime("%Y-%m-%dT%H:%M:%S")}, ensure_ascii=False))
    return 0


def _sha(p: Path) -> str:
    import hashlib
    return hashlib.sha256(p.read_bytes()).hexdigest()[:16]


def cmd_check(args) -> int:
    """Objective watchdog: benchmark vs. best-ever, silent while it holds.

    This is what makes the score an OBJECTIVE rather than a log: a drop below the
    best-ever (outside tolerance) is printed and exits non-zero, so the regression
    is surfaced instead of silently recorded. Silent + exit 0 while holding.
    """
    st = _load_state() or {}
    best = float(st.get("best_ever", 0.0))
    tolerance = float(args.tolerance if args.tolerance is not None else st.get("tolerance", DEFAULT_TOLERANCE))
    if args.score is not None:
        now = float(args.score)
    else:
        try:
            run = _bench_run()
        except SystemExit:
            print(json.dumps({"ok": False, "action": "check", "status": "backend_unreachable"}))
            return 2
        # A run the harness could not finish is not a score. Reporting it as a
        # regression blames the model for a broken request: measured 2026-12-05,
        # 7/23 items came back empty because max_tokens=50 let a reasoning model
        # spend the whole budget thinking, and this gate called it -0.209.
        if not run.get("harness_ok", True):
            print(json.dumps({"ok": False, "action": "check", "status": "measurement_invalid",
                              "unscored": run.get("unscored"),
                              "scored_items": run.get("scored_items"),
                              "score": run.get("overall_accuracy"),
                              "note": "the benchmark could not obtain an answer for too many "
                                      "items; refusing to compare this run against best_ever"},
                             ensure_ascii=False))
            return 2
        now = float(run.get("overall_accuracy", 0.0))

    if now > best:
        st["best_ever"] = now
        _save_state(st)
        if args.verbose:
            print(json.dumps({"ok": True, "action": "check", "status": "new_best", "now": now}, ensure_ascii=False))
        return 0

    if now < best - tolerance:
        print(json.dumps({"ok": True, "action": "check", "status": "regression",
                          "best_ever": best, "now": now,
                          "delta": round(now - best, 4), "tolerance": tolerance},
                         ensure_ascii=False))
        return 1

    if args.verbose:
        print(json.dumps({"ok": True, "action": "check", "status": "holding",
                          "best_ever": best, "now": now}, ensure_ascii=False))
    return 0


def cmd_decide(args) -> int:
    st = _load_state()
    if not st:
        _die("no gate open — run `begin` first")
    baseline = float(st["baseline"])
    tolerance = float(args.tolerance if args.tolerance is not None else st.get("tolerance", DEFAULT_TOLERANCE))
    now = float(args.score) if args.score is not None else _bench_score()

    changed = [m for m in st["files"] if Path(m["path"]).exists() and _sha(Path(m["path"])) != m["sha"]]
    delta = round(now - baseline, 4)
    regressed = now < baseline - tolerance

    if regressed:
        for m in st["files"]:
            src = Path(m["snap"])
            if src.exists():
                shutil.copy2(src, m["path"])  # restore
        out = {"ok": True, "action": "reverted", "baseline": baseline, "now": now,
               "delta": delta, "tolerance": tolerance,
               "restored": [m["path"] for m in st["files"]],
               "reason": f"score dropped {delta} (< -{tolerance})"}
        _save_state({**st, "last": "reverted", "last_delta": delta})
        print(json.dumps(out, ensure_ascii=False))
        return 1  # non-zero: the change was rejected = a finding worth surfacing

    _save_state({**st, "baseline": max(baseline, now), "last": "kept", "last_delta": delta})
    print(json.dumps({"ok": True, "action": "kept", "baseline": baseline, "now": now,
                      "delta": delta, "tolerance": tolerance,
                      "changed": [c["path"] for c in changed]}, ensure_ascii=False))
    return 0


def main() -> int:
    # A cron passes only the script PATH, so a bare invocation means "check":
    # run the objective and stay silent while it holds.
    if len(sys.argv) == 1:
        sys.argv.append("check")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)

    b = sub.add_parser("begin", help="snapshot protected files + record baseline")
    b.add_argument("--files", required=True, help="comma-separated paths a self-mod may touch")
    b.add_argument("--score", type=float, default=None, help="explicit baseline (skip benchmark)")
    b.add_argument("--tolerance", type=float, default=DEFAULT_TOLERANCE)
    b.set_defaults(fn=cmd_begin)

    d = sub.add_parser("decide", help="keep or revert the change")
    d.add_argument("--score", type=float, default=None, help="explicit current score (skip benchmark)")
    d.add_argument("--tolerance", type=float, default=None)
    d.set_defaults(fn=cmd_decide)

    c = sub.add_parser("check", help="objective watchdog: benchmark vs best-ever, silent while holding")
    c.add_argument("--score", type=float, default=None, help="explicit current score (skip benchmark)")
    c.add_argument("--tolerance", type=float, default=None)
    c.add_argument("--verbose", action="store_true", help="also print when holding/new-best")
    c.set_defaults(fn=cmd_check)

    args = ap.parse_args()
    return args.fn(args)


if __name__ == "__main__":
    raise SystemExit(main())
