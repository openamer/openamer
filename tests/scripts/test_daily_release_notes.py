"""Regression: the daily release page must explain itself.

Measured 2026-11-28 (issue #521): the release body was the 35-character line
``Daily release v261127 - 2026.11.27.`` while the page offered three assets, two
of them the same size and the smallest one (the 8.7 MB bootstrapper) sitting at
zero downloads. Someone arriving from a search result could not tell which file
to take, whether a key was needed, or what had changed.

These tests pin the *content* the notes must carry, not their exact wording:
the three file roles, the optional key, the language prompt, and commit-derived
"what changed" bullets. A one-liner fails them; a reworded page still passes.
"""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[2]
SCRIPT = REPO_ROOT / "scripts" / "daily-release.py"


def _load():
    spec = importlib.util.spec_from_file_location("daily_release", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    assert spec.loader is not None
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture(scope="module")
def dr():
    return _load()


def test_notes_name_every_asset_role(dr):
    notes = dr.release_notes("261205", "2026.12.05", "v261204", ["fix(ci): x"])
    # the full installer
    assert "OpenAmer-Setup.exe" in notes
    # the version-pinned installer and the small bootstrapper
    assert "OpenAmer-<version>-win-x64.exe" in notes
    assert "OpenAmer-Setup-<tag>-win-x64.exe" in notes
    # and the page has to say which one to take when unsure
    assert "If unsure" in notes


def test_notes_state_the_prerequisites(dr):
    notes = dr.release_notes("261205", "2026.12.05", "v261204", [])
    assert "optional" in notes.lower(), "the reader must learn a key is not required"
    assert "Ollama" in notes, "the local-model fallback is the whole no-key story"
    assert "language" in notes.lower(), "the first-run language prompt is a selling point"


def test_notes_carry_the_version_and_date(dr):
    notes = dr.release_notes("261205", "2026.12.05", "v261204", [])
    assert "261205" in notes
    assert "2026.12.05" in notes


def test_notes_list_the_changes_they_were_given(dr):
    highlights = ["feat(desktop): shared CDP tabs", "fix(i18n): doubled plural"]
    notes = dr.release_notes("261205", "2026.12.05", "v261204", highlights)
    for line in highlights:
        assert f"- {line}" in notes


def test_notes_say_so_when_nothing_changed(dr):
    notes = dr.release_notes("261205", "2026.12.05", "v261204", [])
    assert "- Daily build with no behavioural change since v261204." in notes


def test_notes_are_substantially_longer_than_the_old_one_liner(dr):
    notes = dr.release_notes("261205", "2026.12.05", "v261204", [])
    assert len(notes) > 800, len(notes)


def test_highlights_keep_only_behaviour_changes(dr, monkeypatch):
    """chore/docs lines are noise to a downloader; feat/fix/perf are not."""
    import subprocess

    def fake_git(*args, **kwargs):
        subjects = [
            "feat(ui): add a thing",
            "chore: daily release v261205 (2026.12.05)",
            "docs: fix a typo",
            "fix(ci): stop the flake",
            "perf(brain): halve the tokens",
            "chore(deps): bump something",
        ]
        return subprocess.CompletedProcess(
            args=["git"], returncode=0, stdout="\n".join(subjects) + "\n", stderr=""
        )

    monkeypatch.setattr(dr, "git", fake_git)
    got = dr.commit_highlights("v261204")
    assert got == [
        "feat(ui): add a thing",
        "fix(ci): stop the flake",
        "perf(brain): halve the tokens",
    ]


def test_highlights_are_capped(dr, monkeypatch):
    import subprocess

    def fake_git(*args, **kwargs):
        subjects = [f"fix(scope): change {i}" for i in range(40)]
        return subprocess.CompletedProcess(
            args=["git"], returncode=0, stdout="\n".join(subjects) + "\n", stderr=""
        )

    monkeypatch.setattr(dr, "git", fake_git)
    assert len(dr.commit_highlights("v261204")) == 12


def test_previous_tag_skips_the_tag_being_released(dr, monkeypatch):
    import subprocess

    def fake_git(*args, **kwargs):
        return subprocess.CompletedProcess(
            args=["git"], returncode=0,
            stdout="v261205\nv261204\nv261203\n", stderr=""
        )

    monkeypatch.setattr(dr, "git", fake_git)
    assert dr.previous_tag("v261205") == "v261204"


def test_previous_tag_ignores_tags_that_are_not_daily_ids(dr, monkeypatch):
    """A glob with one wildcard too many matched nothing; the regex cannot."""
    import subprocess

    def fake_git(*args, **kwargs):
        return subprocess.CompletedProcess(
            args=["git"], returncode=0,
            stdout="v261205\nv1.0.0\nrelease-2026\nv261204\n", stderr=""
        )

    monkeypatch.setattr(dr, "git", fake_git)
    assert dr.previous_tag("v261205") == "v261204"


def test_previous_tag_is_empty_when_there_is_no_other_daily_tag(dr, monkeypatch):
    import subprocess

    def fake_git(*args, **kwargs):
        return subprocess.CompletedProcess(
            args=["git"], returncode=0, stdout="v261205\n", stderr=""
        )

    monkeypatch.setattr(dr, "git", fake_git)
    assert dr.previous_tag("v261205") == ""


def test_release_uses_a_notes_file_not_a_quoted_string():
    """Markdown tables and blank lines do not survive `--notes "<one arg>"`."""
    source = SCRIPT.read_text(encoding="utf-8")
    assert '"--notes-file"' in source
    assert '"--notes",' not in source

def test_notes_name_the_measured_locale_total_not_a_sample(dr):
    """A four-language sample reads as if the app only speaks those four.

    Measured 2026-12-26: the v261226 page said "all catalogs are included,
    Bosanski, Deutsch, Shqip and English among them" while the locale data held
    187 catalogs. The notes must state the measured total.
    """
    import json

    index = REPO_ROOT / "locales" / "_languages.json"
    total = len(json.loads(index.read_text(encoding="utf-8")))
    notes = dr.release_notes("261226", "2026.12.26", "v261225", [])
    assert f"all {total} language" in notes
    assert "Bosanski, Deutsch" not in notes
    assert "among them" not in notes


def test_notes_drop_the_number_when_the_locale_index_is_unreadable(dr, monkeypatch, tmp_path):
    """No data, no number: the notes must not invent a count."""
    monkeypatch.setattr(dr, "REPO_ROOT", tmp_path)
    assert dr.locale_count() == 0
    notes = dr.release_notes("261226", "2026.12.26", "v261225", [])
    assert "every language catalog" in notes
    assert "0 language" not in notes
