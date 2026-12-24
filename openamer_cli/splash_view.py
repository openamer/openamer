"""Premium splash: gradient wordmark plus a measured system strip.

Every number is read from disk at render time (config, cron store, skill tree,
memory store, live memory headroom). A splash that prints a remembered number is
a lie with a nice font, so nothing here is cached between renders.
"""
from __future__ import annotations

import json
import re
import shutil
from pathlib import Path


def _home() -> Path:
    from openamer_constants import get_openamer_home
    return Path(get_openamer_home())


def _count_skills(home: Path) -> int:
    root = home / "skills"
    if not root.is_dir():
        return 0
    return sum(1 for _ in root.rglob("SKILL.md"))


def _cron_stats(home: Path) -> tuple[int, int, list[str]]:
    """(total, active, names of jobs whose last run failed)."""
    path = home / "cron" / "jobs.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        jobs = data.get("jobs", data) if isinstance(data, dict) else data
        jobs = list(jobs.values()) if isinstance(jobs, dict) else list(jobs)
    except Exception:
        return (0, 0, [])
    active = sum(1 for j in jobs if j.get("enabled"))
    failing = [str(j.get("name") or j.get("id")) for j in jobs
               if j.get("last_status") in ("error", "failed")]
    return (len(jobs), active, failing)


def _line_count(path: Path) -> int:
    try:
        with path.open("rb") as handle:
            return sum(1 for _ in handle)
    except OSError:
        return 0


def _memory_stats(home: Path) -> tuple[int, int]:
    return (_line_count(home / "memory" / "longterm_episodes.jsonl"),
            _line_count(home / "memory" / "world_model.jsonl"))


def _headroom() -> tuple[float, float, float]:
    """Free commit / physical / total MB, from the guard's own measurement."""
    try:
        from openamer_plugins.memory_pressure_guard import memory_snapshot
        snap = memory_snapshot()
        return (snap["free_commit_mb"], snap["free_phys_mb"], snap["total_phys_mb"])
    except Exception:
        pass
    try:
        import ctypes

        class _M(ctypes.Structure):
            _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                        ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                        ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                        ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                        ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]

        stat = _M()
        stat.dwLength = ctypes.sizeof(_M)
        ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat))
        return (stat.ullAvailPageFile / 2**20, stat.ullAvailPhys / 2**20, stat.ullTotalPhys / 2**20)
    except Exception:
        return (0.0, 0.0, 0.0)


def _git_state(home: Path) -> tuple[str, str]:
    repo = home / "openamer-agent" / ".git"
    head = "?"
    branch = "-"
    try:
        raw = (repo / "HEAD").read_text(encoding="utf-8").strip()
        if raw.startswith("ref: "):
            ref = raw[5:]
            branch = ref.rsplit("/", 1)[-1]
            head = (repo / ref).read_text(encoding="utf-8").strip()[:7]
        else:
            head = raw[:7]
    except OSError:
        pass
    return (head, branch)


def measure() -> dict:
    home = _home()
    total, active, failing_names = _cron_stats(home)
    episodes, edges = _memory_stats(home)
    commit_mb, phys_mb, total_mb = _headroom()
    head, branch = _git_state(home)
    try:
        free_gb = round(shutil.disk_usage(str(home)).free / 2**30, 1)
    except OSError:
        free_gb = 0.0
    return {
        "skills": _count_skills(home),
        "cron_total": total,
        "cron_active": active,
        "cron_failing": len(failing_names),
        "cron_failing_names": failing_names,
        "episodes": episodes,
        "edges": edges,
        "commit_mb": commit_mb,
        "phys_mb": phys_mb,
        "total_mb": total_mb,
        "free_gb": free_gb,
        "git_head": head,
        "git_branch": branch,
    }


# --- rendering -------------------------------------------------------------

_MARKUP = r"\[/?[^\]]+\]"          # rich style tags, e.g. [bold #38BDF8]
_START = (56, 189, 248)               # sky-400
_END = (167, 139, 250)                # violet-400


def art_rows() -> list[str]:
    """The product wordmark, borrowed from banner.py so the two never diverge."""
    from openamer_cli.banner import OPENAMER_AGENT_LOGO
    raw = re.sub(_MARKUP, "", OPENAMER_AGENT_LOGO)
    return [line for line in raw.splitlines() if line.strip()]


def _hex(colour: tuple[int, int, int]) -> str:
    return "#%02x%02x%02x" % colour


def gradient_rows(rows: list[str], start=None, end=None) -> list[str]:
    """Colour a block wordmark with a smooth top-to-bottom sweep."""
    start = start or _START
    end = end or _END
    span = max(len(rows) - 1, 1)
    out = []
    for index, row in enumerate(rows):
        mix = index / span
        colour = tuple(int(start[k] + (end[k] - start[k]) * mix) for k in range(3))
        out.append(f"[{_hex(colour)}]{row}[/]")
    return out


def _kv(rows: list[tuple[str, str]], key_style: str, value_style: str,
        align: str = "right"):
    from rich.table import Table
    table = Table.grid(padding=(0, 2))
    table.add_column(justify=align, style=key_style, no_wrap=True)
    table.add_column(justify="left", style=value_style, no_wrap=True)
    for key, value in rows:
        table.add_row(key, str(value))
    return table


def _facts_line(facts: list[tuple[str, str]], key_style: str, value_style: str) -> str:
    """One horizontal line: ``model value   provider value   ...``."""
    parts = [f"[{key_style}]{key} [/{key_style}][{value_style}]{value}[/]"
             for key, value in facts]
    return "   ".join(parts)


def render(console, *, model="", provider="", ctx=None, tools_count=None,
           data=None, version="", hint=True) -> None:
    """Print the hero splash. Everything numeric comes from ``data`` (measured)."""
    from rich.rule import Rule
    from rich.table import Table

    data = data or measure()
    accent = _hex(_START)
    soft = "#64748b"
    text = "#e2e8f0"

    console.print()
    for row in gradient_rows(art_rows()):
        console.print(row)
    console.print()

    facts = []
    if model:
        facts.append(("model", model))
    if provider:
        facts.append(("provider", provider))
    if ctx:
        facts.append(("context", f"{ctx:,}".replace(",", " ")))
    if version:
        _v = re.search(r"v\d+\.\d+\.\d+", version)
        facts.append(("build", _v.group(0) if _v else version[:24]))
    if facts:
        console.print(_facts_line(facts, soft, text))

    console.print(Rule(style=soft))
    console.print()

    def _panel(title, rows):
        from rich.panel import Panel
        return Panel(_kv(rows, soft, text, align="left"), title=title, title_align="left",
                     border_style=accent, padding=(0, 1))

    cron_health = "ok" if data["cron_failing"] == 0 else f"{data['cron_failing']} failing"
    guard = "ok" if data["commit_mb"] > 0 else "unmeasured"
    stats = [
        ("TOOLS / SKILLS", [
            ("skills", data["skills"]),
            ("tools", tools_count if tools_count is not None else "-"),
        ]),
        ("SCHEDULER", [
            ("jobs", f"{data['cron_active']} of {data['cron_total']}"),
            ("health", cron_health),
        ]),
        ("MEMORY", [
            ("episodes", data["episodes"]),
            ("edges", data["edges"]),
        ]),
        ("MACHINE", [
            ("commit", f"{data['commit_mb']:.0f} MB"),
            ("disk", f"{data['free_gb']} GB"),
            ("guard", guard),
        ]),
    ]
    panels = Table.grid(padding=(0, 1), expand=True)
    for _t, _r in stats:
        panels.add_column(ratio=1)
    panels.add_row(*[_panel(t, r) for t, r in stats])
    console.print(panels)

    failing_names = data.get("cron_failing_names") or []
    if failing_names:
        shown = ", ".join(failing_names[:3])
        extra = f" +{len(failing_names) - 3}" if len(failing_names) > 3 else ""
        console.print()
        console.print(
            f"[#fbbf24]{len(failing_names)} scheduled job(s) failed on the last run[/] "
            f"[#e2e8f0]{shown}{extra}[/] [#64748b]\u2014 inspect with: openamer cron list[/]"
        )

    if hint:
        console.print()
        console.print(f"[{soft}]enter sends   /help lists commands   Ctrl+K opens the palette[/]")
    console.print()
