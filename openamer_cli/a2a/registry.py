"""openamer_cli.a2a.registry — signed node announcements for the a GitHub-mesh.

Phase 2 building block: a node can produce a *signed announcement* describing
itself (identity, advertised capabilities, one or more reachable endpoints).
These announcements are shared through the GitHub repo
(`github.com/openamer/openamer/directory/a2a/`) — the single familiar source —
or directly node-to-node. The registry core here does the crypto: sign a
node card, verify an announcement against a pinned public key, and list
announcements from the repo's `directory/a2a/` (read-only, no token needed to
*read*; publishing is a normal PR/commit by the operator).

Security: every announcement carries an Ed25519 signature over its canonical
JSON plus a timestamp window, so a stale or tampered card is rejected. Peers
that trust a node pin its public key; there is no global implicit trust.
"""
from __future__ import annotations

import json
import os
import re
import time
from dataclasses import dataclass, asdict, field
from pathlib import Path
from typing import Optional
from urllib import request, error

from openamer_cli.a2a.core import IdentityStore, public_key_from_hex


@dataclass
class Announcement:
    """A signed self-description a node publishes to the mesh."""
    fingerprint: str
    public_key: str
    name: str = "OpenAmer node"
    endpoints: list = field(default_factory=list)      # e.g. ["https://host:port"]
    capabilities: list = field(default_factory=list)  # e.g. ["task.sum", "skill.peer"]
    ts: int = 0
    signature: str = ""

    @classmethod
    def create(cls, *, private_key, fingerprint: str, public_key: str,
               name: str = "OpenAmer node", endpoints: Optional[list] = None,
               capabilities: Optional[list] = None) -> "Announcement":
        a = cls(
            fingerprint=fingerprint, public_key=public_key, name=name,
            endpoints=endpoints or [], capabilities=capabilities or [],
            ts=int(time.time()),
        )
        a.signature = private_key.sign(a.canonical().encode("utf-8")).hex()
        return a

    def canonical(self) -> str:
        return json.dumps({
            "fingerprint": self.fingerprint,
            "public_key": self.public_key,
            "name": self.name,
            "endpoints": self.endpoints,
            "capabilities": self.capabilities,
            "ts": self.ts,
        }, sort_keys=True, separators=(",", ":"))

    def to_dict(self) -> dict:
        return asdict(self)

    @classmethod
    def from_dict(cls, d: dict) -> "Announcement":
        return cls(**{k: d.get(k) for k in
                      ("fingerprint","public_key","name","endpoints",
                       "capabilities","ts","signature")})

    # ---- verification ------------------------------------------------------

    def verify(self, trusted_pubkey_hex: Optional[str] = None,
               tolerance: int = 300) -> bool:
        """Verify signature. If trusted_pubkey_hex given, must ALSO match that
        pinned key (i.e. the announcement is from the peer we trust)."""
        if not self.signature:
            return False
        try:
            pub = public_key_from_hex(self.public_key)
            pub.verify(bytes.fromhex(self.signature), self.canonical().encode("utf-8"))
        except Exception:
            return False
        if trusted_pubkey_hex and self.public_key != trusted_pubkey_hex:
            return False
        if abs(int(time.time()) - int(self.ts)) > tolerance:
            return False
        return True

    def fingerprint_matches(self) -> bool:
        from openamer_cli.a2a.core import pubkey_fingerprint
        return pubkey_fingerprint(self.public_key) == self.fingerprint


def sign_announcement(home: Optional[Path] = None, *,
                      name: str = "OpenAmer node", endpoints=None,
                      capabilities=None) -> Announcement:
    """Create + sign an announcement for THIS node's identity."""
    store = IdentityStore(home)
    ident = store.ensure_identity()
    priv = store.private_key()
    return Announcement.create(
        private_key=priv, fingerprint=ident.fingerprint,
        public_key=ident.public_key, name=name,
        endpoints=endpoints, capabilities=capabilities,
    )


REPO_BASE = "https://raw.githubusercontent.com/openamer/openamer/main/directory/a2a"

# Registry announcements are static files (committed to a repo or uploaded to a
# dataset). The 300 s freshness window that guards *live* exchanges would make
# a registry file unusable minutes after signing, so registry reads allow a
# month-wide window instead (the same order as the 30 d insight TTL in
# meshlearn.py).
REGISTRY_TOLERANCE = 30 * 24 * 3600


def _status_reason(code: int) -> str:
    """Human-readable meaning of a registry HTTP status, so a caller can tell
    401 (needs a token) from 404 (no such node — or the wrong base URL)."""
    if code == 401:
        return ("HTTP 401 — the registry requires a token for this path "
                "(pass --token or set A2A_REGISTRY_TOKEN)")
    if code == 403:
        return "HTTP 403 — the token is not allowed to read this path"
    if code == 404:
        return "HTTP 404 — no announcement for this fingerprint at that URL"
    if code == 429:
        return "HTTP 429 — rate limited by the registry"
    return f"HTTP {code}"


@dataclass
class FetchResult:
    """Outcome of one registry fetch.

    ``announcement`` is set only when the payload arrived, parsed and verified.
    Otherwise ``status`` is the HTTP status the registry answered with (``None``
    when no response arrived) and ``reason`` says what went wrong — a private
    registry without a token answers 401, which is not "this node is unknown".
    """

    announcement: Optional[Announcement] = None
    status: Optional[int] = None
    reason: str = ""

    @property
    def ok(self) -> bool:
        return self.announcement is not None


def fetch_announcement_result(fingerprint: str, repo_base: str = REPO_BASE,
                              timeout: float = 20.0,
                              token: Optional[str] = None,
                              tolerance: int = REGISTRY_TOLERANCE) -> FetchResult:
    """Fetch + verify an announcement and report *why* when it cannot be used.

    ``token`` is sent as ``Authorization: Bearer <token>`` so a private registry
    (e.g. a Hugging Face dataset) is readable; without it that same URL answers
    401, which a None-only return value cannot tell apart from a missing node.
    """
    url = f"{repo_base.rstrip('/')}/{fingerprint}.json"
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    try:
        with request.urlopen(request.Request(url, headers=headers), timeout=timeout) as r:
            raw = r.read().decode("utf-8")
    except error.HTTPError as e:
        return FetchResult(status=e.code, reason=_status_reason(e.code))
    except Exception as e:
        return FetchResult(reason=f"{type(e).__name__}: {e}")
    try:
        data = json.loads(raw)
    except ValueError:
        return FetchResult(status=200, reason="HTTP 200 but the body is not JSON")
    if not isinstance(data, dict):
        return FetchResult(status=200, reason="HTTP 200 but the body is not an announcement object")
    try:
        ann = Announcement.from_dict(data)
    except TypeError:
        return FetchResult(status=200, reason="the body has no announcement fields")
    if not ann.verify(tolerance=tolerance):
        return FetchResult(status=200, reason="signature or timestamp verification failed")
    return FetchResult(announcement=ann, status=200, reason="ok")


def fetch_announcement(fingerprint: str, repo_base: str = REPO_BASE,
                       timeout: float = 20.0, token: Optional[str] = None,
                       tolerance: int = REGISTRY_TOLERANCE) -> Optional[Announcement]:
    """Fetch + verify a signed announcement by its fingerprint from the GitHub
    registry directory (read-only, public — no token needed)."""
    return fetch_announcement_result(
        fingerprint, repo_base=repo_base, timeout=timeout,
        token=token, tolerance=tolerance).announcement


def local_announcements_dir(home: Optional[Path] = None) -> Path:
    """Local stage dir where a node writes signed announcements it wants to
    publish (operator then commits it to directory/a2a/ in the repo)."""
    base = Path(home or os.environ.get("OPENAMER_HOME", "") or (Path.home()/".openamer"))
    d = Path(base) / "a2a" / "publish"
    d.mkdir(parents=True, exist_ok=True)
    return d


def save_announcement(ann: Announcement, home: Optional[Path] = None) -> Path:
    d = local_announcements_dir(home)
    out = d / f"{ann.fingerprint}.json"
    out.write_text(json.dumps(ann.to_dict(), indent=2), encoding="utf-8")
    return out


# --- publishing to a registry ------------------------------------------------

_HF_DATASET_URL_RE = re.compile(
    r"^https?://huggingface\.co/datasets/([^/]+/[^/]+)"
    r"(?:/(?:resolve|tree)/([^/]+))?/?$")
_HF_DATASET_ID_RE = re.compile(
    r"^[A-Za-z0-9][A-Za-z0-9_.-]*/[A-Za-z0-9][A-Za-z0-9_.-]*$")
_HF_DATASETS_BASE = "https://huggingface.co/datasets/{repo_id}/resolve/{rev}"


def registry_base(value: str) -> str:
    """Normalise a registry reference to the base URL ``fetch_announcement``
    reads (``<base>/<fingerprint>.json``).

    Accepts a full URL — the ``.../resolve/<rev>`` download base as well as the
    dataset page URL — and the bare ``owner/dataset`` id of a Hugging Face
    dataset. Anything else is returned stripped of trailing slashes.
    """
    value = (value or "").strip().rstrip("/")
    if value.startswith(("http://", "https://")):
        m = _HF_DATASET_URL_RE.match(value)
        if m:  # dataset page or tree URL -> the resolve base of that revision
            return _HF_DATASETS_BASE.format(
                repo_id=m.group(1), rev=m.group(2) or "main")
        return value
    if _HF_DATASET_ID_RE.match(value):
        return _HF_DATASETS_BASE.format(repo_id=value, rev="main")
    return value


def announcement_url(repo_base: str, fingerprint: str) -> str:
    """The URL a node's announcement occupies in a registry."""
    return f"{repo_base.rstrip('/')}/{fingerprint}.json"


def hf_dataset_target(repo_base: str) -> Optional[tuple]:
    """``(repo_id, revision)`` when ``repo_base`` is a Hugging Face dataset
    URL, else ``None``. That is the only kind of registry this module can
    write to: the dataset is a git repository behind the Hub API."""
    m = re.match(
        r"^https?://huggingface\.co/datasets/([^/]+/[^/]+)"
        r"(?:/resolve/([^/]+))?/?$", (repo_base or "").strip())
    if not m:
        return None
    return m.group(1), (m.group(2) or "main")


@dataclass
class PublishResult:
    """Outcome of an upload attempt: ``ok`` plus the URL and, on failure, why."""

    ok: bool
    url: str
    reason: str = ""


def publish_announcement(ann: Announcement, repo_base: str,
                         token: Optional[str] = None) -> PublishResult:
    """Upload a signed announcement to a Hugging Face dataset registry.

    ``<fingerprint>.json`` lands at the dataset root — exactly the URL
    ``fetch_announcement(fingerprint, repo_base=..., token=...)`` reads back.
    Needs the optional ``huggingface_hub`` package and a token with write
    access; any other registry base (e.g. the public GitHub directory) is
    committed by hand from the staged file.
    """
    url = announcement_url(repo_base, ann.fingerprint)
    target = hf_dataset_target(repo_base)
    if target is None:
        return PublishResult(
            False, url,
            "not a Hugging Face dataset URL — commit the staged file by hand")
    if not token:
        return PublishResult(
            False, url,
            "no token — pass --token or set A2A_REGISTRY_TOKEN / HF_TOKEN")
    try:
        from huggingface_hub import HfApi
    except ImportError:
        return PublishResult(
            False, url,
            "huggingface_hub is not installed (`pip install huggingface_hub`)")
    repo_id, revision = target
    try:
        HfApi(token=token).upload_file(
            path_or_fileobj=json.dumps(ann.to_dict(), indent=2).encode("utf-8"),
            path_in_repo=f"{ann.fingerprint}.json",
            repo_id=repo_id,
            repo_type="dataset",
            revision=revision,
            commit_message=f"a2a announcement {ann.fingerprint}",
        )
    except Exception as exc:  # the Hub raises a whole family of exception types
        return PublishResult(
            False, url, f"upload failed: {type(exc).__name__}: {exc}")
    return PublishResult(True, url, "uploaded")
