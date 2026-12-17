"""Competitor release radar: what shipped since the last look.

Reads GitHub's release API directly (no search engine, no scraping) so every
row carries a tag, a UTC timestamp and a URL. Compares against the previous
snapshot and reports only what is NEW -- a radar that repeats the same 31 rows
every week is noise, not intelligence.

    python scripts/competitor_radar.py            # report new releases
    python scripts/competitor_radar.py --all      # include unchanged rows

Silent (exit 0, no stdout) when nothing moved, so it can run as a cron.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME")
            or Path.home() / "AppData" / "Local" / "openamer-laptop")
SNAP = HOME / "memory" / "competitor_radar.json"
REPORT_DIR = HOME / "reports"

REPOS = [
    "NousResearch/hermes-agent", "openclaw/openclaw", "anthropics/claude-code",
    "openai/codex", "google-gemini/gemini-cli", "anomalyco/opencode",
    "QwenLM/qwen-code", "OpenHands/OpenHands", "Aider-AI/aider", "cline/cline",
    "Kilo-Org/kilocode", "block/goose", "badlogic/pi-mono",
    "Significant-Gravitas/AutoGPT", "crewAIInc/crewAI", "langchain-ai/langgraph",
    "openai/openai-agents-python", "letta-ai/letta", "microsoft/agent-framework",
    "SWE-agent/mini-swe-agent", "can1357/oh-my-pi", "charmbracelet/crush",
    "zed-industries/zed", "github/copilot-cli", "google-gemini/gemini-cli",
    "All-Hands-AI/OpenHands", "mem0ai/mem0", "modelcontextprotocol/servers",
    "pgvector/pgvector", "ggml-org/llama.cpp", "huggingface/trl",
]


def latest(repo: str) -> dict:
    """One repo's latest release, or an explicit gap. Never invents a row."""
    try:
        p = subprocess.run(["gh", "api", f"repos/{repo}/releases/latest"],
                           capture_output=True, text=True, timeout=45,
                           stdin=subprocess.DEVNULL)
    except (OSError, subprocess.SubprocessError) as exc:
        return {"repo": repo, "error": str(exc)[:120]}
    if p.returncode != 0:
        return {"repo": repo, "error": "no release endpoint (404) or API error"}
    try:
        d = json.loads(p.stdout)
    except ValueError:
        return {"repo": repo, "error": "unparseable API reply"}
    return {
        "repo": repo,
        "tag": d.get("tag_name") or "",
        "published": d.get("published_at") or "",
        "url": d.get("html_url") or "",
        "body": (d.get("body") or "")[:4000],
    }


def main(argv: list[str]) -> int:
    show_all = "--all" in argv
    previous = {}
    if SNAP.is_file():
        try:
            previous = json.loads(SNAP.read_text(encoding="utf-8")).get("repos", {})
        except ValueError:
            previous = {}

    rows = [latest(r) for r in dict.fromkeys(REPOS)]
    changed, unchanged, gaps = [], [], []
    for row in rows:
        if row.get("error"):
            gaps.append(row)
            continue
        old = previous.get(row["repo"]) or {}
        if show_all or old.get("published") != row["published"]:
            row["was"] = old.get("tag") or ""
            changed.append(row)
        else:
            unchanged.append(row["repo"])

    SNAP.parent.mkdir(parents=True, exist_ok=True)
    SNAP.write_text(json.dumps({
        "checked_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "repos": {r["repo"]: {"tag": r.get("tag"), "published": r.get("published")}
                  for r in rows if not r.get("error")},
        "gaps": [g["repo"] for g in gaps],
    }, indent=1), encoding="utf-8")

    if not changed and not gaps:
        return 0                      # nothing moved: stay silent

    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    day = datetime.now().strftime("%Y%m%d")
    out = REPORT_DIR / f"competitor-radar-{day}.md"
    lines = [f"# Competitor release radar — {datetime.now(timezone.utc).isoformat(timespec='seconds')}", "",
             "Source: GitHub releases API (`gh api repos/<r>/releases/latest`). "
             "Publisher claims, not measured behaviour.", ""]
    if changed:
        lines += ["## New since the last look", "", "| Repo | Was | Now | Published (UTC) |", "|---|---|---|---|"]
        for r in changed:
            lines.append(f"| {r['repo']} | {r['was'] or '—'} | {r['tag']} | {r['published'][:10]} |")
        lines.append("")
        for r in changed:
            lines += [f"### {r['repo']} {r['tag']}", r["url"], "", r["body"].strip()[:2500], ""]
    if gaps:
        lines += ["## No release data (explicit gaps)", ""]
        lines += [f"- {g['repo']}: {g['error']}" for g in gaps]
    out.write_text("\n".join(lines), encoding="utf-8")

    print(f"radar: {len(changed)} new release(s), {len(unchanged)} unchanged, "
          f"{len(gaps)} gap(s) -> {out}")
    for r in changed:
        print(f"  {r['repo']}: {r['was'] or '—'} -> {r['tag']} ({r['published'][:10]})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
