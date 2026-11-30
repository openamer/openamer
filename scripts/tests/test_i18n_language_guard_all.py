"""The --all gate in i18n_language_guard.

Issue #377 is not "some catalogs are wrong" — it is that the guard existed,
was tested, and never ran over the catalog set. `check` takes one locale and
defaults to `ae`, so 187 catalogs went unwatched. These tests pin the two
things that make the difference:

  1. `catalog_codes()` finds the locale files and skips the non-catalogs.
  2. `check_all()` fails on a violation that is NOT in the baseline, and passes
     on one that is. A gate that cannot pass is worthless; a gate that passes
     everything is worse than none.

`check_all` takes an explicit `codes` list so a test can pin the behaviour on
two catalogs instead of parsing 187 of them (measured: the full sweep is ~40 s,
which is fine in CI and far too slow for a unit test).
"""
import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import i18n_language_guard as guard  # noqa: E402


def test_catalog_codes_finds_locales_and_skips_infrastructure():
    codes = guard.catalog_codes()
    assert len(codes) > 150, f"expected the full catalog set, got {len(codes)}"
    for locale in ("de", "ja", "ar", "zh-hant", "ae"):
        assert locale in codes, f"{locale} missing from catalog list"
    for infra in ("types", "index", "languages", "catalog", "runtime", "context"):
        assert infra not in codes, f"{infra} is not a locale catalog"


def test_measure_returns_a_share_for_a_real_catalog():
    m = guard.measure("ae")
    assert not m.get("missing")
    assert m["values"] > 0
    assert 0.0 <= m["foreign_pct"] <= 100.0
    assert m["foreign"] <= m["values"]


def test_measure_marks_a_missing_catalog_without_raising():
    m = guard.measure("zzz-not-a-locale")
    assert m.get("missing") is True


def test_check_all_passes_when_the_violation_is_known():
    """The baseline is what makes the gate usable on day one."""
    m = guard.measure("pi")
    assert m["foreign_pct"] > 1.0, "pi is the fixture; it must be over the threshold"
    assert guard.check_all(1.0, {"pi"}, verbose=False, codes=["pi"]) == 0


def test_check_all_fails_when_the_same_violation_is_not_known():
    """Identical input, baseline dropped: the gate must go red."""
    assert guard.check_all(1.0, set(), verbose=False, codes=["pi"]) == 1


def test_check_all_passes_a_clean_catalog():
    assert guard.check_all(1.0, set(), verbose=False, codes=["de"]) == 0


def test_threshold_is_exclusive_at_the_boundary():
    """A locale exactly AT the threshold passes: `>` not `>=`."""
    assert guard.check_all(100.0, set(), verbose=False, codes=["pi"]) == 0


def test_baseline_file_is_valid_and_explains_itself():
    data = json.loads(guard.BASELINE.read_text(encoding="utf-8"))
    assert isinstance(data.get("known"), list)
    assert data.get("_why"), "a baseline without a reason is an excuse"
    assert data.get("_measured"), "a baseline must say when it was measured"


def test_baseline_entries_are_real_catalogs():
    """A typo in the baseline silently disables the gate for that locale."""
    data = json.loads(guard.BASELINE.read_text(encoding="utf-8"))
    codes = set(guard.catalog_codes())
    for known in data.get("known", []):
        assert known in codes, f"baseline names {known!r}, which is not a catalog"
