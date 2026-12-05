"""Release provenance: an artifact may only be published for the commit CI verified.

Why this exists (measured 2026-12-05 on the *public* repository).

`release/v261205` was pushed by `scripts/daily-release.py`, tag `v261205` was
created on its head (`49b60ee2`), and both Windows artifacts were built from and
uploaded to that commit — which CI never executed on:

    gh api repos/openamer/openamer/git/tags/<tag-object> --jq .object.sha
    -> 49b60ee277f981549d279d192e46d5bf45c80205
    gh api repos/openamer/openamer/commits/49b60ee2.../check-runs
    -> {"total_count": 0, "runs": []}
    gh api repos/openamer/openamer/actions/runs/47498301338
    -> {"name": "CI", "event": "pull_request", "head_branch": "release/v261205",
        "status": "completed", "conclusion": "action_required",
        "actor": "github-actions[bot]"}     # and: zero jobs

The cause is not a missing test. The bump branch and its PR are created with the
release workflow's own `GITHUB_TOKEN`; GitHub delivers that PR's `pull_request`
event only as a run parked in `action_required` — a stub waiting for a human to
approve it, with no jobs and therefore no check runs. So the release page carried
an installer for a commit no CI lane had looked at. `--clobber` makes that
durable: a re-run silently replaces an existing asset, so a build from some other
commit can overwrite a good one without leaving a trace.

The gate this module decides is narrow on purpose:

  * source  -- the commit a job checked out must be the commit the tag
               resolves to (build ref drift is what let a manually dispatched
               `github.sha` land under an existing tag);
  * checks  -- that exact commit must carry a completed, successful run of
               this repository's own CI workflow. Red, missing, stale (a green
               run for a *different* commit of the same release branch),
               held-for-approval and still-running all block publication
               instead of passing it.

`workflow_dispatch` is the one event GitHub still delivers from `GITHUB_TOKEN`
without parking it for approval, so the release workflow can ask for the run
itself and wait for the verdict. Everything here is pure: payloads in, verdict
out. The network calls live in `scripts/verify-release-source.py`.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Iterable, Mapping, Sequence

WORKFLOW_PATH = ".github/workflows/ci.yml"

#: Conclusions that mean the commit was checked and something failed.
RED_CONCLUSIONS = frozenset({"failure", "cancelled", "timed_out", "startup_failure"})

#: The run exists but GitHub never executed it: it is waiting for a human to
#: approve the workflow. Measured 2026-12-05 — this is exactly what the bot's own
#: pull request produced, and it is *not* the same failure as a red lane: nothing
#: was tested, so nothing can be concluded from it, and a dispatch run (which
#: needs no approval) is the way forward.
NON_EXECUTING_CONCLUSIONS = frozenset({"action_required"})

#: The only conclusion that counts as proof.
GREEN_CONCLUSIONS = frozenset({"success"})

#: A lane that had nothing to do is not a failure. `scripts/ci/evaluate_needs.py`
#: already treats it that way for the aggregate gate, so the release gate uses
#: the same rule rather than inventing a second one.
INERT_CONCLUSIONS = frozenset({"skipped", "neutral"})

PENDING_STATUSES = frozenset({"queued", "in_progress", "waiting", "requested", "pending"})

#: What the caller should do next with a verdict.
ACTION_DONE = "done"
ACTION_WAIT = "wait"
ACTION_FAIL = "fail"
ACTION_DISPATCH = "dispatch"


@dataclass(frozen=True)
class Run:
    """One workflow run, as much of it as the decision needs."""

    run_id: int | str
    head_sha: str
    head_branch: str | None
    status: str
    conclusion: str | None
    path: str = WORKFLOW_PATH

    @classmethod
    def from_api(cls, payload: Mapping[str, object]) -> "Run":
        """Build from a GitHub `workflow_runs[]` entry.

        `path` is absent on some payloads (older API shapes, hand-written test
        fixtures); those are treated as this repository's CI workflow, which is
        what every caller of this module asks about.
        """
        return cls(
            run_id=payload.get("id", ""),  # type: ignore[arg-type]
            head_sha=str(payload.get("head_sha", "")),
            head_branch=payload.get("head_branch"),  # type: ignore[arg-type]
            status=str(payload.get("status", "")).lower(),
            conclusion=payload.get("conclusion"),  # type: ignore[arg-type]
            path=str(payload.get("path") or WORKFLOW_PATH),
        )


@dataclass(frozen=True)
class Verdict:
    """A decision plus the evidence it rests on."""

    state: str
    reason: str
    run_id: int | str | None = None
    evidence: tuple[str, ...] = field(default_factory=tuple)

    @property
    def ok(self) -> bool:
        return self.state == "pass"

    def as_dict(self) -> dict[str, object]:
        return {
            "state": self.state,
            "reason": self.reason,
            "run_id": self.run_id,
            "evidence": list(self.evidence),
        }


def short(sha: str, length: int = 9) -> str:
    return (sha or "?")[:length]


def _describe(run: Run) -> str:
    tail = run.conclusion or run.status or "unknown"
    branch = run.head_branch or "-"
    return f"run {run.run_id} sha={short(run.head_sha)} ref={branch} -> {tail}"


def evaluate_source(tag_sha: str, build_sha: str) -> Verdict:
    """The built commit must be the commit the tag names.

    A manual dispatch used to build `github.sha` (whatever branch was picked in
    the UI) and upload that binary to `needs.daily-release.outputs.tag`. Two
    different commits, one release asset, no error.
    """
    if not tag_sha or not build_sha:
        return Verdict("source-unresolved", f"missing sha (tag={tag_sha!r}, build={build_sha!r})")
    if tag_sha.strip().lower() != build_sha.strip().lower():
        return Verdict(
            "source-mismatch",
            f"build commit {short(build_sha)} is not the tagged commit {short(tag_sha)}: "
            "publishing this artifact would attach a binary to a release it was not built from",
            evidence=(f"tag-sha={tag_sha}", f"build-sha={build_sha}"),
        )
    return Verdict("pass", f"artifact source is the tagged commit {short(tag_sha)}")


def resolve_tag_commit(ref_payload: Mapping[str, object], annotated_payload: Mapping[str, object] | None = None) -> str:
    """Commit a `git/ref/tags/<tag>` payload points at.

    An annotated tag (what `scripts/daily-release.py` creates) resolves to a
    tag object; its commit is one more hop away. Reading `object.sha` of the
    ref alone yields the tag object's sha, and asking the check-runs API about
    that sha answers 422 "No commit found" — measured 2026-12-05, which is how
    a missing gate can look like a passing one.
    """
    obj = ref_payload.get("object") or {}
    if not isinstance(obj, Mapping):
        return ""
    sha = str(obj.get("sha") or "")
    if str(obj.get("type") or "") != "tag":
        return sha
    if not annotated_payload:
        return ""
    target = annotated_payload.get("object") or {}
    if not isinstance(target, Mapping):
        return ""
    return str(target.get("sha") or "")


def evaluate_ci(
    runs: Iterable[Run | Mapping[str, object]],
    expected_sha: str,
    ref_names: Sequence[str] = (),
    workflow_path: str = WORKFLOW_PATH,
) -> Verdict:
    """Did this repository's CI run — and pass — on exactly `expected_sha`?

    Order is load-bearing:

    ``pass``     a completed successful run at the sha exists. It wins over an
                 earlier red attempt, because the commit's content is identical
                 and a re-run after a transient failure is a retry, not a gap.
    ``red``      a run at the sha concluded in RED_CONCLUSIONS.
    ``pending``  a run at the sha is queued or in progress (caller waits).
    ``stale``    our CI ran for this tag/release branch, but only for another
                 commit: "main is green" is not evidence about the tag.
    ``missing``  no CI run for this commit at all.
    """
    if not expected_sha:
        return Verdict("missing", "no commit to verify")

    wanted = expected_sha.strip().lower()
    relevant = [r if isinstance(r, Run) else Run.from_api(r) for r in runs]
    relevant = [r for r in relevant if r.path == workflow_path]

    at_sha = [r for r in relevant if r.head_sha.strip().lower() == wanted]

    green = [r for r in at_sha if (r.conclusion or "").lower() in GREEN_CONCLUSIONS]
    if green:
        return Verdict(
            "pass",
            f"CI concluded success on {short(expected_sha)} ({_describe(green[0])})",
            run_id=green[0].run_id,
            evidence=tuple(_describe(r) for r in at_sha),
        )

    red = [r for r in at_sha if (r.conclusion or "").lower() in RED_CONCLUSIONS]
    if red:
        return Verdict(
            "red",
            f"CI did not pass on the tagged commit {short(expected_sha)} ({_describe(red[0])})",
            run_id=red[0].run_id,
            evidence=tuple(_describe(r) for r in at_sha),
        )

    held = [r for r in at_sha if (r.conclusion or "").lower() in NON_EXECUTING_CONCLUSIONS]
    if held:
        return Verdict(
            "blocked-approval",
            f"CI never ran on the tagged commit {short(expected_sha)}: GitHub is holding "
            f"{_describe(held[0])} for approval, so that run proves nothing",
            run_id=held[0].run_id,
            evidence=tuple(_describe(r) for r in at_sha),
        )

    pending = [
        r
        for r in at_sha
        if r.status in PENDING_STATUSES or (r.conclusion or "").lower() not in INERT_CONCLUSIONS | GREEN_CONCLUSIONS | RED_CONCLUSIONS
    ]
    if pending:
        return Verdict(
            "pending",
            f"CI is still running on {short(expected_sha)} ({_describe(pending[0])})",
            run_id=pending[0].run_id,
            evidence=tuple(_describe(r) for r in at_sha),
        )

    names = {n for n in ref_names if n}
    stale = [r for r in relevant if r.head_branch in names and r.head_sha.strip().lower() != wanted]
    if stale:
        return Verdict(
            "stale",
            f"CI ran for {_describe(stale[0])} — that is not the tagged commit "
            f"{short(expected_sha)}, so it is not evidence about this release",
            run_id=stale[0].run_id,
            evidence=tuple(_describe(r) for r in stale[:5]),
        )

    return Verdict(
        "missing",
        f"no CI run exists for {short(expected_sha)}: the tagged commit has never been checked",
    )


def plan_action(verdict: Verdict) -> str:
    """What to do with a verdict.

    ``missing``, ``stale`` and ``blocked-approval`` all dispatch: none of them is
    a policy we may bypass — they are a run that either has not happened or was
    never executed, and a dispatch run needs no approval. The caller bounds how
    often it dispatches so a re-run never stacks duplicates on the same ref.
    """
    if verdict.state == "pass":
        return ACTION_DONE
    if verdict.state == "pending":
        return ACTION_WAIT
    if verdict.state in {"missing", "stale", "blocked-approval"}:
        return ACTION_DISPATCH
    return ACTION_FAIL
