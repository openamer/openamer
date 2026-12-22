"""
Smoke tests for the youtube-download skill.

Validates:
  - SKILL.md frontmatter follows the skill standard (name, <=60-char description,
    version/author/license, metadata.openamer tags + related_skills)
  - the sections the workflow depends on are present
  - the helper script compiles and answers --help without faster-whisper
    installed (the heavy import is lazy, so the no-arg path must stay cheap)
"""
from __future__ import annotations

import py_compile
import re
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

SKILL_DIR = Path(__file__).resolve().parents[2] / "skills" / "media" / "youtube-download"
SCRIPT = SKILL_DIR / "scripts" / "check_audio_language.py"

SECTIONS = (
    "overview",
    "when to use",
    "setup",
    "installation",
    "usage",
    "verification",
    "pitfalls",
    "troubleshooting",
)


@pytest.fixture(scope="module")
def source() -> str:
    return (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n")


@pytest.fixture(scope="module")
def frontmatter(source: str) -> dict:
    m = re.search(r"^---\n(.*?)\n---", source, re.DOTALL)
    assert m, "SKILL.md missing YAML frontmatter"
    return yaml.safe_load(m.group(1))


def test_skill_dir_exists() -> None:
    assert (SKILL_DIR / "SKILL.md").is_file()
    assert SCRIPT.is_file()


def test_frontmatter(frontmatter: dict) -> None:
    assert frontmatter["name"] == "youtube-download"
    assert re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,63}", frontmatter["name"])
    desc = str(frontmatter["description"])
    assert 20 <= len(desc) <= 60, desc
    for key in ("version", "author", "license"):
        assert frontmatter.get(key), f"missing {key}"
    meta = frontmatter["metadata"]["openamer"]
    assert "YouTube" in meta["tags"]
    assert "youtube-content" in meta["related_skills"]


@pytest.mark.parametrize("section", SECTIONS)
def test_sections_present(source: str, section: str) -> None:
    assert f"## {section}" in source


def test_documents_the_two_metadata_traps(source: str) -> None:
    # the two claims that cost the most in the real run
    assert "automatic_captions" in source
    assert "en-US" in source and "inspect.py" in source


def test_script_compiles() -> None:
    py_compile.compile(str(SCRIPT), doraise=True)


def test_script_usage_path_is_dependency_free() -> None:
    proc = subprocess.run(
        [sys.executable, str(SCRIPT)],
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60,
    )
    assert proc.returncode == 2
    assert "check_audio_language.py <file|url>" in proc.stdout


def test_queue_script_and_references_ship() -> None:
    queue = SKILL_DIR / "scripts" / "yt_queue.py"
    assert queue.is_file()
    py_compile.compile(str(queue), doraise=True)
    for ref in ("yt-dlp-proof-recipes.md", "verified-german-audio.md"):
        assert (SKILL_DIR / "references" / ref).is_file()


def test_deliver_first_section_present(source: str) -> None:
    # the lesson that cost 25 minutes of silence in the real session
    assert "Deliver first, verify in the background" in source
