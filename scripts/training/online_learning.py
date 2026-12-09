#!/usr/bin/env python3
"""Online Learning Loop — sleepless learning for OpenAmer.

Replaces the nightly 35-min batch with continuous micro-updates:

  - Experience buffer: collects (prompt, answer) pairs continuously from
    the brain daemon trajectories (new records since last marker).
  - Every N minutes a background thread trains 1-2 mini-steps on the
    newest examples (LoRA, CPU, ~5s per step) and saves a rolling adapter.
  - The LIVE server keeps running; every M mini-steps the rolling adapter
    is hot-swapped into the live process via POST /admin/swap.

The night-batch (auto_retrain.py) stays as a slower "deep consolidation"
pass, but the system no longer DEPENDS on it for learning.

CLI:
  python online_learning.py --loop          # continuous mode (daemon)
  python online_learning.py --step-once     # single mini-step (test)
  python online_learning.py --stats
"""
import os
import json, os, sys, time, threading, subprocess, argparse, datetime, pathlib
from pathlib import Path

_HOME = pathlib.Path(os.environ.get(
    "OPENAMER_HOME",
    pathlib.Path.home() / "AppData" / "Local" / "openamer-laptop"
))
T = _HOME / "scripts" / "training"
BRAIN = _HOME / "a2a" / "openamer-brain.jsonl"
BUFFER = T / "online_buffer.jsonl"
MARKER = T / ".online_marker"
LIVE_SWAP_URL = "http://localhost:8081/admin/swap"
LIVE_SWAP_TIMEOUT = 120
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import buffer_store  # single source of truth for buffer writes + cap

# A meta-learning lesson containing a non-ASCII arrow (U+2192) killed the
# whole meta path on 09.12.2026: this daemon's stdout is a redirected file in
# the ANSI code page, the UnicodeEncodeError propagated out of meta_learn, and
# the try/except below logged "meta-learn skip" while strategy_stats stayed
# frozen for months. Console encoding must never decide whether it learns.
try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

MINI_STEP_SCRIPT = T / "mini_step.py"          # trains 1-2 steps on a few examples
STEPS_PER_CYCLE = 3                             # examples per mini-step
CYCLE_SECONDS = 300  # every 5 min
SWAP_EVERY = 6                                  # hot-swap after 8 mini-steps (~2h)

def _brain_count():
    try:
        return sum(1 for _ in open(BRAIN, encoding="utf-8"))
    except FileNotFoundError:
        return 0

def _marker():
    try:
        return int(MARKER.read_text(encoding="utf-8").strip())
    except Exception:
        return 0

def collect_new(max_new=50):
    """Pull newest brain records into the experience buffer (dedup by marker)."""
    last = _marker()
    total = _brain_count()
    if total <= last:
        return 0
    new = 0
    with open(BRAIN, encoding="utf-8") as _fh:
        for i, line in enumerate(_fh):
            if i < last:
                continue
            if new >= max_new:
                break
            try:
                d = json.loads(line)
            except json.JSONDecodeError:
                continue
            # extract one (user, assistant) pair per record (first clean pair)
            lu = None
            for m in d.get("messages", []):
                r = m.get("role")
                if r == "user":
                    lu = (m.get("content") or "").strip()
                elif r == "assistant" and lu:
                    ac = (m.get("content") or "").strip()
                    ok = (30 <= len(ac) <= 4000 and 3 <= len(lu) <= 4000
                          and not lu.startswith("[IMPORTANT:")
                          and not lu.startswith("[System note:"))
                    if ok:
                        # write through the store: cap enforced on EVERY append
                        buffer_store.append(lu, ac, buffer=str(BUFFER))
                        new += 1
                    lu = None
                    break
    MARKER.write_text(str(min(total, last + max_new)), encoding="utf-8")
    return new


def mini_step():
    """Run ONE mini training step on the newest buffer examples (isolated proc)."""
    if not MINI_STEP_SCRIPT.exists():
        return {"error": f"mini_step.py missing at {MINI_STEP_SCRIPT}"}
    # Sanitize env: a globally-exported PYTHONPATH (e.g. the agent shell's
    # openamer-agent venv) shadows this venv's transformers/huggingface_hub and
    # breaks training with a bogus version-conflict ImportError. The child must
    # resolve against its OWN interpreter's site-packages.
    env = dict(os.environ)
    env.pop("PYTHONPATH", None)
    r = subprocess.run([sys.executable, str(MINI_STEP_SCRIPT)],
                       capture_output=True, text=True, timeout=600,
                       encoding="utf-8", errors="replace", env=env)
    try:
        return json.loads(r.stdout.strip().splitlines()[-1])
    except Exception:
        return {"raw": (r.stdout or r.stderr)[-300:], "rc": r.returncode}

def hot_swap():
    """Tell the LIVE server to reload the rolling adapter. Best-effort."""
    try:
        import urllib.request
        rolling = str(T / "lora_out" / "adapter_rolling")
        req = urllib.request.Request(LIVE_SWAP_URL,
            data=json.dumps({"adapter": rolling}).encode(),
            headers={"Content-Type": "application/json"})
        resp = json.load(urllib.request.urlopen(req, timeout=LIVE_SWAP_TIMEOUT))
        return resp.get("result", "no-result")
    except Exception as e:
        return f"live-not-reachable ({str(e)[:80]}) — rolling adapter activates next start"

def loop():
    print(f"[online-learning] loop started: cycle={CYCLE_SECONDS}s, "
          f"steps/cycle={STEPS_PER_CYCLE}, swap-every={SWAP_EVERY}, "
          f"replay-mode=on", flush=True)
    steps_since_swap = 0
    while True:
        cycle_losses = []
        used_replay = False
        try:
            new = collect_new()
            if new:
                print(f"[online-learning] +{new} new buffer examples", flush=True)
            else:
                # REPLAY MODE: no new data — re-inject 2 random old episodes so
                # the 24/7 loop never starves. Like human memory rehearsal:
                # repeating old knowledge strengthens it (no downtime needed).
                try:
                    # cap the buffer: training on unbounded duplicates degrades
                    # the loss (gradient noise). Keep a fixed window instead.
                    n_before = buffer_store.enforce_cap(str(BUFFER))
                    if n_before == buffer_store.MAX_BUF:
                        print(f"[online-learning] buffer trimmed to {buffer_store.MAX_BUF}",
                              flush=True)
                    if n_before >= 4:
                        import random as _r
                        with open(BUFFER, encoding="utf-8") as _fh1:
                            buf_lines = _fh1.readlines()
                        # Replay re-injects OLD rows, so it bypasses the
                        # first-write gate: a row that predates the current
                        # junk rules would come back forever. Filter on the way
                        # in, and only sample from rows that still pass.
                        ok_lines = []
                        for ln in buf_lines:
                            try:
                                rec = json.loads(ln)
                            except json.JSONDecodeError:
                                continue
                            if not buffer_store.is_junk(rec.get("a", "")):
                                ok_lines.append(rec)
                        picks = _r.sample(ok_lines, min(2, len(ok_lines))) if ok_lines else []
                        for rec in picks:
                            buffer_store.append(rec.get("u", ""), rec.get("a", ""),
                                                buffer=str(BUFFER))
                        used_replay = bool(picks)
                        print(f"[online-learning] replay: +{len(picks)} old episodes re-injected "
                              f"(buffer={buffer_store.count(str(BUFFER))})", flush=True)
                except Exception as e:
                    print(f"[online-learning] replay skip: {e}", flush=True)
            for i in range(STEPS_PER_CYCLE):
                res = mini_step()
                steps_since_swap += 1
                print(f"[online-learning] mini-step {i+1}/{STEPS_PER_CYCLE}: {res}", flush=True)
                if isinstance(res, dict) and isinstance(res.get("avg_loss"), (int, float)):
                    cycle_losses.append(float(res["avg_loss"]))
            # META-LEARNING: measure and adapt how we learn (Stage 4)
            # The measurement has to be handed over, otherwise meta_learn can
            # only report "not enough data yet" forever: this call used to pass
            # nothing, so no LR was ever measured and no strategy result was ever
            # recorded (half of meta_state's counters were dead).
            try:
                import meta_learn
                if len(cycle_losses) >= 2:
                    meta_learn.meta_cycle(
                        cycle_losses[0], cycle_losses[-1],
                        strategy_used="replay" if used_replay else "fresh")
                else:
                    meta_learn.meta_cycle()
            except Exception as me:
                print(f"[online-learning] meta-learn skip: {me}", flush=True)
            # cross-domain transfer: skeletonize 1 episode per cycle (best-effort)
            try:
                r = subprocess.run([sys.executable, str(T / "analogy_engine.py"), "extract-batch"],
                    capture_output=True, text=True, timeout=600,
                    encoding="utf-8", errors="replace")
                print(f"[online-learning] analogy extraction: {r.stdout.strip()[-60:]}", flush=True)
            except Exception as e:
                print(f"[online-learning] analogy skip: {e}", flush=True)
            # world-model auto-feed: extract cause->effect from recent dreams
            try:
                import world_model
                dreams_file = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")), "dreams.json")
                if os.path.exists(dreams_file):
                    dreams = json.loads(Path(dreams_file).read_text(encoding="utf-8"))
                    known_causes = {e.get("cause", "")[:100] for e in world_model._load()}
                    added = 0
                    for dream in dreams:
                        for ins in dream.get("insights", []):
                            cause = f"{ins.get('motif','')} error occurred"
                            effect = "agent needs to fix root cause to prevent recurrence"
                            if cause[:100] not in known_causes and added < 3:
                                world_model.observe(cause, effect)
                                known_causes.add(cause[:100])
                                added += 1
                    if added:
                        print(f"[online-learning] world-model: +{added} new edges", flush=True)
            except Exception as e:
                print(f"[online-learning] world-model skip: {e}", flush=True)
            if steps_since_swap >= SWAP_EVERY:
                # NOTE: no batch-adapter guard here on purpose. The real fix is
                # in mini_step.py, which now seeds the rolling chain from the
                # NEWEST adapter (incl. batch GPU runs), so a swap cannot
                # discard batch training — it accumulates. Deferring the swap
                # here would only have masked the bug for one cycle.
                msg = hot_swap()
                steps_since_swap = 0
                print(f"[online-learning] hot-swap: {msg}", flush=True)
        except Exception as e:
            print(f"[online-learning] cycle error (continuing): {e}", flush=True)
        time.sleep(CYCLE_SECONDS)

def stats():
    # The file is only opened when it exists - a ``with`` block cannot be
    # used inside a conditional expression without making the open eager.
    buf = 0
    if BUFFER.exists():
        with open(BUFFER, encoding="utf-8") as _fh:
            buf = sum(1 for _ in _fh)
    return {"buffer_examples": buf, "brain_records": _brain_count(),
            "marker": _marker(), "pending": max(0, _brain_count() - _marker())}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--loop", action="store_true")
    ap.add_argument("--step-once", action="store_true")
    ap.add_argument("--collect", action="store_true")
    ap.add_argument("--stats", action="store_true")
    a = ap.parse_args()
    if a.loop:
        loop()
    elif a.step_once:
        print(json.dumps(mini_step()))
    elif a.collect:
        print(json.dumps({"collected": collect_new()}))
    else:
        print(json.dumps(stats(), indent=1))
