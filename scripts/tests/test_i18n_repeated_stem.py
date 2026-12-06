"""The publish gate must refuse a locale whose plural template repeats a stem word.

Background: `apps/desktop/src/i18n/catalog.test.ts` asserts that no locale repeats
a stem word in `updates.moreChanges` — the plural branch is meant to SUPPLY the
word, not repeat it. On 2026-12-04 the converge pipeline wrote `lu` as
`mpindupindupu` (the stem `pindu` twice), every gate in the publish path called
the catalog clean, it reached the rolling branch, and `check:test:ui` went red on
the desktop suite — so the PR could not merge while the gate kept reporting
"183 locale(s) clean".

`repeated_stem` closes that hole by enforcing the UI suite's own rule at the gate.
The fixtures below use its three counts (1, 2, 5) and its regex: a 4+ letter
sequence occurring twice in a row.
"""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))


def _load(name: str, filename: str):
    spec = importlib.util.spec_from_file_location(name, REPO / "scripts" / filename)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture(scope="module")
def verifier():
    return _load("i18n_verify_locales", "i18n_verify_locales.py")


@pytest.fixture(scope="module")
def publisher():
    return _load("i18n_publish", "i18n_publish.py")


# The exact template the pipeline wrote for `lu` in the run that went red.
LU_BROKEN = "+ ${count} mpindupindupu ya mushindu ${count === 1 ? '' : 's'} ya muinshi."


def test_repeated_stem_is_flagged_for_every_count(verifier):
    for count in (1, 2, 5):
        rendered = verifier.render_more_changes(LU_BROKEN, count)
        assert rendered is not None
        assert verifier.STEM_REPEAT.search(rendered), rendered


def test_correct_singular_plural_is_not_flagged(verifier):
    """`de` supplies the word inside the branch instead of repeating it."""
    de = "+ ${count} weitere ${count === 1 ? 'Änderung' : 'Änderungen'} enthalten."
    for count in (1, 2, 5):
        rendered = verifier.render_more_changes(de, count)
        assert rendered is not None
        assert not verifier.STEM_REPEAT.search(rendered), rendered


def test_non_adjacent_repeat_is_not_flagged(verifier):
    """`fr` repeats the noun but never back to back — the UI suite allows that."""
    fr = ("+ ${count} modification supplémentaire"
          "${count === 1 ? 'modification' : 'modifications'} incluse.")
    for count in (1, 2, 5):
        rendered = verifier.render_more_changes(fr, count)
        assert rendered is not None
        assert not verifier.STEM_REPEAT.search(rendered), rendered


def test_unreadable_template_is_left_to_the_ui_suite(verifier):
    """A shape this checker cannot evaluate must not be guessed at.

    Returning None keeps the gate free of false positives: the real function is
    still evaluated by catalog.test.ts in the UI suite.
    """
    assert verifier.render_more_changes("+ ${count} ${fn(count)} items.", 2) is None


def test_shipped_catalogs_have_no_repeated_stem(verifier):
    i18n = REPO / "apps" / "desktop" / "src" / "i18n"
    offenders = {p.stem: verifier.repeated_stem(p) for p in sorted(i18n.glob("*.ts"))}
    assert {k: v for k, v in offenders.items() if v} == {}


def test_gate_refuses_a_locale_that_repeats_a_stem(publisher):
    ok, why = publisher.judge([{"locale": "lu", "dup_stem": ["1: 'pindu' in '+ 1 …'"]}])
    assert ok is False
    assert "repeated stem" in why


def test_gate_passes_a_clean_batch(publisher):
    ok, why = publisher.judge([{"locale": "de", "dup_stem": []}])
    assert ok is True
