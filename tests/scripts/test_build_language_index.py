"""The public language index must match the locale data, never a hand-typed number.

Measured 2026-11-27: the landing page advertised 188 UI locales while the
repository carried 186 (184 ISO 639-1 + zh-hant + torbeski). A count in prose is
a number nobody re-measures, so the page is generated from the catalogs and this
test fails the moment it drifts.
"""
from __future__ import annotations

import importlib.util
import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "build_language_index.py"
INDEX = REPO / "website" / "static" / "api" / "languages.json"
PAGE = REPO / "website" / "docs" / "reference" / "languages.md"


def _index() -> dict:
    return json.loads(INDEX.read_text(encoding="utf-8"))


def test_artifacts_are_up_to_date() -> None:
    result = subprocess.run(
        [sys.executable, str(SCRIPT), "--check"],
        cwd=REPO,
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0, (
        f"language index is stale -- run `python scripts/build_language_index.py`\n"
        f"{result.stdout}{result.stderr}"
    )


def test_every_declared_locale_is_indexed() -> None:
    declared = json.loads((REPO / "locales" / "_languages.json").read_text(encoding="utf-8"))
    indexed = {row["code"] for row in _index()["languages"]}
    assert indexed == set(declared)


def test_summary_matches_the_index() -> None:
    data = _index()
    summary = data["summary"]
    rows = data["languages"]
    assert summary["locales_total"] == len(rows)
    assert summary["iso_639_1_two_letter"] == sum(1 for row in rows if len(row["code"]) == 2)
    assert summary["desktop_registered"] == sum(1 for row in rows if row["desktop"]["registered"])
    # The baseline language is 0% "translated" by definition and must not be
    # reported as an untranslated gap.
    assert "en" not in summary["fully_english_locales"]


def test_page_lists_every_locale() -> None:
    page = PAGE.read_text(encoding="utf-8")
    for row in _index()["languages"]:
        assert f"| `{row['code']}` |" in page, row["code"]


def _generator():
    spec = importlib.util.spec_from_file_location("build_language_index_under_test", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_a_new_calendar_day_alone_does_not_make_the_page_stale() -> None:
    """The generated date must not turn a required CI check red overnight.

    Measured 2026-11-29: both open PRs failed ``test_artifacts_are_up_to_date``
    on a one-line diff that contained nothing but tomorrow's date. The page
    states the day it was last *materially* generated, so a pure date bump
    keeps the committed file.
    """
    module = _generator()
    committed = "intro\nGenerated 2026-11-27 from the repository. RTL = x\n| a |\n"
    rendered = committed.replace("2026-11-27", "2026-11-29")

    assert module._freeze_date(committed, rendered) == committed


def test_a_real_content_change_still_regenerates_the_page() -> None:
    module = _generator()
    committed = "intro\nGenerated 2026-11-27 from the repository. RTL = x\n| a |\n"
    rendered = "intro\nGenerated 2026-11-29 from the repository. RTL = x\n| a |\n| b |\n"

    assert module._freeze_date(committed, rendered) == rendered


def _stale_run(monkeypatch, dirty: bool) -> int:
    """Run ``--check`` against a guaranteed-stale index with a chosen tree state."""
    module = _generator()
    monkeypatch.setattr(module, "collect", lambda: {"summary": {}})
    monkeypatch.setattr(module, "render_markdown", lambda index: "page\n")
    # Absent paths *inside* the repo: main() reports them with relative_to(REPO).
    monkeypatch.setattr(module, "OUT_JSON", module.REPO / "website/static/api/.absent-check.json")
    monkeypatch.setattr(module, "OUT_MD", module.REPO / "website/docs/reference/.absent-check.md")
    monkeypatch.setattr(module, "_inputs_dirty", lambda: dirty)
    monkeypatch.setattr(sys, "argv", ["build_language_index.py", "--check"])
    return module.main()


def test_a_half_finished_cron_pass_is_not_a_stale_verdict(monkeypatch) -> None:
    """A red gate must mean "someone forgot to regenerate", not "a writer is busy".

    Measured 2026-11-30: the i18n converge cron (*/30, a pass of up to 20 min)
    writes the catalogs continuously and regenerates these artifacts only at the
    end, so the working tree is mid-flight for most of every half hour. The
    nightly watchdog came back red on this very test with 86 catalog files dirty
    and no code change responsible -- a gate that can never go green.
    """
    assert _stale_run(monkeypatch, dirty=True) == 0


def test_a_clean_tree_still_fails_on_a_stale_index(monkeypatch) -> None:
    """With the catalogs clean the verdict stays strict -- that is the shipped pair."""
    assert _stale_run(monkeypatch, dirty=False) == 1
