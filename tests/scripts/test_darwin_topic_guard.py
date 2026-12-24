"""A missing temp file is not a skill.

harvest_knowledge turns recurring "No such file" topics into skills. Project
paths earn that (config/media-engine.yaml came back three times because it is
genuinely missing). Temp files and archives never do: they were missing once,
in one session, and will never be missing again in the same way.

Measured 2026-12-24: the live population carried darwin-harvested-tmp-kb-json
and darwin-harvested-c-users-damir-go-zip alongside the real skills.
"""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest


REPO = Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "darwin_engine.py"


@pytest.fixture(scope="module")
def engine():
    spec = importlib.util.spec_from_file_location("darwin_topic_guard_under_test", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    return mod


def test_a_temp_file_never_becomes_a_skill(engine):
    assert engine._topic_reject_reason("tmp/kb.json") == "volatile_path"
    assert engine._topic_reject_reason("C:\\Windows\\Temp\\x.log") == "volatile_path"


def test_an_archive_never_becomes_a_skill(engine):
    assert engine._topic_reject_reason("C:\\Users\\damir\\go.zip") == "archive_path"


def test_a_real_project_path_still_qualifies(engine):
    """The guard must not throw away the signal it exists for."""
    assert engine._topic_reject_reason("config/media-engine.yaml") == ""
    assert engine._topic_reject_reason("scripts/run_research_tests.sh") == ""
