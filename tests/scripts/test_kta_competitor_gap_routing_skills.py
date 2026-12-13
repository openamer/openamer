"""CI mirror for the 13.12.26 lexicon growth: `routing skills`.

The running cycle reported the competitor row

    "Jun 18, 2026 63% Token Reduction, /ask-matt, /writing-great-skills
     Skills v1.0 update: 63% token reduction, new routing skills, domain
     modeling & codebase design."

as `signal NOT mappable`. The date + slug list is scrape chrome around a real
capability sentence: a skills pack that cuts prompt tokens by routing a prompt
to the one skill it needs instead of loading the whole index. So the lexicon
having no token was a lexicon gap, not an upstream defect.

Measured over the 21 competitor rows the running cycle reads (scoring `a`
only): `routing skills` hits 1 row and that row IS this signal -> 0 mis-maps.
Rejected on the same corpus: `skill routing` 0, `routing layer` 0,
`prompt routing` 0, `skills v1.0` 1 (release label), `token reduction` 1,
`domain modeling` 1, `codebase design` 1 (a claimed metric and two topic
packs; none names the dispatch mechanism).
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
    "kta", TRAINING / "knowledge_to_action.py"
)
kta = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(kta)

FAKE_TOOL_SERVER = "def t_web_search(params):\n    pass\n"

CHANGELOG_Q = ("Competitor intelligence: AI Coding Agent Skills for Real Engineers")
CHANGELOG_A = (
    "Jun 18, 2026 63% Token Reduction, /ask-matt, /writing-great-skills "
    "Skills v1.0 update: 63% token reduction, new routing skills, domain "
    "modeling & codebase design."
)


def _run(entries, tool_server_src=FAKE_TOOL_SERVER):
    d = tempfile.mkdtemp(prefix="kta_gap_routing_ci_")
    with open(Path(d) / "online_buffer.jsonl", "w", encoding="utf-8") as f:
        for u, a in entries:
            f.write(json.dumps({"u": u, "a": a}) + "\n")
    if tool_server_src is not None:
        with open(Path(d) / "tool_server.py", "w", encoding="utf-8") as f:
            f.write(tool_server_src)
    old = kta.T
    try:
        kta.T = d
        return kta.experiment_competitor_gap()
    finally:
        kta.T = old


def test_changelog_row_maps_to_the_routing_layer_gap():
    r = _run([(CHANGELOG_Q, CHANGELOG_A)])
    assert r["measurable"] is True, r
    assert "NOT mappable" not in r["result"], r["result"]
    assert "skill-routing layer" in r["identified_gap"], r["identified_gap"]
    assert "test gate" in r["proposed_fix"], r["proposed_fix"]


def test_generic_route_or_skill_word_does_not_map_the_gap():
    """The phrase is the capability; the bare nouns are rejected."""
    r = _run([(CHANGELOG_Q, "Our support team routes tickets and lists its "
                            "skills in a spreadsheet every quarter.")])
    assert "skill-routing layer" not in r["identified_gap"], r["identified_gap"]
    assert "NOT mappable" in r["result"], r["result"]


def test_authorization_row_keeps_its_own_label():
    """Longest-match ordering: the older label must not be shadowed."""
    r = _run([("Competitor intelligence: authorization patterns that scale",
               "Deciding what an authenticated user may do - enforcing at the "
               "data layer, preventing IDOR, and modelling roles.")])
    assert "authorization / access-policy layer" in r["identified_gap"], r["identified_gap"]
