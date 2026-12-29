"""The Genesis Health Monitor measures the integration, not a memory of it."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from agent import genesis_health  # noqa: E402


@pytest.fixture(scope="module")
def health():
    return genesis_health.collect(with_tests=False)


def test_it_reports_the_live_constitution(health) -> None:
    constitution = health["constitution"]
    assert constitution["directives_loaded"] == 24
    assert constitution["version"] >= 1
    assert constitution["ok"] is True, constitution["problems"]
    assert len(constitution["hash"]) == 12


def test_every_integration_point_is_wired(health) -> None:
    integration = health["integration"]
    assert integration["total"] >= 10
    assert integration["missing"] == [], integration["missing"]
    assert integration["wired"] == integration["total"]


def test_an_integration_point_names_its_file_and_marker(health) -> None:
    for point in health["integration"]["points"]:
        assert point["file"] and point["marker"], point
        assert (genesis_health.REPO_ROOT / point["file"]).is_file(), point["file"]


def test_no_change_was_written_without_an_attestation(health) -> None:
    assert health["unverified_changes"] == []


def test_the_violations_ledger_is_counted(health) -> None:
    assert health["violations"]["count"] >= 0
    assert health["violations"]["ledger"].endswith("violations.jsonl")


def test_the_markdown_report_carries_the_numbers(health) -> None:
    text = genesis_health.render_markdown(health)
    assert "# Genesis Health" in text
    assert "integration points wired:" in text
    assert "gate violations recorded:" in text
