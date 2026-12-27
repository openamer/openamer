"""The Avestan catalog must not carry Azerbaijani text.

Regression: a translation run filled `ae.ts` with Azerbaijani — `Söndür`
("turn off"), `Yenidən skan et` ("rescan") — while only ~18% of the values were
in Avestan. Any user selecting Avestan was reading Turkish. A wrong language is
worse than a known English fallback, because it claims to be the user's.

These tests pin the detector and the invariant that the catalog stays clean.
"""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))

import i18n_language_guard as guard  # noqa: E402
import i18n_policy as policy  # noqa: E402


# ------------------------------------------------------------------ detector
@pytest.mark.parametrize("text", [
    "Söndür",
    "Yenidən skan et",
    "Fayl menecerində göstər",
    "Plagin qovluğunu aç",
    "Bu tətbiqə yüklənmiş UI genişləndirmələri",
    "başarısız",
])
def test_detects_azerbaijani(text):
    assert guard.is_foreign(text) is True


@pytest.mark.parametrize("text", [
    "Test sent. If nothing appears, check your OS notification permissions.",
    "Search API keys...",
    "Initial Public Offering",
    "Removed.",
    "",
])
def test_does_not_flag_english(text):
    """ASCII capital `I` must never be a marker — it flagged 'If ...' sentences."""
    assert guard.is_foreign(text) is False


def test_avestan_script_is_not_foreign():
    assert guard.is_foreign("\U00010B00\U00010B01\U00010B02") is False


# -------------------------------------------------------------------- parser
def test_parser_builds_dotted_paths(tmp_path):
    src = tmp_path / "en.ts"
    src.write_text(
        "export const en = defineLocale({\n"
        "  settings: {\n"
        "    plugins: {\n"
        "      title: 'Desktop plugins',\n"
        "      blurb: 'Loaded from disk.',\n"
        "    },\n"
        "    mode: {\n"
        "      light: { label: 'Light' },\n"
        "    },\n"
        "  },\n"
        "});\n",
        encoding="utf-8",
    )
    vals = guard.values_by_path(src)
    assert vals["settings.plugins.title"] == "Desktop plugins"
    assert vals["settings.plugins.blurb"] == "Loaded from disk."
    assert vals["settings.mode.light.label"] == "Light"


# ----------------------------------------------------------------- invariant
def test_avedstan_catalog_has_no_azerbaijani_sentences():
    """The repaired file must not contain the Azerbaijani strings that were found."""
    ae = REPO / "apps" / "desktop" / "src" / "i18n" / "ae.ts"
    if not ae.exists():
        pytest.skip("desktop i18n tree not present")
    text = ae.read_text(encoding="utf-8")
    for marker in ("Söndür", "Yenidən skan et", "Plagin qovluğunu aç",
                   "Fayl menecerində göstər", "tətbiqə yüklənmiş"):
        assert marker not in text, f"Azerbaijani string survived in ae.ts: {marker}"


def test_ae_is_the_english_fallback_not_invented_avestan():
    """Avestan is extinct: the catalog holds the English source, nothing invented.

    This test used to assert the opposite ("repair must not blank the locale --
    the Avestan content has to survive"). That content was never Avestan:
    measured 2026-12-27, `ae.ts` held 878 values in random Avestan-script
    codepoints (55 distinct glyphs, one glyph 46% of them; "Apply" was the same
    glyph four times), 11 values of only the word-separator rune U+2E31, and
    632 runs of one letter three times in a row. The loop reported 100%
    translated. Keeping that content was the bug; English is the honest state.
    """
    ae = REPO / "apps" / "desktop" / "src" / "i18n" / "ae.ts"
    en_path = REPO / "apps" / "desktop" / "src" / "i18n" / "en.ts"
    if not ae.exists():
        pytest.skip("desktop i18n tree not present")
    assert policy.is_fallback_only("ae")
    vals = guard.values_by_path(ae)
    native = [v for v in vals.values() if guard.AVESTAN.search(v)]
    assert native == [], f"{len(native)} invented Avestan-script values came back"
    en = guard.values_by_path(en_path)
    for key in ("common.save", "settings.plugins.title", "menu.file"):
        assert vals[key] == en[key], f"{key} is not the English source any more"


# ------------------------------------------------------------------ reencode
@pytest.mark.parametrize("value,quote", [
    ("plain text", "'"),
    ("plain text", "`"),
    ("line one\nline two", "`"),        # a real newline must stay a newline
    ("line one\nline two", "'"),
    ("${count} items", "`"),            # interpolation survives in a template
    ("say 'hi'", "`"),                  # a quote is not the delimiter here
    ('say "hi"', "'"),
])
def test_reencode_is_lossless_for_ordinary_values(value, quote):
    """The value comes from source text, so it is already escaped.

    Escaping it again turned a template's real newline into a literal
    backslash-n and the UI printed '\\n'.
    """
    assert guard._reencode(value, quote) == value


def test_reencode_escapes_a_conflicting_delimiter():
    assert guard._reencode("it's fine", "'") == "it\\'s fine"
    assert guard._reencode("a `tick` here", "`") == "a \\`tick\\` here"
    assert guard._reencode('a "quote" here', '"') == 'a \\"quote\\" here'


def test_reencode_does_not_double_an_existing_escape():
    assert guard._reencode("it\\'s", "'") == "it\\'s"


# ------------------------------------------------------------------- repair
def test_repair_keeps_the_catalogs_line_endings(tmp_path, monkeypatch):
    """Repairing a value must not rewrite the file's line endings.

    Measured 2026-12-05 on `ae`: 160 real edits produced a 6,607-line diff,
    because `write_text` translates every "\\n" to os.linesep on Windows. The
    catalogs are LF in git, so a repair that flips them buries the change under
    a whole-file rewrite and reviewers stop reading it.
    """
    (tmp_path / "en.ts").write_bytes(
        b"export const en = defineLocale({\n  a: {\n    title: 'Settings',\n  },\n});\n")
    cat = tmp_path / "ae.ts"
    cat.write_bytes(
        "export const ae = defineLocale({\n  a: {\n    title: 'S\u00f6nd\u00fcr',\n"
        "  },\n});\n".encode("utf-8"))
    monkeypatch.setattr(guard, "I18N", tmp_path)

    assert guard.repair("ae") == 0

    after = cat.read_bytes()
    assert b"\r\n" not in after, "repair introduced CRLF into an LF catalog"
    assert "S\u00f6nd\u00fcr".encode() not in after, "foreign value survived"
    assert b"'Settings'" in after, "English source was not substituted"
