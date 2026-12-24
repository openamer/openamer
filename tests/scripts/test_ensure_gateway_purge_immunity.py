"""The gateway starter must produce a command line the desktop quit cannot match.

Measured 2026-12-24 20:43: closing the Desktop app runs killOtherOpenAmerProcesses(),
which tree-kills every process whose command line contains the install root. A gateway
started through the venv shim carries that path, so a plain window close reaped the cron
host: the ticker froze and 102 active jobs stopped firing.

These tests pin the two properties that stop that from happening again:
  * the chosen interpreter/site-packages come from pyvenv.cfg, not from a hardcoded shim;
  * when that resolution works, neither the argv nor the visible command line contains
    "openamer-agent", and PYTHONPATH carries the imports instead.
"""

from __future__ import annotations

import importlib.util
import pathlib

import pytest

MODULE_PATH = (
    pathlib.Path(__file__).resolve().parents[2] / "scripts" / "supervisor" / "ensure_gateway.py"
)


@pytest.fixture(scope="module")
def watchdog():
    spec = importlib.util.spec_from_file_location("ensure_gateway_under_test", MODULE_PATH)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def test_launch_uses_the_base_interpreter_and_hides_the_install_root(watchdog, monkeypatch):
    base = r"C:\uv\python\cpython-3.11\python.exe"
    monkeypatch.setattr(watchdog, "_base_interpreter", lambda: base)

    argv, env = watchdog._gateway_launch()

    assert argv[0] == base
    assert argv[1:] == ["-m", "openamer_cli.main", "gateway", "run"]
    assert "openamer-agent" not in " ".join(argv).lower()
    assert watchdog.AGENT_ROOT in env["PYTHONPATH"]
    assert env["OPENAMER_HOME"] == watchdog.HOME


def test_launch_falls_back_to_the_venv_interpreter_when_the_base_is_unknown(watchdog, monkeypatch):
    monkeypatch.setattr(watchdog, "_base_interpreter", lambda: None)

    argv, _env = watchdog._gateway_launch()

    assert argv[0] == watchdog.VENV_PY
    assert argv[1:] == ["-m", "openamer_cli.main", "gateway", "run"]
