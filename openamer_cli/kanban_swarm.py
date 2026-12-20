"""Kanban Swarm: a swarm topology expressed entirely as Kanban cards.

There is deliberately no second scheduler in here. A swarm is a small task
graph written into the existing Kanban kernel, so the dispatcher, dashboard,
notifier and slash command all keep working with no new service to supervise:

    planning root (done immediately)
        ├─ parallel specialist workers (ready)
        └─ verifier (todo until every worker is done)
             └─ synthesizer (todo until the verifier passes)

The root is ``done`` yet keeps working: it is the shared blackboard. Cross-worker
state is written onto it as structured JSON comments, so a swarm's memory lives
in ordinary ``task_comments``/``task_events`` rows and survives a restart, an
export, or a human opening the card in the UI. No separate store can drift out of
sync with the tasks it describes.

Activation is the delicate part. The root has to leave ``blocked`` inside the
same transaction that creates the graph -- otherwise a crash in between leaves a
swarm that never dispatches -- but ``complete_task`` opens its own transaction
and fires post-commit side effects, which would then run while the enclosing
transaction can still roll back. ``_activate_root_inline`` does the status flip
with raw SQL instead, and ``create_swarm`` fires the lifecycle hook only after
the commit has landed.
"""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
import json
import sqlite3
import time
from typing import Any, Iterable, Optional

from openamer_cli import kanban_db as kb

BLACKBOARD_PREFIX = "[swarm:blackboard] "

# Stable identifiers written into the root's completion metadata and read back
# by tooling that inspects swarms after the fact.
_SWARM_KIND = "kanban_swarm_v1"
_ACTIVATION_SUMMARY = "Swarm topology planned; root remains the shared blackboard."

_ROOT_BODY_INTRO = (
    "Kanban Swarm v1 planning/root card. This card is completed immediately so "
    "parallel workers can start while it remains the shared blackboard and "
    "audit anchor."
)
_VERIFIER_BODY = (
    "Review every worker handoff and blackboard update. Gate the swarm: "
    'complete only with metadata {"gate": "pass"} when evidence is sufficient; '
    "otherwise block with exact missing work."
)
_SYNTHESIZER_BODY = (
    "Synthesize the verified worker outputs into the final deliverable. "
    "Do not start until the verifier has passed the gate."
)


@dataclass(frozen=True)
class SwarmWorkerSpec:
    """A single parallel worker card in a swarm."""

    profile: str
    title: str
    body: str
    skills: list[str] = field(default_factory=list)
    priority: int = 0
    max_runtime_seconds: Optional[int] = None


@dataclass(frozen=True)
class SwarmCreated:
    """IDs produced by :func:`create_swarm`."""

    root_id: str
    worker_ids: list[str]
    verifier_id: str
    synthesizer_id: str

    def as_dict(self) -> dict[str, Any]:
        return asdict(self)


def _require_text(value: str, field_name: str) -> str:
    """Strip *value* and reject it if nothing is left.

    Whitespace-only input is treated as absent because these fields end up as
    card titles, assignees and JSON keys -- a blank one produces a card nobody
    can claim or find, which fails much later and far from the actual mistake.
    """
    text = (value or "").strip()
    if not text:
        raise ValueError(f"{field_name} is required")
    return text


def _swarm_context(root_id: str, goal: str) -> str:
    """Build the protocol block appended to every card body in a swarm.

    The same block is repeated on all cards on purpose: a worker may be claimed
    hours later, possibly by a different process, and its own body is the only
    context it is guaranteed to load. Pointing it at the root instead would
    depend on a read the worker might never perform.
    """
    return (
        f"\n\n## Swarm protocol\n- Swarm root / shared blackboard: `{root_id}`.\n- Read "
        f"sibling/parent handoffs from Kanban context before working.\n- Put machine-readable "
        f"facts in completion metadata.\n- Put cross-worker notes on the root task using "
        f"structured comments.\n- Goal: {goal.strip()}\n"
    )


def _shared_task_fields(
    *,
    created_by: str,
    tenant: Optional[str],
    workspace_kind: Optional[str],
    workspace_path: Optional[str],
) -> dict[str, Any]:
    """Fields inherited from the swarm itself by every card in it.

    Kept in one dict because the four values must agree across the whole graph;
    a verifier on a different tenant or workspace than its workers could never
    read their handoffs.
    """
    return dict(
        created_by=created_by, tenant=tenant,
        workspace_kind=workspace_kind, workspace_path=workspace_path,
    )


def _normalize_swarm_inputs(
    goal: str,
    verifier_assignee: str,
    synthesizer_assignee: str,
    workers: Iterable[SwarmWorkerSpec],
) -> tuple[str, str, str, list[SwarmWorkerSpec]]:
    """Validate and materialize the swarm's text inputs.

    Validation order is part of the contract: the caller is told about the first
    offending field -- goal, then verifier, then synthesizer, then workers by
    1-based position -- so a person fixing a CLI invocation is never shown three
    errors for one mistake.
    """
    goal = _require_text(goal, "goal")
    verifier_assignee = _require_text(verifier_assignee, "verifier_assignee")
    synthesizer_assignee = _require_text(synthesizer_assignee, "synthesizer_assignee")
    worker_specs = list(workers)
    if not worker_specs:
        raise ValueError("at least one worker is required")
    for position, spec in enumerate(worker_specs, start=1):
        _require_text(spec.profile, f"workers[{position}].profile")
        _require_text(spec.title, f"workers[{position}].title")
    return goal, verifier_assignee, synthesizer_assignee, worker_specs


def _recover_topology(conn: sqlite3.Connection, root_id: str) -> Optional[SwarmCreated]:
    """Rebuild an already-created swarm's topology from its blackboard.

    ``create_task`` can hand back an existing root when the caller supplied an
    idempotency key it has used before. Reading the recorded topology keeps that
    replay from stacking a second graph on top of the first. A partial record
    returns ``None`` so the caller rebuilds rather than returning ids it cannot
    vouch for.
    """
    topology = latest_blackboard(conn, root_id).get("topology")
    if not isinstance(topology, dict):
        return None
    worker_ids = [str(worker_id) for worker_id in topology.get("worker_ids", []) if worker_id]
    verifier_id = topology.get("verifier_id")
    synthesizer_id = topology.get("synthesizer_id")
    if not (worker_ids and verifier_id and synthesizer_id):
        return None
    return SwarmCreated(root_id, worker_ids, str(verifier_id), str(synthesizer_id))


def _activate_root_inline(
    conn: sqlite3.Connection,
    root_id: str,
    *,
    summary: str,
    metadata: dict[str, Any],
) -> bool:
    """Inline blocked→done CAS flip + event insert for the swarm root.

    Runs INSIDE create_swarm's write_txn, so it must not call
    ``kb.complete_task``: that helper opens its own transaction and queues
    post-commit side effects which would then fire while the outer transaction
    can still roll back, announcing a swarm that never existed.

    The ``status = 'blocked'`` predicate is the compare-and-swap. It means a
    second activation attempt -- a replayed or racing call -- changes zero rows
    and is reported as ``False`` instead of overwriting real completion state.
    The caller runs ``recompute_ready`` after the outer commit.
    """
    cur = conn.execute(
        """
        UPDATE tasks
           SET status       = 'done',
               completed_at = ?,
               claim_lock   = NULL,
               claim_expires= NULL,
               worker_pid   = NULL
         WHERE id = ?
           AND status = 'blocked'
        """,
        (int(time.time()), root_id),
    )
    if cur.rowcount != 1:
        return False
    run_id = kb._synthesize_ended_run(conn, root_id, outcome="completed", summary=summary, metadata=metadata)
    kb._append_event(
        conn, root_id, "completed", {"result_len": 0, "summary": summary[:400] or None}, run_id=run_id,
    )
    return True


def create_swarm(
    conn: sqlite3.Connection,
    *,
    goal: str,
    workers: Iterable[SwarmWorkerSpec],
    verifier_assignee: str,
    synthesizer_assignee: str,
    root_title: Optional[str] = None,
    verifier_title: str = "Verify swarm outputs",
    synthesizer_title: str = "Synthesize swarm outputs",
    tenant: Optional[str] = None,
    created_by: str = "swarm-orchestrator",
    workspace_kind: Optional[str] = None,
    workspace_path: Optional[str] = None,
    priority: int = 0,
    idempotency_key: Optional[str] = None,
) -> SwarmCreated:
    """Atomically create a durable, immediately dispatchable Kanban swarm.

    Either the entire graph exists and the root is ``done``, or nothing was
    written and no worker can be claimed. That atomicity is the whole point: a
    worker that dispatches against a partially built graph would report into a
    blackboard nobody is merging.
    """
    activated = False
    with kb.write_txn(conn):
        created = _create_swarm_uncommitted(
            conn, goal=goal, workers=workers, verifier_assignee=verifier_assignee,
            synthesizer_assignee=synthesizer_assignee, root_title=root_title,
            verifier_title=verifier_title, synthesizer_title=synthesizer_title, tenant=tenant,
            created_by=created_by, workspace_kind=workspace_kind, workspace_path=workspace_path,
            priority=priority, idempotency_key=idempotency_key,
        )
        root = kb.get_task(conn, created.root_id)
        if root is not None and root.status == "blocked":
            if not _activate_root_inline(
                conn,
                created.root_id,
                summary=_ACTIVATION_SUMMARY,
                metadata={
                    "kind": _SWARM_KIND,
                    "goal": goal.strip(),
                    "worker_count": len(created.worker_ids),
                },
            ):
                raise RuntimeError("could not activate the completed swarm topology")
            activated = True
    if activated:
        # After commit, and only now: recompute_ready opens its own txn and must
        # never run under an open write_txn. The hook is likewise post-commit so
        # subscribers cannot observe a swarm that later rolls back.
        kb.recompute_ready(conn)
        root = kb.get_task(conn, created.root_id)
        run = kb.latest_run(conn, created.root_id)
        kb._fire_kanban_lifecycle_hook(
            "kanban_task_completed",
            created.root_id,
            board=kb.get_current_board(),
            assignee=root.assignee if root else None,
            run_id=run.id if run else None,
            summary=_ACTIVATION_SUMMARY,
        )
    return created


def _create_swarm_uncommitted(
    conn: sqlite3.Connection, *, goal: str, workers: Iterable[SwarmWorkerSpec],
    verifier_assignee: str, synthesizer_assignee: str, root_title: Optional[str],
    verifier_title: str, synthesizer_title: str, tenant: Optional[str], created_by: str,
    workspace_kind: Optional[str], workspace_path: Optional[str], priority: int, idempotency_key: Optional[str],
) -> SwarmCreated:
    """Create the swarm graph inside the caller's transaction: planning root
    (``blocked`` until the caller activates it), parallel workers, a verifier
    waiting on every worker, and a synthesizer waiting on the verifier.

    Splitting this out of :func:`create_swarm` keeps every row write on one code
    path, so activation can be reasoned about -- and tested -- as a single
    CAS flip rather than a second creation routine.
    """
    goal, verifier_assignee, synthesizer_assignee, worker_specs = _normalize_swarm_inputs(
        goal, verifier_assignee, synthesizer_assignee, workers,
    )
    shared = _shared_task_fields(
        created_by=created_by, tenant=tenant,
        workspace_kind=workspace_kind, workspace_path=workspace_path,
    )
    # Created blocked on purpose: no worker may be claimed before the whole
    # graph exists AND the caller has committed.
    root = kb.create_task(
        conn,
        title=root_title or f"Swarm: {goal.splitlines()[0][:80]}",
        body=_ROOT_BODY_INTRO + f"\n\nGoal:\n{goal}",
        assignee=created_by,
        priority=priority,
        idempotency_key=idempotency_key,
        initial_status="blocked",
        **shared,
    )

    recovered = _recover_topology(conn, root)
    if recovered is not None:
        return recovered

    protocol = _swarm_context(root, goal)
    # Workers depend only on the root, which is what makes them parallel: any
    # edge between siblings would serialize the fan-out into a chain.
    worker_ids = [
        kb.create_task(
            conn,
            title=spec.title,
            body=(spec.body or "") + protocol,
            assignee=spec.profile,
            parents=[root],
            priority=spec.priority or priority,
            skills=spec.skills or None,
            max_runtime_seconds=spec.max_runtime_seconds,
            **shared,
        )
        for spec in worker_specs
    ]
    # The verifier is the gate: parented on every worker, so it stays in ``todo``
    # until the last handoff lands and never reviews a partial result set.
    verifier = kb.create_task(
        conn,
        title=verifier_title,
        body=_VERIFIER_BODY + protocol,
        assignee=verifier_assignee,
        parents=worker_ids,
        priority=priority,
        skills=["requesting-code-review"],
        **shared,
    )
    # The synthesizer waits on the verifier alone, not on the workers: its input
    # is the verified synthesis, and re-reading raw handoffs would let it build a
    # deliverable the gate never approved.
    synthesizer = kb.create_task(
        conn,
        title=synthesizer_title,
        body=_SYNTHESIZER_BODY + protocol,
        assignee=synthesizer_assignee,
        parents=[verifier],
        priority=priority,
        skills=["humanizer"],
        **shared,
    )

    created = SwarmCreated(root, worker_ids, verifier, synthesizer)
    # Recorded in the same transaction as the graph so a later replay can rebuild
    # the topology instead of duplicating it.
    post_blackboard_update(conn, root, author=created_by, key="topology", value=created.as_dict() | {"goal": goal})
    return created


def post_blackboard_update(conn: sqlite3.Connection, root_id: str, *, author: str, key: str, value: Any) -> int:
    """Append one structured update to the swarm root blackboard.

    Appends rather than edits: the comment log is the audit trail, and the
    merged view in :func:`latest_blackboard` already resolves which value is
    current. ``sort_keys`` keeps two identical updates byte-identical, and
    ``ensure_ascii=False`` keeps non-ASCII facts readable in the UI.
    """
    _require_text(root_id, "root_id")
    author = _require_text(author, "author")
    key = _require_text(key, "key")
    payload = json.dumps({"key": key, "value": value}, ensure_ascii=False, sort_keys=True)
    return kb.add_comment(conn, root_id, author=author, body=BLACKBOARD_PREFIX + payload)


def latest_blackboard(conn: sqlite3.Connection, root_id: str) -> dict[str, Any]:
    """Merge structured blackboard comments on a root card. Later comments
    replace earlier values for the same key; ``_authors`` records the author
    of the winning value for traceability.

    Unparseable or foreign comments are skipped instead of raised on: humans
    comment on these cards too, and one stray comment must not blind the swarm
    to every real update around it.
    """
    merged: dict[str, Any] = {}
    authors: dict[str, str] = {}
    for comment in kb.list_comments(conn, root_id):
        body = comment.body or ""
        if not body.startswith(BLACKBOARD_PREFIX):
            continue
        try:
            payload = json.loads(body[len(BLACKBOARD_PREFIX):])
        except json.JSONDecodeError:
            continue
        key = payload.get("key")
        # Only this module writes these payloads, so a non-object JSON body is a
        # producer bug: it fails loudly on ``.get`` instead of being skipped, which
        # would hide the bug behind a silently empty blackboard.
        if not isinstance(key, str) or not key:
            continue
        merged[key] = payload.get("value")
        authors[key] = comment.author
    if authors:
        merged["_authors"] = authors
    return merged


def parse_worker_arg(raw: str) -> SwarmWorkerSpec:
    """Parse CLI ``--worker profile:title[:skill,skill]`` values.

    ``maxsplit=2`` is what makes titles containing a colon survive: everything
    after the second colon is the skill list, and that is the only field allowed
    to hold the delimiter.
    """
    parts = [p.strip() for p in raw.split(":", 2)]
    if len(parts) < 2:
        raise ValueError("worker must be profile:title or profile:title:skill,skill")
    skills = [s.strip() for s in parts[2].split(",") if s.strip()] if len(parts) == 3 and parts[2] else []
    # The body starts as a copy of the title so a bare CLI worker still produces a
    # readable card instead of an empty one.
    return SwarmWorkerSpec(profile=parts[0], title=parts[1], body=parts[1], skills=skills)
