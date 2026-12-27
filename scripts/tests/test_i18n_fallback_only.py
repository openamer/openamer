"""A fallback-only locale must keep the English source, and be left alone.

Measured 2026-12-27 on `ae` (Avestan): the converge loop reported it "100%
translated" while the catalog held 878 values in random Avestan-script
codepoints, 11 values of only the word-separator rune U+2E31, and 632 runs of a
single letter three times in a row. The gate only asked "is this still
English?", so the fabrication shipped and a user selecting Avestan read
gibberish.

`scripts/i18n_policy.py` names the locales that must stay on the English
source. These tests pin the three places that have to honour it: the selection
the converge loop uses, the publish gate's fabricated-value check, and the
policy itself.
"""
from __future__ import annotations

import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))

import i18n_policy as policy  # noqa: E402
import i18n_converge as converge  # noqa: E402
import i18n_verify_locales as verify  # noqa: E402


def test_avestan_is_fallback_only_with_a_reason():
    assert policy.is_fallback_only("ae")
    assert "extinct" in policy.reason("ae")
    assert not policy.is_fallback_only("de")


def test_converge_skips_a_fallback_only_locale_but_not_an_explicit_only():
    assert converge.eligible("ae", []) is False
    assert converge.eligible("de", []) is True
    # --only is the operator override: an explicit request is always honoured
    assert converge.eligible("ae", ["ae"]) is True


def test_verify_flags_any_non_english_value_in_a_fallback_only_catalog():
    en = {"common.save": "Save", "common.cancel": "Cancel"}
    clean = {"common.save": "Save", "common.cancel": "Cancel"}
    assert verify.fabricated("ae", clean, en) == []

    made_up = {"common.save": "\U00010b00\U00010b00\U00010b00\U00010b00",
               "common.cancel": "Cancel"}
    assert verify.fabricated("ae", made_up, en) == ["common.save"]

    # the rule is scoped to fallback-only locales: a real translation is not
    # "fabricated" just because it differs from English
    real = {"common.save": "Speichern", "common.cancel": "Abbrechen"}
    assert verify.fabricated("de", real, en) == []


def test_verify_normalises_whitespace_before_calling_a_value_fabricated():
    en = {"x.y": "count =>\n  count === 1\n    ? 'one'\n    : `Will resume when ${count} finish`,"}
    same_text_rewrapped = {"x.y": "count => count === 1 ? 'one' : `Will resume when ${count} finish`,"}
    assert verify.fabricated("ae", same_text_rewrapped, en) == []
