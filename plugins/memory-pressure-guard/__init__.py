"""memory-pressure-guard - pre-tool-call veto for heavy test runs on a starved box.

Incident 2026-12-24: an unbounded ``pytest tests/gateway/`` grew to a 29.5 GB
commit charge on this 22 GB laptop. Windows commit was exhausted (388 MB free
physical, 1255 MB free commit), Chromium's renderer for the desktop app was
killed with ``reason=oom`` and the app showed a blank white window.

The guard measures real headroom before a heavy test command is allowed to
launch. It fails OPEN: any internal error returns ``None`` (allow the call),
because a guard bug must never brick the agent.
"""

from __future__ import annotations

import ctypes
import logging
import os
import platform
import re

logger = logging.getLogger(__name__)

MIN_FREE_COMMIT_MB = 2048
MIN_FREE_PHYS_MB = 1024
# Ratio dominates; the absolute floors only protect very small machines.
COMMIT_RATIO = 0.55
PHYS_RATIO = 0.13
# Ephemeral CI runners are dedicated to the run and have no desktop session to
# protect: a fixed commit floor there would veto legitimate suite runs.
CI_ENV_VARS = ("GITHUB_ACTIONS", "CI")

HEAVY_BASENAMES = {"run_research_tests.sh", "tox", "nox", "pytest", "py.test"}
HEAVY_WORD = re.compile(
    r"\b(pytest|py[.]test|tox|nox|run_research_tests[.]sh)\b"
    r"|\bnpm\s+run\s+test\b|\bplaywright\s+test\b"
)
WRAPPERS = {"bash", "sh", "zsh", "cmd", "cmd.exe", "powershell", "pwsh",
            "python", "python3", "py", "node", "npx", "uv", "poetry"}
LEAD_SKIP = {"sudo", "env", "nohup", "time", "command", "exec", "xargs"}
ENV_ASSIGN = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*=")
QUOTES = "\"'`"

class _MEMORYSTATUSEX(ctypes.Structure):
    _fields_ = [
        ("dwLength", ctypes.c_ulong),
        ("dwMemoryLoad", ctypes.c_ulong),
        ("ullTotalPhys", ctypes.c_ulonglong),
        ("ullAvailPhys", ctypes.c_ulonglong),
        ("ullTotalPageFile", ctypes.c_ulonglong),
        ("ullAvailPageFile", ctypes.c_ulonglong),
        ("ullTotalVirtual", ctypes.c_ulonglong),
        ("ullAvailVirtual", ctypes.c_ulonglong),
        ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
    ]


def _windows_memory():
    stat = _MEMORYSTATUSEX()
    stat.dwLength = ctypes.sizeof(_MEMORYSTATUSEX)
    if not ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat)):
        raise OSError("GlobalMemoryStatusEx failed")
    mb = 1024.0 * 1024.0
    return {
        "free_phys_mb": stat.ullAvailPhys / mb,
        "free_commit_mb": stat.ullAvailPageFile / mb,
        "total_phys_mb": stat.ullTotalPhys / mb,
        "source": "windows:GlobalMemoryStatusEx",
    }


def _posix_memory():
    free = swap = 0.0
    with open("/proc/meminfo", encoding="utf-8") as fh:
        for line in fh:
            if line.startswith("MemAvailable:"):
                free += float(line.split()[1])
            elif line.startswith("SwapFree:"):
                swap += float(line.split()[1])
    return {
        "free_phys_mb": free / 1024.0,
        "free_commit_mb": (free + swap) / 1024.0,
        "total_phys_mb": 0.0,
        "source": "proc:meminfo",
    }


def memory_snapshot():
    """Real headroom right now. Never cached - a stale number is a wrong number."""
    if platform.system() == "Windows":
        return _windows_memory()
    return _posix_memory()


def _iter_strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        # Values only: a key such as "argv" would otherwise become the first
        # token and mask the real command name ("python") from the head check.
        for item in value.items():
            yield from _iter_strings(item[1])
    elif isinstance(value, (list, tuple, set)):
        for item in value:
            yield from _iter_strings(item)
    elif value is not None:
        yield str(value)


def split_segments(text):
    """Split a shell command on ; & | newline - but never inside quotes."""
    segments, buf, quote = [], [], ""
    for ch in text:
        if quote:
            if ch == quote:
                quote = ""
            buf.append(ch)
        elif ch in QUOTES:
            quote = ch
            buf.append(ch)
        elif ch in ";&|\n":
            segments.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
    segments.append("".join(buf))
    return [s for s in segments if s.strip()]


def _strip_quotes(text):
    return text.translate({ord(ch): None for ch in QUOTES})


def _head_token(segment):
    tokens = _strip_quotes(segment).lower().split()
    while tokens:
        head = tokens[0]
        if ENV_ASSIGN.match(head) or head in LEAD_SKIP or head.startswith("-"):
            tokens.pop(0)
            continue
        return os.path.basename(head).lower()
    return ""


def _segment_is_heavy(segment):
    """Heavy only in COMMAND position - `grep pytest foo.py` is not a test run."""
    name = _head_token(segment)
    if not name:
        return False
    lowered = _strip_quotes(segment).lower()
    if name in HEAVY_BASENAMES:
        return True
    if name in ("npm", "pnpm", "yarn") and re.search(r"\btest\b", lowered):
        return True
    if name in ("cargo", "dotnet", "playwright", "go") and re.search(r"\btest\b", lowered):
        return True
    if name in WRAPPERS and HEAVY_WORD.search(lowered):
        return True
    return False


def is_heavy_run(args):
    text = " ".join(_iter_strings(args))
    if not text.strip():
        return False
    return any(_segment_is_heavy(seg) for seg in split_segments(text))


def required_headroom(snap):
    """Headroom this machine must have free, scaled to its own size."""
    total = snap.get("total_phys_mb") or 0.0
    return (max(MIN_FREE_COMMIT_MB, total * COMMIT_RATIO),
            max(MIN_FREE_PHYS_MB, total * PHYS_RATIO))


def _decision(tool_name, args):
    if not is_heavy_run(args):
        return None
    if any(os.getenv(name) for name in CI_ENV_VARS):
        return None
    snap = memory_snapshot()
    need_commit, need_phys = required_headroom(snap)
    if snap["free_commit_mb"] >= need_commit and snap["free_phys_mb"] >= need_phys:
        return None
    message = (
        "Blocked before launch: a heavy test-suite run was requested, but this machine "
        "has no memory headroom. Measured now: free commit "
        f"{snap['free_commit_mb']:.0f} MB, free physical {snap['free_phys_mb']:.0f} MB "
        f"({snap['source']}). The guard requires >= {need_commit:.0f} MB commit and "
        f">= {need_phys:.0f} MB physical. On 2026-12-24 an unbounded "
        "`pytest tests/gateway/` reached 29.5 GB commit on this 22 GB laptop, exhausted "
        "Windows commit, and Chromium's desktop renderer was killed with reason=oom "
        "(blank white window). Free the memory first - find and stop the runaway "
        "python/test process - then re-run scoped to one test file."
    )
    logger.warning("BLOCKED heavy test run under memory pressure: %s", message)
    return {"action": "block", "message": message}


def _on_pre_tool_call(tool_name, args=None, **kwargs):
    try:
        payload = args if args is not None else kwargs.get("arguments")
        return _decision(tool_name, payload)
    except Exception as exc:  # fail open: a guard bug must never brick the agent
        logger.warning("memory-pressure-guard error (allowing call): %s", exc)
        return None


def register(ctx):
    ctx.register_hook("pre_tool_call", _on_pre_tool_call)
    # Leave a trace: without this line a boot showed no evidence at all that the
    # guard was wired, so "is the protection live?" could only be inferred.
    try:
        snap = memory_snapshot()
        need_commit, need_phys = required_headroom(snap)
        logger.info(
            "memory-pressure-guard active: need >= %.0f MB commit / %.0f MB physical, "
            "now %.0f / %.0f MB (%s)",
            need_commit, need_phys, snap["free_commit_mb"], snap["free_phys_mb"],
            snap["source"],
        )
    except Exception as exc:  # observability must never break registration
        logger.debug("memory-pressure-guard: headroom probe failed: %s", exc)
