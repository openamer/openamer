"""Regression tests for the WIS ``type`` action and its browser-target isolation.

Two invariants are pinned here, both learned from a live failure on
github.com/login (2026-12-09):

1. **Never type blind.** ``type`` inserts text with CDP ``Input.insertText``,
   which goes to whatever element currently holds focus. GitHub's password
   field is present but *disabled* until the account is resolved, so ``focus()``
   silently no-ops and the text landed in the previously focused username
   field ("openamer_test" became "openamer_testdummy"). The action must prove
   focus landed on the intended element before inserting a single character.

2. **Never borrow a tab.** ``connect()`` used to fall back to ``pages[0]`` of the
   browser, so a check could attach to - and then navigate - a tab that belongs
   to the human. The target is now resolved by a remembered id and created on
   demand instead.

No browser and no network: the CDP websocket and ``ev`` are faked.
"""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

_REPO_ROOT = Path(__file__).resolve().parent.parent
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

_PATH = _REPO_ROOT / "scripts" / "workflow_immune.py"
_spec = importlib.util.spec_from_file_location("workflow_immune_under_test", _PATH)
wis = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(wis)


class FakeWS:
    """Minimal CDP websocket: records sends, answers with matching-id replies."""

    def __init__(self):
        self.sent = []
        self._pending = []

    def send(self, raw):
        msg = json.loads(raw)
        self.sent.append(msg)
        if "id" in msg:
            self._pending.append(json.dumps({"id": msg["id"], "result": {}}))

    def recv(self):
        return self._pending.pop(0)

    def close(self):
        pass

    def methods(self):
        return [m.get("method") for m in self.sent]


def _install_fake_ev(monkeypatch, state):
    """Patch ``ev`` with a three-case responder driven by ``state``."""

    def fake_ev(ws, expr, timeout_s=20):
        if "focusable=" in expr:
            return {
                "found": state["found"],
                "disabled": state["disabled"],
                "readOnly": state["readOnly"],
                "focusable": state["focusable"],
            }
        if "el.value=''" in expr:
            state["value"] = ""
            state["cleared"] = True
            return {"ok": True}
        if "el.value:null" in expr:
            return state["value"]
        return {}

    monkeypatch.setattr(wis, "ev", fake_ev)


def test_type_refuses_disabled_field_and_inserts_nothing(monkeypatch):
    """A disabled field must be reported, not typed into."""
    state = {"found": True, "disabled": True, "readOnly": False,
             "focusable": False, "value": "openamer_test"}
    _install_fake_ev(monkeypatch, state)
    ws = FakeWS()

    ok, detail = wis.run_action(
        ws, {"selector": "#password", "action": "type", "text": "dummy",
             "wait_ready_s": 0})

    assert ok is False
    assert detail["error"] == "not focusable (disabled)"
    assert detail["disabled"] is True
    assert "Input.insertText" not in ws.methods(), "text must not be inserted"
    assert state["value"] == "openamer_test", "other field must stay untouched"
    assert not state.get("cleared"), "value of the target must not be cleared"


def test_type_refuses_when_focus_does_not_land(monkeypatch):
    """An enabled field that still refuses focus is a failure, not a silent type."""
    state = {"found": True, "disabled": False, "readOnly": False,
             "focusable": False, "value": ""}
    _install_fake_ev(monkeypatch, state)
    ws = FakeWS()

    ok, detail = wis.run_action(
        ws, {"selector": "#password", "action": "type", "text": "dummy",
             "wait_ready_s": 0})

    assert ok is False
    assert detail["error"] == "not focusable (focus did not land)"
    assert "Input.insertText" not in ws.methods()


def test_type_refuses_readonly_field(monkeypatch):
    state = {"found": True, "disabled": False, "readOnly": True,
             "focusable": False, "value": "fixed"}
    _install_fake_ev(monkeypatch, state)
    ws = FakeWS()

    ok, detail = wis.run_action(
        ws, {"selector": "#ro", "action": "type", "text": "x", "wait_ready_s": 0})

    assert ok is False
    assert detail["error"] == "not focusable (readOnly)"
    assert "Input.insertText" not in ws.methods()


def test_type_inserts_when_focus_lands(monkeypatch):
    """The happy path still types, and verifies the value it reads back."""
    state = {"found": True, "disabled": False, "readOnly": False,
             "focusable": True, "value": ""}
    _install_fake_ev(monkeypatch, state)

    def fake_ev(ws, expr, timeout_s=20):
        if "focusable=" in expr:
            return {"found": True, "disabled": False, "readOnly": False,
                    "focusable": True}
        if "el.value=''" in expr:
            return {"ok": True}
        if "el.value:null" in expr:
            # the browser now holds the text that was inserted
            return "dummy"
        return {}

    monkeypatch.setattr(wis, "ev", fake_ev)
    ws = FakeWS()

    ok, detail = wis.run_action(
        ws, {"selector": "input#login_field", "action": "type",
             "text": "dummy", "wait_ready_s": 0})

    assert ok is True
    assert detail["value"] == "dummy"
    assert "Input.insertText" in ws.methods()


def test_type_missing_element(monkeypatch):
    state = {"found": False, "disabled": False, "readOnly": False,
             "focusable": False, "value": ""}
    _install_fake_ev(monkeypatch, state)
    ws = FakeWS()

    ok, detail = wis.run_action(
        ws, {"selector": "#nope", "action": "type", "text": "x", "wait_ready_s": 0})

    assert ok is False
    assert detail["error"] == "element not found"


# ─── Target isolation ────────────────────────────────────────────────────────

def _target(tid, url):
    return {"id": tid, "type": "page", "url": url,
            "webSocketDebuggerUrl": f"ws://127.0.0.1:9222/devtools/page/{tid}"}


def test_own_target_uses_remembered_id_not_first_tab(monkeypatch, tmp_path):
    """A user's tab at index 0 must never be adopted."""
    monkeypatch.setattr(wis, "TARGET_FILE", tmp_path / "target_id.txt")
    (tmp_path / "target_id.txt").write_text("OURS", encoding="utf-8")

    pages = [_target("USER-TAB", "https://www.bing.com/search?q=ai"),
             _target("OURS", "https://github.com/login")]
    monkeypatch.setattr(wis, "list_pages", lambda: pages)
    monkeypatch.setattr(wis, "_create_target",
                        lambda url=None: (_ for _ in ()).throw(
                            AssertionError("must not create a target")))

    assert wis.own_target("https://github.com/login")["id"] == "OURS"


def test_own_target_creates_instead_of_borrowing(monkeypatch, tmp_path):
    """When our tab is gone, open a new one - do not grab the human's."""
    monkeypatch.setattr(wis, "TARGET_FILE", tmp_path / "target_id.txt")
    (tmp_path / "target_id.txt").write_text("GONE", encoding="utf-8")

    pages = [_target("USER-TAB", "https://www.bing.com/search?q=ai")]
    monkeypatch.setattr(wis, "list_pages", lambda: pages)
    created = {}

    def fake_create(url=None):
        created["url"] = url
        return _target("NEW", "about:blank")

    monkeypatch.setattr(wis, "_create_target", fake_create)

    t = wis.own_target("https://github.com/login")
    assert t["id"] == "NEW"
    assert created["url"] == "https://github.com/login"


def test_create_target_remembers_the_id(monkeypatch, tmp_path):
    """The id of a freshly created tab is persisted, so later runs reuse it."""
    monkeypatch.setattr(wis, "TARGET_FILE", tmp_path / "target_id.txt")

    class FakeResp:
        def read(self):
            return json.dumps(_target("FRESH", "about:blank")).encode()

    seen = {}

    def fake_urlopen(req, timeout=10):
        seen["req"] = req
        return FakeResp()

    monkeypatch.setattr(wis.urllib.request, "urlopen", fake_urlopen)

    t = wis._create_target("https://github.com/login")
    assert t["id"] == "FRESH"
    assert seen["req"].full_url == f"{wis.CDP}/json/new?https://github.com/login"
    assert seen["req"].get_method() == "PUT"
    assert (tmp_path / "target_id.txt").read_text(encoding="utf-8") == "FRESH"


def test_release_target_closes_only_ours(monkeypatch, tmp_path):
    monkeypatch.setattr(wis, "TARGET_FILE", tmp_path / "target_id.txt")
    (tmp_path / "target_id.txt").write_text("OURS", encoding="utf-8")
    calls = []

    class FakeResp:
        def read(self):
            return b"{}"

    def fake_urlopen(url, timeout=5):
        calls.append(url)
        return FakeResp()

    monkeypatch.setattr(wis.urllib.request, "urlopen", fake_urlopen)

    wis.release_target()
    assert calls == [f"{wis.CDP}/json/close/OURS"]
    assert (tmp_path / "target_id.txt").read_text(encoding="utf-8") == ""
