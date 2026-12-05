"""The release gate must block on red, missing, stale and unverified sources.

Every case here is a real failure mode, not a hypothetical:

  * **missing** — measured 2026-12-05 on the public repo: tag `v261205` pointed
    at a commit with zero check runs and both Windows artifacts were published
    against it. The PR the release opened with its own `GITHUB_TOKEN` produced a
    run that GitHub parked in `action_required`: created, never executed, no jobs.
  * **blocked-approval** — that parked run. It must be treated as "nothing was
    checked" and repaired by dispatching CI (a dispatch needs no approval), never
    as evidence and never as a plain red lane that only a human can clear.
  * **stale** — "main is green" is not evidence about the tag. A green run on an
    older commit of the same `release/<tag>` branch (daily-release.py re-pushes
    that branch when it repairs a version drift) looks like CI coverage and is
    not.
  * **red** — a commit that fails CI must not become an installer.
  * **source mismatch** — a manual dispatch built `github.sha` (UI-picked branch)
    and uploaded the binary to the tag created by the release job.

The retry case matters in the other direction: a re-run must not be blocked by
an older failed attempt on the same commit, or every transient CI failure would
wedge the release permanently.
"""

from __future__ import annotations

import pytest

from openamer_cli.release_provenance import (
    ACTION_DISPATCH,
    ACTION_DONE,
    ACTION_FAIL,
    ACTION_WAIT,
    Run,
    evaluate_ci,
    evaluate_source,
    plan_action,
    resolve_tag_commit,
)

SHA = "49b60ee277f981549d279d192e46d5bf45c80205"
OTHER = "9a0c0e3b7d1f2c5a4b8e6d9f0a1c3e5b7d9f1a3c"
TAG = "v261205"
REFS = (TAG, f"release/{TAG}")


def run(
    sha: str = SHA,
    status: str = "completed",
    conclusion: str | None = "success",
    branch: str | None = f"release/{TAG}",
    run_id: str = "1",
    path: str = ".github/workflows/ci.yml",
) -> Run:
    return Run(run_id=run_id, head_sha=sha, head_branch=branch, status=status, conclusion=conclusion, path=path)


# ---------------------------------------------------------------- pass / red
def test_pass_when_ci_succeeded_on_the_tagged_commit() -> None:
    verdict = evaluate_ci([run()], SHA, REFS)

    assert verdict.ok
    assert verdict.state == "pass"
    assert plan_action(verdict) == ACTION_DONE
    assert SHA[:9] in verdict.reason


@pytest.mark.parametrize("conclusion", ["failure", "cancelled", "timed_out", "startup_failure"])
def test_red_conclusions_block_publication(conclusion: str) -> None:
    verdict = evaluate_ci([run(conclusion=conclusion)], SHA, REFS)

    assert verdict.state == "red"
    assert not verdict.ok
    assert plan_action(verdict) == ACTION_FAIL
    assert conclusion in verdict.reason


def test_a_run_held_for_approval_blocks_and_is_repaired_by_dispatching() -> None:
    """Measured on v261205: run 47498301338, conclusion action_required, zero jobs.

    Nothing was tested, so nothing follows from it — but a dispatch run is not
    held for approval, so the gate's answer is "run CI properly", not "give up".
    """
    verdict = evaluate_ci([run(conclusion="action_required")], SHA, REFS)

    assert verdict.state == "blocked-approval"
    assert not verdict.ok
    assert plan_action(verdict) == ACTION_DISPATCH
    assert "never ran" in verdict.reason


def test_red_wins_over_still_running_lanes() -> None:
    verdict = evaluate_ci(
        [run(conclusion="failure", path=".github/workflows/ci.yml"),
         run(status="in_progress", conclusion=None, run_id="2")],
        SHA,
        REFS,
    )

    assert verdict.state == "red", "a decisive failure must not wait for other lanes"


def test_red_does_not_block_a_later_successful_retry() -> None:
    """Safe retry: the same commit, re-run, must be publishable."""
    verdict = evaluate_ci(
        [run(conclusion="failure", run_id="1"), run(conclusion="success", run_id="2")],
        SHA,
        REFS,
    )

    assert verdict.ok, "an older failed attempt on the same sha is history, not a verdict"
    assert str(verdict.run_id) == "2"


# ------------------------------------------------------------------- pending
def test_pending_while_ci_is_running() -> None:
    verdict = evaluate_ci([run(status="in_progress", conclusion=None)], SHA, REFS)

    assert verdict.state == "pending"
    assert plan_action(verdict) == ACTION_WAIT


def test_pending_when_the_run_is_only_queued() -> None:
    assert evaluate_ci([run(status="queued", conclusion=None)], SHA, REFS).state == "pending"


# ------------------------------------------------------------------- missing
def test_missing_when_the_commit_has_no_ci_run() -> None:
    """The measured 2026-12-05 state: total_count 0 for the tag commit."""
    verdict = evaluate_ci([], SHA, REFS)

    assert verdict.state == "missing"
    assert plan_action(verdict) == ACTION_DISPATCH
    assert "never been checked" in verdict.reason


def test_skipped_lane_alone_is_not_a_passing_run() -> None:
    """`skipped` is inert, like in scripts/ci/evaluate_needs.py — not a proof."""
    verdict = evaluate_ci(
        [run(status="completed", conclusion="skipped", branch=f"release/{TAG}")],
        SHA,
        REFS,
    )

    assert verdict.state == "missing"


# --------------------------------------------------------------------- stale
def test_stale_when_ci_only_ran_for_another_commit_of_the_release_branch() -> None:
    verdict = evaluate_ci([run(sha=OTHER, branch=f"release/{TAG}")], SHA, REFS)

    assert verdict.state == "stale"
    assert plan_action(verdict) == ACTION_DISPATCH, "a run for the wrong commit is a reason to run CI, not to pass"
    assert OTHER[:9] in verdict.reason


def test_a_green_run_from_an_unrelated_workflow_is_not_evidence() -> None:
    verdict = evaluate_ci([run(path=".github/workflows/deploy-site.yml")], SHA, REFS)

    assert verdict.state == "missing"


def test_a_green_run_for_another_branch_does_not_pass_the_tag() -> None:
    verdict = evaluate_ci([run(sha=OTHER, branch="main")], SHA, REFS)

    assert verdict.state in {"stale", "missing"}
    assert not evaluate_ci([run(sha=OTHER, branch="main")], SHA, REFS).ok


# -------------------------------------------------------------------- source
def test_source_mismatch_blocks_a_build_from_the_dispatch_commit() -> None:
    verdict = evaluate_source(SHA, OTHER)

    assert verdict.state == "source-mismatch"
    assert not verdict.ok
    assert SHA[:9] in verdict.reason and OTHER[:9] in verdict.reason


def test_source_passes_for_the_tagged_commit() -> None:
    assert evaluate_source(SHA, SHA).ok
    assert evaluate_source(SHA.upper(), SHA).ok, "sha comparison must not be case sensitive"


@pytest.mark.parametrize("tag_sha,build_sha", [("", SHA), (SHA, ""), ("", "")])
def test_unresolved_source_never_passes(tag_sha: str, build_sha: str) -> None:
    verdict = evaluate_source(tag_sha, build_sha)

    assert not verdict.ok
    assert verdict.state == "source-unresolved"


def test_annotated_tag_resolves_to_its_commit_not_the_tag_object() -> None:
    """Reading object.sha of an annotated ref yields a tag object, and the
    check-runs API answers 422 "No commit found" for it — a silent false pass."""
    ref = {"object": {"sha": "6a0f57f12b4b2f0e9586e7a6e790b71c43626329", "type": "tag"}}
    annotated = {"object": {"sha": SHA, "type": "commit"}}

    assert resolve_tag_commit(ref, annotated) == SHA
    assert resolve_tag_commit(ref, None) == "", "an unresolved deref must not fall back to the tag object sha"


def test_lightweight_tag_resolves_directly() -> None:
    ref = {"object": {"sha": SHA, "type": "commit"}}

    assert resolve_tag_commit(ref, None) == SHA
