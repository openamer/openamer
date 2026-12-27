#!/usr/bin/env python3
"""Wake the local (loopback) fallback-chain rung before it is judged.

The provider-liveness probe is a measuring instrument and must not act. But a
local rung that has not finished starting is not an outage: measuring "not
awake yet" as "dead" produced a red watchdog on a healthy machine.

Measured failure this guards against (2026-12-23, 12-25, 12-27 -- 3 of 5 days):
the daily Provider-Liveness Watchdog exited 1 with

    LOCAL_DOWN  Local (127.0.0.1:11434)  TimeoutError: timed out

Ollama's autostart came up minutes after the 07:15 cron ran; the probe then
spent its whole 90 s local budget on a model nobody had loaded yet. The rung
was fine -- the order was wrong.

The watchdog owns this because the rung is in the chain: making sure it answers
before judging it is this job's business. Starting a program that lives on this
machine is inside its power; a remote provider would never be started here.

Kept out of probe_providers.py on purpose: the instrument stays measurement-only
and testable without side effects.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

LOCAL_HOSTS = {"127.0.0.1", "localhost", "0.0.0.0", "::1"}


def _localappdata(*parts: str) -> str:
    base = os.environ.get("LOCALAPPDATA") or ""
    return str(Path(base, *parts)) if base else ""


# port -> candidate launcher argv lists; the first one that exists on this
# machine wins. Only ports this repo knows how to start are listed: an unknown
# local port is reported, never guessed at.
LAUNCHERS = {
    11434: (
        # The tray app first: it owns the server, starts it itself and stays as
        # the single owner. Starting a bare `ollama serve` next to a running app
        # produced two servers bound to 11434 on Windows (measured 2026-12-27:
        # both listening, two models would load). Only when no app is installed
        # does the CLI launcher run.
        [_localappdata("Programs", "Ollama", "ollama app.exe")],
        ["ollama", "serve"],
        [_localappdata("Programs", "Ollama", "ollama.exe"), "serve"],
    ),
}


def is_awake(base_url: str, timeout: float = 3.0) -> bool:
    """A local rung is awake when its /models answers 200."""
    target = base_url.rstrip("/") + "/models"
    try:
        with urllib.request.urlopen(target, timeout=timeout) as resp:
            return resp.status == 200
    except Exception:  # noqa: BLE001 -- any failure means "not awake", not "broken"
        return False


def warm_model(base_url: str, model: str, timeout: float = 300.0) -> bool:
    """Load the chain model with a 1-token chat so the probe is not the cold start.

    A 4B+ model on CPU needs tens of seconds to load. The probe allows 90 s for
    the whole request; letting the probe pay for the load is the second half of
    the same false LOCAL_DOWN.
    """
    if not model:
        return False
    payload = json.dumps({
        "model": model,
        "messages": [{"role": "user", "content": "hi"}],
        "max_tokens": 1,
        "temperature": 0,
    }).encode()
    req = urllib.request.Request(
        base_url.rstrip("/") + "/chat/completions",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status == 200
    except Exception:  # noqa: BLE001
        return False


def candidate_launchers(port: int) -> list:
    """Executable argv lists that exist on this machine for this port."""
    out = []
    for argv in LAUNCHERS.get(port, ()):
        exe = argv[0]
        if os.path.isabs(exe):
            if os.path.isfile(exe):
                out.append(list(argv))
        else:
            found = shutil.which(exe)
            if found:
                out.append([found] + list(argv[1:]))
    return out


def start_local_backend(port: int) -> str:
    """Start the local inference server for this port. Returns a short note."""
    launchers = candidate_launchers(port)
    last = ""
    for argv in launchers:
        kwargs = {}
        if os.name == "nt":
            kwargs["creationflags"] = (
                getattr(subprocess, "CREATE_NO_WINDOW", 0)
                | getattr(subprocess, "DETACHED_PROCESS", 0)
            )
        try:
            subprocess.Popen(
                argv,
                stdin=subprocess.DEVNULL,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                **kwargs,
            )
            return "started " + Path(argv[0]).name
        except OSError as exc:
            last = f"{type(exc).__name__}: {exc}"
    if not launchers:
        return f"no launcher known for port {port}"
    return "launcher failed: " + (last or "unknown")


def local_chain_rungs(cfg: dict) -> list:
    """The fallback-chain rungs that point at this machine."""
    providers = {
        str(spec.get("name")): spec
        for spec in (cfg.get("custom_providers") or [])
        if isinstance(spec, dict)
    }
    rungs = []
    for rung in cfg.get("fallback_providers") or []:
        if not isinstance(rung, dict):
            continue
        name = str(rung.get("provider", "")).replace("custom:", "")
        spec = providers.get(name)
        if spec is None:
            continue
        base = str(spec.get("base_url") or "")
        if (urlparse(base).hostname or "") in LOCAL_HOSTS:
            rungs.append({
                "name": name,
                "base_url": base,
                "model": str(rung.get("model") or ""),
            })
    return rungs


def ensure_awake(rung: dict, *, timeout_s: float = 300.0, poll_s: float = 2.0,
                 awake=is_awake, starter=start_local_backend, warm=warm_model,
                 sleep=time.sleep, clock=time.monotonic) -> dict:
    """Return the rung plus what was measured: was_awake, action, waited_s, ok."""
    base = rung["base_url"]
    if awake(base):
        return {**rung, "was_awake": True, "action": "none", "waited_s": 0.0,
                "ok": True, "detail": "already awake"}
    t0 = clock()
    action = starter(urlparse(base).port or 0)
    deadline = t0 + timeout_s
    while clock() < deadline and not awake(base):
        sleep(poll_s)
    woke = awake(base)
    waited = round(clock() - t0, 1)
    if not woke:
        return {**rung, "was_awake": False, "action": action, "waited_s": waited,
                "ok": False,
                "detail": f"{action}; still asleep after {waited}s"}
    warmed = warm(base, rung.get("model") or "", timeout_s)
    return {**rung, "was_awake": False, "action": action, "waited_s": waited,
            "ok": True,
            "detail": f"{action}; awake after {waited}s; model warm={'ok' if warmed else 'not-ok'}"}


def ensure_local_chain_awake(cfg: dict, **kwargs) -> list:
    """Wake every loopback rung in the fallback chain that is not answering yet."""
    return [ensure_awake(rung, **kwargs) for rung in local_chain_rungs(cfg)]
