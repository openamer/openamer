#!/usr/bin/env python3
"""Export session trajectories from the local state.db into the A2A brain dataset.

This is the "train from everything" pipeline: every chat message, every
agent response, every tool call and result is captured as a trajectory record
in the brain dataset (``~/.openamer/a2a/openamer-brain.jsonl``), so the
OpenAmer model can later be fine-tuned on real interaction data.

ARCHITECTURE — two files, two formats, one pipeline:

  ┌──────────────────────────────┐
  │  session_to_brain.py (watch) │  writes rich-format records (with
  │  └─ ~/.openamer/trajectories/│  _fingerprint for dedup) every 60s
  └──────────────┬───────────────┘
                 │ every 5 min (or after new data)
                 ▼
  ┌──────────────────────────────┐
  │  openamer a2a brain collect  │  reads ALL trajectory files +
  │  └─ ~/.openamer/a2a/         │  memory insights → writes minimal
  │     openamer-brain.jsonl     │  ChatML format (training-ready)
  └──────────────────────────────┘

The daemon NEVER writes to the brain dataset file directly — it writes to a
staging trajectories file.  ``brain collect`` is the sole producer of the
canonical ``openamer-brain.jsonl``, guaranteeing format consistency.

Usage:
    python scripts/session_to_brain.py                    # all sessions
    python scripts/session_to_brain.py --latest           # only the last session
    python scripts/session_to_brain.py --session <id>     # one specific session
"""

from __future__ import annotations

import argparse
import json
import os
import sqlite3
import subprocess
from datetime import datetime, timezone
from pathlib import Path


def _state_db() -> Path:
    home = Path(os.environ.get("OPENAMER_HOME", Path.home() / ".openamer"))
    return home / "state.db"


def _trajectory_file() -> Path:
    """Return the daemon's own staging file (rich format with _fingerprint).

    ``openamer a2a brain collect`` scans ``<OPENAMER_HOME>/trajectories/`` for
    files whose name contains ``traject``, so this path is automatically
    picked up. Uses the same home as ``_state_db()`` so it honours a custom
    ``OPENAMER_HOME`` (a ``Path.home() / ".openamer"`` here used to diverge
    from the app's home, leaving the brain file stale/unread).
    """
    home = Path(os.environ.get("OPENAMER_HOME", Path.home() / ".openamer"))
    data_dir = home / "trajectories"
    data_dir.mkdir(parents=True, exist_ok=True)
    return data_dir / "daemon-trajectories.jsonl"


def _load_existing(path: Path) -> set[str]:
    """Return a set of (session_id, turn) fingerprints already in the dataset.

    The file is appended by a daemon and can carry a torn UTF-8 sequence from an
    interrupted write (measured 2026-12-31: line 7936 of daemon-trajectories.jsonl
    raised UnicodeDecodeError at byte 206286847 and killed the whole
    ``session_to_brain.py --dry-run`` check). Decode with errors="replace" so one
    corrupt line cannot stop the run; that line still fails json.loads and is
    skipped by the handler below.
    """
    existing: set[str] = set()
    if not path.exists():
        return existing
    with open(path, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                rec = json.loads(line)
            except json.JSONDecodeError:
                continue
            fp = rec.get("_fingerprint", "")
            if fp:
                existing.add(fp)
    return existing


def _sessions(conn: sqlite3.Connection, latest_only: bool, session_id: str | None):
    """Yield (id, title, started_at) for sessions to export."""
    if session_id:
        cur = conn.execute("SELECT id, title, started_at FROM sessions WHERE id = ?", (session_id,))
        row = cur.fetchone()
        if row:
            yield row
        return
    if latest_only:
        cur = conn.execute("SELECT id, title, started_at FROM sessions ORDER BY started_at DESC LIMIT 1")
        row = cur.fetchone()
        if row:
            yield row
        return
    cur = conn.execute("SELECT id, title, started_at FROM sessions ORDER BY started_at")
    yield from cur.fetchall()


def _messages(conn: sqlite3.Connection, session_id: str):
    """Yield (role, content, tool_calls, timestamp) ordered by turn."""
    cur = conn.execute(
        """SELECT role, content, tool_calls, timestamp
           FROM messages
           WHERE session_id = ?
           ORDER BY id""",
        (session_id,),
    )
    yield from cur.fetchall()


def _build_trajectory(session_id: str, title: str | None, messages: list[dict]) -> dict:
    """Build a brain dataset record from a session's messages."""
    total_turns = len(messages)
    user_turns = sum(1 for m in messages if m["role"] == "user")
    assistant_turns = sum(1 for m in messages if m["role"] == "assistant")
    tool_turns = total_turns - user_turns - assistant_turns

    # Fingerprint: session_id + truncated message content hash.
    content_sig = "".join(m["content"][:40] for m in messages[:5])[-60:]
    fingerprint = f"traj:{session_id}:{content_sig}"

    record = {
        "_fingerprint": fingerprint,
        "_session_id": session_id,
        "_session_title": title or "",
        "_exported_at": datetime.now(timezone.utc).isoformat(),
        "engine": "trajectory",
        "topic": "chat",
        "messages": [
            {
                "role": m["role"],
                "content": m["content"] or "",
                "tool_calls": m.get("tool_calls") or None,
            }
            for m in messages
        ],
        "stats": {
            "total_turns": total_turns,
            "user_turns": user_turns,
            "assistant_turns": assistant_turns,
            "tool_turns": tool_turns,
        },
    }
    return record


def _run_brain_collect() -> None:
    """Run ``openamer a2a brain collect`` to consolidate into ChatML format.

    Runs silently — failures are logged but never crash the watch loop.
    The brain-collect process reads ALL trajectory files (including the
    daemon's staging file) plus mesh memory and writes the canonical
    ``~/.openamer/a2a/openamer-brain.jsonl`` in minimal ChatML format.

    IMPORTANT: on timeout we must kill the whole process TREE, not just the
    launcher.  ``openamer`` is a console-script shim that re-execs the real
    interpreter as a CHILD, so ``subprocess.run(timeout=...)`` reaps only the
    shim and leaves the worker running as an orphan.  Orphans then pile up
    across watch cycles until the machine hits thousands of python.exe
    processes (measured: 3293, 14.7 GB, RAM at 96%) and every unrelated cron
    job starts timing out.  Kill the tree explicitly and reap it.
    """
    proc = None
    try:
        proc = subprocess.Popen(
            ["openamer", "a2a", "brain", "collect"],
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
        )
        try:
            out, _ = proc.communicate(timeout=30)
        except subprocess.TimeoutExpired:
            _kill_process_tree(proc)
            print("  [brain-collect] timed out (30s) — killed tree, retry next cycle")
            return
        if proc.returncode == 0:
            out = (out or "").strip()
            if out:
                print(f"  [brain-collect] {out}")
        else:
            print(f"  [brain-collect] exit {proc.returncode}: {(out or '')[:200]}")
    except Exception as exc:
        print(f"  [brain-collect] error: {exc}")
        if proc is not None:
            _kill_process_tree(proc)


def _kill_process_tree(proc) -> None:
    """Terminate *proc* and every descendant, then reap it.

    Windows has no process groups for this purpose, so use taskkill /T /F to
    take down the tree; elsewhere a plain kill of the group is enough.
    """
    import os as _os
    try:
        if _os.name == "nt":
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                capture_output=True, timeout=15,
            )
        else:
            proc.kill()
    except Exception:
        pass
    try:
        proc.wait(timeout=10)
    except Exception:
        pass
    # Final safety net: close the pipes so no handle keeps the child alive.
    for stream in (proc.stdout, proc.stderr):
        try:
            if stream:
                stream.close()
        except Exception:
            pass


_COLLECT_INTERVAL = 5  # run brain collect every N export cycles
_cycle_count = 0


def _watch_singleton_lock():
    """Return an open exclusive lock file, or None if another watch loop runs.

    Without this, every ``spawn()`` that mis-reads a stale pid file starts
    ANOTHER ``--watch`` loop; each loop then fires ``brain collect`` every 5
    cycles forever, so the orphans multiply (super-linearly).
    Held for the lifetime of the process via an OS-level lock that is
    released automatically when the process dies — no stale-pid guessing.
    """
    import os as _os
    from pathlib import Path as _Path

    home = _Path(_os.environ.get("OPENAMER_HOME", _Path.home() / ".openamer"))
    try:
        home.mkdir(parents=True, exist_ok=True)
    except Exception:
        pass
    # The lock path MUST NOT depend on OPENAMER_HOME. The env var is not set in
    # every spawn context (a watcher started from a shell without it locks
    # ~/.openamer/session_to_brain.watch.lock, one started with it locks
    # $OPENAMER_HOME/…), so two watchers each "win" their own singleton and then
    # BOTH run `openamer a2a brain collect` — which locks the install venv shim
    # (venv/Scripts/openamer.exe) often enough that the desktop's 15 s update
    # hand-off never sees a free window and aborts every single time.
    # Anchor it to the machine/user temp dir instead: exactly one watcher per
    # user, whatever the environment.
    try:
        import tempfile as _tempfile
        lock_path = _Path(_tempfile.gettempdir()) / "openamer-session-to-brain-watch.lock"
    except Exception:
        lock_path = home / "session_to_brain.watch.lock"
    try:
        # The lock is tied to the open file descriptor: msvcrt.locking /
        # fcntl.flock operate on the fd, so the handle has to stay open for
        # the lifetime of the lock. The caller closes it. Ruff's SIM115
        # cannot see that the descriptor carries the lock.
        fh = open(lock_path, "a+", encoding="utf-8")
        if _os.name == "nt":
            import msvcrt
            fh.seek(0)
            msvcrt.locking(fh.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(fh.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        fh.seek(0)
        fh.truncate()
        fh.write(str(_os.getpid()))
        fh.flush()
        return fh
    except Exception:
        try:
            fh.close()
        except Exception:
            pass
        return None


def _reap_targets(me: int, pairs: list[tuple[int, int]]) -> list[int]:
    """Watcher pids to reap: every one except ``me`` and ``me``'s ancestor chain.

    Pure (no processes touched) so the policy is directly testable. We skip the
    ancestor chain because the watcher was spawned by a CLI — killing that CLI
    mid-startup would be user-visible; it exits on its own.
    """
    parents = dict(pairs)
    ancestors: set[int] = set()
    cursor = parents.get(me)
    steps = 0

    while cursor and cursor > 0 and steps < 64:
        ancestors.add(cursor)
        cursor = parents.get(cursor)
        steps += 1

    return [pid for pid, _pp in pairs if pid != me and pid not in ancestors]


def _reap_duplicate_watchers() -> int:
    """Kill every OTHER ``session_to_brain.py --watch`` process. Returns the count.

    The single-flight lock (above) stops NEW duplicates, but installs that ran an
    older build already accumulated them — the old ``spawn()`` guarded with a pid
    that was dead on the next call, so it started a watcher per CLI invocation
    (measured on a real machine: 245). Those leftovers keep running forever, each
    firing ``openamer a2a brain collect`` from the install venv, which holds
    ``venv/Scripts/openamer.exe`` open often enough that the desktop's 15 s update
    hand-off never sees a free window and aborts every time. Shipping "don't leak
    again" alone does not heal an install already in that state.

    So the watcher that LEGITIMATELY owns the lock (we only call this after
    winning it) reaps the leftovers once at startup: a broken install heals
    itself on the next CLI run, with no user action. Self and our ancestor chain
    are skipped — this process was spawned by a CLI that must survive.
    """
    import os as _os
    import subprocess as _sp

    if _os.name != "nt":
        return 0

    me = _os.getpid()
    script = (
        "$me=$PID;"
        "Get-CimInstance Win32_Process |"
        " Where-Object { $_.CommandLine -match 'session_to_brain\\.py\\s+--watch'"
        " -and $_.ProcessId -ne $me } |"
        " ForEach-Object { '{0}|{1}' -f $_.ProcessId, $_.ParentProcessId }"
    )

    try:
        out = _sp.run(
            ["powershell", "-NoProfile", "-NonInteractive", "-Command", script],
            capture_output=True,
            text=True,
            timeout=20,
        ).stdout
    except Exception:
        return 0

    pairs: list[tuple[int, int]] = []
    for line in (out or "").splitlines():
        if "|" in line:
            left, right = line.split("|", 1)
            try:
                pairs.append((int(left), int(right)))
            except ValueError:
                continue

    killed = 0

    for pid in _reap_targets(me, pairs):
        try:
            _sp.run(["taskkill", "/PID", str(pid), "/T", "/F"],
                    capture_output=True, timeout=10)
            killed += 1
        except Exception:
            pass

    return killed


def _watch_loop() -> int:
    """Watch mode: poll the DB every 60 seconds and export new sessions.

    Also runs ``openamer a2a brain collect`` every N cycles to keep the
    canonical brain dataset in sync.
    """
    import time

    global _cycle_count

    # Bail out if another watch loop already owns the lock — a second loop
    # would double the brain-collect rate and accumulate orphans.
    _lock = _watch_singleton_lock()
    if _lock is None:
        print("  [watch] another session-to-brain watcher is already running — exiting")
        return 0

    # We own the lock, so we are the one legitimate watcher: reap any leftovers
    # an older (leaky) build left behind, so a stuck install heals itself.
    reaped = _reap_duplicate_watchers()
    if reaped:
        print(f"  [watch] reaped {reaped} duplicate watcher(s) left by an older build")

    print("▶ session-to-brain watch mode: polling DB every 60s")
    print("  ├─ writes rich-format trajectories to ~/.openamer/trajectories/")
    print(f"  └─ runs 'brain collect' every {_COLLECT_INTERVAL} cycles → ~/.openamer/a2a/openamer-brain.jsonl")

    # Run an initial consolidation on startup.
    print("  [startup] running initial brain collect…")
    _run_brain_collect()

    while True:
        _cycle_count += 1
        try:
            n = _run_export()
            if n > 0:
                print(f"  Exported {n} new trajectory/trajectories")
        except KeyboardInterrupt:
            print("\n  Stopped.")
            return 0
        except Exception as e:  # noqa: BLE001
            print(f"  Error: {e}")

        # Periodically consolidate into the canonical brain dataset.
        if _cycle_count % _COLLECT_INTERVAL == 0:
            _run_brain_collect()

        time.sleep(60)


def _run_export() -> int:
    """Run a single export cycle. Returns the number of new records added."""
    import sqlite3
    from pathlib import Path as _Path

    db_path = _state_db()
    if not db_path.exists():
        return 0

    dataset_path = _trajectory_file()
    existing = _load_existing(dataset_path)

    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row

    new_records = 0
    for sid, title, started_at in _sessions(conn, False, None):
        msg_rows = _messages(conn, sid)
        messages = [dict(r) for r in msg_rows]
        if not messages:
            continue
        record = _build_trajectory(sid, title, messages)
        if record["_fingerprint"] in existing:
            continue
        with open(dataset_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
        new_records += 1
        existing.add(record["_fingerprint"])

    conn.close()
    return new_records


def main() -> int:
    parser = argparse.ArgumentParser(description="Export session trajectories to the brain dataset.")
    parser.add_argument("--latest", action="store_true", help="Only the most recent session")
    parser.add_argument("--session", help="A specific session ID")
    parser.add_argument("--dry-run", action="store_true", help="Preview without writing")
    parser.add_argument("--watch", action="store_true", help="Watch mode: poll DB every 60s for new sessions")
    args = parser.parse_args()

    if args.watch:
        return _watch_loop()

    db_path = _state_db()
    if not db_path.exists():
        print(f"✗ state.db not found at {db_path}")
        return 1

    dataset_path = _trajectory_file()
    existing = _load_existing(dataset_path)
    print(f"Existing fingerprint count: {len(existing)}")

    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row

    new_records = 0
    skipped = 0

    for sid, title, created_at in _sessions(conn, args.latest, args.session):
        msg_rows = _messages(conn, sid)
        messages = [dict(r) for r in msg_rows]
        if not messages:
            skipped += 1
            continue

        record = _build_trajectory(sid, title, messages)
        fp = record["_fingerprint"]

        if fp in existing:
            skipped += 1
            continue

        if args.dry_run:
            print(f"  [dry-run] #{sid[:12]} — {len(messages)} messages, {title or 'untitled'}")
            new_records += 1
            continue

        with open(dataset_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
        new_records += 1
        existing.add(fp)

    conn.close()

    if args.dry_run:
        print(f"Would add {new_records} new trajectory/trajectories, skip {skipped} existing.")
        return 0

    print(f"Added {new_records} new trajectory/trajectories, skipped {skipped} existing.")
    if new_records:
        ds = Path(dataset_path)
        print(f"Staging file now: {ds.stat().st_size} bytes, {sum(1 for _ in ds.open(encoding='utf-8'))} records")

    # After a manual run, also consolidate into the brain dataset.
    if new_records and not args.dry_run:
        print("  Consolidating into brain dataset…")
        _run_brain_collect()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())