#!/usr/bin/env python3
"""Require CI to have verified the exact commit a release artifact is built from.

Two questions, one exit code:

  * Is the thing we are about to build/upload really the commit the tag names?
  * Has this repository's own CI workflow concluded *successfully* on exactly
    that commit?

Until this existed, neither was asked. Measured 2026-12-05 on release `v261205`:
the tag pointed at `49b60ee2`, that commit carried zero check runs, and both
Windows artifacts were built and `--clobber`-uploaded to the release anyway. The
only CI run for that commit was 47498301338 — the PR the release had opened with
its own `GITHUB_TOKEN` — and GitHub had parked it in `action_required` with zero
jobs: created, never executed, awaiting an approval that never came.

`workflow_dispatch` is the one event `GITHUB_TOKEN` can still deliver without
that approval parking, which is why this script can ask for the run itself and
wait for it. When no *executed* run exists for the tagged commit it dispatches
`ci.yml` on the tag, waits (bounded), and reads the outcome. Red, missing, stale,
held-for-approval and still-running all fail closed:

    missing  -> dispatch, then wait; still nothing at the deadline -> exit 1
    stale    -> a green run for a *different* commit of the release branch is
                not evidence for this one -> dispatch, then wait
    blocked-approval -> the run exists but never executed -> dispatch, then wait
    red      -> exit 1, the commit does not pass CI
    pending  -> wait until the deadline, then exit 1

Usage (gate, needs `GH_TOKEN` and `actions: write`):

    python scripts/verify-release-source.py \\
        --repo openamer/openamer --tag v261205 \\
        --expect-sha "$(git rev-parse v261205^{commit})" \\
        --wait-minutes 45 --json-out release-source.json

Offline source guard, for the build job right before it uploads:

    python scripts/verify-release-source.py --check-head "$(git rev-parse HEAD)" \\
        --expect-sha "$TAG_SHA"

Exit codes: 0 = verified, 1 = gate not satisfied, 2 = tag/source could not be
resolved (a different failure with a different fix, so it gets its own code).
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from openamer_cli.release_provenance import (  # noqa: E402
    ACTION_DISPATCH,
    ACTION_DONE,
    ACTION_WAIT,
    Run,
    evaluate_ci,
    evaluate_source,
    plan_action,
    resolve_tag_commit,
    short,
)


def log(message: str) -> None:
    print(message, flush=True)


def gh_api(path: str) -> Any:
    """GET a GitHub API path through `gh`, which carries the runner's token."""
    proc = subprocess.run(
        ["gh", "api", path],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if proc.returncode != 0:
        raise RuntimeError(f"gh api {path} failed: {(proc.stderr or proc.stdout).strip()[:400]}")
    try:
        return json.loads(proc.stdout or "null")
    except json.JSONDecodeError as exc:  # pragma: no cover - transport-level
        raise RuntimeError(f"gh api {path} returned non-JSON: {exc}") from exc


def resolve_tag(repo: str, tag: str) -> str:
    """Commit sha the tag names, dereferencing annotated tags."""
    ref = gh_api(f"repos/{repo}/git/ref/tags/{tag}")
    annotated = None
    obj = (ref or {}).get("object") or {}
    if isinstance(obj, dict) and obj.get("type") == "tag":
        annotated = gh_api(f"repos/{repo}/git/tags/{obj.get('sha')}")
    return resolve_tag_commit(ref or {}, annotated)


def fetch_ci_runs(repo: str) -> list[Run]:
    payload = gh_api(f"repos/{repo}/actions/workflows/ci.yml/runs?per_page=100")
    return [Run.from_api(r) for r in (payload or {}).get("workflow_runs", [])]


def dispatch_ci(repo: str, ref: str) -> None:
    """Start ci.yml on `ref`. `workflow_dispatch` is the one event GITHUB_TOKEN
    can still deliver, so this is how the release commit gets checked at all."""
    proc = subprocess.run(
        ["gh", "workflow", "run", "ci.yml", "--repo", repo, "--ref", ref],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if proc.returncode != 0:
        raise RuntimeError(
            f"could not dispatch ci.yml on {ref}: {(proc.stderr or proc.stdout).strip()[:400]}"
            "\n(the workflow must declare `on: workflow_dispatch`; without it no CI can ever run"
            " on a tag, which is the gap this gate exists to close)"
        )


def write_json(path: str | None, payload: dict[str, Any]) -> None:
    text = json.dumps(payload, indent=2, sort_keys=True)
    if path:
        Path(path).write_text(text + "\n", encoding="utf-8")
    log(text)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--repo", default="openamer/openamer")
    ap.add_argument("--tag", help="release tag, e.g. v261205")
    ap.add_argument("--expect-sha", required=True, help="commit the tag must name (and the build must use)")
    ap.add_argument("--wait-minutes", type=float, default=45.0, help="how long to wait for CI")
    ap.add_argument("--poll-seconds", type=float, default=30.0)
    ap.add_argument("--max-dispatches", type=int, default=1, help="bounds duplicate runs on a retry")
    ap.add_argument("--no-dispatch", action="store_true", help="verify only: never start a run")
    ap.add_argument("--json-out", help="write the evidence payload here")
    ap.add_argument("--check-head", help="offline guard: compare this checked-out sha to --expect-sha")
    args = ap.parse_args()

    expected = args.expect_sha.strip()

    # Offline guard: the build job proves its own checkout, no network needed.
    if args.check_head is not None:
        verdict = evaluate_source(expected, args.check_head)
        log(f"[release-source] {'OK' if verdict.ok else 'BLOCKED'}: {verdict.reason}")
        return 0 if verdict.ok else 2

    if not args.tag:
        ap.error("--tag is required unless --check-head is given")

    ref_names = [args.tag, f"release/{args.tag}"]

    try:
        tag_sha = resolve_tag(args.repo, args.tag)
    except RuntimeError as exc:
        write_json(args.json_out, {"tag": args.tag, "expected_sha": expected, "state": "tag-unresolved", "reason": str(exc)})
        log(f"[release-source] BLOCKED: {exc}")
        return 2

    source = evaluate_source(tag_sha, expected)
    if not source.ok:
        write_json(args.json_out, {"tag": args.tag, "expected_sha": expected, "tag_sha": tag_sha, **source.as_dict()})
        log(f"[release-source] BLOCKED: {source.reason}")
        return 2
    log(f"[release-source] tag {args.tag} -> {short(tag_sha)}; source verified")

    deadline = datetime.now(timezone.utc) + timedelta(minutes=args.wait_minutes)
    dispatches = 0
    verdict = evaluate_ci([], expected, ref_names)
    last_state = ""

    while True:
        try:
            runs = fetch_ci_runs(args.repo)
        except RuntimeError as exc:
            write_json(args.json_out, {"tag": args.tag, "expected_sha": expected, "state": "api-error", "reason": str(exc)})
            log(f"[release-source] BLOCKED: {exc}")
            return 1

        verdict = evaluate_ci(runs, expected, ref_names)
        if verdict.state != last_state:
            log(f"[release-source] {verdict.state}: {verdict.reason}")
            last_state = verdict.state

        action = plan_action(verdict)
        if action == ACTION_DONE:
            write_json(
                args.json_out,
                {
                    "tag": args.tag,
                    "tag_sha": tag_sha,
                    "expected_sha": expected,
                    "dispatches": dispatches,
                    **verdict.as_dict(),
                },
            )
            return 0

        if action == ACTION_WAIT:
            if datetime.now(timezone.utc) >= deadline:
                break
            time.sleep(min(args.poll_seconds, max(0.0, (deadline - datetime.now(timezone.utc)).total_seconds())))
            continue

        if action == ACTION_DISPATCH:
            if args.no_dispatch or dispatches >= args.max_dispatches:
                break
            if datetime.now(timezone.utc) >= deadline:
                break
            try:
                log(f"[release-source] dispatching ci.yml on {args.tag} ({verdict.state})")
                dispatch_ci(args.repo, args.tag)
            except RuntimeError as exc:
                write_json(args.json_out, {"tag": args.tag, "expected_sha": expected, "state": "dispatch-failed", "reason": str(exc)})
                log(f"[release-source] BLOCKED: {exc}")
                return 1
            dispatches += 1
            time.sleep(min(args.poll_seconds, 15.0))
            continue

        # red / source problems: no waiting helps.
        break

    write_json(
        args.json_out,
        {
            "tag": args.tag,
            "tag_sha": tag_sha,
            "expected_sha": expected,
            "dispatches": dispatches,
            "blocked_states": {"missing": "no CI run for this commit", "stale": "CI ran for another commit"},
            **verdict.as_dict(),
        },
    )
    log(
        f"[release-source] BLOCKED: refusing to publish artifacts for {args.tag}: {verdict.reason}.\n"
        "No asset was uploaded. Re-run this workflow once CI is green on the tagged commit."
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
