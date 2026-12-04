"""A catalog that carries foreign text must be able to fall back to English.

The rolling i18n publisher machine-translates new keys and, for exotic locales,
can emit the wrong script: Sanskrit fragments in Avestan, Tamil/Amharic/Burmese
mixed into Thaana in Dhivehi, Inuktitut syllabics in Ojibwa. The guard flags
that as a NEW violation and the blocking CI check goes red.

`scripts/i18n_foreign_fallback.py` is the repair: it rewrites exactly the values
the guard flags with the byte-identical English source literal. These tests pin
that it (a) replaces the flagged value, (b) leaves a clean catalog alone, and
(c) is idempotent -- running it twice must not keep reporting work.
"""
from __future__ import annotations

import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))

import i18n_foreign_fallback as fb  # noqa: E402

EN = (
    "export const en = defineLocale({\n"
    "  settings: {\n"
    "    plugins: {\n"
    "      title: 'Desktop plugins',\n"
    "      blurb: 'Loaded from disk.',\n"
    "    },\n"
    "  },\n"
    "});\n"
)


def _i18n(tmp_path: Path, locale_body: str) -> Path:
    d = tmp_path / "i18n"
    d.mkdir()
    (d / "en.ts").write_text(EN, encoding="utf-8")
    (d / "ae.ts").write_text(locale_body, encoding="utf-8")
    return d


def test_foreign_value_becomes_the_english_literal(tmp_path):
    """Avestan carrying Azerbaijani: 'Söndür' is not Avestan, English is honest."""
    i18n = _i18n(tmp_path,
                "export const ae = defineLocale({\n"
                "  settings: { plugins: { title: 'Söndür', blurb: 'Loaded from disk.' } },\n"
                "});\n")
    replaced, flagged = fb.fallback("ae", fb.english_literals(i18n), i18n)
    assert (replaced, flagged) == (1, 1)
    text = (i18n / "ae.ts").read_text(encoding="utf-8")
    assert "'Desktop plugins'" in text
    assert "Söndür" not in text


def test_clean_catalog_is_untouched(tmp_path):
    """Nothing flagged -> the file is not even rewritten."""
    i18n = _i18n(tmp_path,
                "export const ae = defineLocale({\n"
                "  settings: { plugins: { title: 'Desktop plugins', blurb: 'Loaded from disk.' } },\n"
                "});\n")
    before = (i18n / "ae.ts").read_text(encoding="utf-8")
    replaced, flagged = fb.fallback("ae", fb.english_literals(i18n), i18n)
    assert (replaced, flagged) == (0, 0)
    assert (i18n / "ae.ts").read_text(encoding="utf-8") == before


def test_second_run_reports_no_work(tmp_path):
    """Idempotent: after the repair the guard no longer flags the catalog."""
    i18n = _i18n(tmp_path,
                "export const ae = defineLocale({\n"
                "  settings: { plugins: { title: 'Söndür', blurb: 'Loaded from disk.' } },\n"
                "});\n")
    literals = fb.english_literals(i18n)
    assert fb.fallback("ae", literals, i18n) == (1, 1)
    assert fb.fallback("ae", literals, i18n) == (0, 0)
