"""Registry fetch path: token auth, status-aware failures, static-file age.

Reported on issue #522: a private registry (a Hugging Face dataset) answers
401 without a token, and ``fetch_announcement()`` flattened every HTTPError to
``None`` — indistinguishable from "this node is not in the registry". These
tests run a tiny local HTTP registry (127.0.0.1, port 0) and pin both the
token header and the reported status.
"""
from __future__ import annotations

import json
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from types import SimpleNamespace

import pytest

from openamer_cli.a2a import core, registry


def _announcement(tmp_path, *, age_s: int = 0):
    store = core.IdentityStore(tmp_path)
    ident = store.ensure_identity()
    ann = registry.Announcement.create(
        private_key=store.private_key(), fingerprint=ident.fingerprint,
        public_key=ident.public_key, name="node", endpoints=["https://x"],
        capabilities=["task.sum"],
    )
    if age_s:
        ann.ts = int(time.time()) - age_s
        ann.signature = store.private_key().sign(ann.canonical().encode("utf-8")).hex()
    return ann


def _make_server(files, token=None):
    """Serve ``files`` by filename; when ``token`` is set, demand it as Bearer."""
    seen = []

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):  # noqa: N802 (http.server naming)
            seen.append((self.path, self.headers.get("Authorization")))
            if token is not None and self.headers.get("Authorization") != f"Bearer {token}":
                self.send_response(401)
                self.end_headers()
                return
            body = files.get(self.path.rsplit("/", 1)[-1])
            if body is None:
                self.send_response(404)
                self.end_headers()
                return
            payload = body.encode("utf-8") if isinstance(body, str) else json.dumps(body).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)

        def log_message(self, *args):
            pass

    srv = HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, seen


@pytest.fixture
def serve():
    servers = []

    def _start(files, token=None):
        srv, seen = _make_server(files, token)
        servers.append(srv)
        return f"http://127.0.0.1:{srv.server_address[1]}", seen

    yield _start
    for srv in servers:
        srv.shutdown()
        srv.server_close()


def test_private_registry_without_token_reports_401(tmp_path, serve):
    ann = _announcement(tmp_path)
    base, seen = serve({f"{ann.fingerprint}.json": ann.to_dict()}, token="s3cret")

    res = registry.fetch_announcement_result(ann.fingerprint, repo_base=base)

    assert res.announcement is None
    assert res.status == 401
    assert "401" in res.reason and "token" in res.reason
    # The legacy entry point keeps its None contract — it just cannot say why.
    assert registry.fetch_announcement(ann.fingerprint, repo_base=base) is None


def test_private_registry_with_token_verifies(tmp_path, serve):
    ann = _announcement(tmp_path)
    base, seen = serve({f"{ann.fingerprint}.json": ann.to_dict()}, token="s3cret")

    res = registry.fetch_announcement_result(
        ann.fingerprint, repo_base=base, token="s3cret")

    assert res.ok and res.status == 200
    assert res.announcement.name == "node"
    assert seen[-1][1] == "Bearer s3cret"


def test_404_is_reported_as_404_not_as_auth(tmp_path, serve):
    base, _ = serve({})

    res = registry.fetch_announcement_result("deadbeef", repo_base=base)

    assert res.announcement is None
    assert res.status == 404
    assert "404" in res.reason


def test_registry_announcement_older_than_5_minutes_still_verifies(tmp_path, serve):
    """A committed announcement is a static file: the 300 s live-freshness
    window made every directory file 'not found' five minutes after signing."""
    ann = _announcement(tmp_path, age_s=3600)
    assert ann.verify() is False  # the live window still rejects it
    base, _ = serve({f"{ann.fingerprint}.json": ann.to_dict()})

    res = registry.fetch_announcement_result(ann.fingerprint, repo_base=base)

    assert res.ok, res.reason


def test_tampered_body_does_not_verify(tmp_path, serve):
    ann = _announcement(tmp_path)
    data = ann.to_dict()
    data["name"] = "HACK"
    base, _ = serve({f"{ann.fingerprint}.json": data})

    res = registry.fetch_announcement_result(ann.fingerprint, repo_base=base)

    assert res.status == 200
    assert res.announcement is None
    assert "verification" in res.reason


def test_non_json_body_is_a_reason_not_a_crash(tmp_path, serve):
    base, _ = serve({"x.json": "<html>not json</html>"})

    res = registry.fetch_announcement_result("x", repo_base=base)

    assert res.announcement is None
    assert res.status == 200
    assert "not JSON" in res.reason


def test_directory_cli_prints_the_status_reason(tmp_path, serve, capsys, monkeypatch):
    from openamer_cli.subcommands import a2a as a2a_cmd

    ann = _announcement(tmp_path)
    base, _ = serve({f"{ann.fingerprint}.json": ann.to_dict()}, token="s3cret")
    monkeypatch.delenv("A2A_REGISTRY_TOKEN", raising=False)
    monkeypatch.delenv("HF_TOKEN", raising=False)

    rc = a2a_cmd._cmd_directory(SimpleNamespace(fingerprint=ann.fingerprint, repo=base, token=None))
    out = capsys.readouterr().out
    assert rc == 1 and "401" in out

    # --token works …
    rc = a2a_cmd._cmd_directory(
        SimpleNamespace(fingerprint=ann.fingerprint, repo=base, token="s3cret"))
    out = capsys.readouterr().out
    assert rc == 0 and "node: node" in out

    # … and so do the env fallbacks, with no flag at all.
    monkeypatch.setenv("A2A_REGISTRY_TOKEN", "s3cret")
    rc = a2a_cmd._cmd_directory(SimpleNamespace(fingerprint=ann.fingerprint, repo=base, token=None))
    assert rc == 0 and "node: node" in capsys.readouterr().out

    monkeypatch.delenv("A2A_REGISTRY_TOKEN")
    monkeypatch.setenv("HF_TOKEN", "s3cret")
    rc = a2a_cmd._cmd_directory(SimpleNamespace(fingerprint=ann.fingerprint, repo=base, token=None))
    assert rc == 0 and "node: node" in capsys.readouterr().out


def test_directory_parser_accepts_token():
    import argparse
    from openamer_cli.subcommands.a2a import build_a2a_parser

    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers()
    build_a2a_parser(sub)

    ns = parser.parse_args(["a2a", "directory", "abc123", "--token", "tok"])
    assert ns.fingerprint == "abc123" and ns.token == "tok"

    ns = parser.parse_args(["a2a", "directory", "abc123"])
    assert ns.token is None
