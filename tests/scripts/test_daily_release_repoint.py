"""A daily release whose tag sits on a red commit must not stay empty forever.

Measured 2026-12-30: the daily release tagged its own bump commit (ed2d10129),
CI on that commit failed on two unrelated Python tests, and
`verify-release-source` refused to build or upload anything — v261230 went out
with 0 assets. The fix for the red tests landed on main 90 minutes later (#883),
but the tag never moved: `release_action` saw "tag exists, version matches" and
answered `noop` on every later run, so every retry hit the same red commit.
v261228 was lost the same way the day before.

The rule pinned here: when the tag's commit cannot pass CI and main HEAD is a
different commit that already carries today's version, the release job moves
the tag onto main HEAD before it emits `sha` for the installer jobs.
"""
from __future__ import annotations

import importlib.util
import os
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SCRIPT = REPO_ROOT / "scripts" / "daily-release.py"
WORKFLOW = REPO_ROOT / ".github" / "workflows" / "release-daily.yml"

TAG_SHA = "ed2d10129921fa797fdfb83430de1f994e55655e"
MAIN_SHA = "0e15425b25f0569b92576106fe58bd8d89489112"


def _load_dr():
    """Load scripts/daily-release.py by path (module name has a hyphen)."""
    spec = importlib.util.spec_from_file_location("daily_release", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    return mod


def _needed(**overrides):
    dr = _load_dr()
    args = dict(
        ci_state="red",
        tag_sha=TAG_SHA,
        main_sha=MAIN_SHA,
        version_in_files="2026.12.30",
        date_str="2026.12.30",
    )
    args.update(overrides)
    return dr.repoint_needed(**args)


def test_moves_a_red_tag_onto_main_head_of_the_same_version() -> None:
    assert _needed() is True


def test_moves_a_tag_ci_never_ran_on() -> None:
    """`missing` is the same dead end as `red`: the gate will never see a pass."""
    assert _needed(ci_state="missing") is True


def test_never_moves_a_green_tag() -> None:
    assert _needed(ci_state="pass") is False


def test_never_moves_while_ci_is_still_running() -> None:
    assert _needed(ci_state="pending") is False


def test_never_moves_on_an_unreadable_ci_state() -> None:
    """A failed API call is not evidence that the commit is red."""
    assert _needed(ci_state="unknown") is False


def test_never_moves_when_main_head_is_the_tagged_commit() -> None:
    assert _needed(main_sha=TAG_SHA) is False


def test_never_moves_when_main_carries_another_version() -> None:
    """Moving the tag then would ship yesterday's build under today's name."""
    assert _needed(version_in_files="2026.12.29") is False


def test_noop_release_attempts_the_repoint_when_publishing() -> None:
    source = SCRIPT.read_text(encoding="utf-8")

    noop = source.index('print(f"Tag {tag} already exists and the version files say')
    call = source.index("repoint_tag_if_ci_red(tag)", noop)
    assert call - noop < 1200, "the noop path must try the repoint right after the message"


def test_repoint_moves_the_tag_object_then_reads_it_back() -> None:
    source = SCRIPT.read_text(encoding="utf-8")

    assert "repos/{repo}/git/tags" in source, "an annotated tag object must be re-created"
    assert "git/refs/tags/{tag}" in source, "and the tag ref must be force-updated"
    assert "reads back as" in source, "the move must be verified, not assumed"


def test_workflow_grants_actions_read() -> None:
    """Reading CI runs needs `actions: read`; the job only had contents+PRs."""
    workflow = WORKFLOW.read_text(encoding="utf-8")

    assert "actions: read" in workflow, (
        "daily-release.py reads ci.yml runs to judge the tag's commit; without "
        "actions: read the API answers 403 and no tag can ever be repaired"
    )


def test_workflow_refetches_the_tag_before_emitting_sha() -> None:
    """After a move, `sha` has to come from the remote, not the stale local tag."""
    workflow = WORKFLOW.read_text(encoding="utf-8")
    release_step = workflow[workflow.index("- name: Run daily release"):]

    fetch = release_step.index("git fetch --force --tags origin")
    rev_parse = release_step.index('SHA=$(git rev-parse "${TAG}^{commit}")')
    assert fetch < rev_parse, "the tag must be re-read before its commit is resolved"


def test_repoint_only_ever_targets_main_head() -> None:
    """The move must name origin/main, never a branch or a caller-supplied ref."""
    source = SCRIPT.read_text(encoding="utf-8")
    body = source[source.index("def repoint_tag_if_ci_red"):]

    assert 'git("fetch", "origin", "main")' in body
    assert 'git("rev-parse", "origin/main")' in body


def test_ci_state_for_commit_survives_the_workflow_invocation() -> None:
    """`python scripts/daily-release.py` puts scripts/, not the repo root, on
    sys.path — that is how release-daily.yml starts the script. Measured
    2026-12-31 .. 2027-01-02: the scheduled (noop) run crashed there with
    `ModuleNotFoundError: No module named 'openamer_cli'` three days in a row
    while the workflow_dispatch run passed, because it never took the noop
    path and never reached ci_state_for_commit.

    Run the deferred import in a child interpreter whose sys.path looks like
    the script's own (no repo root), with the network stubbed out. `-S` and a
    stripped PYTHONPATH keep a developer's editable install / PYTHONPATH from
    hiding the failure the CI runner saw.
    """
    code = "\n".join(
        [
            "import importlib.util, sys",
            f"sys.path[:] = [{str(SCRIPT.parent)!r}] + "
            f"[p for p in sys.path if p not in ('', {str(REPO_ROOT)!r})]",
            f"spec = importlib.util.spec_from_file_location('daily_release', {str(SCRIPT)!r})",
            "m = importlib.util.module_from_spec(spec)",
            "spec.loader.exec_module(m)",
            "m._gh_json = lambda *a, **k: {'workflow_runs': []}",
            "print('state=' + m.ci_state_for_commit('openamer/openamer', '0' * 40))",
        ]
    )
    env = {k: v for k, v in os.environ.items() if k != "PYTHONPATH"}
    proc = subprocess.run(
        [sys.executable, "-S", "-c", code], capture_output=True, text=True, env=env
    )
    assert proc.returncode == 0, proc.stderr
    assert "state=missing" in proc.stdout
