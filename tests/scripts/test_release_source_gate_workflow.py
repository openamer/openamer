"""The release may not publish an artifact the source gate did not verify.

A workflow file *is* the artifact here, so these are contract checks on the
configuration itself: which job has to finish first, which ref each build
checks out, and whether the gate can even reach the API it needs. They fail on a
dropped dependency or a reintroduced `github.sha` checkout, and they stay green
through any rewrite that preserves those properties.

Measured 2026-12-05 (release v261205): `windows-installer` checked out
`github.sha` on a manual dispatch, both artifact jobs uploaded with `--clobber`,
and nothing anywhere asked whether the tagged commit had ever passed CI. It had
not — zero check runs — and the installer shipped.
"""

from __future__ import annotations

import pathlib
from typing import Any

import yaml

REPO = pathlib.Path(__file__).resolve().parents[2]
RELEASE = REPO / ".github" / "workflows" / "release-daily.yml"
CI = REPO / ".github" / "workflows" / "ci.yml"
GATE_SCRIPT = "verify-release-source.py"


def load(path: pathlib.Path) -> dict[str, Any]:
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def needs(job: dict[str, Any]) -> list[str]:
    value = job.get("needs")
    if value is None:
        return []
    return [value] if isinstance(value, str) else list(value)


def run_scripts(job: dict[str, Any]) -> list[tuple[int, str]]:
    """(step index, run text) for every step that actually executes something."""
    return [
        (i, step.get("run", ""))
        for i, step in enumerate(job.get("steps") or [])
        if isinstance(step, dict) and step.get("run")
    ]


def jobs() -> dict[str, Any]:
    return load(RELEASE)["jobs"]


def gate_jobs() -> list[str]:
    """Jobs that ask the network whether CI verified a tag (not the offline check)."""
    return [
        name
        for name, job in jobs().items()
        if any("--tag" in script and GATE_SCRIPT in script for _, script in run_scripts(job))
    ]


def artifact_jobs() -> list[str]:
    """Jobs that attach files to a release."""
    return [
        name
        for name, job in jobs().items()
        if any("gh release upload" in script for _, script in run_scripts(job))
    ]


def release_producer() -> str:
    """The job that creates the tag: it publishes the tag/sha outputs."""
    for name, job in jobs().items():
        outputs = job.get("outputs") or {}
        if "tag" in outputs and "sha" in outputs:
            return name
    raise AssertionError("no job exposes both a tag and a sha output")


def test_there_is_exactly_one_source_gate() -> None:
    assert len(gate_jobs()) == 1, f"expected one gate job, found {gate_jobs()}"
    assert len(artifact_jobs()) >= 2, f"expected the installer + setup-window jobs, found {artifact_jobs()}"


def test_the_gate_runs_after_the_tag_exists() -> None:
    gate, = gate_jobs()

    assert release_producer() in needs(jobs()[gate]), (
        "the gate reads the tag/sha outputs of the release job; without the dependency it "
        "evaluates an empty tag and every release fails"
    )


def test_no_artifact_job_can_start_before_the_gate() -> None:
    gate, = gate_jobs()

    for name in artifact_jobs():
        assert gate in needs(jobs()[name]), (
            f"{name} uploads a release asset without depending on {gate}: an unverified "
            f"binary can reach the release page again (needs={needs(jobs()[name])})"
        )


def test_every_artifact_job_builds_from_the_tag_and_proves_it() -> None:
    for name in artifact_jobs():
        job = jobs()[name]
        checkouts = [
            step
            for step in job.get("steps") or []
            if isinstance(step, dict) and str(step.get("uses", "")).startswith("actions/checkout")
        ]
        assert checkouts, f"{name} has no checkout"
        ref = str((checkouts[-1].get("with") or {}).get("ref", ""))
        assert "github.sha" not in ref, (
            f"{name} checks out github.sha ({ref}): on a manual dispatch that is an arbitrary "
            "commit, and its binary would be published under the release tag"
        )
        assert "outputs.tag" in ref, f"{name} must build the tag the release job created, got {ref!r}"

        scripts = run_scripts(job)
        guard = [i for i, script in scripts if "--check-head" in script]
        upload = [i for i, script in scripts if "gh release upload" in script]
        assert guard, f"{name} never proves its checkout is the tagged commit (--check-head)"
        assert upload, f"{name} has no upload site"
        assert min(guard) < min(upload), (
            f"{name} uploads before it proves the checkout is the tagged commit: "
            f"guard at step {min(guard)}, upload at step {min(upload)}"
        )


def test_the_gate_may_dispatch_ci_on_the_tag() -> None:
    gate, = gate_jobs()
    workflow = load(RELEASE)

    job_permissions = jobs()[gate].get("permissions") or {}
    assert job_permissions.get("actions") == "write", (
        "`gh workflow run` needs actions: write; without it the gate cannot start CI on a tag, "
        "and since GITHUB_TOKEN-created pushes/PRs start no CI at all, no release could ever pass"
    )
    assert workflow.get("on", {}) is not None


def test_ci_can_be_dispatched_on_a_tag() -> None:
    triggers = load(CI).get("on") or load(CI).get(True) or {}

    assert "workflow_dispatch" in triggers, (
        "ci.yml must declare `on: workflow_dispatch`: it is the only event GitHub still delivers "
        "for a GITHUB_TOKEN-created ref, and the release gate dispatches CI on the tag with it"
    )


def test_the_release_job_reports_the_commit_it_tagged() -> None:
    producer = release_producer()
    outputs = jobs()[producer]["outputs"]

    assert "sha" in outputs, "the artifact jobs have nothing to prove their checkout against"
    assert any("rev-parse" in script and "sha=" in script for _, script in run_scripts(jobs()[producer])), (
        "the sha output must be resolved from the tag (git rev-parse <tag>^{commit}), not assumed"
    )
