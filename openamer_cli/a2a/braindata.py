"""openamer_cli.a2a.braindata — collect learning material for a future OpenAmer model.

Phase 6. Every agent, sub-agent and A2A node feeds the collective brain: gather
learning material from proven sources and write a standardized ChatML/ShareGPT
JSONL training set usable by a future OpenAmer fine-tune:

  1. Trajectories — OpenAmer records success/failed trajectories in
     trajectory_samples.jsonl / failed_trajectories.jsonl (ShareGPT, see
     agent/trajectory.py.save_trajectory).
  2. Mesh memory — adopted mesh-learn Insights (a2a.meshlearn).
  3. Skills — signed skill manifests (a2a.skillshare).

Only stdlib; emission is fully offline (no LLM needed to build the dataset).
"""
from __future__ import annotations

import hashlib
import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, Iterator, Optional


@dataclass
class Record:
    engine: str        # trajectory | insight | skill
    messages: list     # ChatML [{"role","content"}]
    topic: str = ""

    def to_jsonl(self) -> str:
        d = {"messages": self.messages, "engine": self.engine}
        if self.topic:
            d["topic"] = self.topic
        return json.dumps(d, ensure_ascii=False)

    def digest(self) -> str:
        return hashlib.sha256(json.dumps(self.messages, ensure_ascii=False).encode("utf-8")).hexdigest()[:16]


def _chat(system: str, user: str, assistant: Optional[str] = None) -> list:
    msgs = [{"role": "system", "content": system}]
    msgs.append({"role": "user", "content": user})
    if assistant is not None:
        msgs.append({"role": "assistant", "content": assistant})
    return msgs


def iter_trajectory_files(paths: Iterable[Path]) -> Iterator[list]:
    """Yield ShareGPT chat-lists from OpenAmer trajectory JSONL files (deduped)."""
    seen = set()
    for p in paths:
        if not p.exists() or p.suffix != ".jsonl":
            continue
        for line in p.read_text(encoding="utf-8", errors="replace").splitlines():
            if not line.strip():
                continue
            try:
                obj = json.loads(line)
            except Exception:
                continue
            msgs = obj.get("messages") or obj.get("conversation")
            if not isinstance(msgs, list) or not msgs:
                continue
            key = json.dumps(msgs, ensure_ascii=False)
            if key in seen:
                continue
            seen.add(key)
            yield msgs


# --- quality gate on mesh-memory insights (added 03.12.26) -------------------
# Measured before this existed: of 601 insight rows in a2a/openamer-brain.jsonl,
# the first sampled one was
#   user      "Share a lesson you learned: guten tag , wie ist deine name"
#   assistant "Guten Tag, Damir! Wie kann ich dir heute behilflich sein?"
# A greeting with a "lesson" label. Training on those teaches the student to
# greet, not to think -- and the student then carries the habit into answers it
# was never asked to greet in. The mesh-memory line format guarantees a title
# and a body, not that either one carries content, so the content is checked.
_MIN_INSIGHT_CHARS = 120
_GREETING_OPEN = re.compile(
    r"^\s*(?:guten\s+tag|guten\s+morgen|guten\s+abend|hallo|hi|hey|servus|moin"
    r"|gr(?:ü|ue)(?:ß|ss)\s*(?:gott|dich)?|hello|greetings)\b",
    re.IGNORECASE,
)
_SELF_INTRO = re.compile(
    r"\b(?:ich\s+bin|i\s+am)\s+(?:qwen|ein\s+(?:gro(?:ß|ss)es\s+)?"
    r"(?:sprachmodell|ki-modell|sprachmodell\s+von))",
    re.IGNORECASE,
)


def insight_is_substantial(title: str, body: str) -> bool:
    """True only when `body` could teach something a model should repeat.

    Rejects the four measured noise shapes: too short to carry content, a
    greeting, a self-introduction ("Ich bin Qwen3.5..."), and a body that just
    echoes the title.
    """
    b = (body or "").strip()
    if len(b) < _MIN_INSIGHT_CHARS:
        return False
    if _GREETING_OPEN.match(b) or _SELF_INTRO.search(b):
        return False
    if b.casefold() == (title or "").strip().casefold():
        return False
    if title_looks_clipped(title):
        return False
    return True


def title_looks_clipped(title: str) -> bool:
    """True when a title ends inside a word.

    A legacy writer cut titles at exactly 60 chars with no word boundary, so
    "Research self-improvement and self-reflection loops in AI agents" shipped
    as "...in AI ag". Asking "Share a lesson you learned: ...in AI ag" teaches
    the student to answer a broken question. Such rows are skipped and counted
    rather than trained on. Measured 2026-12-09: 103 of 344 mesh titles.
    """
    t = (title or "").strip()
    if not t:
        return False
    # a title ending on a bare separator was cut there, whatever its length
    if t.endswith(("-", "\u2014", "\u2013")):
        return True
    if len(t) < 50:
        return False
    if t.endswith((".", "?", "!", ":", ";", ")", "]", "}", "`", "\u2026", "'", '"')):
        return False
    # a fragment: the legacy cut left a stub like "ag", "mo", "th".
    # 4 is deliberate -- 6 caught real words ("agents") and rejected good rows.
    return len(t.split()[-1]) <= 4


def insight_records(memory_path: Path, stats: dict | None = None) -> Iterator[Record]:
    """Convert mesh-memory '#mesh:topic: Title — body' lines to training turns.

    Lines whose body fails `insight_is_substantial` are skipped and counted in
    `stats["rejected"]` (when a dict is passed) so a caller can report how much
    of the mesh memory was noise instead of silently shipping it as training.
    """
    if not memory_path.exists():
        return
    pat = re.compile(r"^#mesh:([^:]+):\s*(.+?)\s*[\u2014\u2013]\s*(.*)$")
    for line in memory_path.read_text(encoding="utf-8", errors="replace").splitlines():
        m = pat.match(line.strip())
        if not m:
            continue
        topic, title, body = m.group(1).strip(), m.group(2).strip(), m.group(3).strip()
        if not insight_is_substantial(title, body):
            if stats is not None:
                stats["rejected"] = stats.get("rejected", 0) + 1
            continue
        msgs = _chat("You are OpenAmer, a capable autonomous AI agent.",
                     f"Share a lesson you learned: {title}", body)
        yield Record(engine="insight", messages=msgs, topic=topic)


def skill_records(manifest_files: Iterable[Path]) -> Iterator[Record]:
    """Turn signed skill manifests into provenance-oriented training turns."""
    for p in manifest_files:
        if not p.exists() or not p.name.endswith(".json"):
            continue
        try:
            d = json.loads(p.read_text(encoding="utf-8", errors="replace"))
        except Exception:
            continue
        name = d.get("name")
        if not name:
            continue
        msgs = _chat(
            "You are OpenAmer.", 
            f"Describe the skill '{name}' and its publisher.",
            f"Skill '{name}' published by {d.get('publisher', 'unknown')}, "
            f"{len(d.get('files', {}))} files; verify provenance with "
            f"`openamer a2a skill verify`.",
        )
        yield Record(engine="skill", messages=msgs)  # topic stays ""


def build_dataset(*, trajectories: list[Path], insights: Path, out: Path,
                  skills: Optional[Iterable[Path]] = None,
                  clamp_trajectory: int = 50) -> dict:
    """Assemble a Chat-based JSONL training set from all sources (deduped)."""
    out = Path(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    records: list[Record] = []
    for msgs in iter_trajectory_files(trajectories):
        records.append(Record(engine="trajectory", messages=msgs[:clamp_trajectory]))
    records.extend(insight_records(insights))
    if skills:
        records.extend(skill_records(skills))

    seen, uniq = set(), []
    for rec in records:
        d = rec.digest()
        if d in seen:
            continue
        seen.add(d)
        uniq.append(rec)

    with open(out, "w", encoding="utf-8") as fh:
        for rec in uniq:
            fh.write(rec.to_jsonl() + "\n")

    counts = {"trajectory": 0, "insight": 0, "skill": 0}
    for rec in uniq:
        counts[rec.engine] = counts.get(rec.engine, 0) + 1
    return {"records": len(uniq), "sources": counts, "path": str(out)}


def publish_curated(*, insights: Path, out_dir: Path, prefix: str = "mesh") -> dict:
    """Export *curated* (redacted) mesh insights to a shared directory.

    PRIVACY: only genuinely curated insight lines are shared; every record is
    passed through privacy.redact before being written, so phone numbers,
    passwords, emails or document markers can never leak to the shared repo.
    Returns a count + the redacted safety marker.
    """
    from openamer_cli.a2a import privacy as _pr
    out_dir.mkdir(parents=True, exist_ok=True)
    written = 0
    for rec in insight_records(insights):
        msgs = rec.messages
        safe = []
        leak = False
        for m in msgs:
            c = _pr.redact(m.get("content") or "")
            if _pr.contains_private(c):  # defensive: still flagged => skip
                leak = True
                break
            safe.append({"role": m.get("role"), "content": c})
        if leak or not safe:
            continue
        fname = f"{prefix}{written:04d}.jsonl"
        (out_dir / fname).write_text(
            __import__("json").dumps({"messages": safe, "engine": rec.engine},
                                     ensure_ascii=False) + "\n", encoding="utf-8")
        written += 1
    return written
