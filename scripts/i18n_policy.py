#!/usr/bin/env python3
"""Locales that must not be machine-translated -- and the reason why.

One source of truth. The audit, the converge loop and the publish gate all ask
this module instead of each carrying a private set.

A locale listed in FALLBACK_ONLY keeps the English source strings. That is the
documented untranslated state of a generated catalog: the file stays
type-correct, the UI renders, nothing is invented. What it must NOT get is a
model "translation", because for an extinct language there is nothing to
translate into -- a model asked for Avestan produces Avestan-shaped noise.

Measured 2026-12-27 on `ae` (Avestan), after the loop had reported it 100%
translated: 878 values written in random Avestan-script codepoints (55 distinct
glyphs, one glyph taking 46% of them; "Apply" was one letter four times), 11
values that were only the word-separator rune U+2E31, and 632 runs of a single
letter three times in a row. The gate only asked "is this still English?", so
the fabrication shipped and a user opening Avestan read gibberish.
"""
from __future__ import annotations

FALLBACK_ONLY: dict[str, str] = {
    "ae": (
        "Avestan is an extinct language: no living speech community and no "
        "attested modern vocabulary, so a machine translation would be invented"
    ),
}


def is_fallback_only(locale: str) -> bool:
    return locale in FALLBACK_ONLY


def reason(locale: str) -> str:
    return FALLBACK_ONLY.get(locale, "")
