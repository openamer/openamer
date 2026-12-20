"""Graph wiring for decomposed triage cards.

Everything in this module writes task rows from *inside* a caller's write
transaction, which is what shapes it: ``create_task``, ``link_tasks`` and
``add_comment`` each open their own transaction, so none of them may be used
here. A nested transaction would commit work the enclosing one can still roll
back, leaving a graph that was never announced. The helpers below therefore use
the underscore-level primitives and let the caller own commit and rollback.

Decomposition runs in two phases for the same reason it runs atomically:

1. ``_validate_children_graph`` is pure data validation. It runs before any
   transaction opens, so a malformed child list costs nothing and cannot leave
   a half-built graph behind.
2. ``decompose_triage_task`` then performs exactly one fan-out, and only after
   the commit asks the dispatcher to re-evaluate readiness (``recompute_ready``
   opens its own transaction and must never run under ours).

Dependency edges carry no lineage, so ``inherit_creator_origin`` copies the
origin fields -- session and notification subscriptions -- in the same
transaction that creates the row.
"""

from __future__ import annotations

import sqlite3
import time
from typing import Any, Optional


def inherit_creator_origin(
    conn: sqlite3.Connection, task_id: str, creator_task_id: Optional[str], *,
    created_at: int,
) -> None:
    """Copy durable origin inside creation's transaction, never adding dependencies.

    Two things are inherited and one is not. The session is copied so an audit
    trail can walk from a spawned card back to the conversation that asked for
    it, and notification subscriptions are copied so whoever was watching the
    creator also hears about the child. A dependency edge is deliberately NOT
    created: lineage answers "who spawned this", while dependencies answer "what
    must finish first", and conflating them would deadlock a root on the very
    children it spawned.
    """
    if not creator_task_id:
        return
    from openamer_cli.kanban_db import _inherit_notify_subs

    # COALESCE, not assignment: the creator's session is a fallback. A session
    # the row already carries came from somewhere more specific and must win.
    conn.execute(
        "UPDATE tasks SET session_id = COALESCE(session_id, "
        "(SELECT session_id FROM tasks WHERE id = ?)) WHERE id = ?",
        (creator_task_id, task_id),
    )
    _inherit_notify_subs(conn, task_id, (creator_task_id,), created_at=created_at)


def initial_task_state(
    conn: sqlite3.Connection, parents: tuple[str, ...], initial_status: str,
    triage: bool, tenant: Optional[str],
) -> tuple[str, Optional[str]]:
    """Resolve state and tenant under the creator's write transaction.

    Parents are read even when the answer is an explicitly parked card
    (``blocked``/``triage``). Parking must not skip validation: an unknown
    parent id has to fail here, inside the creator's transaction, instead of
    becoming an edge that resolves to nothing and strands the child in ``todo``
    forever.

    Parent order breaks ties in the soft tenant namespace, and an explicit
    tenant argument always beats an inherited one.
    """
    parent_rows: dict[str, sqlite3.Row] = {}
    if parents:
        placeholders = ",".join("?" * len(parents))
        parent_rows = {
            row["id"]: row
            for row in conn.execute(
                "SELECT id, status, tenant FROM tasks WHERE id IN "
                f"({placeholders})",
                parents,
            )
        }
        missing = [pid for pid in parents if pid not in parent_rows]
        if missing:
            raise ValueError(f"unknown parent task(s): {', '.join(missing)}")
        if tenant is None:
            # First parent that actually declares a tenant wins; a parent with
            # no tenant is not evidence that the child has none.
            tenant = next(
                (parent_rows[pid]["tenant"] for pid in parents if parent_rows[pid]["tenant"]),
                None,
            )
    if initial_status == "blocked":
        return "blocked", tenant
    if triage:
        return "triage", tenant
    # No parents means nothing gates this card, so the loop below is empty and
    # the card is immediately dispatchable.
    if any(row["status"] != "done" for row in parent_rows.values()):
        return "todo", tenant
    return "ready", tenant


def _sibling_edges(children: list) -> list[tuple[int, int]]:
    """Return the ``(parent_index, child_index)`` edges in declaration order.

    Duplicates are preserved on purpose. The same edge written twice still means
    one link, and the validation pass and the wiring pass must see the identical
    multiset -- de-duplicating here would make the indegree count disagree with
    the edges actually written.

    Call only after ``_assert_child_shape``: this reads ``.get`` on every entry.
    """
    return [
        (parent_index, child_index)
        for child_index, child in enumerate(children)
        for parent_index in (child.get("parents") or [])
    ]


def _assert_child_shape(children: list) -> None:
    """Reject child entries that are not well-formed index declarations.

    Pure data check with no database access, so it can run before the fan-out
    transaction opens. Indices are validated against ``len(children)`` rather
    than against existing rows: the whole list is the contract, and a reference
    past its end is a caller bug no retry can fix.
    """
    total = len(children)
    for index, child in enumerate(children):
        if not isinstance(child, dict):
            raise ValueError(f"child[{index}] is not a dict")
        title = child.get("title")
        if not isinstance(title, str) or not title.strip():
            raise ValueError(f"child[{index}].title is required")
        parent_indices = child.get("parents") or []
        if not isinstance(parent_indices, list):
            raise ValueError(f"child[{index}].parents must be a list")
        for parent_index in parent_indices:
            if not isinstance(parent_index, int) or parent_index < 0 or parent_index >= total:
                raise ValueError(
                    f"child[{index}].parents[{parent_index}] is not a valid index into children"
                )
            if parent_index == index:
                raise ValueError(f"child[{index}] cannot list itself as a parent")


def _assert_acyclic(children: list, edges: list[tuple[int, int]]) -> None:
    """Reject a cyclic sibling graph via Kahn's algorithm.

    A cycle has no valid execution order, so every card in it waits on a sibling
    that waits back -- the branch sits in ``todo`` forever and the swarm silently
    stops advancing instead of failing. Fan-out time is the only moment the whole
    graph is visible at once, so it is the only place this can be caught.
    """
    in_degree = [0] * len(children)
    dependents: list[list[int]] = [[] for _ in children]
    for parent_index, child_index in edges:
        dependents[parent_index].append(child_index)
        in_degree[child_index] += 1
    queue = [index for index, degree in enumerate(in_degree) if degree == 0]
    resolved = 0
    while queue:
        resolved += 1
        for child_index in dependents[queue.pop()]:
            in_degree[child_index] -= 1
            if in_degree[child_index] == 0:
                queue.append(child_index)
    if resolved != len(children):
        raise ValueError("cyclic dependency detected in decomposed children list")


def _validate_children_graph(children: list) -> None:
    """Shape check first, then cycle check; both must precede any write.

    Order matters for the error a caller sees: a bad index should be reported as
    a bad index, not as a mysterious cycle, so shape is settled before topology
    is walked.
    """
    _assert_child_shape(children)
    _assert_acyclic(children, _sibling_edges(children))


def _already_decomposed(conn: sqlite3.Connection, task_id: str) -> bool:
    """Whether this card was ever fanned out.

    The ``decomposed`` event is the token, not the dependency edges. A user can
    unlink children or push the card back to ``triage``, and the edges would then
    no longer prove the fan-out happened -- a second fan-out would stack a fresh
    graph on top of the old one.
    """
    return (
        conn.execute(
            "SELECT 1 FROM task_events WHERE task_id = ? AND kind = 'decomposed' LIMIT 1",
            (task_id,),
        ).fetchone()
        is not None
    )


def _move_root_off_triage(
    conn: sqlite3.Connection, task_id: str, root_assignee: Optional[str],
) -> None:
    """Park the root in ``todo`` and, when asked, hand it to the orchestrator.

    The assignee is only overwritten when the caller supplied one: an
    unassigned root keeps whatever it already had, which is how a card stays
    with the human who triaged it.
    """
    assignments = ["status = 'todo'"]
    params: list[Any] = []
    if root_assignee is not None:
        assignments.append("assignee = ?")
        params.append(root_assignee)
    params.append(task_id)
    conn.execute(
        f"UPDATE tasks SET {', '.join(assignments)} WHERE id = ?", tuple(params)
    )


def decompose_triage_task(
    conn: sqlite3.Connection, task_id: str, *, root_assignee: Optional[str], children: list[dict],
    author: Optional[str] = None, auto_promote: bool = True,
) -> Optional[list[str]]:
    """Fan a triage task out into children and move the root to ``todo``; the root
    waits on every child and wakes (``ready``) when all are done.

    ``children``: dicts of ``title`` (required), ``body``, ``assignee``,
    ``parents`` (indices into this list), optional workspace overrides.
    Returns child ids in input order, or None when the root is missing / not
    in triage, or has already decomposed. Atomic: malformed entries abort fan-out.

    ``None`` means "nothing to do", never "something broke" -- the three
    conditions above are ordinary states in a retried or replayed call.
    ``auto_promote=False`` leaves the new children in ``todo`` so a human can
    read the plan before anything dispatches.
    """
    from openamer_cli.kanban_db import (
        _append_event, _canonical_assignee, _insert_comment, _link,
        recompute_ready, write_txn,
    )

    if not children:
        return None
    if root_assignee is not None:
        root_assignee = _canonical_assignee(root_assignee)
    _validate_children_graph(children)

    edges = _sibling_edges(children)
    now = int(time.time())
    # ONE txn so the fan-out is atomic: the root is only ever visible after its
    # whole graph exists. Self-transacting helpers (create_task, link_tasks,
    # add_comment) are unusable in here for exactly that reason.
    with write_txn(conn):
        root_row = conn.execute(
            "SELECT id, status, tenant, workspace_kind, workspace_path "
            "FROM tasks WHERE id = ?", (task_id,),
        ).fetchone()
        if root_row is None or root_row["status"] != "triage":
            return None
        if _already_decomposed(conn, task_id):
            return None
        child_ids = [
            _insert_decomposed_child(conn, task_id, root_row, child, author, now)
            for child in children
        ]
        # Sibling edges within the decomposed graph, wired only once every child
        # row exists so both endpoints of each edge are real.
        for parent_index, child_index in edges:
            parent_id, child_id = child_ids[parent_index], child_ids[child_index]
            _link(conn, parent_id, child_id)
            _append_event(conn, child_id, "linked", {"parent": parent_id, "child": child_id})
        # Root waits for the whole graph: link it under EVERY child. Simpler than
        # computing leaves, and cycle-free because the root is only ever the
        # child end of these edges.
        for cid in child_ids:
            _link(conn, cid, task_id)
        _move_root_off_triage(conn, task_id, root_assignee)
        if author and author.strip():
            _insert_comment(
                conn, task_id, author.strip(),
                f"Decomposed into {', '.join(child_ids)}"
                ". Root will wake when all children complete.",
                now,
            )
        _append_event(
            conn, task_id, "decomposed", {"child_ids": child_ids, "root_assignee": root_assignee},
        )
    # Outside the txn: recompute_ready opens its own IMMEDIATE txn, so running it
    # under the fan-out would nest two writers.
    if auto_promote:
        recompute_ready(conn)
    return child_ids


def _resolve_child_workspace(
    root_row: sqlite3.Row, child: dict,
) -> tuple[str, Optional[str]]:
    """Pick a decomposed child's workspace kind and path.

    Three constraints produce the ladder below, in priority order:

    - An explicit per-child path always wins; the caller said so.
    - A worktree path is NEVER inherited. Sibling children dispatch
      concurrently, and one shared checkout would put them all on the first
      sibling's branch with no lock between them. Leaving the path unset makes
      dispatch materialize a fresh ``<repo>/.worktrees/<child-id>`` per child
      from the board anchor, which is the only way parallel siblings get
      separate trees.
    - A path is inherited as-is only when the kinds match. A ``dir`` child must
      not be pointed at the root's worktree, and vice versa.
    """
    root_kind = root_row["workspace_kind"] or "scratch"
    kind = child.get("workspace_kind") or root_kind
    explicit_path = child.get("workspace_path")
    if explicit_path:
        return kind, explicit_path
    if kind == "worktree":
        return kind, None
    if kind == root_kind:
        return kind, root_row["workspace_path"]
    return kind, None


def _insert_decomposed_child(
    conn: sqlite3.Connection, root_id: str, root_row: sqlite3.Row, child: dict,
    author: Optional[str], now: int,
) -> str:
    """Insert one decomposed child as ``todo`` and return its new id.

    The child is inserted before any edge is written, and the caller wires the
    edges immediately after. That ordering is what keeps the dispatcher from
    ever seeing a ``todo`` card whose parent edges are still missing.
    """
    from openamer_cli.kanban_db import (
        _append_event, _canonical_assignee, _new_task_id,
    )

    workspace_kind, workspace_path = _resolve_child_workspace(root_row, child)
    new_id = _new_task_id()
    body = child.get("body")
    conn.execute(
        "INSERT INTO tasks "
        "(id, title, body, assignee, status, workspace_kind, "
        " workspace_path, tenant, created_at, created_by) "
        "VALUES (?, ?, ?, ?, 'todo', ?, ?, ?, ?, ?)",
        (
            new_id, child["title"].strip(), body if isinstance(body, str) else None,
            _canonical_assignee(child.get("assignee")), workspace_kind, workspace_path,
            root_row["tenant"], now, (author or "decomposer"),
        ),
    )
    _append_event(
        conn, new_id, "created", {"by": author or "decomposer", "from_decompose_of": root_id},
    )
    inherit_creator_origin(conn, new_id, root_id, created_at=now)
    return new_id
