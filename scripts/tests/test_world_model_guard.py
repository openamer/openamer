"""The admission rule for the world model: experience in, noise out.

Measured baseline 2026-12-02: of 926 stored edges, 2 were experience. The
reasons were web titles, the agent's own answers, placeholder effects and the
model quoting its own predictions. Each test below pins one of those six
rejections, plus the acceptance of a real pair -- an over-strict guard is as
useless as an absent one.
"""
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import world_model_guard as G


def test_accepts_a_real_measured_pair():
    ok, why = G.verdict(
        "Network timeout on external API",
        "Implement exponential backoff with jitter",
    )
    assert ok, why


def test_rejects_a_web_scrape_title_as_cause():
    ok, why = G.verdict(
        "Competitor update: OpenHands agent architecture updates",
        "Implement exponential backoff with jitter",
    )
    assert not ok
    assert "content" in why


def test_rejects_the_agents_own_answer_as_effect():
    ok, why = G.verdict(
        "System error: script failed",
        "Answer: Here's a thinking analysis: 1. **Analyze User Input:**",
    )
    assert not ok
    assert "content" in why


def test_rejects_a_reading_list_as_effect():
    ok, why = G.verdict(
        "timeout error occurred",
        "OpenAmer should evaluate: Devin AI Review 2026",
    )
    assert not ok


def test_rejects_self_quotation():
    ok, why = G.verdict(
        "If 'build error occurred' recurs",
        "expect: Needs investigation and root-cause fix",
    )
    assert not ok
    assert "recurs" in why or "content" in why


def test_rejects_a_placeholder_effect():
    ok, why = G.verdict(
        "permission denied while writing state file",
        "Needs investigation and root-cause fix",
    )
    assert not ok
    assert "placeholder" in why


def test_rejects_a_classifier_verdict_stored_as_cause():
    ok, why = G.verdict(
        "failure pattern unclassified",
        "Implement exponential backoff with jitter",
    )
    assert not ok


def test_rejects_a_cause_without_event_signal():
    ok, why = G.verdict(
        "The swarm is healthy today",
        "Implement exponential backoff with jitter",
    )
    assert not ok
    assert "event signal" in why


def test_rejects_an_effect_without_consequence_signal():
    ok, why = G.verdict(
        "disk full causes write failures",
        "the moon is made of cheese",
    )
    assert not ok
    assert "consequence" in why


def test_rejects_oversized_payloads():
    ok, _ = G.verdict("timeout error occurred" + " x" * 300, "Implement retry")
    assert not ok


def test_filter_edges_reports_a_reason_for_every_drop():
    rows = [
        {"cause": "Network timeout on external API",
         "effect": "Implement exponential backoff with jitter"},
        {"cause": "Competitor update: something", "effect": "Implement retry"},
        {"cause": "", "effect": "Implement retry"},
    ]
    good, bad = G.filter_edges(rows)
    assert len(good) == 1
    assert len(bad) == 2
    assert all(reason for _, reason in bad), "every rejection must say why"


def test_guard_is_not_vacuous_it_accepts_more_than_one_shape():
    """A guard that only ever accepts one sentence is a coincidence, not a rule."""
    accepted = [
        ("Build failed with linker error", "Pin the toolchain version"),
        ("ImportError: no module named pytest", "Add the missing dependency"),
        ("Tests hang after 900s", "Isolate the test and rerun with a timeout"),
    ]
    for cause, effect in accepted:
        ok, why = G.verdict(cause, effect)
        assert ok, f"{cause} -> {effect} rejected: {why}"


def test_accepts_the_repaired_cron_ingest_shape():
    """active_learn used to write a constant effect; the replacement must pass.

    If this fails, the world model silently stops growing: every new edge from
    the learning loop would be refused, which looks like health and is not.
    """
    ok, why = G.verdict(
        "cron job 'Nightly Test-Suite Watchdog' exited with an error: "
        "wrapper exited with code 1",
        "job 'Nightly Test-Suite Watchdog' produced no result in this run, "
        "so what it maintains stays stale until a run succeeds",
    )
    assert ok, why
