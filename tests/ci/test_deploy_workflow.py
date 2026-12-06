"""The deploy workflow's trigger surface, pinned.

Why: on 2026-11-25 a comment was inserted between ``workflow_dispatch:`` and its
``inputs:`` key, which silently moved the inputs under ``workflow_run``. YAML
still parsed, the workflow still triggered — only ``gh workflow run -f
skills_index_run_id=...`` started failing with

    422 Unexpected inputs provided: ["skills_index_run_id", ...]

which is the mechanism the deploy needs to reuse a freshly built skills index
instead of crawling (and burning the installation's API quota). The failure was
invisible in review; these assertions make it loud.
"""

from __future__ import annotations

from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parents[2]
WORKFLOW = REPO_ROOT / ".github" / "workflows" / "deploy-site.yml"
INDEX_WORKFLOW = REPO_ROOT / ".github" / "workflows" / "skills-index.yml"


def _on(workflow: dict) -> dict:
    # YAML 1.1 parses the bare key `on` as the boolean True.
    return workflow.get("on") or workflow.get(True)


def test_dispatch_inputs_stay_under_workflow_dispatch() -> None:
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    on = _on(workflow)
    assert set(on["workflow_dispatch"]["inputs"]) == {
        "skills_index_run_id",
        "rebuild_skills_index",
    }, "the deploy can only be pointed at an index artifact through these inputs"


def test_index_build_completion_triggers_the_deploy() -> None:
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    on = _on(workflow)
    run = on["workflow_run"]
    assert run["workflows"] == ["Build Skills Index"]
    assert run["types"] == ["completed"]
    assert "inputs" not in run, "workflow_run has no inputs — inputs belong to workflow_dispatch"


def test_deploy_reuses_the_triggering_index_run() -> None:
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    steps = workflow["jobs"]["deploy-docs"]["steps"]
    prepare = next(s for s in steps if s.get("name", "").startswith("Prepare skills index"))
    assert "github.event.workflow_run.id" in prepare["env"]["SKILLS_INDEX_RUN_ID"]
    # `gh run download` needs Actions:read, which the App token does not carry here.
    assert prepare["env"]["GH_TOKEN"] == "${{ secrets.GITHUB_TOKEN }}"
    guard = str(workflow["jobs"]["deploy-docs"].get("if", ""))
    assert "workflow_run.conclusion == 'success'" in guard, "never deploy from a failed index build"


def test_index_workflow_no_longer_dispatches_the_deploy() -> None:
    workflow = yaml.safe_load(INDEX_WORKFLOW.read_text(encoding="utf-8"))
    assert list(workflow["jobs"]) == ["build-index"], (
        "trigger-deploy dispatched deploy-site from inside the crawl and died on "
        "HTTP 403 (installation rate limit); workflow_run replaced it"
    )


def test_index_workflow_steps_have_no_duplicate_ids() -> None:
    """A repeated step ``id:`` makes GitHub reject the whole file, not the step.

    Measured 2026-11-28 (run 46201401699 on main): the run reported ``completed``
    in the same second it was created, with ``total_count: 0`` jobs. A stray
    ``id: app-token`` block had been left at ``steps:`` indentation after a
    comment, so it silently continued ``build-index.steps`` and duplicated the
    id the token step above it already used. Nothing in the repo failed -- the
    schedule was simply dead for three days, and no test noticed.
    """
    workflow = yaml.safe_load(INDEX_WORKFLOW.read_text(encoding="utf-8"))
    for job_name, job in workflow["jobs"].items():
        ids = [step["id"] for step in job.get("steps", []) if "id" in step]
        duplicates = sorted({step_id for step_id in ids if ids.count(step_id) > 1})
        assert not duplicates, (
            f"{job_name}: duplicate step ids {duplicates} -- GitHub refuses the "
            "whole workflow file and the run completes with zero jobs"
        )


def test_the_pages_artifact_is_resolved_before_deploying():
    """The step between upload and deploy must wait for the artifact AND leave one.

    Two separate traps, both measured on this workflow:

    1) deploy-pages can see an empty artifact list for a moment after
       upload-pages-artifact returns (2026-11-25, run 45702845227: upload
       "Final size is 139257634 bytes", 0.5 s later "Found 0 artifact(s)").

    2) A rerun of the job uploads the artifact a second time and deploy-pages
       refuses to choose: "Multiple artifacts named github-pages were
       unexpectedly found... Artifact count is 2" (2026-12-05, run
       47535232589). Every rerun added one more artifact, so a transient API
       hiccup became a permanently red deploy.

    The step's own name is not the contract -- both mechanisms are. A step
    renamed without one of them is the regression this test exists to catch,
    and it fails on the runner (not in review) if either half goes missing.
    """
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    steps = workflow["jobs"]["deploy-docs"]["steps"]
    names = [step.get("name", step.get("uses", "")) for step in steps]
    upload = names.index("Upload artifact")
    deploy = names.index("Deploy to GitHub Pages")
    between = steps[upload + 1 : deploy]
    assert between, "nothing resolves the artifact between upload and deploy"
    run = "\n".join(str(step.get("run", "")) for step in between)

    # waits for the artifact to appear instead of trusting the upload result
    assert "gh api" in run and "sleep" in run, run
    # and leaves exactly one, so a rerun cannot make deploy-pages ambiguous
    assert "-X DELETE" in run, run
    # a vanished artifact must fail the job, not fall through to deploy-pages
    assert "exit 1" in run, run
