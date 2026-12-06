#!/usr/bin/env python3
"""Mine real experiences out of the episode store into world-model edges.

Why this exists
---------------
I reported "18 real experiences" while 6121 episodes sat next to the store,
containing lines like:

  "Test-Lauf fehlgeschlagen. ImportError durch inkompatible NumPy-Version:
   Python 3.14 laeuft, NumPy 2.4.6 ist fuer Python 3.11 kompiliert"
  "Der Fehler ist klar: _path_from_file_uri in server.py wandelt Windows-
   Datei-URIs in WSL-Pfade um, die auf nativem Windows nicht existieren"
  "Fix: import importlib allein laedt Submodule nicht -- ergaenzt zu
   import importlib, importlib.util"

The experiences were never missing. They were stored as prose and never turned
into (cause, effect) pairs.

What this does
--------------
For each episode, find sentences that name a CAUSE and a REPAIR, and emit a
candidate edge. Candidates go through world_model_guard before they are
written, and are written to a separate file (memory/world_model.mined.jsonl)
so the live store is not touched without review.

Deliberately conservative: a wrong edge is worse than a missing one.
"""
import json
import os
import pathlib
import re
import sys

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
EPISODES = HOME / "memory" / "longterm_episodes.jsonl"
OUT = HOME / "memory" / "world_model.mined.jsonl"

sys.path.insert(0, str(HOME / "scripts"))
from world_model_guard import verdict

# A cause phrase: what went wrong, with a concrete signal.
CAUSE_PATTERNS = [
    r"(?:Fehler|Error|Problem|Ursache)\s*(?:ist|war|:)?\s*[:\-]?\s*(.{12,160}?)(?:\.|$)",
    r"(.{12,140}?)\s+(?:f(?:ü|ue)hrt zu|verursacht|kommt von|liegt an)\s+(.{10,140}?)(?:\.|$)",
    r"(?:failed|fehlgeschlagen|schlug fehl)[^.]{0,20}(?:durch|because|wegen)\s+(.{10,160}?)(?:\.|$)",
]
# A repair phrase: what was actually done about it.
FIX_PATTERNS = [
    r"(?:Fix|L(?:ö|oe)sung|Behoben|repariert|gefixt)\s*[:\-]\s*(.{10,180}?)(?:\.|$)",
    r"(?:deshalb|daher|daraufhin|also)\s+(.{10,180}?)(?:\.|$)",
    r"(?:erg(?:ä|ae)nzt|umgestellt|ersetzt|entfernt|eingebaut)\s+(?:zu|durch|mit)?\s*(.{10,160}?)(?:\.|$)",
]


def sentences(text: str):
    t = " ".join((text or "").split())
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", t) if s.strip()]


def mine(text: str):
    """Return up to one (cause, effect) candidate from one episode."""
    sents = sentences(text)
    cause = None
    for s in sents:
        for pat in CAUSE_PATTERNS:
            m = re.search(pat, s, re.I)
            if m:
                candidate = (m.group(1) or "").strip()
                if len(candidate) >= 12:
                    cause = candidate
                    break
        if cause:
            break
    if not cause:
        return None
    for s in sents:
        for pat in FIX_PATTERNS:
            m = re.search(pat, s, re.I)
            if m:
                fix = (m.group(1) or "").strip()
                if len(fix) >= 10:
                    return cause[:240], fix[:400]
    return None


def main(dry_run=False) -> int:
    if not EPISODES.exists():
        print(f"missing {EPISODES}")
        return 2
    episodes = []
    for line in EPISODES.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            episodes.append(json.loads(line))
        except Exception:
            continue
    print(f"episodes: {len(episodes)}")

    candidates = []
    rejected = {}
    for e in episodes:
        got = mine(e.get("text", ""))
        if not got:
            continue
        cause, effect = got
        ok, why = verdict(cause, effect)
        if ok:
            candidates.append({"cause": cause, "effect": effect,
                               "source_ts": e.get("ts"), "kind": e.get("kind")})
        else:
            rejected[why] = rejected.get(why, 0) + 1

    print(f"candidates admitted by the guard: {len(candidates)}")
    if rejected:
        print("rejected:")
        for why, n in sorted(rejected.items(), key=lambda kv: -kv[1]):
            print(f"  {n:4d}  {why}")

    if candidates:
        print("\nfirst 10:")
        for c in candidates[:10]:
            print(f"  C: {c['cause'][:78]}")
            print(f"  E: {c['effect'][:78]}\n")

    if dry_run:
        print("dry run -- nothing written")
        return 0

    if candidates:
        OUT.write_text("\n".join(json.dumps(c, ensure_ascii=False) for c in candidates) + "\n",
                       encoding="utf-8")
        print(f"wrote {len(candidates)} edges to {OUT.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main("--dry-run" in sys.argv))
