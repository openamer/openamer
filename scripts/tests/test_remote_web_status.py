"""The /api/status endpoint must answer promptly, even on a cold cache.

Regression guard for the snapshot cost measured 2026-12-04.
``collect_system_snapshot()`` ran ``openamer version`` (a full Python CLI start,
5.21s) and a 1437-file skill walk (1.3s) on *every* refresh, and ``main()``
waited for the first snapshot with a blind ``time.sleep(2)``. The socket
therefore bound before the cache was warm, so the first caller paid the whole
build inside the request: 9.3s against a client that allows 8s, and the
endpoint timed out.

The contract asserted here is the one that broke - a valid token gets a
populated snapshot, quickly - not the implementation that satisfies it.
"""

from __future__ import annotations

import json
import os
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "remote-web.py"
TOKEN = "test-token-abc123"
# Measured 9.3s before the fix and ~0.002s after, so 5s is a wide margin that
# still fails loudly if the snapshot goes back onto the request path.
BUDGET_S = 5.0


def _free_port() -> int:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def _get(url: str, token: str | None = None,
         timeout: float = 10.0) -> tuple[int, str, float]:
    request = urllib.request.Request(url)
    if token:
        request.add_header("Authorization", f"Bearer {token}")
    started = time.time()
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.status, response.read().decode("utf-8", "replace"), time.time() - started
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read().decode("utf-8", "replace"), time.time() - started


@pytest.fixture(scope="module")
def server(tmp_path_factory):
    home = tmp_path_factory.mktemp("openamer-home")
    (home / ".remote-web").mkdir(parents=True)
    (home / ".remote-web" / "auth.txt").write_text(TOKEN, encoding="utf-8")
    (home / "cron").mkdir()
    (home / "cron" / "jobs.json").write_text(
        json.dumps(
            {
                "jobs": [
                    {
                        "id": "abc123",
                        "name": "brain-collect",
                        "state": "scheduled",
                        "enabled": True,
                        "schedule": {"kind": "interval", "minutes": 240},
                    }
                ]
            }
        ),
        encoding="utf-8",
    )

    port = _free_port()
    env = {**os.environ, "OPENAMER_HOME": str(home), "PYTHONUTF8": "1"}
    proc = subprocess.Popen(
        [sys.executable, str(SCRIPT), f"--port={port}", "--local"],
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    base = f"http://127.0.0.1:{port}"
    deadline = time.time() + 60
    while time.time() < deadline:
        if proc.poll() is not None:
            output = proc.stdout.read() if proc.stdout else ""
            raise RuntimeError(f"server exited early:\n{output}")
        try:
            if _get(f"{base}/health", timeout=2)[0] == 200:
                break
        except OSError:
            time.sleep(0.2)
    else:
        proc.kill()
        raise RuntimeError("server did not become ready in 60s")

    yield base
    proc.terminate()
    try:
        proc.wait(timeout=10)
    except subprocess.TimeoutExpired:
        proc.kill()


def test_status_is_populated_and_prompt(server):
    status, body, elapsed = _get(f"{server}/api/status", token=TOKEN)
    assert status == 200
    payload = json.loads(body)
    assert isinstance(payload, dict) and payload, "cold start must not serve an empty {}"
    assert elapsed < BUDGET_S, f"/api/status took {elapsed:.2f}s (budget {BUDGET_S}s)"


def test_status_rejects_a_wrong_token(server):
    status, _, _ = _get(f"{server}/api/status", token="wrong-token")
    assert status == 401
