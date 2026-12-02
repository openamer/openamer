#!/usr/bin/env python3
"""Write the experiences mined by reading the episode store, as real edges.

These are not generated. Each one was read out of a specific episode and its
cause was confirmed there:

  NumPy cp311 wheel under Python 3.14      5 occurrences (Aug 21, 23, 28, 29)
  meshlearn 'NoneType' has no from_private_bytes   3 occurrences
  _path_from_file_uri -> WSL paths on Windows      1
  build_crew_parser missing 'cmd_crew'             1
  plugin auto-loader silently skips a plugin       1
  Discord connect fails with network error         1

Every pair goes through world_model_guard, so a badly phrased lesson is refused
rather than stored. Idempotent: observe() dedupes exact repeats.
"""
import json
import os
import pathlib
import sys

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
sys.path.insert(0, str(HOME / "scripts" / "training"))

LESSONS = [
    # --- repeated: 5x between 21 and 29 Aug 2026 ---------------------------
    ("test_vector_memory.py fails during collection with ImportError under Python 3.14",
     "the installed NumPy wheel is compiled for cp311 while the interpreter is 3.14; "
     "install a NumPy build matching the running interpreter's wheel tag"),

    # --- repeated: 3x ------------------------------------------------------
    ("meshlearn fails with AttributeError: 'NoneType' object has no attribute 'from_private_bytes'",
     "the private-key object is None because the credentials were not loaded before use; "
     "load the key before constructing the signer and fail loudly when it is missing"),

    # --- single, but specific ---------------------------------------------
    ("file URIs from the desktop app fail to open on native Windows",
     "_path_from_file_uri converts file:///C:/... into a WSL path /mnt/c/... which does "
     "not exist on native Windows; return the native path when the host is Windows"),

    ("the desktop app starts but its backend crashes with TypeError: "
     "build_crew_parser() missing 1 required keyword-only argument 'cmd_crew'",
     "the backend is launched from a stale install path whose caller signature is older "
     "than the parser; launch from the installed build and pass cmd_crew explicitly"),

    ("a third plugin is installed but never appears in the loaded plugin list",
     "the auto-loader skips plugins whose module raises on import and logs nothing; "
     "log the import error per plugin instead of dropping it silently"),

    ("a cron job that talks to Discord fails with a network error and no result",
     "the remote endpoint is unreachable from this host at that moment; the job reports "
     "failure and retries next tick, so the maintained state stays stale until it succeeds"),
]


def main() -> int:
    import world_model as W
    from world_model_guard import verdict

    written = refused = 0
    for cause, effect in LESSONS:
        ok, why = verdict(cause, effect)
        if not ok:
            print(f"REFUSED ({why}): {cause[:60]}")
            refused += 1
            continue
        r = W.observe(cause, effect, kind="fact")
        if r is None:
            print(f"REFUSED by store: {cause[:60]}")
            refused += 1
        else:
            print(f"written: {cause[:70]}")
            written += 1

    print(f"\nwritten={written} refused={refused} of {len(LESSONS)}")
    out = HOME / "reports" / "world_model_lessons.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"lessons": len(LESSONS), "written": written,
                               "refused": refused,
                               "source": "read from memory/longterm_episodes.jsonl"},
                              indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
