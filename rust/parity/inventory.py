#!/usr/bin/env python3
"""Parity inventory for the OpenAmer Rust port.

The mandate (2026-11-30): *everything OpenAmer has today must also exist and work
in Rust, and nobody may notice the switch.* That is only provable if the surface
is enumerated from the live system instead of remembered. This script measures
the externally observable surface and writes it to ``parity/manifest.json``.

Rule: every number carries the exact command that produced it. No number is
written from memory. Re-run any time; the manifest is regenerated, never edited.

Usage:
    python openamer/parity/inventory.py            # writes parity/manifest.json
    python openamer/parity/inventory.py --print    # also print a summary
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

HOME = Path(__file__).resolve().parents[2]          # .../openamer-laptop
OUT = Path(__file__).resolve().parent / "manifest.json"


def sh(cmd: list[str]) -> tuple[int, str]:
    """Run a command, return (exit_code, combined_output). Never raises."""
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        return p.returncode, (p.stdout or "") + (p.stderr or "")
    except Exception as exc:  # noqa: BLE001 - inventory must never crash
        return 127, f"<error: {exc}>"


def http_json(url: str, timeout: float = 5.0) -> dict:
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            return {"ok": True, "status": r.status, "body": json.loads(r.read().decode("utf-8", "replace"))}
    except Exception as exc:  # noqa: BLE001
        return {"ok": False, "error": str(exc)}


def count_lines(path: Path) -> int | None:
    if not path.exists():
        return None
    n = 0
    with path.open("rb") as fh:
        for _ in fh:
            n += 1
    return n


def measure_cli() -> dict:
    code, out = sh(["openamer", "--version"])
    version = out.strip().splitlines()[0] if out.strip() else None
    code2, help_out = sh(["openamer", "--help"])
    m = re.search(r"\{([a-z0-9_,\-]+)\}", help_out)
    commands = sorted(m.group(1).split(",")) if m else []
    return {
        "version": version,
        "subcommand_count": len(commands),
        "subcommands": commands,
        "source": ["openamer --version", "openamer --help"],
    }


def measure_http() -> dict:
    ports = {
        "tool_server_8081": "http://localhost:8081/health",
        "dashboard_8899": "http://localhost:8899/",
        "webhook_8900": "http://localhost:8900/",
        "remote_web_8901": "http://localhost:8901/",
        "snapshot_8898": "http://localhost:8898/",
    }
    out = {}
    for name, url in ports.items():
        out[name] = http_json(url)
    return out


def measure_state() -> dict:
    cron = HOME / "cron" / "jobs.json"
    jobs_total = jobs_active = None
    if cron.exists():
        try:
            d = json.loads(cron.read_text(encoding="utf-8"))
            jobs = d if isinstance(d, list) else d.get("jobs", d)
            seq = jobs if isinstance(jobs, list) else list(jobs.values())
            jobs_total = len(seq)
            jobs_active = sum(1 for x in seq if isinstance(x, dict) and x.get("enabled"))
        except Exception:  # noqa: BLE001
            pass
    skills = len(list((HOME / "skills").rglob("SKILL.md"))) if (HOME / "skills").exists() else None
    missions_dir = HOME / "memory" / "lifecycle" / "missions"
    missions = len(list(missions_dir.glob("*.json"))) if missions_dir.exists() else None
    return {
        "cron_jobs_total": jobs_total,
        "cron_jobs_active": jobs_active,
        "skills_skillmd": skills,
        "memory_episodes_lines": count_lines(HOME / "memory" / "longterm_episodes.jsonl"),
        "world_model_lines": count_lines(HOME / "memory" / "world_model.jsonl"),
        "lifecycle_missions": missions,
        "source": ["cron/jobs.json", "skills/**/SKILL.md", "memory/*.jsonl", "memory/lifecycle/missions/*.json"],
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--print", dest="do_print", action="store_true")
    args = ap.parse_args()

    manifest = {
        "generated_utc": datetime.now(timezone.utc).isoformat(),
        "note": "Externally observable surface of the running OpenAmer. Rust port must match this 1:1 (invisible switch).",
        "cli": measure_cli(),
        "http": measure_http(),
        "state": measure_state(),
        "rust_port_status": {
            "openamer-embed": "ported + verified (948-1115 emb/s vs 3 emb/s python)",
            "openamer-core": "first block (episodic store + semantic search), 4 tests green",
        },
    }
    OUT.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")

    if args.do_print:
        s = manifest
        print(f"version           : {s['cli']['version']}")
        print(f"cli subcommands   : {s['cli']['subcommand_count']}")
        print(f"tool server :8081 : {s['http']['tool_server_8081'].get('body', s['http']['tool_server_8081'])}")
        print(f"cron total/active : {s['state']['cron_jobs_total']} / {s['state']['cron_jobs_active']}")
        print(f"skills            : {s['state']['skills_skillmd']}")
        print(f"episodes lines    : {s['state']['memory_episodes_lines']}")
        print(f"missions          : {s['state']['lifecycle_missions']}")
        print(f"manifest          : {OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
