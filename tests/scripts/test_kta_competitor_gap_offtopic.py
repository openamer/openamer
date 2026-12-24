"""KTA competitor-gap: an OFF-SUBJECT row is not a lexicon gap (14.12.26).

The row that landed in the competitor buffer:

    u = "Competitor intelligence: Mouse: Precision Editing Tools for AI
         Coding Agents"
    a = "Die besten PC-Maeuse im Test (Auswahl aus 17 getesteten Produkten)
         Zuletzt aktualisiert am 14.12.2026 | Testsieger | Preistipp | ..."

The learner searched the agent NAME "Mouse" and returned a German PC-mouse
review. Nothing in that text is a capability, so the else-branch ("lexicon gap,
grow the lexicon") sent the operator hunting for a token that cannot and should
not exist. Discriminator: zero content words shared with `u` AND zero
agent-domain vocabulary. Measured over the 24 competitor rows this function
reads (scoring `a` only, which is all `signal` ever is): it trips 3/24 (rows 0,
18, 23 -- OpenID Connect vs "new agent architectures", an EU regulation
paragraph, the mouse review), 0 mis-maps. Echo alone is NOT the test: rows that
also echo 0 but name agent vocabulary stay on the lexicon path -- hence the two
controls below.
"""
import importlib.util
import json
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
TRAINING = REPO / "scripts" / "training"
sys.path.insert(0, str(TRAINING))

_spec = importlib.util.spec_from_file_location(
    "kta_offtopic", TRAINING / "knowledge_to_action.py"
)
kta = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(kta)

MOUSE_Q = ("Competitor intelligence: Mouse: Precision Editing Tools for AI "
           "Coding Agents")
MOUSE_A = ("Die besten PC-M\u00e4use im Test (Auswahl aus 17 getesteten "
           "Produkten )\n\nZuletzt aktualisiert am 14.12.2026\n\n| Testsieger "
           "| Preistipp | Top-Alternative | Beste Vertikal-Maus |\n| Logitech "
           "MX Master 4 | Trust Fyda Wired Comfort")

# Shares content words with its question, names no lexicon token -> a REAL
# lexicon gap. Must NOT be reported as off-subject.
RELEVANT_A = ("Precision editing: a keystroke predictor that follows the "
              "cursor and reorders selections.")

# Echo 0 but carries agent vocabulary (a spec card) -> lexicon path, not
# off-subject. This is the clause that bounds the discriminator.
SPECCARD_Q = ("Competitor intelligence: OKF Agent Memory - git-native "
              "persistent memory for AI agents")
SPECCARD_A = ("Deployment: Remote Cloud SaaS • Model: gpt-5.6-sol • Primary "
              "Benefit: 2.4x Faster TTFT & -75.7% Prompt Context Overhead "
              "(3,771 → 917 tokens)")


def _run(entries):
    d = tempfile.mkdtemp(prefix="kta_offtopic_ci_")
    with open(Path(d) / "online_buffer.jsonl", "w", encoding="utf-8") as f:
        for u, a in entries:
            f.write(json.dumps({"u": u, "a": a}) + "\n")
    old = kta.T
    try:
        kta.T = d
        return kta.experiment_competitor_gap()
    finally:
        kta.T = old


def test_off_subject_row_is_named_a_wrong_subject_join():
    r = _run([(MOUSE_Q, MOUSE_A)])
    assert r["measurable"] is True, r
    assert "DIFFERENT SUBJECT" in r["identified_gap"], r["identified_gap"]
    assert "wrong-subject join" in r["proposed_fix"], r["proposed_fix"]
    assert "off-subject row" in r["result"], r["result"]
    # the lexicon reading is DENIED, not asserted
    assert "not a lexicon gap" in r["result"], r["result"]
    # never silently dropped
    assert "PC-M" in r["insight_analyzed"], r["insight_analyzed"]


def test_relevant_row_without_a_lexicon_token_stays_a_lexicon_gap():
    """Bounds it: shared vocabulary + no agent token is a REAL lexicon gap."""
    r = _run([(MOUSE_Q, RELEVANT_A)])
    assert "DIFFERENT SUBJECT" not in r["identified_gap"], r["identified_gap"]
    assert "off-subject" not in r["result"], r["result"]


def test_zero_echo_row_naming_agent_vocabulary_is_not_off_subject():
    """Echo alone is not a subject test; agent vocabulary is the second clause."""
    r = _run([(SPECCARD_Q, SPECCARD_A)])
    assert "DIFFERENT SUBJECT" not in r["identified_gap"], r["identified_gap"]
    assert "off-subject" not in r["result"], r["result"]


def test_empty_question_never_reads_as_off_subject():
    r = _run([("", MOUSE_A + " Competitor mouse round-up.")])
    assert "DIFFERENT SUBJECT" not in r["identified_gap"], r["identified_gap"]


def test_already_reported_row_does_not_block_the_next_cycle():
    """Advance the cursor: a row already in kta_log must not win again.

    Measured 14.12.26: the newest competitor row was analysed 25 times in a
    row while 22 older rows were never looked at, so the cycle kept reporting
    one non-result instead of running an experiment.
    """
    older_q = "Competitor intelligence: devin sdk for teams"
    older_a = ("Devin ships a public SDK so teams can drive the agent "
               "programmatically from their own services.")
    entries = [(older_q, older_a), (MOUSE_Q, MOUSE_A)]
    d = tempfile.mkdtemp(prefix="kta_cursor_ci_")
    with open(Path(d) / "online_buffer.jsonl", "w", encoding="utf-8") as f:
        for u, a in entries:
            f.write(json.dumps({"u": u, "a": a}) + "\n")
    with open(Path(d) / "kta_log.jsonl", "w", encoding="utf-8") as f:
        f.write(json.dumps({"ts": "2026-12-14T22:33:00",
                            "experiment": "experiment_competitor_gap",
                            "insight_analyzed": MOUSE_A.strip()[:100]}) + "\n")
    old = kta.T
    try:
        kta.T = d
        r = kta.experiment_competitor_gap()
    finally:
        kta.T = old
    assert "sdk" in r["insight_analyzed"].lower(), r["insight_analyzed"]
    assert "PC-M" not in r["insight_analyzed"], r["insight_analyzed"]
    assert "SDK" in r["identified_gap"] or "sdk" in r["identified_gap"].lower(), \
        r["identified_gap"]
