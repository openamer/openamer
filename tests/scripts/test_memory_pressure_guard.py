"""Regression tests for plugins/memory-pressure-guard.

The guard exists because an unbounded ``pytest tests/gateway/`` reached 29.5 GB
commit charge on this 22 GB laptop on 2026-12-24, exhausted Windows commit and
got the desktop renderer killed with reason=oom (blank white window).
"""

from __future__ import annotations

import importlib.util
from pathlib import Path

import pytest

PLUGIN = Path(__file__).resolve().parents[2] / "plugins" / "memory-pressure-guard" / "__init__.py"
TIGHT = {"free_commit_mb": 691.0, "free_phys_mb": 205.0, "total_phys_mb": 22294.0, "source": "test:tight"}
ROOMY = {"free_commit_mb": 18000.0, "free_phys_mb": 8000.0, "total_phys_mb": 22294.0, "source": "test:roomy"}


@pytest.fixture()
def guard(monkeypatch):
    spec = importlib.util.spec_from_file_location("memory_pressure_guard_under_test", PLUGIN)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    # The guard stands down inside CI (ephemeral runner, no desktop to protect);
    # these tests must exercise the veto itself, so neutralise that env check.
    monkeypatch.setattr(module, "CI_ENV_VARS", ())
    return module


def _blocked(guard, monkeypatch, snapshot, command):
    monkeypatch.setattr(guard, "memory_snapshot", lambda: snapshot)
    return guard._on_pre_tool_call("terminal", {"command": command}) is not None


@pytest.mark.parametrize(
    "command",
    [
        "pytest tests/gateway/ -q",
        "python -m pytest tests/",
        'bash -lc "cd x && pwd; pytest tests/"',
        "npm run test",
        "bash scripts/run_research_tests.sh",
        "X=1 pytest tests/",
    ],
)
def test_blocks_heavy_runs_under_memory_pressure(guard, monkeypatch, command):
    assert _blocked(guard, monkeypatch, TIGHT, command) is True


@pytest.mark.parametrize(
    "command",
    ["git status", "grep -rn pytest openamer_cli/middleware.py", "ls -la", "python scripts/x.py"],
)
def test_allows_non_suite_commands_even_under_pressure(guard, monkeypatch, command):
    assert _blocked(guard, monkeypatch, TIGHT, command) is False


def test_allows_heavy_runs_when_memory_is_available(guard, monkeypatch):
    assert _blocked(guard, monkeypatch, ROOMY, "pytest tests/gateway/ -q") is False


def test_list_form_argv_is_blocked(guard, monkeypatch):
    monkeypatch.setattr(guard, "memory_snapshot", lambda: TIGHT)
    assert guard._on_pre_tool_call("terminal", {"argv": ["python", "-m", "pytest", "tests/"]}) is not None


def test_register_wires_pre_tool_call(guard):
    seen = {}

    class Ctx:
        def register_hook(self, name, fn):
            seen[name] = fn

    guard.register(Ctx())
    assert seen == {"pre_tool_call": guard._on_pre_tool_call}


def test_fails_open_on_internal_error(guard, monkeypatch):
    def boom():
        raise RuntimeError("measurement broke")

    monkeypatch.setattr(guard, "memory_snapshot", boom)
    assert guard._on_pre_tool_call("terminal", {"command": "pytest tests/"}) is None


def test_stands_down_inside_ci(guard, monkeypatch):
    monkeypatch.setattr(guard, "CI_ENV_VARS", ("GITHUB_ACTIONS",))
    monkeypatch.setenv("GITHUB_ACTIONS", "true")
    monkeypatch.setattr(guard, "memory_snapshot", lambda: TIGHT)
    assert guard._on_pre_tool_call("terminal", {"command": "pytest tests/"}) is None


def test_headroom_scales_with_machine_size(guard):
    # 8 GB box: floors dominate, 5 GB commit / 1.5 GB phys is enough.
    small = {"free_commit_mb": 5000.0, "free_phys_mb": 1500.0,
             "total_phys_mb": 8192.0, "source": "test:small"}
    # 64 GB box: the ratio dominates, 12 GB commit is NOT enough there.
    big = {"free_commit_mb": 12000.0, "free_phys_mb": 9000.0,
           "total_phys_mb": 65536.0, "source": "test:big"}
    need_small = guard.required_headroom(small)
    need_big = guard.required_headroom(big)
    assert need_small[0] < need_big[0]
    assert need_small[0] == guard.MIN_FREE_COMMIT_MB or need_small[0] > 0
    assert need_big[0] > 12000
