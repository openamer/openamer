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
    return os.path.join(str(_home), "AppData", "Local", "openamer", "scripts", "training")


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

    already = {e.get("cause", "") for e in edges if e.get("kind") == "prediction"}
    picked = None
    for e in reversed(sources):        # newest fact first
        if f"If '{e['cause'][:80]}' recurs" not in already:
            picked = e
            break
    if picked is None:
        return {"action": "world-model prediction",
                "result": "every recent fact already has a projection",
                "measurable": False}

    cause = picked["cause"]
    effect = picked.get("effect", "")
    # Do not observe when the effect is empty — a prediction with no
    # consequence attached carries no information and only pads the store.
    if not effect.strip():
        return {"action": "world-model prediction",
                "result": f"latest fact '{cause[:60]}' has no effect recorded",
                "measurable": False}

    world_model.observe(
        f"If '{cause[:80]}' recurs",
        f"expect: {effect[:80]}",
        kind="prediction",
        confidence=0.6,
    )
    return {"action": "world-model: added PREDICTION edge (from an observed fact)",
            "predicted_from": cause[:100],
            "result": f"If '{cause[:80]}' recurs, expect {effect[:80]}",
            "measurable": True}

def experiment_tune_buffer():
    """Insight from self-improvement: buffer cap tuning. Measure + enforce cap."""
    buf_file = os.path.join(T, "online_buffer.jsonl")
    # The file is only opened when it exists - a ``with`` block cannot be
    # used inside a conditional expression without making the open eager.
    n = 0
    if os.path.exists(buf_file):
        with open(buf_file, encoding="utf-8") as _fh:
            n = sum(1 for _ in _fh)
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
            state = f"buffer at cap {fill} — trim enforced on every write"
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
    # adoption — ## Ergebnis: <German audit text>", a previous knowledge-to-
    # action verdict that a writer put back into the buffer. It carried no
    # capability, classified as off-subject, and consumed the arm's slot one
    # cycle short of arming a 6h stall (repeats was already 2). Measured over
    # the 13 competitor rows read that day: 1 hit and that hit IS the signal
    # -> 0 mis-maps; see buffer_store._SELF_OUTPUT_MARKERS for the 59,804-row
    # precision measurement, which also refuses it at write time.
    _SELF_ECHO_MARKERS = ("capability gap audit",)
    self_echo_skipped = 0
    buf_file = os.path.join(T, "online_buffer.jsonl")
    if os.path.exists(buf_file):
        with open(buf_file, encoding="utf-8") as _fh:
            for line in _fh:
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
        # rogue/destructive outcome, no `new X({` constructor -- so the
        # code-sample predicate above still wins for real samples -- and no
        # verbatim-repeated nav segment.
        # Measured over the 21 competitor rows this function reads today,
        # scoring `a` only: `source code` 1/21 and that row IS this signal
        # -> 0 mis-maps. Rejected on the same corpus: `actual source code` /
        # `commit history` / `semantic relationships` 1/21 each (same row, but
        # narrower or more brittle phrasings of one clause); `analyze source
        # code` / `code intelligence` / `codebase` / `repository` /
        # `static analysis` / `read code` / `code analysis` 0/21 (unsupported by
        # the corpus); `autonomous ai agent` 1/21 (generic, mis-maps the moment
        # another row describes any autonomous agent).
        # The two-word phrase names the artefact analysed, the label names the
        # capability. Longest-match selection is unaffected: no other token in
        # this tuple matches the row.
        ("source code", "semantic source-code analysis over repo history"),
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
        ("authenticated user", "authorization / access-policy layer"),        # Grown from a REAL signal (13.12.26): the competitor pipeline landed
        #   "Jun 18, 2026 63% Token Reduction, /ask-matt, /writing-great-skills
        #    Skills v1.0 update: 63% token reduction, new routing skills,
        #    domain modeling & codebase design."
        # The date + slug list is scrape chrome around a REAL capability
        # sentence: a skills pack that cuts prompt tokens by routing a prompt
        # to the one skill it needs instead of loading the whole index. So this
        # is a lexicon gap (class 1), not a changelog blob to discard.
        # Every predicate measured clean on that row: echo 0.12 at 162 chars
        # (headline needs >= 0.6 AND < 160), no verbatim-repeated nav segment,
        # 0 currency amounts, no dated phase, no rogue/destructive outcome, no
        # `new X({` constructor.
        # Measured over the 21 competitor rows the running cycle reads (scoring
        # `a` only, which is all that `signal` ever is):
        #   `routing skills` 1/21 -> that row IS this signal, 0 mis-maps
        # Rejected, all measured on the same 21: `skill routing` 0 (word
        # order), `routing layer` 0, `prompt routing` 0, `skills v1.0` 1 (the
        # release label, not a capability), `token reduction` 1, `domain
        # modeling` 1 and `codebase design` 1 (a claimed metric and two topic
        # packs -- none of them names the dispatch mechanism behind the cut).
        # The two-word phrase states the mechanism itself.
        ("routing skills", "skill-routing layer (dispatch to one skill, not the whole index)"),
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
        with open(ts_path, encoding="utf-8", errors="replace") as _fh1:
            src = _fh1.read()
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
    # tokens (MTok): Opus 4.5 $5/MTok ..." -- 9 currency amounts and the words
    # pricing/MTok, but ZERO of bills/spend/spent, so the narrow set let a price
    # table land on the lexicon-gap branch and claim the lexicon lacked a token.
    # Widened set over the 19 competitor rows of the 300-row buffer: trips 1 row
    # and that row IS this signal -> 0 mis-maps. Ordering is unchanged: the
    # lexicon is tested FIRST, so a capability row that quotes prices still maps.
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
    # The chosen predicate is the measured one: an outcome word (rogue / runaway /
    # destructive) THAT IS ALSO followed by a destructive verb. Measured 1/37 over
    # the corpus and that row IS this signal -> 0 mis-maps. A bare incident NOUN
    # (post-mortem / outage / breach) was measured 0/37 -- unsupported, so it is
    # deliberately NOT written into the predicate; such a row stays an honest
    # lexicon gap. Checked AFTER the lexicon, exactly like the cost and status
    # predicates: a capability sentence that merely mentions a deletion still
    # reaches the lexicon first.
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
    # literals -- so the lexicon having no token for it is CORRECT. Requiring the
    # BRACE after the call paren is what makes it a snippet rather than prose
    # that merely names a constructor. Measured 1/27 and that row IS this signal
    # -> 0 mis-maps onto capability rows. Checked AFTER the lexicon, exactly like
    # the cost/status/incident predicates.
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
    # the 300-char truncation is exactly what pushes it out.
    # Measured over the 26 competitor rows this function reads (scoring `a` only,
    # which is all `signal` ever is): a verbatim-repeated dash/semicolon-separated
    # segment of >= 2 words trips 1/26 and that row IS this signal -> 0 mis-maps.
    # Rejected, all measured over the same 26: a repeated 2-GRAM trips 3/26 (also
    # the cost-table row and the OpenCode row, both of which DO carry a capability
    # sentence -> mis-maps); a nav-prefix test (^(Home|Docs|Blog|...)) trips 1/26
    # but depends on the scrape starting with the nav word, so "OpenCode | The
    # open source coding agent ..." escapes it; a site-name-repeat test trips 2/26
    # (the ANUS/Manus row, a real capability sentence). The verbatim repeated
    # SEGMENT is what separates a breadcrumb from prose that merely repeats a
    # product name. Checked AFTER the lexicon, like every other class predicate.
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
               f"signal is an incident report (a rogue/destructive agent OUTCOME "
               f"with a destructive verb), not a product capability description")
        fix = ("carry a capability sentence alongside the incident in the "
               "competitor pipeline; an incident outcome is not a lexicon gap and "
               "no token should be invented to map it onto one")
        result = (f"signal NOT mappable: '{signal[:60]}' | {measured} — incident "
                  f"report (rogue/destructive agent outcome), no capability "
                  f"sentence to map; extraction-side gap, not a lexicon gap")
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
    claim had no consumer — meta_learn.choose_strategy() had no exploration
    parameter at all — so the cycle ran for weeks reporting an action it never
    took. It now writes exploration_bias=1.0 into meta_state.json, which
    choose_strategy() reads on its next call (and resets, so the boost is
    one-shot), and reports the use counts it actually acted on.
    """
    meta_state = os.path.join(T, "meta_state.json")
    if not os.path.exists(meta_state):
        return {"action": "meta-RL application", "result": "meta_state missing",
                "measurable": False}
    try:
        s = json.loads(Path(meta_state).read_text(encoding="utf-8"))
    except (json.JSONDecodeError, ValueError) as e:
        return {"action": "meta-RL application",
                "result": f"meta_state unreadable: {str(e)[:80]}", "measurable": False}
    strategies = s.get("strategy_stats", {})
    replay_uses = strategies.get("replay", {}).get("uses", 0)
    fresh_uses = strategies.get("fresh", {}).get("uses", 0)

    # STALL GUARD (09.12.2026): strategy_stats.uses is written only by
    # meta_learn.record_strategy_result, which had zero callers - so the counts
    # were frozen, the condition below was permanently true, and this branch
    # re-wrote the identical "wrote exploration_bias" lesson every cycle (62 of
    # 71 rows in meta_lessons.jsonl were that one string). The bias was consumed
    # and cleared by choose_strategy() while the forced strategy was never
    # recorded, so the loop could not converge: a heartbeat reported as learning.
    # Refuse to repeat a claim already made and name the cause instead.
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
        return {"action": "meta-RL: stalled - no bias written",
                "result": (f"STALLED: '{_sig}' unchanged across {_seen} identical "
                           f"lessons; strategy_stats has no live writer, so forcing "
                           f"the underused strategy can never add uses - root cause "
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
                  f"wrote exploration_bias=1.0 — next meta_learn cycle forces '{underused}'")
        log({"type": "meta_lesson", "lesson": lesson})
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
    skipped = 0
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
                latest = {"question": u, "answer": a}
    if skipped:
        print(f"[kta] skipped {skipped} unparsable buffer rows", flush=True)
    return latest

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
    n = 0
    if os.path.exists(rot_file):
        with open(rot_file, encoding="utf-8") as _fh2:
            n = int(_fh2.read().strip() or 0)
    with open(rot_file, "w", encoding="utf-8") as f:
        f.write(str(n + 1))
    # topic hit on the QUESTION wins; the round-robin still
    # guarantees every arm gets reached (fixed 23.09.26)
    q = insight["question"].lower()
    experiment = next((fn for keys, fn in EXPERIMENTS
                       if any(re.search(r"\b" + re.escape(k) + r"\b", q)
                              for k in keys)), None)
    if experiment is None:
        experiment = EXPERIMENTS[n % len(EXPERIMENTS)][1]

    try:
        result = experiment()
    except Exception as e:
        result = {"action": experiment.__name__, "result": f"error: {str(e)[:100]}"}

    entry = {
        "ts": datetime.datetime.now().isoformat(),
        "insight_question": insight["question"][:100],
        "insight_answer": insight["answer"][:100],
        "experiment": experiment.__name__,
        **result,
    }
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
