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


def _catalog(name: str, values: dict) -> str:
    body = "\n".join("    %s: '%s'," % (k, v) for k, v in values.items())
    return "export const %s = {\n%s\n}\n" % (name, body)


# Devanagari: not Latin, therefore foreign in a Latin-script catalog by
# definition. A SYNTHETIC pair is used on purpose -- an earlier version pinned
# the real `pi` catalog as "the known violation", and repairing pi broke the
# tests. A behaviour contract must survive its data being fixed.
@pytest.fixture
def fake_i18n(tmp_path, monkeypatch):
    (tmp_path / "en.ts").write_text(
        _catalog("en", {"a": "Server", "b": "Invalid JSON", "c": "Settings"}),
        encoding="utf-8")
    (tmp_path / "xx.ts").write_text(
        _catalog("xx", {"a": "Server", "b": "\u0905\u0935\u0948\u0927 MCP JSON",
                        "c": "Settings"}),
        encoding="utf-8")
    monkeypatch.setattr(guard, "I18N", tmp_path)
    return tmp_path


def test_check_all_passes_when_the_violation_is_known(fake_i18n):
    """The baseline is what makes the gate usable on day one."""
    assert guard.measure("xx")["foreign_pct"] > 1.0
    assert guard.check_all(1.0, {"xx"}, verbose=False, codes=["xx"]) == 0


def test_check_all_fails_when_the_same_violation_is_not_known(fake_i18n):
    """Identical input, baseline dropped: the gate must go red."""
    assert guard.check_all(1.0, set(), verbose=False, codes=["xx"]) == 1


def test_threshold_is_exclusive_at_the_boundary(fake_i18n):
    """A locale exactly AT the threshold passes: `>` not `>=`."""
    assert guard.check_all(100.0, set(), verbose=False, codes=["xx"]) == 0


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
