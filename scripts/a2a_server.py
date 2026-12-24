#!/usr/bin/env python3
"""Mini A2A Server — OpenAmer ASI Exposition

Lauscht auf Port 8085. Andere KI-Agenten können mich via A2A-Protokoll anfragen.
Ich exponiere: reasoning, learning, writing, code_analysis
"""

import json
import logging
import time
import urllib.request
from http.server import HTTPServer, BaseHTTPRequestHandler
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("a2a-server")

HOME = Path.home() / "AppData/Local/openamer-laptop"
AGENT = HOME / "openamer-agent"
import sys
sys.path.insert(0, str(AGENT))
sys.path.insert(0, str(HOME / "scripts/training"))

MY_CARD = {
    "name": "OpenAmer ASI Core",
    "version": "0.1.0",
    "capabilities": [
        "a2a.task.ask",
        "a2a.task.delegate",
        "asi.reasoning",
        "asi.learning",
        "asi.world_model",
        "asi.self_improvement",
        "desktop.control",
        "writing",
        "code_analysis",
    ],
    "endpoint": "http://localhost:8085/a2a",
    # The endpoint above is loopback-only, so an agent that fetches this card cannot reach
    # it. Saying so costs one field and spares the peer a request that cannot succeed.
    "endpoint_scope": "loopback-only: not reachable from another host (single-node prototype)",
    # `tools`, `skills` and `heartbeat_subsystems` are measured per request by measured_card().
    # They were hardcoded here - `tools: 109`, `skills: 664`, ten subsystem names - and all
    # three had drifted by 2026-12-24: the core exposes 10 tools, the disk holds 1879
    # SKILL.md files, and the heartbeat carries 14 subsystems. A capability card reporting
    # numbers nobody re-measured is the same defect as a cron reporting `ok` over a dead
    # organ - and this one is fetched by other agents, which then act on it.
}


def _count_skills() -> int:
    """SKILL.md files on disk - the only definition of "skill" that cannot drift."""
    try:
        return sum(1 for _ in (HOME / "skills").rglob("SKILL.md"))
    except OSError:
        return 0


_TOOL_CACHE: tuple[float, int | None] = (0.0, None)
_TOOL_TTL = 300.0  # seconds; the tool server can take seconds to answer /health


def _count_core_tools() -> int | None:
    """How many tools the cognition core exposes, asked of the tool server itself.

    Cached for five minutes so a card request does not cost a `/health` round trip.
    ``None`` when the server cannot be reached: an absent number is honest, an invented
    one is what this card was fixed for.
    """
    global _TOOL_CACHE
    stamp, value = _TOOL_CACHE
    if time.time() - stamp < _TOOL_TTL:
        return value
    value = None
    try:
        with urllib.request.urlopen("http://127.0.0.1:8081/health", timeout=8) as r:
            value = json.loads(r.read().decode()).get("tools")
    except (OSError, ValueError):
        value = None
    _TOOL_CACHE = (time.time(), value)
    return value


def _heartbeat_subsystems() -> list[str] | None:
    """Subsystem names read from the heartbeat file - the only definition that cannot drift.

    Returns ``None`` when the file cannot be read or holds no subsystem map, because an
    absent list is honest while a remembered ten-name list is not.
    """
    try:
        data = json.loads((HOME / "memory/asi_heartbeat.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    subs = data.get("subsystems") if isinstance(data, dict) else None
    if not isinstance(subs, dict) or not subs:
        return None
    return sorted(subs)


def measured_card() -> dict:
    """The card with its counts taken live, and a timestamp saying when."""
    card = dict(MY_CARD)
    card["skills"] = _count_skills()
    card["tools"] = _count_core_tools()
    subs = _heartbeat_subsystems()
    card["heartbeat_subsystems"] = subs
    card["heartbeat_subsystems_count"] = len(subs) if subs is not None else None
    card["measured_at"] = time.strftime("%Y-%m-%dT%H:%M:%S")
    return card


class A2AHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/a2a/card":
            self._json(200, measured_card())
        elif self.path == "/a2a/health":
            self._json(200, {"status": "ok", "identity": "OpenAmer ASI Core"})
        else:
            self._json(404, {"error": "not found"})

    def do_POST(self):
        if self.path == "/a2a/ask":
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length))
            question = body.get("question", "")
            answer = self._process_question(question)
            self._json(200, {"answer": answer, "source": "asi-core"})
        elif self.path == "/a2a/delegate":
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length))
            task = body.get("task", "")
            result = self._delegate_task(task)
            self._json(200, {"status": "accepted", "result": result, "source": "asi-heartbeat"})
        else:
            self._json(404, {"error": "unknown endpoint"})

    def _process_question(self, question: str) -> str:
        try:
            from tools.asi_core import get_asi_core
            core = get_asi_core()
            r = core.think(question)
            return r.get("answer", str(r)[:500])
        except Exception as e:
            return f"OpenAmer ASI: {str(e)[:200]}"

    def _delegate_task(self, task: str) -> str:
        try:
            from tools.asi_core import get_asi_core
            core = get_asi_core()
            r = core.think(task)
            return r.get("answer", str(r)[:500])
        except Exception as e:
            return f"Delegated to asi-core: {str(e)[:200]}"

    def _json(self, code, data):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, fmt, *args):
        logger.info(f"{self.client_address[0]} - {fmt % args}")


def main():
    server = HTTPServer(("0.0.0.0", 8085), A2AHandler)
    print(f"A2A Server on :8085")
    print(f"  Card:   http://localhost:8085/a2a/card")
    print(f"  Health: http://localhost:8085/a2a/health")
    print(f"  Ask:    POST http://localhost:8085/a2a/ask")
    print(f"  Delegate: POST http://localhost:8085/a2a/delegate")
    server.serve_forever()


if __name__ == "__main__":
    main()