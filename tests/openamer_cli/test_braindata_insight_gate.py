"""The mesh-memory insight gate: noise must not become training data.

Measured before this test existed: of 601 `engine: insight` rows in the real
brain dataset, the first sampled one was a greeting with a "lesson" label. A
student trained on those learns to greet. These tests pin the four noise shapes
that were actually found, so the gate cannot silently regress.
"""
from __future__ import annotations

import pathlib

from openamer_cli.a2a.braindata import insight_is_substantial, insight_records


GOOD_BODY = (
    "When a pytest run reports 'NO TESTS RAN' on Windows the cause is usually a "
    "child process without stdin: Popen inherits an invalid handle and the "
    "runner aborts before collecting anything. Pass stdin=subprocess.DEVNULL."
)


def _mem(tmp_path: pathlib.Path, lines: list[str]) -> pathlib.Path:
    p = tmp_path / "mesh-memory.md"
    p.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return p


def test_greeting_body_is_rejected():
    assert not insight_is_substantial(
        "guten tag , wie ist deine name",
        "Guten Tag, Damir! Wie kann ich dir heute behilflich sein?")


def test_self_introduction_is_rejected():
    assert not insight_is_substantial(
        "wer bist du",
        "Ich bin Qwen3.5, ein grosses Sprachmodell von Alibaba Cloud. "
        "Ich kann komplexe Aufgaben loesen und tief in Fachthemen einsteigen.")


def test_too_short_is_rejected():
    assert not insight_is_substantial("kurz", "Ja, klar.")


def test_body_echoing_title_is_rejected():
    assert not insight_is_substantial("immer pruefen", "immer pruefen")


def test_substantial_lesson_passes():
    assert insight_is_substantial("windows subprocess stdin", GOOD_BODY)


def test_only_substantial_lines_become_records(tmp_path):
    path = _mem(tmp_path, [
        "#mesh:auto: guten tag , wie ist deine name \u2014 Guten Tag, Damir! Wie kann ich helfen?",
        "#mesh:auto: wer bist du \u2014 Ich bin Qwen3.5, ein grosses Sprachmodell von Alibaba Cloud.",
        "#mesh:auto: kurz \u2014 Ja.",
        f"#mesh:training: windows subprocess stdin \u2014 {GOOD_BODY}",
    ])
    stats: dict = {}
    recs = list(insight_records(path, stats=stats))
    assert len(recs) == 1, f"expected the one real lesson, got {len(recs)}"
    assert recs[0].engine == "insight"
    assert recs[0].topic == "training"
    assert stats["rejected"] == 3, stats
    # the surviving turn must carry the body, not a greeting
    msgs = recs[0].messages
    assert msgs[-1]["content"].startswith("When a pytest run reports")


def test_stats_is_optional(tmp_path):
    """Existing callers pass no stats dict; the gate must still filter."""
    path = _mem(tmp_path, [
        "#mesh:auto: kurz \u2014 Ja.",
        f"#mesh:training: real \u2014 {GOOD_BODY}",
    ])
    recs = list(insight_records(path))
    assert len(recs) == 1
