"""The freshness watchdog must repair and must close, not only complain.

Measured 2026-12-05: the live index at ``/docs/api/skills-index.json`` was
160.4h old against a 26h limit, and issue #240 carried a comment every ~11h for
three days. Nothing was actually broken in the pipeline that builds the index:
run 47534225829 succeeded and produced an 11.7 MB ``skills-index`` artifact. What
had died was the *publish* — deploy run 47535232589 failed with "Multiple
artifacts named github-pages were unexpectedly found", so the site kept serving
the previous file.

A watchdog that can only open issues turns red into wallpaper: the probe was
correct, repeated, and acted on by nobody. These tests pin the two halves that
were missing — the repair, and the closing.

The shell bodies are extracted from the workflow and executed against a stub
``gh``, so the jq/guard logic is exercised rather than pattern-matched.
"""
from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

REPO = Path(__file__).resolve().parents[2]
WORKFLOW = REPO / ".github" / "workflows" / "skills-index-freshness.yml"


@pytest.fixture(scope="module")
def wf() -> dict:
    return yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))


def _steps(wf: dict) -> list[dict]:
    return wf["jobs"]["check-freshness"]["steps"]


def _step(wf: dict, prefix: str) -> dict:
    for step in _steps(wf):
        if (step.get("name") or "").startswith(prefix):
            return step
    raise AssertionError(f"no step starts with {prefix!r}: {[s.get('name') for s in _steps(wf)]}")


def _run_shell(body: str, tmp_path: Path, *, answers: dict[str, str]) -> tuple[str, str]:
    """Execute a step body with a stub `gh` that answers by workflow name."""
    stub_dir = tmp_path / "bin"
    stub_dir.mkdir()
    log = tmp_path / "calls.log"
    stub = stub_dir / "gh"
    stub.write_text(
        "#!/usr/bin/env bash\n"
        f'echo "gh $*" >> "{log.as_posix()}"\n'
        'if [ "$1" = "run" ] && [ "$2" = "list" ]; then\n'
        '  case "$*" in\n'
        f'    *deploy-site*) echo "{answers.get("inflight", "0")}" ;;\n'
        f'    *skills-index*) echo "{answers.get("build_id", "")}" ;;\n'
        "  esac\n"
        "fi\n"
        'if [ "$1" = "issue" ] && [ "$2" = "list" ]; then echo "' + answers.get("issue", "") + '"; fi\n'
        "exit 0\n",
        encoding="utf-8",
    )
    stub.chmod(0o755)
    script = tmp_path / "step.sh"
    script.write_text(body.replace("${{ github.repository }}", "openamer/openamer"),
                      encoding="utf-8", newline="\n")
    env = dict(os.environ)
    env["PATH"] = f"{stub_dir.as_posix()}:{env.get('PATH', '')}"
    env["DETAIL"] = "Index OK - 107927 skills"
    proc = subprocess.run(["bash", str(script)], capture_output=True, text=True, env=env, timeout=60)
    calls = log.read_text(encoding="utf-8") if log.exists() else ""
    return (proc.stdout + proc.stderr), calls


# --- the repair half --------------------------------------------------------


def test_the_watchdog_may_act_on_github_actions(wf):
    """Dispatching a deploy needs actions: write; without it the repair 403s."""
    assert wf["permissions"].get("actions") == "write", wf["permissions"]


def test_a_degraded_probe_republishes_from_the_newest_built_index(wf, tmp_path):
    step = _step(wf, "Repair:")
    assert step["if"] == "steps.probe.outputs.status != 'ok'"
    out, calls = _run_shell(
        step["run"], tmp_path, answers={"inflight": "0", "build_id": "47534225829"}
    )
    assert "gh workflow run deploy-site.yml" in calls, calls
    assert "skills_index_run_id=47534225829" in calls, calls
    assert "republishing" in out


def test_the_repair_never_stacks_a_second_deploy_on_one_in_flight(wf, tmp_path):
    """Two runs uploading a github-pages artifact is the failure being repaired."""
    step = _step(wf, "Repair:")
    out, calls = _run_shell(step["run"], tmp_path, answers={"inflight": "2", "build_id": "1"})
    assert "gh workflow run" not in calls, calls
    assert "already queued/running" in out


def test_the_repair_does_not_invent_a_build_when_none_succeeded(wf, tmp_path):
    step = _step(wf, "Repair:")
    out, calls = _run_shell(step["run"], tmp_path, answers={"inflight": "0", "build_id": ""})
    assert "gh workflow run" not in calls, calls
    assert "no successful Build Skills Index run" in out


def test_the_repair_only_runs_when_the_probe_is_unhealthy(wf):
    assert _step(wf, "Repair:")["if"] == "steps.probe.outputs.status != 'ok'"


# --- the closing half -------------------------------------------------------


def test_a_healthy_probe_closes_the_issue_it_opened(wf, tmp_path):
    step = _step(wf, "Close the watchdog")
    assert step["if"] == "steps.probe.outputs.status == 'ok'"
    out, calls = _run_shell(step["run"], tmp_path, answers={"issue": "240"})
    assert "gh issue close 240" in calls, calls
    assert "Recovered at" in calls, calls


def test_a_healthy_probe_with_no_open_issue_does_nothing(wf, tmp_path):
    step = _step(wf, "Close the watchdog")
    out, calls = _run_shell(step["run"], tmp_path, answers={"issue": ""})
    assert "gh issue close" not in calls, calls
    assert "nothing to close" in out


def test_the_token_step_can_run_for_both_outcomes(wf):
    """The close step needs a token too, so the token must not be gated on failure."""
    token = _step(wf, "Get GitHub App token")
    assert token["if"] == "steps.probe.outputs.status != ''", token["if"]
