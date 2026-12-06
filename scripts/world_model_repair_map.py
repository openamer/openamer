#!/usr/bin/env python3
"""Map failure KINDS to the skill that actually repairs them.

The defect this fixes
---------------------
world_model.jsonl stores 926 edges, of which 601 carry the same effect string
("needs investigation and root-cause fix"). The target variable is constant, so
the graph can predict nothing. The causes, however, ARE informative (timeout,
test_fail, import, auth, ...) -- the knowledge about what to do next exists, it
just lives in the skill library instead of the world model.

This script joins the two: kind -> candidate repair skills, scored by how well
the skill's own name/description matches the kind. Output is a proposal, not a
replacement: every mapping carries the skill it points at and the score, so a
wrong join is visible instead of silent.
"""
import collections
import json
import os
import pathlib
import re

HOME = pathlib.Path(os.environ.get("OPENAMER_HOME")
                    or pathlib.Path(__file__).resolve().parents[1])
SKILLS = HOME / "skills"

# What a repair looks like per kind: words that should appear in the skill that
# fixes it. Kept small and specific -- a broad pattern joins everything to
# everything and looks like success.
REPAIR_HINTS = {
    "timeout":     ["timeout", "hang", "stall", "watchdog", "deadline"],
    "test_fail":   ["test", "drift", "flake", "pytest", "verdict"],
    "script":      ["cron", "script", "watchdog", "job"],
    "import":      ["import", "drift", "module", "symbol", "port"],
    "auth":        ["auth", "token", "credential", "github"],
    "network":     ["network", "lan", "bridge", "connection", "port"],
    "memory":      ["memory", "store", "archive", "retention"],
    "model":       ["model", "provider", "fallback", "chain"],
    "syntax":      ["edit", "encoding", "crlf", "file"],
    "git":         ["git", "branch", "merge", "worktree"],
    "config":      ["config", "env", "path", "home"],
    "build":       ["build", "electron", "installer", "windows"],
    "permission":  ["permission", "elevation", "admin", "sandbox"],
    "disk":        ["disk", "space", "reclaim", "cleanup"],
    "rsi":         ["rsi", "cycle", "improve", "self"],
    "unclassified": ["error", "failure", "repair", "diagnose"],
}


def load_skills():
    out = []
    for p in SKILLS.rglob("SKILL.md"):
        try:
            head = p.read_text(encoding="utf-8", errors="replace")[:600]
        except Exception:
            continue
        m = re.search(r"^name:\s*(.+)$", head, re.M)
        d = re.search(r"^description:\s*(.+)$", head, re.M)
        name = (m.group(1) if m else p.parent.name).strip().strip("'\"")
        desc = (d.group(1) if d else "").strip().strip("'\"")
        out.append({"name": name, "desc": desc, "path": str(p.relative_to(HOME))})
    return out


def score(skill, hints):
    text = (skill["name"] + " " + skill["desc"]).lower()
    hits = [h for h in hints if h in text]
    # a skill whose NAME names the hint is worth more than a mention in prose
    name_hits = [h for h in hits if h in skill["name"].lower()]
    return len(hits) + 2 * len(name_hits), hits


def main() -> int:
    kinds_report = HOME / "reports" / "world_model_kinds.json"
    if not kinds_report.exists():
        print("run world_model_kinds.py first")
        return 2
    kinds = json.loads(kinds_report.read_text(encoding="utf-8"))["kinds"]

    skills = load_skills()
    print(f"skills scanned: {len(skills)}")

    mapping = {}
    covered = 0
    for kind, count in sorted(kinds.items(), key=lambda kv: -kv[1]):
        hints = REPAIR_HINTS.get(kind, [])
        scored = []
        for s in skills:
            sc, hits = score(s, hints)
            if sc > 0:
                scored.append((sc, s["name"], hits))
        scored.sort(reverse=True)
        if scored:
            covered += count
        mapping[kind] = {
            "edges": count,
            "candidates": [{"skill": n, "score": sc, "matched": h} for sc, n, h in scored[:3]],
        }

    total = sum(kinds.values())
    print(f"\n{'kind':14} {'edges':>6}  best candidate")
    for kind, info in mapping.items():
        best = info["candidates"][0]["skill"] if info["candidates"] else "-- none --"
        print(f"{kind:14} {info['edges']:>6}  {best}")

    print(f"\nedges with a candidate repair skill: {covered}/{total} ({covered/total*100:.1f}%)")
    empty = [k for k, v in mapping.items() if not v["candidates"]]
    print(f"kinds without any candidate: {empty or 'none'}")

    out = HOME / "reports" / "world_model_repair_map.json"
    out.write_text(json.dumps({
        "skills_scanned": len(skills),
        "mapping": mapping,
        "coverage": round(covered / total, 3),
        "note": "candidates are scored proposals; a low score means the join is weak",
    }, indent=1), encoding="utf-8")
    print(f"wrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
