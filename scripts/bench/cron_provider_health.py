#!/usr/bin/env python3
"""Cron entry: measure provider liveness, alert only when a CHAIN provider dies.

Silent on success with everything alive (the watchdog pattern): the operator only
sees output when something that should work stopped working.

Two distinctions this job did not make until 2026-12-08, each of which pinned it
red for days and hid real outages:

  * NO_KEY is a CONFIGURATION GAP, not an outage. A provider listed in the chain
    without credentials cannot serve requests, but nothing broke and this job
    cannot fix it. It is reported once, then stays quiet (exit 0).
  * An unchanged gap is not news. The set of missing-key providers is persisted;
    it is printed again only when that set CHANGES.

A provider in the chain that is neither LIVE nor NO_KEY is a REAL outage and keeps
the job red on every run, because that is a defect someone must act on.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME", Path.home() / "AppData" / "Local" / "openamer-laptop"))
PY = str(HOME / "openamer-agent" / "venv" / "Scripts" / "python.exe")
GAP_STATE = HOME / "reports" / "provider-health" / "config-gaps.json"


def _label(row: dict) -> str:
    return row["model"] if row.get("model") else row.get("base_url", "?")


def _load_known_gaps() -> set:
    try:
        data = json.loads(GAP_STATE.read_text(encoding="utf-8"))
        return set(data.get("providers", []))
    except Exception:
        return set()


def _save_known_gaps(providers: set) -> None:
    try:
        GAP_STATE.parent.mkdir(parents=True, exist_ok=True)
        GAP_STATE.write_text(json.dumps({"providers": sorted(providers)}, indent=1),
                             encoding="utf-8")
    except OSError:
        pass  # the report must never break the measurement



def _wake_local_chain_rungs() -> list:
    """Make sure loopback chain rungs answer before the probe judges them.

    Measured false alarm (2026-12-23, 12-25, 12-27): LOCAL_DOWN because Ollama's
    autostart had not finished loading the model when the 07:15 cron ran. The
    rung is in the chain, so waking it is this job's business -- not the probe's
    (the instrument stays measurement-only).
    """
    try:
        import yaml

        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from local_backends import ensure_local_chain_awake

        cfg = yaml.safe_load((HOME / "config.yaml").read_text(encoding="utf-8")) or {}
        return ensure_local_chain_awake(cfg)
    except Exception as exc:  # noqa: BLE001 -- a wake attempt must never break the measurement
        print(f"local-rung wake skipped: {type(exc).__name__}: {exc}")
        return []


def _report_wake(results: list) -> None:
    """Print only what was acted on; an awake rung is silent (watchdog)."""
    for res in results:
        if res.get("was_awake"):
            continue
        if res.get("ok"):
            print(f"local rung '{res['name']}' was asleep -> {res['detail']}")
        else:
            print(f"local rung '{res['name']}' still down -> {res['detail']}")


def main() -> int:
    _report_wake(_wake_local_chain_rungs())
    script = HOME / "scripts" / "bench" / "probe_providers.py"
    r = subprocess.run([PY, str(script), "--chat"], capture_output=True, text=True,
                       stdin=subprocess.DEVNULL,
                       encoding="utf-8", errors="replace", timeout=900)
    latest = HOME / "reports" / "provider-health" / "latest.json"
    try:
        d = json.loads(latest.read_text(encoding="utf-8"))
    except Exception as exc:
        print(f"provider-health FAILED: could not read {latest}: {exc}")
        print(r.stdout[-800:], r.stderr[-400:])
        return 1

    chain = [row for row in d["rows"] if row.get("in_fallback_chain")]
    dead_chain = [row for row in chain if not str(row.get("verdict", "")).startswith("LIVE")]
    gaps = [row for row in dead_chain if str(row.get("verdict", "")) == "NO_KEY"]
    outages = [row for row in dead_chain if str(row.get("verdict", "")) != "NO_KEY"]

    # A real outage is a defect: stay loud on every run until it is fixed.
    if outages:
        print("FALLBACK CHAIN DEGRADED - provider(s) failing, not merely unconfigured")
        for row in outages:
            print(f"  {row['verdict']:<18} {row['provider']} ({_label(row)})")
        print(f"measured: {d['measured_at']}  source: {latest}")
        return 1

    # Configuration gaps: announce the set once, then stay silent while unchanged.
    gap_names = {row["provider"] for row in gaps}
    known = _load_known_gaps()
    if gap_names != known:
        newly = gap_names - known
        resolved = known - gap_names
        if gap_names:
            print("FALLBACK CHAIN has unconfigured provider(s) - no credentials, nothing broken:")
            for row in gaps:
                print(f"  NO_KEY             {row['provider']} ({_label(row)})")
            if newly:
                print(f"  newly missing credentials: {', '.join(sorted(newly))}")
        if resolved:
            print(f"  credentials now present for: {', '.join(sorted(resolved))}")
        print(f"measured: {d['measured_at']}  state: {GAP_STATE}")
        _save_known_gaps(gap_names)

    # all good, or an unchanged known gap -> stay silent
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
