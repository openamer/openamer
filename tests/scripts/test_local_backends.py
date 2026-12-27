"""Tests for scripts/bench/local_backends.py.

Regression for a measured false alarm (2026-12-23, 12-25, 12-27): the daily
Provider-Liveness Watchdog exited 1 with LOCAL_DOWN because the chain's local
rung (Ollama on 127.0.0.1:11434) had not finished starting when the 07:15 cron
ran. A healthy machine produced a red watchdog every other day, which trains
the operator to ignore the alert that exists to catch real outages.

The watchdog now wakes loopback chain rungs before the probe judges them:
probe_providers.py stays measurement-only.
"""
from __future__ import annotations

import sys

import importlib.util
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[2]
MODULE = REPO_ROOT / "scripts" / "bench" / "local_backends.py"


@pytest.fixture(scope="module")
def lb():
    pytest.importorskip("yaml")
    spec = importlib.util.spec_from_file_location("local_backends", MODULE)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _cfg():
    return {
        "custom_providers": [
            {"name": "Local (127.0.0.1:11434)", "base_url": "http://127.0.0.1:11434/v1"},
            {"name": "OpenRouter", "base_url": "https://openrouter.ai/api/v1"},
        ],
        "fallback_providers": [
            {"provider": "custom:OpenRouter", "model": "x/y"},
            {"provider": "custom:Local (127.0.0.1:11434)", "model": "qwen3.5:latest"},
        ],
    }


def _rung():
    return {
        "name": "Local (127.0.0.1:11434)",
        "base_url": "http://127.0.0.1:11434/v1",
        "model": "qwen3.5:latest",
    }


class Clock:
    """Deterministic monotonic clock: every read advances one second."""

    def __init__(self):
        self.t = 0.0

    def __call__(self):
        self.t += 1.0
        return self.t


def test_only_loopback_rungs_are_selected(lb):
    rungs = lb.local_chain_rungs(_cfg())
    assert [r["name"] for r in rungs] == ["Local (127.0.0.1:11434)"]
    assert rungs[0]["model"] == "qwen3.5:latest"


def test_awake_rung_is_not_started(lb):
    started = []
    res = lb.ensure_awake(
        _rung(),
        awake=lambda base: True,
        starter=started.append,
        warm=lambda *a: True,
        clock=Clock(),
        sleep=lambda s: None,
    )
    assert res["was_awake"] is True
    assert res["ok"] is True
    assert started == []


def test_asleep_rung_is_started_then_woken(lb):
    state = {"awake": False}
    started = []

    def starter(port):
        started.append(port)
        state["awake"] = True
        return "started ollama.exe"

    res = lb.ensure_awake(
        _rung(),
        awake=lambda base: state["awake"],
        starter=starter,
        warm=lambda base, model, timeout: True,
        clock=Clock(),
        sleep=lambda s: None,
    )
    assert started == [11434]
    assert res["was_awake"] is False
    assert res["ok"] is True
    assert "started ollama.exe" in res["detail"]


def test_rung_that_never_wakes_is_reported_as_still_down(lb):
    res = lb.ensure_awake(
        _rung(),
        timeout_s=5.0,
        awake=lambda base: False,
        starter=lambda port: "started ollama.exe",
        warm=lambda *a: False,
        clock=Clock(),
        sleep=lambda s: None,
    )
    assert res["ok"] is False
    assert "still asleep" in res["detail"]


def test_chat_warm_failure_does_not_hide_an_awake_rung(lb):
    res = lb.ensure_awake(
        _rung(),
        awake=lambda base: True,
        starter=lambda port: "",
        warm=lambda *a: False,
        clock=Clock(),
        sleep=lambda s: None,
    )
    assert res["ok"] is True


@pytest.mark.skipif(sys.platform != "win32", reason="Ollama tray app launcher path is Windows-only")
def test_app_launcher_is_preferred_over_bare_serve(lb, monkeypatch):
    """Two servers bound 11434 at once when the app and a bare `serve` coexisted
    (measured 2026-12-27). The app must be the first launcher: it owns the
    server it starts.
    """
    monkeypatch.setenv("LOCALAPPDATA", r"C:\Users\test\AppData\Local")
    monkeypatch.setattr(lb.os.path, "isfile", lambda p: True)
    monkeypatch.setattr(lb.shutil, "which", lambda name: r"C:\bin\ollama.exe")
    launchers = lb.candidate_launchers(11434)
    assert launchers, "expected at least one launcher for 11434"
    assert launchers[0][-1].lower().endswith("ollama app.exe")
