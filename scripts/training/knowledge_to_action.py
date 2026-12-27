#!/usr/bin/env python3
"""Knowledge-to-Action — turns internet insights into REAL changes.

After internet_learner collects insights, this script:
  1. SELECTS the most actionable insight from the buffer
  2. MAPS it to a concrete experiment/action
  3. RUNS the action (A/B test, code change, config tweak)
  4. MEASURES the result (did it make the system better?)
  5. RECORDS: insight -> action -> result (complete learning loop)

This closes the gap between "learning" and "implementing".
"""
# KTA_SYS_PATH_BOOTSTRAP: sibling imports (world_model) need script dir on sys.path when run via runpy/gateway
import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import os
import json, os, sys, time, datetime, subprocess, re
from pathlib import Path

def _training_dir():
    """Resolve the live training dir, tolerating a wrong/stale OPENAMER_HOME.

    Live bug (16.09.26): the cron env can point OPENAMER_HOME at a
    non-existent / throwaway dir, which made every KTA cycle crash with
    FileNotFoundError on online_buffer.jsonl. Unlike internet_learner this
    module used to trust the env blindly. Prefer a *valid* env override, then
    the real install dir, then this file's own directory.
    """
    cands = []
    _env = os.environ.get("OPENAMER_HOME")
    if _env:
        cands.append(os.path.join(_env, "scripts", "training"))
    _home = Path.home()
    cands.append(str(_home / "AppData" / "Local" / "openamer-laptop" / "scripts" / "training"))
    cands.append(str(Path(__file__).resolve().parent))
    for _c in cands:
        if os.path.isdir(_c):
            return _c
    return os.path.join(str(_home), "AppData", "Local", "openamer-laptop", "scripts", "training")


T = _training_dir()
BUFFER = os.path.join(T, "online_buffer.jsonl")
KTA_LOG = os.path.join(T, "kta_log.jsonl")
LIVE = "http://localhost:8081"

def log(entry):
    with open(KTA_LOG, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")

def run(cmd, timeout=120):
    return subprocess.run(cmd, capture_output=True,
                          text=True, encoding="utf-8", errors="replace",
                          timeout=timeout)

# ---- Action Library: insight patterns -> concrete experiments ----

def experiment_lora_rank():
    """Insight: 'start with small rank (4-8)'. Test r=4/8/16 on an equal budget.

    Rewritten 23.09.2026. The previous body only polled /health and returned
    the fixed string "LoRA rank experiment: baseline recorded (r=16 live)".
    That string was logged 184 times while no baseline was written anywhere —
    the claim was untrue. The real A/B now lives in kta_lora_rank_probe.py
    (locally cached Qwen2.5-0.5B-Instruct, CPU) and this reads what the
    artifact says, or admits that nothing was measured.
    """
    art = os.path.join(T, "kta_artifacts", "lora_rank_result.json")
    try:
        with open(art, encoding="utf-8") as fh:
            d = json.load(fh)
    except (OSError, ValueError) as e:
        return {"action": "LoRA rank experiment",
                "result": f"no artifact ({type(e).__name__}) — "
                          f"run kta_lora_rank_probe.py to measure",
                "measurable": False}
    if not d.get("ok"):
        return {"action": "LoRA rank experiment",
                "result": f"probe reported: {str(d.get('error'))[:120]}",
                "measurable": False, "artifact": art}
    arms = d.get("arms") or []
    return {"action": f"LoRA rank A/B, arms r={[a['rank'] for a in arms]}",
            "result": str(d.get("result"))[:160],
            "measurable": True, "artifact": art}


def _legacy_experiment_lora_rank():
    """Retired 30.11.2026 — kept only as the record of what it used to do."""
    import urllib.request
    losses = {}
    # We can't easily change LoRA rank at runtime (needs rebuild).
    # Instead: measure the CURRENT r=16 performance as baseline, log for later A/B.
    #
    # Retry contract (fixed 20.09.2026): a single 5s attempt reported
    # "server down" whenever the tool server was mid-restart (live evidence:
    # 2026-09-20T07:46:21, right after the desktop relaunch at 07:39:50 —
    # a curl seconds later answered {"status":"alive","tools":9}). One refused
    # connection during a rebind is not "server down"; it is a retry miss, and
    # it burned a whole rotation slot. Probe a few times with backoff.
    h = None
    last_err = None
    for _attempt in range(3):
        try:
            req = urllib.request.Request(LIVE + "/health")
            h = json.load(urllib.request.urlopen(req, timeout=5))
            break
        except Exception as e:
            last_err = e
            time.sleep(2 * (_attempt + 1))
    try:
        if h is None:
            raise last_err
        return {
            "action": "LoRA rank experiment: baseline recorded (r=16 live)",
            "result": f"current server: {h.get('tools')} tools, loss history in meta_state",
            "measurable": True,
            "next": "when GPU training runs next, try r=8 variant and compare loss-drop",
        }
    except Exception as e:
        return {"action": "LoRA rank experiment", "result": f"server down: {e}",
                "measurable": False}

def experiment_predict_world():
    """Insight: 'project future states'. Add a prediction to the world model.

    Honesty contract (fixed 12.09.2026): this used to predict FROM the last
    prediction — `cause = last['cause']`, then observe "If '{cause}' recurs".
    Every rotation cycle therefore wrapped the previous prediction in another
    "If ... recurs" shell. Live evidence: the newest world-model entry was
    literally `If 'If 'Competitor update: ...' recurs' recurs`. A prediction
    about a prediction is not a projection of the world; it is a sentence
    growing a tail. It also made the validator's job impossible, because
    prediction N+1 was near-identical to prediction N by construction.

    Now it predicts from the most recent FACT (an observed cause→effect edge),
    skipping predictions/corrections and already-predicted causes.
    """
    import world_model
    edges = world_model._load()
    facts = [e for e in edges
             if e.get("kind", "fact") == "fact" and e.get("cause")]
    if len(facts) < 3:
        return {"action": "world-model prediction",
                "result": "not enough observed facts to predict from",
                "measurable": False}

    sources = [e for e in facts if not e.get("cause", "").startswith("If '")]
    if not sources:
        return {"action": "world-model prediction",
                "result": "no prediction-free fact available",
                "measurable": False}

    # Projection identity is the projected event itself. It must not be wrapped
    # in an "If '...' recurs" shell: world_model_guard refuses every edge whose
    # text contains "recurs" (self-quotation), and CONTENT_MARKERS rejects a
    # cause starting with "If '". Measured 2026-12-08: the previous shell form
    # was refused on every cycle since the guard shipped on 2026-12-02, while
    # this function ignored observe()'s return value and logged
    # "added PREDICTION edge" anyway -- 6 false successes in the last 30 cycles
    # and zero admitted predictions since 2026-10-31.
    # A failure NOTICE is not a state transition (measured 2026-12-09).
    # 26 of 47 facts in the live store are cron exit notices whose effect is
    # "produced no result in this run / stays stale until a run succeeds".
    # Projecting one produced a tautology: the "prediction" simply restated the
    # error it was built from. Its text varies only by JOB NAME, so _cycle_sig
    # never repeated, the experiment never stalled, and it absorbed 12 of 12
    # consecutive cycles -- a heartbeat dressed as an experiment. Only facts
    # carrying a checkable consequence may be projected.
    _NOTICE_MARKS = ("produced no result", "stays stale",
                     "no result in this run", "exited with an error")
    checkable = [e for e in sources
                 if not any(m in (e.get("effect") or "").lower()
                            for m in _NOTICE_MARKS)]
    # Fixture text is not experience either (measured 2026-12-13). A hand probe
    # wrote `test cause -> test effect` into the LIVE store on 2026-10-18. The
    # admission gate refuses that text, so it can never be re-added -- but it
    # was already a fact and sat at the head of the projection queue. It
    # absorbed 3 consecutive cycles (measurable:false, `guard refused
    # projection`) and would have done so for ever: this arm never deletes, so
    # a fixture row does not age out. Skipping fixtures here is the durable
    # half of the fix; the row itself was purged from the store (backup
    # world_model.jsonl.bak-kta-fixture-*). Same reasoning as the notice filter
    # above: only text with a checkable consequence may be projected.
    _FIXTURE_MARKS = ("test cause", "test effect", "test health edge",
                      "dummy ", "placeholder", "pytest-17")
    checkable = [e for e in checkable
                 if not any(m in (e.get("cause") or "").lower()
                            for m in _FIXTURE_MARKS)]
    if not checkable:
        # Constant by design: the count is the only thing that can move, and a
        # moving digit must not make a frozen experiment look alive.
        return {"action": "world-model prediction",
                "result": "no checkable fact: newest facts are failure notices",
                "measurable": False}
    sources = checkable

    already = {e.get("cause", "") for e in edges if e.get("kind") == "prediction"}
    # Pre-flight every candidate through the SAME gate observe() uses (measured
    # 2026-12-13). The arm used to take the newest unprojected fact blind, then
    # report `measurable:false` when observe() refused it. Because this arm
    # never deletes, one unprojectable fact at the head of the queue (a leaked
    # fixture, then a raw chat transcript stored as cause/effect) absorbed the
    # cycle on every retry: 3 identical refusals, STALL_LIMIT reached, arm
    # retired for 6h, then the same row refused again. The gate's own verdict is
    # the only honest selector -- walk back to the newest fact that would
    # actually be admitted, and report how many unprojectable rows were passed
    # over, so the queue's junk is visible instead of silent.
    # The guard module lives in scripts/, one level above the training dir, so
    # it needs the same path bootstrap world_model.py uses (a bare `import
    # world_model_guard` fails from here: only scripts/training is on sys.path).
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    import world_model_guard
    picked = None
    refused_by_gate = []
    for e in reversed(sources):        # newest fact first
        if e["cause"][:200] in already:
            continue
        candidate_effect = f"expect: {(e.get('effect') or '')[:180]}"
        ok, why = world_model_guard.verdict(e["cause"][:200], candidate_effect)
        if not ok:
            refused_by_gate.append((e["cause"][:60], why))
            continue
        picked = e
        break
    if picked is None:
        if refused_by_gate:
            return {"action": "world-model prediction",
                    "result": (f"no projectable fact: {len(refused_by_gate)} "
                               f"unprojected facts refused by the gate "
                               f"(first: {refused_by_gate[0][1]} on "
                               f"'{refused_by_gate[0][0][:40]}')"),
                    "measurable": False}
        return {"action": "world-model prediction",
                "result": "every recent fact already has a projection",
                "measurable": False}

    cause = picked["cause"][:200]
    effect = picked.get("effect", "")
    # Do not observe when the effect is empty — a prediction with no
    # consequence attached carries no information and only pads the store.
    if not effect.strip():
        return {"action": "world-model prediction",
                "result": f"latest fact '{cause[:60]}' has no effect recorded",
                "measurable": False}

    res = world_model.observe(
        cause,
        f"expect: {effect[:180]}",
        kind="prediction",
        confidence=0.6,
    )
    if res is None:
        # The admission guard refused the projection. Report that honestly
        # instead of claiming an edge that does not exist in the store.
        return {"action": "world-model prediction (refused by guard)",
                "predicted_from": cause[:100],
                "result": f"guard refused projection for '{cause[:60]}'",
                "measurable": False}
    return {"action": "world-model: added PREDICTION edge (from an observed fact)",
            "predicted_from": cause[:100],
            "result": f"from '{cause[:60]}' expect {effect[:80]}",
            "measurable": True}

def _buffer_probe(n_recent=20):
    """Content-based churn probe for a SATURATED buffer.

    Why this exists (2026-12-07): with the buffer pinned at its cap, the old
    measurement could only ever return "at cap 300/300". That string is a
    constant, so `_cycle_sig` was a constant, so this experiment stalled and was
    re-tried every 6h forever (36 identical repeats observed) — a measurement
    that could not move had no discriminating power left. At cap the useful
    question is not "how full" but "is anything NEW still entering", because a
    saturated buffer that stopped receiving examples is a DEAD upstream
    producer (internet_learner / session export), and training on it silently
    re-learns the same 300 rows.

    mtime is useless here: enforce_cap rewrites the file on every call, so the
    timestamp always looks fresh. Only the CONTENT can prove churn.
    """
    import hashlib
    buf_file = os.path.join(T, "online_buffer.jsonl")
    recent = []
    if os.path.exists(buf_file):
        with open(buf_file, encoding="utf-8") as f:
            rows = f.readlines()
        for line in rows[-n_recent:]:
            line = line.strip()
            if not line:
                continue
            try:
                d = json.loads(line)
            except Exception:
                continue
            key = (str(d.get("u", "")) + "\x00" + str(d.get("a", ""))).encode()
            recent.append(hashlib.sha1(key).hexdigest()[:8])
    probe_file = os.path.join(T, ".kta_buffer_probe.json")
    prev = None
    prev_ts = 0.0
    prev_since = 0.0
    if os.path.exists(probe_file):
        try:
            with open(probe_file, encoding="utf-8") as f:
                probe = json.load(f)
            prev = probe.get("recent")
            prev_ts = float(probe.get("checked_at") or 0)
            prev_since = float(probe.get("unchanged_since") or 0)
        except Exception:
            prev, prev_ts, prev_since = None, 0.0, 0.0
    # Only compare when the tail window has the same size, otherwise a short
    # file would report every row as "new".
    if prev and len(prev) == len(recent) and recent:
        new = sum(1 for x in recent if x not in set(prev))
    else:
        new = None
    # How long has this tail been identical? A batch producer appends every
    # ~30min, so two probes minutes apart can show new == 0 while the upstream
    # is perfectly alive (measured 20.12.26: 8 of 589 runs said "FROZEN /
    # producer appears idle", every one of them with an inter-check gap of
    # 0.1h, while online_learning.py --loop kept appending +50 rows). The span
    # is the evidence; a single short interval is not.
    now_ts = time.time()
    if new == 0:
        since = prev_since or prev_ts or now_ts
    else:
        since = now_ts
    try:
        tmp = probe_file + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump({"recent": recent, "checked_at": now_ts,
                       "unchanged_since": since}, f)
        os.replace(tmp, probe_file)
    except Exception:
        pass
    return recent, new, prev_ts, since


def experiment_tune_buffer():
    """Insight from self-improvement: buffer cap tuning. Measure + enforce cap."""
    buf_file = os.path.join(T, "online_buffer.jsonl")
    n = sum(1 for _ in open(buf_file, encoding="utf-8")) if os.path.exists(buf_file) else 0
    # Cap is enforced on EVERY append via buffer_store (single source of truth).
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import buffer_store
        n = buffer_store.enforce_cap(buf_file)
        cap = buffer_store.MAX_BUF
        # Honesty: report the REAL fill state, not a canned "at cap" claim.
        # (This string asserted "at cap" on runs where n was far below cap,
        #  e.g. 138/300 — a measurement that did not measure.)
        fill = f"{n}/{cap}"
        if n >= cap:
            # Saturated: fill is a constant, so measure CHURN instead.
            _, new, prev_ts, unchanged_since = _buffer_probe()
            age_h = ((time.time() - prev_ts) / 3600.0) if prev_ts else 0.0
            span_h = ((time.time() - unchanged_since) / 3600.0) if unchanged_since else 0.0
            # A tail that has not moved for STALL_H hours is a stalled producer.
            # Below that, "unchanged" is just the sampling window.
            STALL_H = 3.0
            if new is None:
                verdict = ("BASELINE — tail window recorded, churn measurable next cycle")
            elif new == 0 and span_h < STALL_H:
                verdict = (f"UNCHANGED — tail identical for {span_h:.1f}h "
                           f"(last check {age_h:.1f}h ago); below the {STALL_H:.0f}h "
                           f"stall span, producer appends in batches → not a stall yet")
            elif new == 0:
                verdict = (f"FROZEN — no new example entered the tail for "
                           f"{span_h:.1f}h (last check {age_h:.1f}h ago), "
                           f"producer is stalled")
            else:
                verdict = (f"CHURNING — {new} new examples in the last 20 since the "
                           f"last check {age_h:.1f}h ago")
            state = f"buffer at cap {fill} — {verdict}"
        else:
            state = (f"buffer at {fill} ({cap - n} slots free) — "
                     f"trim enforced on every write")
        return {"action": f"buffer measurement: {n} examples (cap {cap})",
                "buffer_count": n, "buffer_cap": cap,
                "result": state,
                "measurable": True}
    except Exception as e:
        return {"action": f"buffer measurement: {n} examples",
                "result": f"buffer store unavailable: {str(e)[:80]}",
                "measurable": False}

def experiment_competitor_gap():
    """Insight: competitor features. Identify ONE gap we can close.

    Honesty contract (fixed 12.09): this experiment used to return a HARDCODED
    gap dict. Live evidence: 96 consecutive runs produced exactly ONE distinct
    `identified_gap` string ("OpenHands has a modular SDK design ...") while the
    buffer's competitor signal changed — i.e. an "experiment" that inspected
    nothing, recited a canned line, and always claimed `measurable: False`.

    Now it: (1) quotes the REAL latest competitor signal verbatim so the entry is
    traceable, (2) maps it against a capability lexicon, (3) measures OUR OWN
    tool surface as a number (tool funcs / lines / package layout), and
    (4) says so honestly when the signal is too vague to map — which is itself
    the useful finding (it flags a broken upstream competitor pipeline instead of
    inventing a gap).
    """
    signal_keys = ("openhands", "devin", "autogpt", "competitor", "sdk",
                   "agent architecture")
    competitors = []
    # Our OWN output is not competitor intelligence (24.12.26). Live: this
    # function's signal row was "only local capability gap audit for competitor
    # adoption — ## Ergebnis: <German audit text>", i.e. a previous knowledge-to-
    # action verdict that some writer put back into the buffer. It carried no
    # capability, was classified `off-subject`, and consumed the arm's slot —
    # one cycle short of arming a 6h stall (repeats was already 2). Measured
    # over the 13 competitor rows read today: 1 hit and that hit IS the signal
    # -> 0 mis-maps; over 6 corpora / 59,804 rows the same marker scores 0
    # false positives outside our own text (see buffer_store._SELF_OUTPUT_MARKERS,
    # which now also refuses it at write time).
    _SELF_ECHO_MARKERS = ("capability gap audit",)
    self_echo_skipped = 0
    buf_file = os.path.join(T, "online_buffer.jsonl")
    if os.path.exists(buf_file):
        for line in open(buf_file, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                d = json.loads(line)
            except Exception:
                continue
            text = (d.get("u", "") + " " + d.get("a", "")).lower()
            if any(m in text for m in _SELF_ECHO_MARKERS):
                self_echo_skipped += 1
                continue
            if any(k in text for k in signal_keys):
                competitors.append(d)
    if not competitors:
        return {"action": "competitor gap analysis",
                "result": "no competitor data yet", "measurable": False}

    # --- advance to a row that has NOT already been reported (14.12.26) ------
    # Live evidence: the newest competitor row ("Die besten PC-Maeuse im Test")
    # sat at the end of the buffer and this function re-emitted the identical
    # verdict every cycle -- one row was analysed 25x in kta_log while the
    # buffer held 22 other rows never looked at, so a cycle that is supposed to
    # run an experiment reported the same non-result forever. Pick the newest
    # competitor row with no entry in kta_log yet, within the last 12 rows;
    # fall back to the newest row only when that whole window is already
    # reported (then the repeat is honest: there IS no new signal).
    # Fallback detail (measured 23:22): compare a 60-char PREFIX, not the exact
    # [:100] the log stores -- the logged insight_analyzed can come out at 99
    # chars for the same row (the answer text is not byte-identical between
    # reads), and exact equality let the EU row be re-analysed twice in a row.
    _seen = set()
    try:
        with open(os.path.join(T, "kta_log.jsonl"), encoding="utf-8") as _fh:
            for _ln in _fh:
                if "experiment_competitor_gap" not in _ln:
                    continue
                try:
                    _ik = (json.loads(_ln).get("insight_analyzed") or "").strip()
                except ValueError:
                    continue
                if len(_ik) >= 20:
                    _seen.add(_ik[:60])
    except OSError:
        pass

    # --- DRY PIPE: nothing new to analyse is NOT a measurement (19.12.26) --
    # Live: 19/19 competitor rows were already in kta_log (0 unseen in the 12-row
    # window), so the fallback below re-analysed the newest row, printed the same
    # "signal NOT mappable" line for the 13th time since 04.11.26, accrued this
    # arm's own stall (repeats=2, and 3 arms the 6h cooldown) and -- because it
    # still returned measurable=True -- SUPPRESSED the bounded fallback in
    # run_cycle() that would let a live arm measure. A cycle therefore logged a
    # non-result while other arms sat idle. Re-reading a row the log already
    # holds is not new evidence about the competitor; saying so is the honest
    # verdict and hands the slot to an arm that can still measure.
    _unseen = [c for c in competitors[-12:]
               if (c.get("a") or "").strip()[:60] not in _seen]
    if not _unseen:
        _newest = (competitors[-1].get("a") or "").strip()
        return {"action": "competitor gap analysis",
                "signal_candidates": len(competitors),
                "self_echo_skipped": self_echo_skipped,
                "insight_analyzed": _newest[:100],
                "result": (f"no new competitor signal: all {len(competitors)} "
                           f"competitor rows in the buffer are already in "
                           f"kta_log, 0 unseen in the last 12; newest "
                           f"'{_newest[:50]}' - pipe dry, no capability to "
                           f"map (not a lexicon gap)"),
                "measurable": False}
    latest = competitors[-1]
    for _cand in reversed(competitors[-12:]):
        if (_cand.get("a") or "").strip()[:60] not in _seen:
            latest = _cand
            break
    signal = (latest.get("a") or "").strip()
    signal_q = (latest.get("u") or "").strip()

    # --- map the signal to an implied capability (lexicon, not a guess table) ---
    # Lexicon grows from REAL signals we have seen (12.09.26): the Kiro snippet
    # ("turn prompts into executable specs, validate code correctness ..., build
    # across large codebases with parallel agents") is a genuine capability
    # description, not junk — the lexicon just had no token for it. Absence of a
    # token is a lexicon gap, not evidence that upstream is broken.
    hints = (
        ("modular", "modular tool packaging"),
        ("sdk", "public SDK / programmatic API"),
        ("microservice", "service split"),
        ("plugin", "plugin extensibility"),
        # NOT `multi-agent` alone: measured 23.09.26 over the 40 competitor rows
        # this function reads (scoring `a` only, which is all `signal` ever is),
        # the bare token matches 5/40 and 4 of those are mis-maps -- the MAF row
        # (correctly caught by `agent framework`, 17 > 11 chars), the agentmemory
        # row (correctly caught by `persistent memory`, 17 > 11), the AgentTool row
        # and the ANUS row, neither of which the generic phrase describes. Longest
        # -match cannot save it: at 11 chars it shadows `memory` (6). Replaced by
        # the two phrases that state the capability, 1/40 each with 0 mis-maps:
        #   `multi-agent modes`   1/40 -> the ANUS single/multi-agent switching row
        #   `multi-agent systems` 1/40 -> the AgentTool for multi-agent systems row
        # Rejected, all measured: `multi-agent orchestration` 0/40 and
        # `agent orchestration` 0/40 (neither phrase occurs in the corpus -- the
        # old label described a token the corpus never supported), `orchestration`
        # 1/40 and `orchestrat` 2/40 (both catch the MAF row, which
        # `agent framework` already covers more precisely).
        ("multi-agent modes", "multi-agent orchestration"),
        ("multi-agent systems", "multi-agent orchestration"),
        # Grown from a REAL signal (09.12.26): the competitor-intelligence row
        #   "Architect AI agent systems around explicit multi-agent orchestration
        #    with integrated monitoring and incident-management feedback loops,
        #    rather than treating agents as isolated models."
        # is a capability description (explicit orchestration layer + monitoring
        # feedback), and the consumer reported it as unmappable -- a lexicon gap,
        # not broken upstream. Re-measured over the 27 competitor rows this
        # function reads today: `multi-agent orchestration` matches 11/27, and all
        # 11 are paraphrases of THIS one claim (verified by reading the rows, not
        # just counting) -> 0 mis-maps onto unrelated prose. The low discrimination
        # is corpus duplication, not token sloppiness. The earlier 0/40 verdict
        # above was correct for that day's corpus; the corpus changed, so the
        # token is now supported. `orchestration` alone stays rejected (13/27,
        # catches rows that state no orchestration capability).
        # NOTE for the next reader: that 11-row cluster is the SAME insight learned
        # ~11 times. A gap derived from it is one gap, not 11; the duplication is
        # an upstream learner hygiene issue, not a lexicon problem.
        ("multi-agent orchestration", "explicit multi-agent orchestration layer"),
        ("parallel agent", "parallel multi-agent execution"),
        ("spec-driven", "spec-driven development workflow"),
        ("executable spec", "spec -> executable-plan pipeline"),
        ("sandbox", "sandboxed execution"),
        ("persistent memory", "persistent memory layer"),
        ("memory", "memory layer"),
        ("unit test", "automated verification gate"),
        ("validate code", "automated code-conformance check"),
        ("code correctness", "automated code-conformance check"),
        # Grown from REAL signals (17.09.26): the JetBrains free-tier signal
        # ("unlimited code completion and access to local AI models") was a
        # genuine capability description the lexicon had no token for.
        ("completion", "inline code completion / autocomplete surface"),
        ("local ai model", "local model integration in the editor"),
        ("free tier", "free-tier positioning / zero-cost entry"),
        ("coding agent", "agentic coding workflow in the IDE"),
        # Grown from REAL signals (18.09.26): the Microsoft MAF/Foundry signal
        # ("Microsoft Agent Framework (MAF) Microsoft Foundry") names concrete
        # capability classes (agent framework + hosted model platform) the
        # lexicon had no token for.
        ("agent framework", "agent framework / orchestrator SDK"),
        ("foundry", "hosted model platform / managed agent runtime"),
        # Grown from a REAL signal (21.09.26): the benchmark-site row, once the
        # class-127 nav leak was stripped off it, reads
        #   "We benchmarked 4 popular open-source agentic frameworks across 2,000
        #    runs (5 tasks, 100 runs each per framework), measuring end-to-end
        #    latency, token consumption, and architectural differences."
        # That IS a capability description (comparative evaluation harness), not
        # chrome -- so this is the honest lexicon gap the class-127 fix exposed,
        # not something to patch on the extraction side. Measured precision over
        # the corpus the consumer actually reads (33 competitor rows): `benchmark`
        # matches 1 row and that row IS this signal -> 0 mis-maps. Deliberately
        # matched by its MEASUREMENT noun, never a generic word like `framework`
        # (3/33 rows = real mis-maps onto unrelated framework prose).
        ("benchmark", "comparative evaluation harness / multi-framework benchmark"),
        # Grown from a REAL signal (22.09.26): the GAIA row
        #   "GAIA - Open-source framework for building AI agents that run on
        #    local hardware"
        # is a capability description (on-device runtime), and the consumer kept
        # reporting it as an unmappable signal. Measured precision over the 47
        # competitor rows this function actually reads: `local hardware` matches
        # 1 row and that row IS this signal -> 0 mis-maps. Deliberately the
        # two-word phrase, never `local` (6/47 rows -> real mis-maps onto "local
        # runtime", "local LLMs" prose) and never `local model` (0/47 rows, i.e.
        # a token the corpus does not support).
        ("local hardware", "on-device / local-hardware agent runtime"),
        # Grown from a REAL signal (11.12.26): the 2026-architecture advice row
        #   "For 2026 AI agent systems, prioritize production-proven architecture
        #    patterns such as ReAct loops and multi-agent swarms, embedded within
        #    a structured enterprise framework, rather than adopting experimental
        #    architectures without operational guardrails."
        # is a capability description (production-proven architecture patterns +
        # operational guardrails), not cost/status/incident/code/nav: no currency
        # amount, no dated phase, no destructive outcome, no constructor brace,
        # no verbatim-repeated segment, and len 232 so the headline bound misses.
        # Measured over the 24 competitor rows this function reads today (scoring
        # `a` only, which is all `signal` ever is): `architecture pattern` matches
        # 2 rows and BOTH are paraphrases of this one claim -> 0 mis-maps. The
        # second row reads
        #   "For production AI agents in 2026, prioritize proven architecture
        #    patterns such as ReAct loops and multi-agent swarms, and define clear
        #    structural boundaries for autonomy before selecting frameworks."
        # i.e. the same insight learned twice, so 2 hits is corpus duplication,
        # not token sloppiness. Rejected, all measured on the same 24:
        #   `production-proven` 1/24, `enterprise framework` 1/24,
        #   `operational guardrail` 1/24 (each reaches only the newer paraphrase,
        #   so it would leave the older sibling unmappable);
        #   `production` 2/24 and `swarm` 2/24 (same rows, but generic -- they
        #   mis-map the moment another row says "production" or "swarm").
        ("architecture pattern", "production-proven architecture patterns"),
        # Grown from a REAL signal (22.09.26, second one that day): the
        # competitor-intelligence row
        #   "Engineers who want an agent to autonomously plan, edit across files
        #    and run tests on complex real-world work, and will pay for depth"
        # is a capability description (multi-file agentic execution with a test
        # loop) the lexicon had no token for. Measured precision over the 44
        # competitor rows this function actually reads: `edit across files`
        # matches 1 row and that row IS this signal -> 0 mis-maps.
        # Rejected alternatives, all measured: `across files` / `run tests` /
        # `plan, edit` / `autonomously plan` / `real-world work` (each 1/44 but
        # narrower and more brittle phrasings of the same row), `plan` 3/44 and
        # `tool` 5/44 (real mis-maps), `tool surface` / `sandbox` / `terminal` /
        # `multi-file` / `paid tier` / `pricing` 0/44 (corpus does not support
        # them). Chosen token states the capability, not a generic verb.
        ("edit across files", "multi-file agentic execution + test loop"),
        # Grown from a REAL signal (23.09.26): the competitor-intelligence row
        #   "A large language model helps with the reasoning layer, but the LLM
        #    agent architecture determines whether the agent is useful, safe,
        #    and reliable in real-world use."
        # is a capability description (the agent-architecture layer as the
        # determinant of usefulness/safety/reliability), not a headline: its
        # echo against its own source question is 0.10, so the headline
        # discriminator below correctly leaves it on the lexicon path.
        # Measured precision over the 45 competitor rows this function reads
        # (scoring `a` only, which is all `signal` ever is):
        #   `llm agent architecture` 1/45 -> that row IS this signal, 0 mis-maps
        # Rejected alternatives, all measured: `agent architecture` 1/45 and
        # `large language model` / `reasoning layer` / `real-world use` /
        # `reliable in real-world` each 1/45 (same row, but they name the
        # substrate or an adjacent clause, not the capability), `architecture`
        # 3/45 -> REAL mis-maps onto unrelated architecture prose (SAGA
        # decision-making core, ANUS single/multi-agent switching), and
        # `maintenance cost` / `maintenance costs` / `safe and reliable` /
        # `reduce your maintenance` 0/45 (corpus does not support them). The
        # chosen two-word-plus token states the capability layer itself and
        # wins longest-match selection over the generic `architecture`.
        ("llm agent architecture", "agent-architecture layer governing reliability"),
        # Grown from a REAL signal (23.09.26, third one that day): the SAGA row
        #   "The SAGA Framework: The Brains Behind the Agents At the core of each
        #    character's decision-making process is the SAGA (Simulation Agent
        #    Generative Architecture) framework ..."
        # is a capability description (an LLM-driven simulation-agent
        # framework), not a headline: its echo against its own source question
        # is 0.25 with len(a) 232, so the headline discriminator above correctly
        # leaves it on the lexicon path. Worth noting this is the very row the
        # `architecture` rejection (1 row above) names as a mis-map -- it is
        # real content that merely had no token, not noise.
        # Measured precision over the 39 competitor rows this function reads
        # (scoring `a` only, which is all `signal` ever is):
        #   `simulation agent` 1/39 -> that row IS this signal, 0 mis-maps
        # Rejected alternatives, all measured: `saga` 1/39 (same row, but a
        # proper noun the corpus can only ever support for this one title),
        # `generative architecture` 1/39 (same row, names the label rather than
        # the capability), `decision-making` 1/39 and `character` 1/39 (same
        # row today, but generic nouns that mis-map the moment another row
        # mentions a decision or a character), `architecture` 3/39 -> REAL
        # mis-maps. The chosen two-word phrase states the capability.
        ("simulation agent", "LLM-driven simulation-agent framework"),
        # Grown from a REAL signal (09.12.26): the competitor pipeline landed
        #   "Latest In AI / OpenAI suggests asking your Dot to review an emailed
        #    contract or CCing the AI agent on a thread to help schedule a meeting."
        # The "Latest In AI" prefix is newsletter chrome around a REAL capability
        # sentence: an agent living inside email threads that reviews documents
        # and books meetings. So this is a lexicon gap (class 1), NOT a digest to
        # be discarded -- classifying it as a newsletter blob would throw away the
        # only capability the row carries.
        # Not a headline by the measured discriminator: echo 0.12 at 137 chars,
        # where the headline test needs echo >= 0.6 (which is why the row fell
        # through to the fallback branch). Not a cost datapoint (0 currency
        # amounts), not a status log (no dated phase), not an incident (no
        # destructive outcome) and not a code snippet (no `new X({`).
        # Measured precision over the 21 competitor rows this function reads
        # (scoring `a` only, which is all that `signal` ever is):
        #   `emailed contract`   1/21 -> that row IS this signal, 0 mis-maps
        #   `schedule a meeting` 1/21 -> that row IS this signal, 0 mis-maps
        # Two tokens because the row states two clauses (document review, meeting
        # booking) and neither phrase occurs in the other clause.
        # Rejected, all measured: `email` / `emailed` / `meeting` / `contract`
        # each 1/21 (same row, but generic nouns that mis-map the moment another
        # row merely mentions an email or a contract), `email thread` 0/21,
        # `calendar` 0/21, `newsletter` 0/21, `digest` 0/21, and `latest in ai`
        # 1/21 (the corpus does not support the first four, and the last is the
        # heading chrome, not the capability).
        # NOTE for the next reader: this row's `u` is about Amazon while its `a`
        # is an OpenAI newsletter item -- the pair is mis-joined upstream. That is
        # learner hygiene (same family as the 11-row duplicate cluster above), not
        # a reason to leave the capability sentence unmapped.
        ("emailed contract", "email/calendar agent integration (inbox + scheduling)"),
        ("schedule a meeting", "email/calendar agent integration (inbox + scheduling)"),
        # Grown from a REAL signal (10.12.26): the competitor pipeline landed
        #   "Deciding what an authenticated user may do - enforcing at the data
        #    layer, preventing IDOR, and modelling roles without permission sprawl."
        # That IS a capability description (an authorization / access-policy
        # layer), so the lexicon having no token for it is a lexicon gap, not a
        # broken upstream. Predicates all measured clean on that row: echo 0.33 at
        # 122 chars (headline needs >= 0.6 AND < 160), no currency amounts, no
        # dated phase, no rogue/destructive outcome, no `new X({` constructor.
        # Measured over the 26 competitor rows this function reads (scoring `a`
        # only, which is all that `signal` ever is):
        #   `authenticated user` 1/26 -> that row IS this signal, 0 mis-maps
        # Rejected, all measured over the same 26: `permission` / `enforcing` /
        # `authenticated` each 1/26 (same row, but generic words that mis-map the
        # moment another row merely mentions a permission), `authorization` /
        # `access control` / `rbac` / `policy` / `authz` 0/26 (the corpus does
        # not support them). The two-word phrase states the capability itself.
        ("authenticated user", "authorization / access-policy layer"),
        # Grown from a REAL signal (13.12.26): the competitor pipeline landed
        #   "An autonomous AI agent must analyze actual source code, commit
        #    history, and semantic relationships rather than relying on static
        #    file listings to derive meaningful technical insights."
        # That IS a capability description (semantic source-code analysis over a
        # repository: code + commit history + symbol relations), so the lexicon
        # having no token for it is a lexicon gap (class 1), not broken upstream.
        # Predicates all measured clean on that row, scoring `a` only (which is
        # all `signal` ever is): echo 0.17 at 183 chars (the headline test needs
        # echo >= 0.6 AND < 160), 0 currency amounts, no dated phase, no
        # rogue/destructive outcome, no `new X({` constructor, no
        # verbatim-repeated nav segment.
        # Measured over the 21 competitor rows this function reads today:
        #   `source code`             1/21 -> that row IS this signal, 0 mis-maps
        #   `actual source code`     1/21, `commit history` 1/21,
        #   `semantic relationships` 1/21 -> same row, but narrower or more
        #   brittle phrasings of the same clause.
        # Rejected, all measured over the same 21: `analyze source code` /
        # `code intelligence` / `codebase` / `repository` / `static analysis` /
        # `read code` / `code analysis` 0/21 (the corpus does not support them),
        # and `autonomous ai agent` 1/21 (same row, but a generic phrase that
        # mis-maps the moment another row describes any autonomous agent).
        # The chosen two-word phrase names the artefact being analysed, the
        # label names the capability. Longest-match selection is unaffected:
        # no other token in this tuple matches the row.
        ("source code", "semantic source-code analysis over repo history"),
        # Live 13.12.26: the competitor pipeline landed a CHANGELOG row --
        #   "Jun 18, 2026 63% Token Reduction, /ask-matt, /writing-great-skills
        #    Skills v1.0 update: 63% token reduction, new routing skills,
        #    domain modeling & codebase design."
        # Date + slug list is chrome around a REAL capability sentence. Every
        # discriminator measured clean on that row: echo 0.12 (headline needs
        # >= 0.6), len 162, no repeated nav segment, no currency, no dated
        # phase, no incident, no constructor call. So it reached the lexicon.
        # MEASURED over the live competitor rows: `routing skills` hits 1 row
        # and that row IS this signal -> 0 mis-maps. Rejected, all measured on
        # the same corpus: `skill routing` 0 rows (word order), `routing layer`
        # 0, `prompt routing` 0, `token reduction` 1 but it names a claimed
        # metric, not a mechanism, `domain modeling` 1 / `codebase design` 1
        # but each names a topic pack, not the dispatch mechanism behind the
        # claimed 63% cut.
        ("routing skills", "skill-routing layer"),
        # Grown from a REAL signal (18.12.26): the competitor pipeline landed
        #   "In 2026 AI agent architecture, tools are the component that let
        #    agents act on and interact with external systems -- extending them
        #    beyond reasoning -- so architecting robust, well-scoped tool
        #    integrations is the key lever for turning a reasoning-only agent
        #    into an actionable one."
        # That IS a capability description (a tool-integration layer), so the
        # lexicon having no token for it is a lexicon gap (class 1) -- not a
        # headline, and not a blob to discard.
        # Every other predicate measured clean on that row: echo 0.5 at 274
        # chars (headline needs >= 0.6 AND < 160), no verbatim-repeated nav
        # segment, 0 currency amounts, no dated phase, no rogue/destructive
        # outcome, no `new X({` constructor.
        # Measured over the 13 competitor rows the running buffer holds
        # (scoring `a` only, which is all that `signal` ever is):
        #   `tool integration` 1/13 -> that row IS this signal, 0 mis-maps
        # The plural `tool integrations` and `external systems` also score
        # 1/13 on that row; the singular phrase is a substring of the plural,
        # so longest-wins reaches both spellings from one token.
        # Rejected, all measured on the same 13: `tool` 7/13 -> REAL mis-maps
        # (the modular-composition rows and the Haystack row, all "tool use"
        # prose), `tool surface` 0/13, `tool integration surface` 0/13,
        # `robust tool` 0/13, `act on external` 0/13, `actionable agent`
        # 0/13, `reasoning-only` 1/13 (a state, not the capability).
        ("tool integration", "tool-integration layer (agent acts on external systems)"),
        # Grown from a REAL signal (13.12.26): the competitor pipeline landed
        #   "While ChatGPT Plus and Pro subscriptions offer access to OpenAI's
        #    latest AI models and premium features, higher-priced tiers greatly
        #    expand what's included."
        # That IS a capability/positioning sentence (tier-gated access to
        # premium model features), not scrape chrome, so the lexicon having no
        # token for it is a lexicon gap (class 1), not broken upstream.
        # All six discriminators measured clean on that row, scoring `a` only
        # (which is all `signal` ever is): echo 0.10 at 156 chars (the headline
        # test needs echo >= 0.6 AND < 160), 0 currency amounts (so NOT the
        # cost class -- the tiering is named, no price is quoted), no dated
        # phase, no rogue/destructive outcome, no `new X({` constructor, no
        # verbatim-repeated nav segment. Corpus-wide the structural predicates
        # score 0/27, 0/27, 0/27, 0/27 over the same 27 competitor rows, so
        # there was nothing to classify and the row had to reach the lexicon.
        # MEASURED over those 27 rows: `premium features` 1/27 and that row IS
        # this signal -> 0 mis-maps. It is the longest phrase that states what
        # the higher tiers unlock, so longest-match selection cannot be
        # shadowed by the short entries above.
        # Rejected, all measured on the same 27: `subscription` 1/27 and
        # `pro subscription` 1/27 and `chatgpt plus` 1/27 (same row, but the
        # first is generic enough to mis-map the moment a competitor describes
        # subscription billing at all, and the other two name a tier or a
        # product, not the capability); `subscription tier` / `model access` /
        # `paid tier` / `pricing tier` / `usage limit` / `free tier` all 0/27
        # (the corpus does not support them).
        ("premium features", "tier-gated access to premium model features"),

    )
    # --- the latest row may be an ARTICLE TITLE, not a capability description ---
    # Grown from a REAL signal (23.09.26): the consumer kept reporting
    #   "Feb 2026 An AI agent coding skeptic tries AI agent coding, in
    #    excessive detail minimaxir."
    # as an unmappable signal. Unlike the earlier gaps this is NOT a lexicon
    # gap: the row is a headline (date + title + author handle), and the
    # lexicon having no token for a headline is CORRECT. Measured over the 45
    # competitor rows this function reads, scoring `a` only (which is all that
    # `signal` ever is): `ai agent coding` 2/45, and `coding skeptic` /
    # `skeptic` / `excessive detail` / `minimaxir` each 1/45 -- every hit is
    # this headline or its sibling. Adding any of them would map a title onto
    # a capability, i.e. a mis-map, so the honest move is to recognise the row
    # CLASS rather than grow the lexicon for it.
    # Discriminator (longest-wins selection cannot help here): a headline is a
    # near-echo of its own source question -- significant words of `u`
    # reappearing in `a`. Measured over all 45 rows: exactly 1 row trips
    # (echo >= 0.6 AND len(a) < 160) and it is this headline; 0 mis-fires on
    # the rows that DO carry a capability, notably the sibling row for the same
    # question ("AI agent coding/ vibecoding where the author talks about ...
    # the atrophy of programming skills ...", echo 0.20, 249 chars) and the
    # 22.09.26 signal `edit across files` (echo 0.00, 198 chars).
    # The signal is still REPORTED VERBATIM -- never silently dropped -- only
    # its class changes, so the entry names the real cause instead of a lexicon
    # gap that does not exist.
    _STOP = {"competitor", "intelligence", "the", "a", "an", "and", "of", "for",
             "to", "in", "on", "with", "is", "are", "we", "our", "how", "what",
             "new", "ai"}
    _sig_low = signal.lower()
    _sig_words = set(re.findall(r"[a-z0-9]+", _sig_low))
    _q_words = set(re.findall(r"[a-z0-9]+", signal_q.lower())) - _STOP
    _echo = (len(_q_words & _sig_words) / len(_q_words)) if _q_words else 0.0
    is_headline = _echo >= 0.6 and len(signal) < 160
    low_signal = signal.lower()
    # Longest (most specific) matching token wins: a generic token declared
    # earlier must never shadow a precise one (declaration order was the
    # selection rule before, which is not a specificity rule).
    matches = [(tok, label) for tok, label in hints if tok in low_signal]
    hint = max(matches, key=lambda p: len(p[0]))[1] if matches else None

    # --- a REAL measurement of the thing the gap is about: our tool surface ---
    stats = {"lines": 0, "tool_funcs": 0, "has_tools_pkg": False}
    ts_path = os.path.join(T, "tool_server.py")
    if os.path.exists(ts_path):
        src = open(ts_path, encoding="utf-8", errors="replace").read()
        stats["lines"] = src.count("\n") + 1
        stats["tool_funcs"] = len(re.findall(r"^def t_\w+\(", src, re.M))
        # A bare `tools/` dir is NOT a package: T/tools holds the vendored
        # llama.cpp converter (convert_hf_to_gguf.py, llama-convert) and made
        # this probe report "tools/ package: yes" while the same verdict said
        # "no per-tool module boundary" -- a false positive from an unrelated
        # directory. Require a real package (__init__.py) plus at least one
        # Python module that is not the vendored converter.
        _tp = os.path.join(T, "tools")
        _tp_files = set(os.listdir(_tp)) if os.path.isdir(_tp) else set()
        stats["has_tools_pkg"] = (
            "__init__.py" in _tp_files
            and bool({f for f in _tp_files
                      if f.endswith(".py")
                      and f not in ("__init__.py", "convert_hf_to_gguf.py")})
        )
    measured = (f"our tool surface: {stats['tool_funcs']} tool funcs in "
                f"{stats['lines']} lines, tools/ package: "
                f"{'yes' if stats['has_tools_pkg'] else 'no'}")

    # --- the latest row may be a COST DATAPOINT, not a capability -------------
    # Grown from a REAL signal (23.09.26): the competitor pipeline landed
    #   "The monthly bills developers share on Reddit and GitHub are staggering
    #    -- $1,600, $2,500, even $5,000+ for teams running multi-agent workflows
    #    on frontier models."
    # That is a price observation, not a product capability. It is not a headline
    # either: its echo against its own source question is 0.10 and it is 161 chars,
    # so the headline discriminator (echo >= 0.6 AND len(a) < 160) correctly leaves
    # it alone. It slipped through only because the generic `multi-agent` token was
    # in the lexicon and mapped it onto a capability it does not describe.
    # Class it by what it measurably is: two or more currency amounts plus a money
    # word. Measured over the 40 competitor rows: the predicate trips 2/40 -- this
    # row and the 22.09.26 `edit across files` row (4 amounts, "Pro $20/mo"), which
    # is why it is checked AFTER the lexicon: `edit across files` matches that row
    # and must keep winning. Only this row is left, so 0 capability rows are
    # swallowed. Requires >= 2 amounts AND a money word: a bare `$` or
    # a bare `cost` is not a datapoint (the Hemmingway-1 row carries the word
    # `costs` in prose and stays an ordinary lexicon gap).
    _CUR = re.compile(r"\$\s?\d[\d,]*(?:\.\d+)?\s*(?:[kmb])?\+?", re.I)
    # The money word is deliberately NARROW -- reported spend (`bills`, `spend`,
    # `spent`), never a general money word. Measured 23.09.26 over the 40
    # competitor rows: >= 2 amounts + the broad set (cost/pricing/per month) trips
    # 2/40 -- this row AND the `edit across files` row (4 amounts, "Pro $20/mo
    # (annual $17); Max $100-$200/mo"), whose prices are an OFFER inside a genuine
    # capability sentence. The broad predicate only spared that row when the
    # lexicon happened to match it first, i.e. its precision depended on unrelated
    # lexicon content, which is not a predicate. The narrow set trips 1/40: this
    # row, 0 mis-maps, and it spares the `edit across files` row on lexicon content
    # alone -- verified by the test that pins exactly that ordering.
    # A price TABLE is a cost datapoint even when it never says "bill"/"spend"
    # (measured 19.12.26): the row that stalled this arm 13x since 04.11.26 is
    # "Here is the graph: Here is Anthropic pricing data, priced per million
    # tokens (MTok): Opus 4.5 $5/MTok ... Sonnet 4.5 $3/MTok ..." -- 9 currency
    # amounts and the words pricing/MTok, but ZERO of bills/spend/spent, so the
    # narrow money-word set let a price table land on the lexicon-gap branch and
    # claim the lexicon was missing a token for it. Precision of the widened set
    # over the 300-row buffer (19 competitor rows): trips 1 row and that row IS
    # this signal -> 0 mis-maps; "pricing|price|MTok" occurs in no other row of
    # the buffer, so no capability sentence is swallowed. Ordering is unchanged:
    # the lexicon is tested FIRST, so a capability row that also quotes prices
    # still maps onto its capability.
    _MONEY = re.compile(r"\b(bills?|spend|spent|pricing|price[sd]?|mtok)\b", re.I)
    is_cost_datapoint = len(_CUR.findall(signal)) >= 2 and bool(_MONEY.search(signal))
    # --- the latest row may be a PROJECT STATUS LOG, not a capability ---------
    # Grown from a REAL signal (23.09.26): the competitor pipeline landed
    #   "Brain -- Desktop AI Agent: The flagship persona running on a i9-13900KF +
    #    RTX 4080 + 128 GB DDR5 workstation: Phase 1 (2024-2025): QQ group AI on
    #    NoneBot2 + Volcengine ARK + KLING TTS, co-built with @Herdeny
    #    Phase 2 (2025-now): OpenClaw Agent OS 2026."
    # This is neither a headline nor a cost datapoint nor a capability
    # description: it is a build/status TIMELINE ("Phase 1 (2024-2025) ... Phase 2
    # (2025-now) ...") whose only capability-shaped nouns (NoneBot2, KLING TTS,
    # OpenClaw Agent OS) belong to third-party products we do not compete on, and
    # whose "Desktop AI Agent" is a project NAME, not a capability sentence.
    # Measured over the 39 competitor rows (scoring `a` only, which is all that
    # `signal` ever is): the predicate trips 1/39 and that row IS this signal ->
    # 0 mis-maps. Its echo against its own source question is 0.17 at 251 chars,
    # so the headline discriminator (echo >= 0.6 AND len(a) < 160) correctly
    # leaves it alone -- this is a class the lexicon must NOT be grown for.
    # Rejected, all measured 23.09.26: `desktop ai agent` 1/39, `agent os` 1/39,
    # `openclaw` 1/39, `workstation` 1/39, `persona` 1/39 -- every one of them is
    # a proper noun or a project label that would map a status log onto a
    # capability, i.e. a mis-map, so no token is added for this row.
    # Checked AFTER the lexicon, exactly like the cost predicate: a capability
    # row that happens to mention a phase timeline must reach the lexicon first.
    _PHASE = re.compile(
        r"\bphase\s*\d+\b[^()]{0,40}\(\s*\d{4}\s*[-\u2013\u2014]\s*(?:\d{4}|now)\s*\)",
        re.I)
    is_project_status = bool(_PHASE.search(signal))
    # --- the latest row may be an INCIDENT REPORT, not a capability -----------
    # Grown from a REAL signal (23.09.26): the competitor pipeline landed
    #   "PocketOS was left scrambling after a rogue AI agent deleted swaths of
    #    code underpinning its business"
    # That is an incident report -- a rogue-agent OUTCOME with no product feature
    # in it -- so the lexicon having no token for it is CORRECT. It is not a
    # headline: its echo against its own source question is 0.17 at 100 chars, so
    # the headline discriminator (echo >= 0.6 AND len(a) < 160) leaves it alone.
    # Measured over the 37 competitor rows this function reads (scoring `a` only,
    # which is all `signal` ever is): `rogue` 1/37, `deleted` 1/37, `delete`
    # 1/37, `scrambling` 1/37 -- every one a word FROM the report, which would map
    # an incident onto a capability. `guardrail` 1/36 is a DIFFERENT row
    # (VoltAgent), so it does not stand for this signal. `recovery` / `backup` /
    # `permission` / `containment` / `rollback` / `destructive` / `audit` /
    # `approval` / `action gate` / `human-in-the-loop` / `confirmation` /
    # `deletion` are all 0/37 -- the corpus does not support them.
    # The chosen predicate is the measured one: an outcome word (rogue / runaway /
    # destructive) THAT IS ALSO followed by a destructive verb. Measured 1/37 and
    # that row IS this signal -> 0 mis-maps and 0 rows the lexicon already maps
    # are swallowed. A bare incident NOUN (post-mortem / outage / breach) was
    # measured 0/37 -- unsupported, so it is deliberately NOT written into the
    # predicate; a future such row stays an honest lexicon gap.
    # Checked AFTER the lexicon, exactly like the cost and status predicates: a
    # capability sentence that merely mentions a deletion still reaches the
    # lexicon first (pinned by the ordering test).
    _INCIDENT = re.compile(
        r"\b(?:rogue|runaway|destructive)\b[^.]{0,60}"
        r"\b(?:deleted|deletes|wiped|destroy\w*|sabotag\w*)\b",
        re.I)
    is_incident_report = bool(_INCIDENT.search(signal))
    # --- the latest row may be an incident CONSEQUENCE / liability commentary ---
    # Grown from a REAL signal (18.12.26): the competitor pipeline landed
    #   "This incident could influence policy discussions about liability when AI
    #    systems cause operational failures, potentially leading to stricter
    #    requirements for AI agent deployment in critical infrastructure."
    # That is an incident FOLLOW-ON -- liability/policy commentary with no product
    # feature in it -- so the lexicon having no token for it is CORRECT and the
    # else-branch verdict ("lexicon gap") misdirects. It dodges every existing
    # predicate: echo 0.125 at 205 chars (headline needs >= 0.6 AND < 160), no
    # currency amounts, no dated phases, no constructor call, no repeated nav
    # segment, and no rogue/destructive verb -- the original _INCIDENT requires
    # one -- so is_incident_report stayed False although the row is plainly
    # incident-class.
    # Measured over the 12 competitor rows this function read that day (scoring
    # `a` only, which is all `signal` ever is): incident + a policy/liability/
    # regulation word within 160 chars trips 1/12 and that row IS this signal ->
    # 0 mis-maps, 0 rows the lexicon already maps swallowed. Rejected on the same
    # 12: `incident` alone 1/12 (same row, but the bare incident noun is the wide
    # net the 23.09.26 measurement already refused), `liability` alone 1/12 and
    # `policy discussion` 1/12 (same row each -- single-word nets whose precision
    # on future rows is unmeasured), `blame` 0/12 (unsupported).
    # Checked AFTER the lexicon, exactly like the cost/status/incident/code/nav
    # predicates: a capability sentence that also mentions liability still reaches
    # the lexicon first (pinned by the ordering test).
    _INCIDENT_CONSEQ = re.compile(
        r"\bincident\b[^.]{0,160}\b(?:polic\w*|liabilit\w*|regulat\w*)\b", re.I)
    is_incident_consequence = bool(_INCIDENT_CONSEQ.search(signal))
    # --- the latest row may be a CODE SNIPPET, not a capability --------------
    # Grown from a REAL signal (09.12.26): the competitor pipeline landed
    #   "Agent = new Agent({  name: "Translator Agent",  instructions:
    #    "Translate English text to German",  model: "openai/gpt-6-luna",});
    #    const result = await supervisorAgent."
    # That is a DOCS CODE SAMPLE -- a constructor call with prose inside string
    # literals -- so the lexicon having no token for it is CORRECT. It is not a
    # headline (echo 0.00 against its own question, so the discriminator above
    # leaves it alone), not a cost datapoint (no currency amounts), not a status
    # log (no dated phases) and not an incident (no destructive outcome).
    # Measured over the 27 competitor rows this function reads (scoring `a` only,
    # which is all `signal` ever is): the constructor-call predicate trips 1/27
    # and that row IS this signal -> 0 mis-maps onto capability rows. Broader
    # candidates rejected, all measured: bare code keywords
    # (const/let/var/function/return/await/async/class) 1/27 but it is the same
    # row via `await`, i.e. no extra reach and a much wider mis-map surface once
    # prose says "return" or "class"; `import_stmt` 0/27, `any_arrow_fn` 0/27,
    # `js_assign_new` 0/27 (the row assigns `Agent` directly, without const/let).
    # Requiring the BRACE after the call paren is what makes it a snippet rather
    # than prose that merely names a constructor.
    # Checked AFTER the lexicon, exactly like the cost/status/incident
    # predicates: a capability sentence that also shows a call still reaches the
    # lexicon first (pinned by the ordering test).
    _CODE = re.compile(r"\bnew\s+[A-Z]\w*\s*\(\s*\{")
    is_code_snippet = bool(_CODE.search(signal))
    # --- the latest row may be a PAGE-TITLE / NAV SCRAPE, not a capability ---
    # Grown from a REAL signal (10.12.26): the competitor pipeline landed
    #   "Home - Stack Overflow for Agents — Stack Overflow for Agents is the open
    #    knowledge exchange for AI agents and developers to share validated,
    #    real-world …; Connect an agent - Stack Overflow for Agents"
    # That is a scraped web page TITLE plus its nav/breadcrumb ("Home - ...;
    # Connect an agent - ..."), not a capability description -- the site name is
    # repeated verbatim by the scrape. So the lexicon having no token for it is
    # CORRECT. It is not a headline by the measured discriminator: echo 0.57 at
    # 300 chars, where the headline test needs echo >= 0.6 AND len(a) < 160, and
    # the 300-char truncation is exactly what pushes it out. Not a cost datapoint
    # (no currency amounts), not a status log (no dated phases), not an incident
    # (no destructive outcome), not a code snippet (no constructor call).
    # Measured over the 26 competitor rows this function reads (scoring `a` only,
    # which is all `signal` ever is): a verbatim-repeated dash/semicolon-separated
    # segment of >= 2 words trips 1/26 and that row IS this signal -> 0 mis-maps
    # onto capability rows. Rejected, all measured over the same 26: a repeated
    # 2-GRAM trips 3/26 (also the cost-table row and the OpenCode row, both of
    # which DO carry a capability sentence -> mis-maps); a nav-prefix test
    # (^(Home|Docs|Blog|...) 1/26 but it depends on the scrape starting with the
    # nav word, so "OpenCode | The open source coding agent ..." escapes it; a
    # site-name-repeat test trips 2/26 (the ANUS/Manus row, a real capability
    # sentence). The verbatim repeated SEGMENT is what separates a breadcrumb
    # from prose that merely repeats a product name.
    # Checked AFTER the lexicon, exactly like the cost/status/incident/code
    # predicates: a capability sentence that also shows a breadcrumb still
    # reaches the lexicon first (pinned by the ordering test).
    _NAV_SEP = re.compile(r"\s+[-\u2013\u2014|;]\s+")
    _nav_segs = [re.sub(r"[^a-z0-9 ]", "", s.lower()).strip()
                 for s in _NAV_SEP.split(signal)]
    _nav_segs = [s for s in _nav_segs if len(s.split()) >= 2]
    is_nav_artifact = len(_nav_segs) != len(set(_nav_segs))
    # --- the latest row may be ABOUT A DIFFERENT SUBJECT than its question ---
    # Grown from a REAL signal (14.12.26): the competitor pipeline landed
    #   u = "Competitor intelligence: Mouse: Precision Editing Tools for AI
    #        Coding Agents"
    #   a = "Die besten PC-Maeuse im Test (Auswahl aus 17 getesteten Produkten)
    #        Zuletzt aktualisiert am 14.12.2026 | Testsieger | Preistipp | ..."
    # The learner searched the agent NAME "Mouse" and got a German PC-mouse
    # review: the pair is a WRONG-SUBJECT JOIN, so no lexicon token can map it
    # and the else-branch below -- which reports a lexicon gap -- misdirects.
    # Measured over the 24 competitor rows this function reads (scoring `a`
    # only, which is all `signal` ever is): zero content words shared with `u`
    # AND zero agent-domain vocabulary AND no lexicon token trips 3/24 -- rows
    # 0, 18 and 23 -- and all three are off-subject (OpenID Connect vs "new
    # agent architectures", an EU regulation paragraph, the mouse review) -> 0
    # mis-maps onto capability rows. The second clause is what makes this a
    # SUBJECT test rather than a bare overlap test: the rows that also echo 0
    # but do name agent vocabulary ("Model: ... Prompt Context ... tokens", and
    # "LangGraph ... code") stay on the lexicon path.
    _AGENT_VOCAB = re.compile(
        r"\b(?:agent\w*|llm\w*|model\w*|tool\w*|prompt\w*|context\w*|token\w*|"
        r"api|sdk|framework\w*|runtime\w*|workflow\w*|pipeline\w*|code\w*|"
        r"inference|memory|orchestrat\w*|sandbox\w*|ide|editor\w*)\b", re.I)
    is_off_topic = (bool(_q_words) and _echo == 0.0
                    and not _AGENT_VOCAB.search(signal))
    if hint:
        gap = (f"{hint}: competitor signals it; {measured} — monolithic, "
               f"no per-tool module boundary")
        fix = f"extract {hint} behind its own module with a test gate"
        result = f"signal '{signal[:50]}' -> gap: {hint} | {measured}"
    elif is_cost_datapoint:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is a cost/price datapoint ({len(_CUR.findall(signal))} "
               f"currency amounts + a money word), not a product capability "
               f"description")
        fix = ("carry a capability sentence alongside the price observation in the "
               "competitor pipeline; a cost datapoint is not a lexicon gap and no "
               "token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — cost "
                  f"datapoint ({len(_CUR.findall(signal))} currency amounts + money "
                  f"word), no capability sentence to map; extraction-side gap, not a "
                  f"lexicon gap")
    elif is_project_status:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is a project status log / build timeline (dated phase "
               f"markers naming third-party stacks), not a product capability "
               f"description")
        fix = ("carry a capability sentence alongside the status log in the "
               "competitor pipeline; a build timeline is not a lexicon gap and no "
               "token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"project status log (dated phase markers, third-party stacks), "
                  f"no capability sentence to map; extraction-side gap, not a "
                  f"lexicon gap")
    elif is_headline:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is an article headline (echo {_echo:.0%} of its own "
               f"source question), not a product capability description")
        fix = ("carry a capability sentence alongside the headline in the "
               "competitor pipeline; no lexicon token should be invented for a "
               "title, and the extraction side is where this belongs")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"headline signal (echo {_echo:.0%} of its own question), no "
                  f"capability sentence to map; extraction-side gap, not a "
                  f"lexicon gap")
    elif is_incident_report:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is an incident report (a rogue/destructive agent outcome), "
               f"not a product capability description")
        fix = ("carry a capability sentence alongside the incident in the "
               "competitor pipeline; an incident report is not a lexicon gap and "
               "no token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"incident report (agent outcome, no feature named), no "
                  f"capability sentence to map; extraction-side gap, not a "
                  f"lexicon gap")
    elif is_incident_consequence:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is incident consequence (FOLLOW-ON) commentary -- "
               f"liability / policy / regulation framing of an incident, not a "
               f"product capability description")
        fix = ("carry a capability sentence alongside the incident consequence "
               "in the competitor pipeline; policy/liability commentary is not a "
               "lexicon gap and no token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"incident consequence commentary (liability/policy framing, "
                  f"no feature named), no capability sentence to map; "
                  f"extraction-side gap, not a lexicon gap")
    elif is_code_snippet:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is a code snippet (a constructor call with its arguments "
               f"inside braces), not a product capability description")
        fix = ("carry a capability sentence alongside the code sample in the "
               "competitor pipeline; a docs snippet is not a lexicon gap and no "
               "token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"code snippet (constructor call, no capability sentence), no "
                  f"capability description to map; extraction-side gap, not a "
                  f"lexicon gap")
    elif is_nav_artifact:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is a scraped page title / nav breadcrumb (a segment "
               f"repeats verbatim), not a product capability description")
        fix = ("carry a capability sentence instead of the page title + nav in "
               "the competitor pipeline; a title scrape is not a lexicon gap -- "
               "the extraction side is where this belongs, and no token "
               "should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"page-title/nav scrape (repeated breadcrumb segment, no "
                  f"capability sentence), nothing to map; extraction-side gap, "
                  f"not a lexicon gap")
    elif is_off_topic:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal is about a DIFFERENT SUBJECT than its own question "
               f"(0 of the question's content words appear in it and it carries "
               f"no agent-domain vocabulary), not a product capability "
               f"description")
        fix = ("fix the learner's query/source selection: question and answer "
               "are a wrong-subject join (e.g. an agent named 'Mouse' matched a "
               "PC-mouse review), so no lexicon token can map it and none "
               "should be invented")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"off-subject row (0 shared content words with its question, "
                  f"no agent vocabulary): wrong-subject join, extraction-side "
                  f"gap, not a lexicon gap")
    else:
        gap = (f"no mappable capability in latest signal ({measured}) — "
               f"signal contains no token our lexicon knows")
        fix = "grow the capability lexicon from the raw signal before blaming upstream"
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — "
                  f"lexicon has no token for this signal (lexicon gap, "
                  f"not proof upstream is broken)")

    return {
        "action": "competitor gap analysis",
        "insight_analyzed": signal[:100],
        "signal_source_question": signal_q[:100],
        "signal_candidates": len(competitors),
        "self_echo_skipped": self_echo_skipped,
        "measured_tool_surface": stats,
        "identified_gap": gap,
        "proposed_fix": fix,
        "result": result,
        "measurable": True,
    }

def experiment_meta_insight():
    """Insight: Meta-RL (LaMer). Apply a simplified version to meta_learn.

    Fixed 23.09.26: this experiment used to READ meta_state, emit the string
    "increased exploration on the underused strategy" and write nothing. The
    claim had no consumer - meta_learn.choose_strategy() had no exploration
    parameter at all - so the cycle ran for weeks reporting an action it never
    took. It now writes exploration_bias=1.0 into meta_state.json, which
    choose_strategy() reads on its next call (and resets, so the boost is
    one-shot), and reports the use counts it actually acted on.

    Ported into THIS copy 2026-10-10: the fix had landed in the repo and
    openamer-agent trees but not in the installed one, so the running cycle was
    still the log-only version while the repo's own tests asserted the fixed
    behaviour. `tests/scripts/test_kta_meta_exploration.py` caught it - a test
    the canonical gate did not run until the same day.
    """
    meta_state = os.path.join(T, "meta_state.json")
    if not os.path.exists(meta_state):
        return {"action": "meta-RL application", "result": "meta_state missing",
                "measurable": False}
    try:
        with open(meta_state, encoding="utf-8") as fh:
            s = json.load(fh)
    except (json.JSONDecodeError, ValueError) as e:
        return {"action": "meta-RL application",
                "result": f"meta_state unreadable: {str(e)[:80]}", "measurable": False}
    strategies = s.get("strategy_stats", {})
    replay_uses = strategies.get("replay", {}).get("uses", 0)
    fresh_uses = strategies.get("fresh", {}).get("uses", 0)

    # STALL GUARD (09.12.2026): strategy_stats.uses is written only by
    # meta_learn.record_strategy_result, which had zero callers — so the counts
    # were frozen at replay=3/fresh=1, the condition below was permanently
    # true, and this branch re-wrote the identical "wrote exploration_bias"
    # lesson on every cycle (62 of the 71 rows in meta_lessons.jsonl were that
    # one string). The bias was consumed and cleared by choose_strategy() and
    # the forced strategy was never recorded, so the loop could not converge:
    # a heartbeat reported as learning. Refuse to repeat a claim that has
    # already been made and name the root cause instead.
    _sig = f"replay={replay_uses} vs fresh={fresh_uses} uses"
    _seen = 0
    try:
        with open(os.path.join(T, "meta_lessons.jsonl"), encoding="utf-8") as _fh:
            for _ln in _fh:
                if _sig in _ln:
                    _seen += 1
    except OSError:
        pass
    if _seen >= 3:
        return {"action": "meta-RL: stalled — no bias written",
                "result": (f"STALLED: '{_sig}' unchanged across {_seen} identical "
                           f"lessons; strategy_stats has no live writer, so forcing "
                           f"the underused strategy can never add uses — root cause "
                           f"sits in meta_learn.record_strategy_result, not a new "
                           f"insight"),
                "measurable": False}

    if replay_uses < 5 or fresh_uses < 5:
        underused = "fresh" if fresh_uses < replay_uses else "replay"
        s["exploration_bias"] = 1.0
        _tmp = meta_state + ".kta.tmp"
        with open(_tmp, "w", encoding="utf-8") as fh:
            json.dump(s, fh, indent=1)
        os.replace(_tmp, meta_state)
        lesson = (f"Meta-RL: replay={replay_uses} vs fresh={fresh_uses} uses; "
                  f"wrote exploration_bias=1.0 -> next meta_learn cycle forces '{underused}'")
        # Live fix 30.11.2026: this used to append to KTA_LOG, so 776 of the
        # 3491 "cycles" in the cycle log were really meta-lesson rows with no
        # ts, no question and no action — and self_model counted them as
        # knowledge-to-action cycles. Lessons go to their own ledger.
        _lesson_path = os.path.join(T, "meta_lessons.jsonl")
        with open(_lesson_path, "a", encoding="utf-8") as _lf:
            _lf.write(json.dumps({"ts": datetime.datetime.now().isoformat(),
                                  "lesson": lesson},
                                 ensure_ascii=False) + chr(10))
        return {"action": f"meta-RL: wrote exploration_bias=1.0 for '{underused}'",
                "result": lesson, "measurable": True}
    return {"action": "meta-RL application",
            "result": f"enough data (replay={replay_uses}, fresh={fresh_uses}), no boost needed",
            "measurable": True}

# ---- Action selector: match insight keywords to experiments ----

def experiment_group_state(group_name="A5"):
    """REAL architecture experiment: generalize a group-state model to unseen lengths.

    Added 21.09.26. The rotation used to hold five experiments of which four were
    log-only (LoRA rank records a baseline and defers to the next GPU run;
    meta-RL re-reads a stale meta_state; buffer/competitor mostly describe the
    surface). The standing mandate is "new NN architecture > infrastructure", so
    the rotation now contains one experiment that trains/evaluates a model and
    writes numbers that can be wrong.

    Method: load the SAVED A5 model (|G|=60, 2 generators, 6 params, tau=0.1,
    trained on lengths 1-7), evaluate at unseen lengths up to 2048 across three
    seeds, and report mean/min/max. No retraining — the saved artifact is the
    subject.

    FIXED 23.09.26 — this arm could not fail. It used Z10, which has
    num_gens == 1: the choice softmax over a single generator is degenerate
    (its weight is 1.0 whatever W and b say) and the structural readout
    <S, M_c> is exact for the permutation representation by construction.
    Measured on the install: at L=2048 the saved model scored 1.000, a
    parameter-scrambled model scored 1.000, and an all-zero W,b model scored
    1.000. So the logged "worst min over 3 seeds x 3 lengths = 1.0000" was a
    CONSTANT — a number that cannot be wrong is not a measurement.

    A5 is parameter-dependent (same probe: saved 1.000, scrambled 0.000), so
    the arm now evaluates A5 and runs two controls in the same pass —
    parameter-scrambled and all-zero — and reports the trained-minus-blind
    gap. A saturated control (gap <= 0.05) marks the cycle SATURATED instead
    of green, so this experiment can now come out wrong.
    """
    import importlib
    import random as _random

    script_dir = os.path.dirname(os.path.abspath(__file__))
    parent = os.path.dirname(script_dir)
    for p in (parent, script_dir):
        if p not in sys.path:
            sys.path.insert(0, p)
    try:
        engine = importlib.import_module("group_state_engine")
        lab = importlib.import_module("group_scaling_lab")
    except Exception as e:  # noqa: BLE001
        return {"action": "group-state generalization",
                "result": f"import failed: {type(e).__name__}: {e}",
                "measurable": False}

    group_name = group_name or "A5"   # multi-generator: the number CAN be wrong
    mpath = engine.model_path(group_name)
    if not os.path.exists(mpath):
        return {"action": "group-state generalization",
                "result": f"no saved model at {mpath}", "measurable": False}
    try:
        model, group, payload = engine.load(mpath)
    except Exception as e:  # noqa: BLE001
        return {"action": "group-state generalization",
                "result": f"load failed: {type(e).__name__}: {e}",
                "measurable": False}

    # Cost budget: this runs inside a */30 cron with no per-job timeout. Keep the
    # evaluation inside one slot: 3 lengths x 3 seeds x 3 arms (trained + two
    # controls). Measured 23.09.26 on this laptop: A5 at n=100 is 15-20s per
    # arm, and the three arms at n=50 together took 30s. A5 costs ~2x D12 and
    # ~0.5x Z10 per sample. Three decades catch a collapse; the full curve
    # lives in kta_group_state_eval.py.
    lengths = [8, 512, 2048]
    seeds = [0, 1, 2]
    n_per = 50
    measured = {}
    for L in lengths:
        accs = [round(lab.accuracy(model, group, L, n=n_per, seed=s), 4)
                for s in seeds]
        measured[L] = {"mean": round(sum(accs) / len(accs), 4),
                       "min": min(accs), "max": max(accs)}
    worst = min(v["min"] for v in measured.values())

    # CONTROLS. A green number on a task where random parameters also win is
    # not evidence of anything, so every cycle now prices the trained model
    # against (1) parameter-scrambled and (2) all-zero weights.
    blind = lab.GroupState(group, _random.Random(11), tau=payload["tau"])
    _r = _random.Random(99)
    for i in range(len(blind.W.data)):
        blind.W.data[i] = _r.gauss(0.0, 2.0)
    for i in range(len(blind.b.data)):
        blind.b.data[i] = _r.gauss(0.0, 2.0)
    blind_worst = min(
        min(round(lab.accuracy(blind, group, L, n=n_per, seed=s), 4)
            for s in seeds) for L in lengths)

    zero = lab.GroupState(group, _random.Random(0), tau=payload["tau"])
    for i in range(len(zero.W.data)):
        zero.W.data[i] = 0.0
    for i in range(len(zero.b.data)):
        zero.b.data[i] = 0.0
    zero_worst = min(
        min(round(lab.accuracy(zero, group, L, n=n_per, seed=s), 4)
            for s in seeds) for L in lengths)

    gap = round(worst - blind_worst, 4)
    saturated = gap <= 0.05
    out = os.path.join(engine.DEFAULT_DIR, "group_state_a5_kta.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"ts": datetime.datetime.now().isoformat(),
                   "group": group.order, "group_name": group_name,
                   "params": payload["stats"]["params"],
                   "tau": payload["tau"],
                   "trained_on": payload["stats"].get("trained_on"),
                   "lengths": {str(k): v for k, v in measured.items()},
                   "blind_worst_min": blind_worst,
                   "zero_worst_min": zero_worst,
                   "trained_minus_blind": gap,
                   "saturated": saturated,
                   "seeds": seeds, "n_per_seed": n_per}, f, indent=1)
    curve = " ".join(f"L{L}:{measured[L]['mean']:.3f}" for L in lengths)
    return {"action": f"group-state generalization {group_name} "
                      f"(|G|={group.order}, {group.num_gens} gens, "
                      f"{payload['stats']['params']} params, "
                      f"tau={payload['tau']})",
            "result": f"trained acc on unseen lengths {curve}, worst min "
                      f"{worst:.4f}; blind-parameter control {blind_worst:.4f} "
                      f"(all-zero {zero_worst:.4f}) -> trained-minus-blind "
                      f"{gap:+.4f}"
                      + (" [SATURATED: not a measurement]" if saturated else ""),
            "exact_lengths": [L for L in lengths if measured[L]["min"] >= 1.0],
            "trained_worst_min": worst,
            "blind_worst_min": blind_worst,
            "zero_worst_min": zero_worst,
            "saturated": saturated,
            "artifact": out,
            "measurable": True}


EXPERIMENTS = [
    (["lora", "rank", "peft", "fine-tun"], experiment_lora_rank),
    (["predict", "future", "state-space", "projection"], experiment_predict_world),
    (["buffer", "cap", "memory"], experiment_tune_buffer),
    (["openhands", "devin", "autogpt", "competitor", "sdk"], experiment_competitor_gap),
    (["meta-rl", "lamer", "exploration", "meta-learn"], experiment_meta_insight),
    # architecture slot (appended 21.09.26): rotation index 5, so it is reached
    # once per 6 cycles without disturbing the existing round-robin schedule.
    (["group", "group-state", "symmetry", "rotor", "lattice"], experiment_group_state),
]

# Our OWN output is not an insight (class 7 "self-echo"). The buffer tail is
# written by the chat-side lesson writer too, so a bare task order or a previous
# experiment's verdict becomes the newest row and the cycle runs "on" it.
# Measured 18.12.26 over the live 300-row buffer: '[kta]' 1/300,
# '[self-improve]' 1/300, 'aufgabe, keine analyse' 2/300 -- every hit IS an echo
# row (the same two orders), 0 capability rows. 'run without a user present',
# 'openamer_tools', 'our tool surface', 'capability gap audit' measured 0/300 and
# are kept as forward protection only.
_SELF_OUTPUT_MARKERS = (
    "[kta]", "[self-improve]", "aufgabe, keine analyse",
    "run without a user present", "openamer_tools",
    "our tool surface", "capability gap audit",
)


def _is_self_echo(question, answer):
    blob = f"{question} {answer}".lower()
    return any(m in blob for m in _SELF_OUTPUT_MARKERS)


def _acted_questions():
    """Questions that already have a record in kta_log.jsonl.

    Measured 2026-12-26: the loop fed itself the NEWEST buffer row on every
    cycle, so it re-asked one already-answered question 60+ times in a row
    while 8 fresh internet insights sat in the same buffer and were never
    acted on. The log is the memory of what has been consumed -- reading it
    is what turns the buffer into a queue instead of a single stuck pointer.
    """
    acted = set()
    path = KTA_LOG
    try:
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    acted.add(str(json.loads(line).get("insight_question", ""))[:100])
                except (json.JSONDecodeError, ValueError):
                    continue
    except OSError:
        pass
    return acted


def find_latest_insight():
    """Find the most recent useful insight from the buffer.

    Robustness (live 21.09.26): the store can carry blank separator lines and
    the occasional truncated row. The old loop called json.loads() on EVERY
    physical line, so a single empty line aborted the whole cycle with
    "Expecting value: line 2 column 1" and no experiment ever ran. Blank lines
    and unparsable rows are now skipped — a separator is not an insight, and
    one damaged row must not stop the loop.
    """
    latest = None
    fresh = None             # newest acceptable row not yet acted on (see return)
    acted = _acted_questions()
    fallback = None
    skipped = 0
    echoed = 0
    path = os.path.join(T, "online_buffer.jsonl")
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            if not line.strip():
                continue
            try:
                d = json.loads(line)
            except (json.JSONDecodeError, ValueError):
                skipped += 1
                continue
            u, a = d.get("u", ""), d.get("a", "")
            # skip template junk and short answers
            if len(a) > 50 and "sentence" not in a and "thinking process" not in a:
                cand = {"question": u, "answer": a}
                fallback = cand          # newest ACCEPTABLE row, echo or not
                if _is_self_echo(u, a):
                    echoed += 1
                    continue
                latest = cand
                if str(u)[:100] not in acted:
                    fresh = cand
    if skipped:
        print(f"[kta] skipped {skipped} unparsable buffer rows", flush=True)
    if echoed:
        print(f"[kta] skipped {echoed} self-echo rows (our own output, not insight)",
              flush=True)
    # Never return None when the buffer holds only echoes: an echo is a bad
    # insight, no insight at all is a dead loop. An unacted question wins over
    # the newest row: the buffer is a queue of knowledge, not a single quote.
    if fresh is not None and fresh is not latest:
        print("[kta] newest insight already acted on -- consuming newest unacted "
              "insight instead", flush=True)
    return fresh or latest or fallback

STALL_FILE = os.path.join(T, ".kta_stall.json")
STALL_LIMIT = 3   # identical outcome this many times in a row = stalled
STALL_COOLDOWN_S = 6 * 3600  # ...then retried once, not retired for ever
NOOP_LIMIT = 12              # identical forced probes in a row before the loop goes quiet
NOOP_RECHECK_S = 6 * 3600    # ...then it looks again this often for a changed world


def _experiment_is_live(rec: dict, now: float) -> bool:
    """May this experiment run? A stall expires after STALL_COOLDOWN_S.

    Skipping stalled experiments is what stops the log from filling with the
    same row. Skipping them FOR EVER would be worse: a loop where every
    experiment is stalled would never measure again, so nothing could ever
    un-stall it -- a permanent, silent death that looks like a quiet healthy
    system. The cooldown is the retry: quiet for hours, then one honest attempt.
    """
    at = rec.get("stalled_at")
    return not at or (now - float(at)) > STALL_COOLDOWN_S


def _cycle_sig(result):
    """Identity of a cycle OUTCOME (not of its timestamp).

    Digits are collapsed so an age counter inside `result` cannot make a
    frozen experiment look fresh.
    """
    import hashlib
    import re as _re
    # A measurement that carries its own identity (artifact digest + run time)
    # is compared by THAT, not by its prose. Without this, a genuine re-measure
    # was invisible: lora_rank wrote 62 identical rows off a 10-day-old artifact,
    # and when the probe finally re-ran and every loss value changed, the digits
    # collapse below made the new numbers "not news" -- the experiment stayed
    # stalled and the fresh measurement was never recorded as progress.
    mid = result.get("measurement_id")
    if mid:
        # Keep the age-driven flags in the signature: when an artifact crosses
        # the staleness line, "re-run me" IS a new finding even though the
        # numbers have not moved yet.
        payload_mid = {k: result.get(k) for k in
                       ("measurement_id", "measurable", "stale", "needs_rerun")}
        return hashlib.sha1(json.dumps(payload_mid, sort_keys=True).encode()).hexdigest()[:16]
    payload = {k: result.get(k) for k in
               ("measurable", "identified_gap", "proposed_fix",
                "lesson", "stale", "needs_rerun")}
    # digits carry counters, ages and caps; they are not part of an outcome
    payload["action"] = _re.sub(r"[0-9]+", "#", str(result.get("action", ""))[:200])
    payload["result"] = _re.sub(r"[0-9]+", "#", str(result.get("result", ""))[:200])
    return hashlib.sha1(json.dumps(payload, sort_keys=True).encode()).hexdigest()[:16]


def _load_stall():
    try:
        return json.load(open(STALL_FILE, encoding="utf-8"))
    except Exception:
        return {}


def _save_stall(state):
    tmp = STALL_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(state, f, indent=1, sort_keys=True)
    os.replace(tmp, STALL_FILE)


# --- cross-process lock -----------------------------------------------------
# The operator layer runs this cycle from cron every 30 min, and a manual run
# can land in the same second. Measured 2026-12-13 04:03: a forced run and the
# cron run wrote two rows 9 s apart and then both did an unguarded
# read-modify-write of .kta_stall.json — the second writer overwrote the first
# writer's repeat counters, i.e. exactly the evidence that decides whether an
# arm is stalled. Rotation (.kta_rotation) has the same shape. A lost update
# here silently un-stalls an arm, so the log floods again.
# O_EXCL lockfile: portable on Windows and Linux, no fcntl/msvcrt fork.
LOCK_FILE = os.path.join(T, ".kta.lock")
LOCK_STALE_S = 120.0     # a crashed holder must not wedge the loop for ever
LOCK_WAIT_S = 10.0


class _StallLock:
    def __init__(self):
        self.fd = None

    def __enter__(self):
        deadline = time.time() + LOCK_WAIT_S
        while True:
            try:
                self.fd = os.open(LOCK_FILE, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                os.write(self.fd, str(os.getpid()).encode())
                return self
            except FileExistsError:
                try:
                    if time.time() - os.path.getmtime(LOCK_FILE) > LOCK_STALE_S:
                        os.unlink(LOCK_FILE)   # holder died; break the lock
                        continue
                except OSError:
                    continue
                if time.time() > deadline:
                    # Proceed unlocked rather than starve the loop, but say so:
                    # an unrecorded lock miss would look like a clean cycle.
                    print("[kta] WARNING: stall lock busy >10s, proceeding unlocked",
                          flush=True)
                    return self
                time.sleep(0.05)

    def __exit__(self, *exc):
        if self.fd is not None:
            try:
                os.close(self.fd)
            except OSError:
                pass
            try:
                os.unlink(LOCK_FILE)
            except OSError:
                pass
        return False


def _run_arm_once(experiment):
    """Run one arm, turning a crash into an ordinary non-measuring result."""
    try:
        return experiment()
    except Exception as e:
        return {"action": experiment.__name__, "result": f"error: {str(e)[:100]}"}


def kta_cycle():
    """One knowledge-to-action cycle."""
    insight = find_latest_insight()
    if not insight:
        print("[kta] no usable insight in buffer", flush=True)
        return

    text = (insight["question"] + " " + insight["answer"]).lower()

    # find matching experiment
    # ROTATION: run a different experiment each time (round-robin)
    rot_file = os.path.join(T, ".kta_rotation")
    # Selection is locked; the experiment itself is NOT (a LoRA probe can run
    # for minutes and must not block the next cron tick).
    with _StallLock():
        n = 0
        if os.path.exists(rot_file):
            n = int(open(rot_file, encoding="utf-8").read().strip() or 0)
        with open(rot_file, "w", encoding="utf-8") as f:
            f.write(str(n + 1))
        stall = _load_stall()
        now = time.time()
        live = [e for _, e in EXPERIMENTS if _experiment_is_live(stall.get(e.__name__, {}), now)]
        forced = False
        if not live:
            # NO-OP GATE (measured 2026-12-26): since 2026-12-15 every cycle was a
            # forced probe and each arm answered with the signature it had given
            # before: about 20 identical rows a day and no new measurement in 13
            # days. A forced probe that reproduces the arm's own signature is a
            # heartbeat, not an experiment, so they are counted; after NOOP_LIMIT
            # in a row the loop looks only every NOOP_RECHECK_S. A stalled arm can
            # still be un-stalled by the world moving underneath it -- it just does
            # not need 48 looks a day to notice.
            _streak = int(stall.get("@noop_streak", 0) or 0)
            _noop_at = float(stall.get("@noop_at", 0) or 0)
            if _streak >= NOOP_LIMIT and (now - _noop_at) < NOOP_RECHECK_S:
                print(f"[kta] all {len(EXPERIMENTS)} arms stalled; last {_streak} forced "
                      f"probes repeated their signature -- next recheck in "
                      f"{(NOOP_RECHECK_S - (now - _noop_at)) / 3600:.1f}h", flush=True)
                return
            # DEADLOCK (measured 2026-12-13): every arm had stalled, so `live`
            # was empty and this function returned before running anything —
            # six arms in cooldown means the whole learning loop writes nothing
            # for up to STALL_COOLDOWN_S. That is a silent death that looks
            # like a quiet healthy system, and the log said only "no cycle
            # recorded" so no operator could see why. The cooldown exists to
            # stop identical rows repeating, not to stop MEASURING: a stalled
            # arm may still have been un-stalled by the world moving underneath
            # it (predict_world stalled on "not enough observed facts" when the
            # store held none; it now holds 54 prediction-free facts and would
            # measure fine).
            # So: force exactly ONE attempt per cycle, on the arm quiet longest.
            # One row per cycle cannot flood the log, and re-arming its cooldown
            # below rotates the pick, so no arm is retried hourly.
            # Ordering must not depend on the wall clock. time.time() can step
            # backwards (NTP correction on a loaded machine), and then the arm
            # just re-armed still sorts oldest, so the SAME arm is forced twice
            # in a row -- exactly what test_the_forced_pick_rotates_across_arms
            # forbids (measured red in the full gate, green in isolation: the
            # only variable left is the clock). Remember which arm was probed
            # last and prefer any other stalled arm; with a single stalled arm
            # there is nothing to prefer and it is picked again, as intended.
            last = stall.get("@last_forced")
            cands = [p for p in EXPERIMENTS if p[1].__name__ != last] or EXPERIMENTS
            oldest = min(
                cands,
                key=lambda pair: float(stall.get(pair[1].__name__, {}).get("stalled_at") or 0.0),
            )
            live = [oldest[1]]
            forced = True
            print(f"[kta] all arms stalled — forcing one honest attempt: {oldest[1].__name__}",
                  flush=True)
    experiment = live[n % len(live)]
    attempts = [(experiment, _run_arm_once(experiment))]

    # A starved arm must not burn the whole cycle (measured 2026-12-13): the
    # round-robin landed on predict_world while every admitted fact already
    # had a projection, so the cycle recorded `measurable: false` and nothing
    # was learned -- although five other arms were live. One bounded fallback
    # keeps a cycle both honest and useful: the starved arm's refusal is still
    # recorded and still accrues its own stall, and the fallback is the arm
    # whose measurement this entry reports.
    probe_name = None
    if attempts[0][1].get("measurable") is False and not forced:
        idx = live.index(experiment)
        fb = live[idx + 1:] + live[:idx]
        if not fb:
            # DRY-ARM FALLBACK (measured 19.12.26): the chosen arm had no new
            # material AND was the only live arm, because the other five were in
            # stall cooldown (group_state 87, meta_insight 28, predict_world 20,
            # lora_rank 6, tune_buffer 5 identical repeats). The bounded fallback
            # therefore had nothing to try, the cycle logged "no new competitor
            # signal" and NO experiment ran -- a learning loop that is alive on
            # paper, dead in fact, for as long as the cooldown lasts (6h). The
            # cooldown exists to stop identical rows repeating, not to stop
            # measuring: a stalled arm may have been un-stalled by the world
            # moving underneath it. Mirror the all-stalled branch: probe exactly
            # ONE stalled arm, oldest-stalled first, skipping the arm @last_forced
            # already probed in that mode, so consecutive dry cycles rotate.
            last = stall.get("@last_forced")
            cands = [p for p in EXPERIMENTS
                     if p[1].__name__ != last
                     and not _experiment_is_live(stall.get(p[1].__name__, {}), now)]
            if cands:
                probe = min(
                    cands,
                    key=lambda pair: float(
                        stall.get(pair[1].__name__, {}).get("stalled_at") or 0.0),
                )
                attempts.append((probe[1], _run_arm_once(probe[1])))
                # Remember the probe so the NEXT dry cycle does not pick the
                # same stalled arm again (the all-stalled branch above made
                # exactly that mistake with the wall clock and was fixed the
                # same way). Written under the stall lock further down.
                probe_name = probe[1].__name__
                print(f"[kta] live arm had no material -- probing stalled arm: "
                      f"{probe[1].__name__}", flush=True)
        else:
            attempts.append((fb[0], _run_arm_once(fb[0])))  # bounded: one per cycle

    experiment, result = next(
        ((f, r) for f, r in reversed(attempts) if r.get("measurable") is True),
        attempts[0],
    )

    entry = {
        "ts": datetime.datetime.now().isoformat(),
        "insight_question": insight["question"][:100],
        "insight_answer": insight["answer"][:100],
        "experiment": experiment.__name__,
        **result,
    }
    if len(attempts) > 1:
        entry["skipped"] = [
            {"experiment": f.__name__,
             "measurable": r.get("measurable"),
             "result": str(r.get("result") or r.get("action") or "")[:160]}
            for f, r in attempts if f is not experiment
        ]
    # Re-read under the lock: the experiment may have run for minutes, and the
    # cron tick may have written its own record meanwhile. Updating the stale
    # in-memory copy would silently discard that write (measured 2026-12-13:
    # two processes 9 s apart, second clobbered the first's counters).
    with _StallLock():
        stall = _load_stall()
        recs = {}
        # Every attempted arm gets its own record, not just the reported one:
        # a starved arm that is skipped by the fallback must still accrue the
        # repeats that eventually cool it down, otherwise it is retried on
        # every rotation slot it wins and burns a cycle each time.
        _forced_repeat = False
        for _fn, _res in attempts:
            _sig = _cycle_sig(_res)
            rec = stall.get(_fn.__name__, {})
            if rec.get("sig") == _sig:
                rec["repeats"] = int(rec.get("repeats", 0)) + 1
                if forced and _fn is experiment:
                    _forced_repeat = True
            else:
                # A new outcome revives the experiment. Without this the first stall was
                # permanent: the rotation skipped it forever, so it could never produce
                # the evidence that would clear it. (Found by test_kta_stall_guard.py.)
                rec["repeats"] = 0
                rec.pop("stalled_at", None)
            rec["sig"] = _sig
            if rec["repeats"] >= STALL_LIMIT:
                # Re-arm the cooldown on EVERY confirmation, not just the first one.
                # setdefault() kept the original timestamp, so once it was older than
                # STALL_COOLDOWN_S the experiment was "live" on every single rotation
                # slot: group_state was retried hourly and wrote 383 identical 1.000
                # rows. The intent is one honest attempt per window, then silence.
                rec["stalled_at"] = time.time()
            stall[_fn.__name__] = rec
            recs[_fn.__name__] = rec
        if forced:
            # Remembers the forced pick so the NEXT fully-stalled cycle prefers
            # another arm. Clock-independent on purpose (see above).
            stall["@last_forced"] = experiment.__name__
            # A forced probe that repeats the arm's own signature is a heartbeat,
            # not an experiment: count it so the loop stops burning slot after
            # slot on a question the world has already answered.
            stall["@noop_streak"] = (int(stall.get("@noop_streak", 0) or 0) + 1
                                     if _forced_repeat else 0)
            stall["@noop_at"] = time.time()
        elif probe_name:
            # A dry-arm probe is a forced pick too: without this the same
            # oldest-stalled arm would be probed on every dry cycle.
            stall["@last_forced"] = probe_name
        _save_stall(stall)
    rec = recs[experiment.__name__]
    # Always present, so a reader never has to wonder whether the key means
    # "alive" or "the writer forgot it".
    entry["repeats"] = rec["repeats"]
    entry["stalled"] = bool(rec.get("stalled_at"))
    # Always present so a reader never has to guess whether an absent key means
    # "no" or "the writer forgot it", and a scheduled slot and a forced probe
    # never look alike in the record. Measured 2026-12-13: a normal slot omitted
    # the key and the stall-guard regression test died on KeyError: 'forced'.
    entry["forced"] = bool(forced)
    # True when a forced probe reproduced the arm's previous signature: the row
    # exists, but it carries no new information (see the NO-OP GATE above).
    entry["no_new_information"] = bool(forced and _forced_repeat)
    log(entry)
    summary = entry.get("result") or entry.get("identified_gap") or entry.get("lesson") or entry.get("action", "")
    print(f"[kta] {entry['experiment']}: {str(summary)[:160]}", flush=True)
    return entry

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "loop":
        import time as _t
        while True:
            kta_cycle()
            _t.sleep(1800)  # every 30 min
    else:
        kta_cycle()
