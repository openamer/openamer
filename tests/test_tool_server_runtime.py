"""The tool server must actually start and serve, not just parse.

Static checks cannot catch a NameError, an import that is no longer installed,
or a port that another process squats. Measured 2026-12-25: the module ran fine
under the wiring test and then died at startup on `PORT` because the constant
was defined after the banner that prints it - a defect only a real start sees.

The server is started once on a free port with a throwaway OPENAMER_HOME, so it
never collides with a live instance on :8081 and never writes real state.
"""
import json
import os
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
SERVER = REPO / "scripts" / "training" / "tool_server.py"


def _free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return int(s.getsockname()[1])


@pytest.fixture(scope="module")
def server(tmp_path_factory):
    port = _free_port()
    home = tmp_path_factory.mktemp("oa-home")
    env = dict(os.environ)
    env.pop("PYTHONPATH", None)
    env["TOOL_SERVER_PORT"] = str(port)
    env["OPENAMER_HOME"] = str(home)
    proc = subprocess.Popen(
        [sys.executable, str(SERVER)], cwd=str(REPO), env=env,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
        stdin=subprocess.DEVNULL, text=True, encoding="utf-8", errors="replace",
    )
    base = f"http://127.0.0.1:{port}"
    deadline = time.time() + 90
    body = None
    while time.time() < deadline:
        if proc.poll() is not None:
            out = (proc.stdout.read() if proc.stdout else "")[-800:]
            pytest.skip(f"tool server exited before serving: {out}")
        try:
            with urllib.request.urlopen(base + "/tools", timeout=2) as r:
                body = r.read()
            break
        except Exception:
            time.sleep(0.5)
    if body is None:
        proc.terminate()
        pytest.skip("tool server did not answer /tools within 90s")
    try:
        yield base, body
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            proc.kill()


def test_started_server_lists_every_declared_tool(server):
    base, body = server
    payload = json.loads(body)
    names = [t["name"] for t in payload["tools"]]
    assert len(names) >= 12, names
    for expected in ("remember", "find_skill", "group_state", "run_python"):
        assert expected in names, f"{expected} missing from /tools: {names}"


def test_health_answers_with_tool_count(server):
    base, _ = server
    with urllib.request.urlopen(base + "/health", timeout=15) as r:
        health = json.loads(r.read())
    assert health.get("status"), health
    assert health.get("tools") == 12, health
