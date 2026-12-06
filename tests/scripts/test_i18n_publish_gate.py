"""Publishing a locale batch must be gated, and the gate must be testable.

Measured 2026-11-18: `scripts/i18n_converge.py` writes finished translations
into the working tree and never publishes them — 9,612 strings across 38
locales sat unpublished while users read English, and the gap refilled within
the hour. `scripts/i18n_publish.py` closes it, and this file pins the decision
that protects it: nothing reaches a branch that the verifier rejects.
"""
from __future__ import annotations

import importlib.util
import pathlib
import sys

import pytest

REPO = pathlib.Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "i18n_publish.py"


@pytest.fixture(scope="module")
def mod():
    sys.path.insert(0, str(REPO / "scripts"))
    spec = importlib.util.spec_from_file_location("i18n_publish", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    sys.modules["i18n_publish"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def _row(locale: str, **over) -> dict:
    base = {"locale": locale, "leaves": 2539, "en_leaves": 2539,
            "missing_sections": [], "extra": [], "broken_placeholders": [],
            "brand": [], "translated": 2000, "untranslated": 539,
            "total_strings": 2539, "parse_errors": []}
    base.update(over)
    return base


def test_a_clean_batch_is_publishable(mod):
    ok, why = mod.judge([_row("ii"), _row("nv")])
    assert ok and "2 locale(s)" in why


def test_a_broken_placeholder_blocks_the_batch(mod):
    ok, why = mod.judge([_row("de", broken_placeholders=["composer.attachments"])])
    assert not ok and "de" in why and "broken placeholders" in why


def test_a_broken_brand_blocks_the_batch(mod):
    ok, why = mod.judge([_row("fi", brand=[["updates.applyingBody", "OpenAmeric"]])])
    assert not ok and "brand" in why


def test_extra_or_missing_leaves_block_the_batch(mod):
    assert not mod.judge([_row("zh", extra=["messaging.platformIntro.telegram"])])[0]
    assert not mod.judge([_row("zh", missing_sections=["settings.title"])])[0]


def test_a_parse_error_blocks_the_batch(mod):
    assert not mod.judge([_row("ko", parse_errors=["line 12: unexpected token"])])[0]


def test_an_unjudgeable_locale_blocks_the_batch(mod):
    ok, why = mod.judge([{"locale": "catalog.test", "fatal": "extract failed"}])
    assert not ok and "catalog.test" in why


def test_an_incomplete_locale_is_held_back_not_the_whole_batch(mod):
    """One 226-key gap used to refuse every finished catalogue with it."""
    clean, rejected, codes = mod.split_verdict([
        _row("de"),
        _row("ur", missing_sections=["intro.fallback.bodies.0"] * 226),
    ])
    assert clean == ["de"]
    assert codes == ["ur"]
    assert len(rejected) == 1 and rejected[0].startswith("ur:") and "226 missing" in rejected[0]


def test_split_verdict_passes_everything_when_all_rows_are_clean(mod):
    clean, rejected, codes = mod.split_verdict([_row("de"), _row("fr")])
    assert clean == ["de", "fr"] and rejected == [] and codes == []


def test_split_verdict_rejects_an_unjudgeable_locale(mod):
    clean, rejected, codes = mod.split_verdict([
        {"locale": "catalog.test", "fatal": "extract failed"},
        _row("ja"),
    ])
    assert clean == ["ja"] and codes == ["catalog.test"] and rejected and "catalog.test" in rejected[0]


# ── the language guard is part of the publish gate ───────────────────────────
# `wrong_script` in the verifier only knows the 19 non-Latin locales, so a Latin
# catalog carrying another writing system passes it. Measured 2026-12-05: `ae`
# (6.39% foreign, Greek letters), `dv` (1.44%, Tamil+Ethiopic+Myanmar) and `oj`
# (1.20%, Inuktitut syllabics) went through this gate and turned the blocking CI
# guard red afterwards. The gate asks the guard itself, not a weaker rule.

GUARD_OUT = """\
187 catalog(s) checked, threshold 1.0% foreign
  ae        6.39%  foreign   160/ 2502  NEW
  fj        0.60%  foreign    15/ 2502  \x20
  oj        1.20%  foreign    30/ 2502  NEW

NEW violations (not in the baseline):
  ae: 6.39% foreign
  oj: 1.2% foreign
"""


class _Proc:
    def __init__(self, rc: int, out: str) -> None:
        self.returncode, self.stdout, self.stderr = rc, out, ""


def _guard_says(monkeypatch, mod, rc: int, out: str):
    monkeypatch.setattr(
        mod, "subprocess",
        type("_S", (), {"run": staticmethod(lambda *a, **k: _Proc(rc, out))}))
    return mod.foreign_script_codes()


def test_guard_violations_are_read_from_the_new_section(mod, monkeypatch):
    assert _guard_says(monkeypatch, mod, 1, GUARD_OUT) == {"ae", "oj"}


def test_a_below_threshold_row_is_not_a_violation(mod, monkeypatch):
    found = _guard_says(monkeypatch, mod, 1, GUARD_OUT)
    assert found is not None and "fj" not in found


def test_a_guard_without_a_verdict_refuses_instead_of_passing(mod, monkeypatch):
    """An empty set and a crashed guard must not look the same to the caller."""
    assert _guard_says(monkeypatch, mod, 2, "") is None


def test_repo_defaults_to_the_scripts_own_tree(monkeypatch):
    """A sibling clone named ``~/openamer-repo`` is not this install's tree.

    Measured 2026-12-05: the default was ``~/openamer-repo``, a stale sibling
    clone. The script read *that* tree's catalogs, so the new guard step looked
    at clean files while the real tree was contaminated and the gate reported
    "no violations" for the wrong repository.
    """
    monkeypatch.delenv("OPENAMER_REPO", raising=False)
    spec = importlib.util.spec_from_file_location("i18n_publish_default", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    assert module.REPO == REPO
