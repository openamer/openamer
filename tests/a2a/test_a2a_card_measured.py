"""The A2A capability card must report measured numbers, never remembered ones.

Background (measured 2026-12-24): ``scripts/a2a_server.py`` hardcoded
``tools: 109``, ``skills: 664`` and a ten-name ``heartbeat_subsystems`` list. By then
the core exposed 10 tools, the disk held 1879 ``SKILL.md`` files, and
``memory/asi_heartbeat.json`` carried 14 subsystems - so every agent that fetched the
card was told a wrong shape of the system it was talking to.

These tests assert the *relationship* (the card equals what the sources say), not a
snapshot of today's counts, so they keep passing as the project grows.
"""
import importlib.util
import json
import pathlib
import threading
import urllib.request

import pytest

REPO = pathlib.Path(__file__).resolve().parents[2]
SERVER = REPO / "scripts" / "a2a_server.py"


@pytest.fixture()
def card(tmp_path, monkeypatch):
    """Load the real script as a module, with HOME pointed at a fake install tree."""
    spec = importlib.util.spec_from_file_location("a2a_server_under_test", SERVER)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)

    (tmp_path / "skills" / "alpha").mkdir(parents=True)
    (tmp_path / "skills" / "beta").mkdir(parents=True)
    (tmp_path / "skills" / "alpha" / "SKILL.md").write_text("# a", encoding="utf-8")
    (tmp_path / "skills" / "beta" / "SKILL.md").write_text("# b", encoding="utf-8")
    (tmp_path / "memory").mkdir()
    (tmp_path / "memory" / "asi_heartbeat.json").write_text(
        json.dumps({"subsystems": {"one": {}, "two": {}, "three": {}}}),
        encoding="utf-8",
    )

    monkeypatch.setattr(mod, "HOME", tmp_path)
    monkeypatch.setattr(mod, "_count_core_tools", lambda: 7)
    monkeypatch.setattr(mod, "_TOOL_CACHE", (0.0, None))
    return mod


def test_card_counts_come_from_the_sources(card):
    c = card.measured_card()
    assert c["skills"] == 2, "skills must be counted on disk, not remembered"
    assert c["tools"] == 7, "tools must come from the measured reader"
    assert c["heartbeat_subsystems_count"] == 3
    assert c["heartbeat_subsystems"] == ["one", "three", "two"]
    assert c["measured_at"]


def test_no_hardcoded_numbers_survive_in_the_card_template(card):
    """A number left in MY_CARD is a number nobody re-measures."""
    for key in ("tools", "skills", "heartbeat_subsystems", "heartbeat_subsystems_count"):
        assert key not in card.MY_CARD, f"{key} must be filled by measured_card()"


def test_unreadable_heartbeat_yields_none_not_a_remembered_list(card, tmp_path):
    (tmp_path / "memory" / "asi_heartbeat.json").write_text("{not json", encoding="utf-8")
    c = card.measured_card()
    assert c["heartbeat_subsystems"] is None
    assert c["heartbeat_subsystems_count"] is None


def test_card_states_that_the_endpoint_is_loopback_only(card):
    """A peer fetching this card cannot reach localhost, and must be told so."""
    c = card.measured_card()
    assert c["endpoint"].startswith("http://localhost")
    assert "loopback-only" in c["endpoint_scope"]


def test_http_endpoint_serves_the_measured_card(card):
    """E2E through the real handler, on an ephemeral port."""
    srv = card.HTTPServer(("127.0.0.1", 0), card.A2AHandler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/a2a/card", timeout=10) as r:
            assert r.status == 200
            body = json.loads(r.read().decode())
    finally:
        srv.shutdown()
        srv.server_close()
    assert body["skills"] == 2
    assert body["tools"] == 7
    assert body["heartbeat_subsystems_count"] == 3
