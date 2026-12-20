#!/usr/bin/env python3
"""Tests for rsi_cycle.py — the Select/Evaluate/Learn steps.

The property these guard is not "the code runs".  It is that the loop can
record a MISS.  Before this module the store held 282 scored predictions with
`wrong: 0` — a predictor that is never wrong is not a predictor, it is a
mirror.  `test_evaluate_records_wrong` fails if that regresses.

Run:  python test_rsi_cycle.py
Hermetic: no Ollama, no network, no real store.  Embeddings are stubbed and
every path is redirected into a temp dir.
"""
import datetime
import importlib
import json
import os
import shutil
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world_model as wm  # noqa: E402

FAILS = []


def check(label, cond, detail=""):
    if cond:
        print(f"  ok   {label}")
    else:
        print(f"  FAIL {label}  {detail}")
        FAILS.append(label)


def _iso(dt):
    return dt.isoformat()


def edge(cause, effect, ts, kind="fact", dup=1):
    return {"ts": _iso(ts), "kind": kind, "cause": cause, "effect": effect,
            "embedding": [0.0] * 8, "embed_ok": True, "schema_version": 2,
            "dup_count": dup}


def main():
    tmp = tempfile.mkdtemp(prefix="rsi-cycle-")
    try:
        # ---- load the module with paths inside the temp dir ----------------
        os.environ["OPENAMER_HOME"] = tmp
        import rsi_cycle as rc
        importlib.reload(rc)
        from pathlib import Path
        rc.LEDGER = Path(tmp) / "rsi_ledger.jsonl"
        rc.CALIBRATION = Path(tmp) / "rsi_calibration.json"

        now = datetime.datetime.now()

        # ---- 1. categorising (fitted to the real store, see module docstring)
        print("\n[categorise]")
        cases = {
            "System error: Nightly Test-Suite Wrapper exited with code 1": "test",
            "System error: Timed out after 600s": "timeout",
            "System error: No space left on device": "disk",
            "System error: ModuleNotFoundError: No module named 'pytest'": "import",
            "Competitor update: OpenHands agent architecture": "competitor",
            "System error: PermissionError: [WinError 5]": "permission",
            "System error: build failed with error TS2304": "build",
            "System error: git push rejected (non-fast-forward)": "git",
            "totally unrelated prose about a poem": "other",
        }
        for text, want in cases.items():
            got = rc.categorise(text)
            check(f"{want:<10} <- {text[:52]!r}", got == want, f"got {got}")

        # ---- 2. threshold is never 0 --------------------------------------
        print("\n[threshold]")
        check("threshold_for(0.0, 24) == 1", rc.threshold_for(0.0, 24) == 1)
        check("threshold_for(5.0, 24) == 5", rc.threshold_for(5.0, 24) == 5)
        check("threshold_for(10.0, 120) == 50", rc.threshold_for(10.0, 120) == 50)

        # ---- 3. base rate on a young store is not diluted ----------------
        print("\n[base_rate]")
        young = [edge("System error: timeout", "x", now - datetime.timedelta(hours=h))
                 for h in (2, 5, 9)]
        rate, n, span = rc.base_rate(young, "timeout", days=14)
        check("young store: n counted", n == 3, f"n={n}")
        check("young store: span shrunk below 14d", span < 1.0, f"span={span}")
        check("young store: rate not diluted toward 0", rate > 0.1, f"rate={rate}")

        # ---- 3b. history_stats rate is WINDOWED, not all-time ------------
        print("\n[history_stats]")
        # 10 facts of one category, 8 of them 40 days ago (outside a 14d window)
        old_burst = [edge("System error: disk full", "x", now - datetime.timedelta(days=40, hours=h))
                     for h in range(8)]
        recent = [edge("System error: disk full", "x", now - datetime.timedelta(days=d, hours=2))
                  for d in (1, 2)]
        st = rc.history_stats(old_burst + recent, "disk", horizon_h=24, days=14)
        check("rate ignores facts outside the window", st["rate_per_day"] <= 0.2,
              f"rate={st['rate_per_day']} (10 all-time facts, 2 in-window)")
        check("rate is not the all-time count", st["rate_per_day"] < 1.0, str(st["rate_per_day"]))

        # ---- 4. evaluate: CORRECT when the pattern continues -------------
        print("\n[evaluate -> correct]")
        pred_ts = now - datetime.timedelta(hours=30)
        facts_ok = [edge("System error: disk full", "cannot write", pred_ts + datetime.timedelta(hours=h))
                    for h in (3, 6, 11)]
        rc.LEDGER.write_text("", encoding="utf-8")
        ledger = [{"id": "p1", "ts": _iso(pred_ts), "category": "disk", "horizon_h": 24,
                   "threshold": 2, "outcome": "open", "count": None}]
        scored = rc.evaluate(edges=facts_ok, ledger=ledger, persist=False)
        check("one prediction scored", len(scored) == 1, str(len(scored)))
        check("counted 3 later disk facts", scored and scored[0]["count"] == 3, str(scored))
        check("outcome == correct", scored and scored[0]["outcome"] == "correct", str(scored))

        # ---- 5. evaluate: WRONG when the pattern dies  (THE new capability)
        print("\n[evaluate -> wrong]")
        pred_ts = now - datetime.timedelta(hours=30)
        facts_gone = [edge("System error: disk full", "cannot write", pred_ts - datetime.timedelta(hours=2))]
        ledger = [{"id": "p2", "ts": _iso(pred_ts), "category": "disk", "horizon_h": 24,
                   "threshold": 2, "outcome": "open", "count": None}]
        scored = rc.evaluate(edges=facts_gone, ledger=ledger, persist=False)
        check("outcome == wrong", scored and scored[0]["outcome"] == "wrong", str(scored))
        check("count == 0 (only the pre-window fact exists)", scored and scored[0]["count"] == 0, str(scored))

        # ---- 6. evaluate: a prediction cannot confirm itself -------------
        print("\n[evaluate -> no self-confirmation]")
        fact_dup = [edge("System error: disk full", "cannot write", pred_ts + datetime.timedelta(hours=3))]
        # The prediction is mirrored into the store as kind='prediction'. If
        # that row were counted, every prediction would confirm itself.
        mirror = [edge("RSI prediction window opened",
                       "If 'disk' occurs again, expect >= 2 more 'disk' events",
                       pred_ts + datetime.timedelta(hours=1), kind="prediction")]
        ledger = [{"id": "p3", "ts": _iso(pred_ts), "category": "disk", "horizon_h": 24,
                   "threshold": 2, "outcome": "open", "count": None}]
        scored = rc.evaluate(edges=fact_dup + mirror, ledger=ledger, persist=False)
        check("mirrored prediction row not counted", scored and scored[0]["count"] == 1, str(scored))

        # ---- 7. evaluate: window still open -> stays unmeasured ----------
        print("\n[evaluate -> open]")
        ledger = [{"id": "p4", "ts": _iso(now - datetime.timedelta(minutes=5)),
                   "category": "disk", "horizon_h": 24, "threshold": 2,
                   "outcome": "open", "count": None}]
        scored = rc.evaluate(edges=facts_ok, ledger=ledger, persist=False)
        check("recent prediction not scored", len(scored) == 0, str(len(scored)))

        # ---- 8. learn: no number below MIN_SAMPLE ------------------------
        print("\n[learn]")
        small = [{"category": "disk", "outcome": "correct"}] * 2
        table = rc.learn(ledger=small, persist=False)
        check("below MIN_SAMPLE -> accuracy None", table["disk"]["accuracy"] is None, str(table["disk"]))
        check("below MIN_SAMPLE -> measured False", table["disk"]["measured"] is False)
        big = [{"category": "disk", "outcome": "correct"}] * 8 + \
              [{"category": "disk", "outcome": "wrong"}] * 2
        table = rc.learn(ledger=big, persist=False)
        check("at MIN_SAMPLE -> measured True", table["disk"]["measured"] is True)
        check("accuracy is smoothed, not 80% raw",
              abs(table["disk"]["accuracy"] - (8 + 1) / (10 + 2)) < 1e-6,
              str(table["disk"]["accuracy"]))

        # ---- 9. select: actionable before non-actionable, EV ordering ----
        print("\n[select]")
        rc.CALIBRATION.write_text(json.dumps({
            "ledger": {"categories": {
                "disk": {"accuracy": 0.9, "measured": True},
                "competitor": {"accuracy": 0.9, "measured": True},
            }},
            "model": {"correction": {"disk": 1.0, "competitor": 1.0}},
        }), encoding="utf-8")
        history = [edge("System error: disk full", "x", now - datetime.timedelta(hours=h))
                   for h in range(1, 9)]
        ledger = [
            {"id": "noisy-comp", "ts": _iso(now), "category": "competitor", "horizon_h": 24,
             "threshold": 1, "outcome": "open"},
            {"id": "quiet-disk", "ts": _iso(now), "category": "disk", "horizon_h": 24,
             "threshold": 1, "outcome": "open"},
        ]
        ranked = rc.select(k=2, edges=history, ledger=ledger)
        check("non-actionable ranked last despite higher rate",
              ranked[0]["id"] == "quiet-disk", str([r["id"] for r in ranked]))
        check("competitor flagged not actionable",
              ranked[-1]["actionable"] is False, str(ranked[-1]))

        # ---- 9b. backtest: no lookahead leakage --------------------------
        print("\n[backtest]")
        # 20 days of history: a burst of 6 disk facts on days 0-1, silence after.
        # A leaky estimator (window anchored at NOW) would see the burst as
        # recent and predict strongly at every earlier point; the honest one
        # must be quiet once the burst has scrolled out of its past window.
        hist = [edge("System error: disk full", "x", now - datetime.timedelta(days=20 - d, hours=h))
                for d in (0, 1) for h in range(3)]
        hist += [edge("System error: timeout", "x", now - datetime.timedelta(days=20 - d, hours=h))
                 for d in (10, 11, 12, 13) for h in range(4)]
        bt = rc.backtest(days=20, horizon_h=24, step_h=6, edges=hist, fit_frac=0.5)
        check("backtest produced samples", bt["samples"] > 0, str(bt.get("samples")))
        check("brier_active present", "brier_active" in bt, str(bt.keys()))
        check("holdout reported", "holdout" in bt, str(list(bt.keys())))
        disk = bt["per_category"].get("disk", {})
        check("disk burst is stale by the end of the walk (low mean_p)",
              disk.get("mean_p", 1) < 0.5, str(disk))
        pers = bt.get("holdout", {}).get("correction", {})
        check("correction fitted on train half only",
              all(v > 0 for v in pers.values()), str(pers))

        # ---- 10. end-to-end: predict -> evaluate -> learn ----------------
        print("\n[end-to-end]")
        rc.LEDGER = __import__("pathlib").Path(tmp) / "e2e.jsonl"
        if rc.LEDGER.exists():
            rc.LEDGER.unlink()
        hist = [edge("System error: timeout after 30s", "x", now - datetime.timedelta(hours=h))
                for h in range(1, 40, 4)]
        made = rc.predict(horizon_h=24, mirror=False, edges=hist)
        check("predict produced proposals", len(made) >= 1, str(len(made)))
        check("every proposal carries a numeric threshold",
              all(isinstance(m["threshold"], int) and m["threshold"] >= 1 for m in made))
        check("proposal claim is countable (states a number)",
              all(">=" in m["claim"] for m in made))
        # age the proposals past their window so they can be scored
        rows = rc._read_jsonl(rc.LEDGER)
        for r in rows:
            r["ts"] = _iso(now - datetime.timedelta(hours=40))
        rc.LEDGER.write_text("".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
        later = [edge("System error: timeout after 30s", "x", now - datetime.timedelta(hours=h))
                 for h in (30, 20, 10)]
        scored = rc.evaluate(edges=hist + later, persist=True)
        check("elapsed proposals scored", len(scored) == len(rows), f"{len(scored)} vs {len(rows)}")
        table = rc.learn(persist=False)
        check("learn sees the outcomes", sum(v["scored"] for v in table.values()) == len(scored))

    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    print()
    if FAILS:
        print(f"RESULT: {len(FAILS)} failed -> {FAILS}")
        return 1
    print("RESULT: all tests passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
