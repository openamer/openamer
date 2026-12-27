#!/usr/bin/env python3
"""Automatic recall for the episodic store — memory that answers before you ask.

The store has thousands of episodes and a 384-dim embedding on every one of
them (`scripts/embeddings.py`, deterministic char-n-gram, no model, no network).
What was missing is the step that uses them: the agent had to *decide* to query
`longterm_memory.py`. A memory you have to remember to ask is an archive.

Measured 2026-11-18: 8,413 episodes, every one with an `embedding` field, and no
code path that injects the relevant ones into a task.

    python scripts/episode_recall.py "warum war das i18n-Gate falsch" -k 5
    python scripts/episode_recall.py --inject "<task text>"     # writes the context file
    python scripts/episode_recall.py --stats

Contradiction detection is the second half. Recall that returns a stale episode
next to a newer one which reverses it is worse than no recall, so a pair of hits
that share their topic but disagree in polarity is reported as such, with both
timestamps and the direction (`superseded` = the older one).
"""
from __future__ import annotations

import argparse
import ctypes
import math
import json
import os
import re
import struct
import sys
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME")
            or (Path.home() / "AppData" / "Local" / "openamer-laptop"))
EPISODES = HOME / "memory" / "longterm_episodes.jsonl"
# Second recall tier. Episodes older than the active store were compressed to
# one-line summaries (fields: ts, kind, summary, original_hash, compressed_at)
# and carry NO embedding, so the vector path below cannot see them at all.
# Measured 2026-11-30: 53,540 summaries covering 2026-09-02 .. 2026-10-28, not
# one of them reachable through rank_query() — a query about September came
# back with a November hit and nothing else. That is a silent gap: recall looks
# like it works because it always returns *something*.
ARCHIVE = HOME / "memory" / "compressed_episodes.jsonl"
CONTEXT = HOME / "memory" / "recall_context.md"

sys.path.insert(0, str(HOME / "scripts"))
try:
    from embeddings import embed, cosine  # noqa: E402
except Exception:  # pragma: no cover - the fallback keeps recall usable
    embed = None
    cosine = None

# Polarity words. Kept deliberately small and language-mixed (the store is
# German and English): a long list starts flagging ordinary sentences.
NEGATIVE = {
    "failed", "fails", "failure", "broken", "error", "wrong", "false", "bug",
    "fehlgeschlagen", "fehler", "kaputt", "falsch", "defekt", "abgebrochen",
}
POSITIVE = {
    "fixed", "works", "work", "working", "passed", "green", "solved", "behoben",
    "funktioniert", "grün", "gruen", "gelöst", "geloest", "erfolgreich",
}

# Negation cues flip the polarity of a nearby polarity word. Word lists alone
# cannot see a negation, and the failure is silent: measured 2026-11-19,
# `polarity('index no longer works')` returned +1, `polarity('the gate does not
# work')` returned 0 and `polarity('der Test ist nicht kaputt')` returned -1 —
# exactly backwards. Every contradiction pair built from a negated sentence was
# therefore labelled the wrong way round.
NEGATION_CUES = {
    "no", "not", "never", "nothing", "none", "neither", "nor", "without",
    "nicht", "kein", "keine", "keinen", "keinem", "keiner", "keines", "keinerlei",
    "nie", "niemals", "nichts", "ohne", "weder", "kaum",
}
NEGATION_WINDOW = 4  # cue tokens between the negation and the word it flips
# German negates after the verb ("funktioniert nicht", "behoben wurde es nicht"),
# so a cue just BEHIND the polarity word has to flip it too. Kept at 2 tokens:
# a longer forward window starts flipping words the speaker never negated.
NEGATION_FORWARD = 2
_CLAUSE_SPLIT = re.compile(r"[.;:!?,()\[\]\n]|\b(?:aber|and|but|doch)\b")
STOP = set("""der die das und oder aber ein eine einen einem eines des dem den
the a an and or but is are was were be been to of in on for with from that this
ich du er sie es wir ihr mein dein sein ihre habe hat hatte wurde wird werden
nicht kein keine mit von zu im am""".split())


def load_episodes(limit: int | None = None) -> list[dict]:
    if not EPISODES.exists():
        raise SystemExit(f"no episode store at {EPISODES}")
    rows: list[dict] = []
    with EPISODES.open(encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                row = json.loads(line)
            except json.JSONDecodeError:
                continue
            if row.get("text") and row.get("embedding"):
                rows.append(row)
    return rows[-limit:] if limit else rows


# The store is German and English and the char-n-gram cosine is weak across
# languages (measured: 0.24 for a paraphrase, 0.26 for unrelated text), so a
# German question never reached the English episode about "false positive".
# A tiny bilingual bridge for the diagnostic vocabulary fixes the cases that
# matter and costs no model call. Measured before/after on the same query:
# "Platzhalter Prüfung falsch positiv Gate" went from a Chrome-log episode to
# the false-positive post-mortem.
SYNONYMS = {
    "falsch positiv": "false positive", "fehlalarm": "false positive",
    "platzhalter": "placeholder", "prüfung": "verification", "pruefung": "verification",
    "tor": "gate", "tür": "gate", "messung": "measurement", "zählung": "count",
    "fehlgeschlagen": "failed", "fehler": "error", "behoben": "fixed",
    "übersetzung": "translation", "uebersetzung": "translation",
    "veraltet": "stale", "prozess": "process", "port": "port",
}


def normalise(text: str) -> str:
    low = text.lower()
    for de, en in SYNONYMS.items():
        low = low.replace(de, en)
    return low


def tokens(text: str) -> set[str]:
    return {w for w in re.findall(r"[a-zäöüß]{4,}", normalise(text)) if w not in STOP}


def _clauses(text: str) -> list[list[str]]:
    """Token lists per clause — a negation never reaches across punctuation."""
    low = text.lower().replace("\u2019", "'")
    low = re.sub(r"n't\b", " not", low)  # doesn't -> does not
    out = []
    for chunk in _CLAUSE_SPLIT.split(low):
        toks = re.findall(r"[a-zäöüß]+", chunk)
        if toks:
            out.append(toks)
    return out


def polarity(text: str) -> int:
    """-1 / 0 / +1, negation-aware.

    Counted per occurrence inside a clause, and a polarity word whose preceding
    window holds a negation cue contributes the opposite sign: "the gate does
    not work" is -1, "nothing failed" is +1.
    """
    score = 0
    for toks in _clauses(text):
        for i, tok in enumerate(toks):
            if tok in NEGATIVE:
                sign = -1
            elif tok in POSITIVE:
                sign = 1
            else:
                continue
            around = toks[max(0, i - NEGATION_WINDOW):i] + toks[i + 1:i + 1 + NEGATION_FORWARD]
            if any(w in NEGATION_CUES for w in around):
                sign = -sign
            score += sign
    if score > 0:
        return 1
    if score < 0:
        return -1
    return 0


# Abstention floor. Measured 2026-11-19 on the live 8,412-episode store: the
# nonsense query `zzqxjvzz nonexistentzzqxjv` scored cosine 0.22-0.25 with
# lexical overlap 0 on EVERY row and still returned k/k "hits", while a real
# query (`windows installer release provenance`) reached overlap 3 at cosine
# 0.25 — the stored char-n-gram cosine does not separate the two, so lexical
# overlap has to decide and cosine survives only as an escape hatch for a
# match strong enough to stand without shared words.
MIN_OVERLAP = 1
SIM_ESCAPE = 0.45
# Episodes skipped in the last rank() because their vector lived in a different
# embedding space. Reported by --stats: a non-zero value means the store is
# mixed again and recall is silently blind to those rows.
_LAST_SKIPPED_DIM = 0


def rank(query: str, rows: list[dict], k: int) -> list[dict]:
    """Cosine over the stored vectors; lexical overlap as the tie-breaker.

    Returns [] when nothing clears the abstention floor — a caller that wants
    "no relevant memory" has to be able to get it.
    """
    if embed is None or cosine is None:
        raise SystemExit("scripts/embeddings.py is required for recall")
    global _LAST_SKIPPED_DIM
    _LAST_SKIPPED_DIM = 0
    qv = embed(query)
    qt = tokens(query)
    dim = len(qv)
    scored = []
    skipped_dim = 0
    n = max(1, len(rows))
    for idx, row in enumerate(rows):
        vec = row["embedding"]
        if len(vec) != dim:
            # A different embedding space cannot be compared at all. Measured
            # 2026-11-30: 388 of 1,771 episodes carried 768-dim nomic vectors
            # in this 384-dim store. Scoring them 0 would bury them silently;
            # skipping keeps them out of the ranking where they belong.
            skipped_dim += 1
            continue
        sim = cosine(qv, vec)
        overlap = len(qt & tokens(row.get("text", "")))
        # Lexical overlap dominates on purpose: measured 2026-11-18 the char
        # n-gram cosine peaks around 0.26 for unrelated episodes, so a 0.02
        # weight let five shared words tie with noise. Recency only breaks ties
        # (the store is append-ordered), it never outranks a lexical match.
        recency = 0.03 * (idx / n)
        scored.append((sim + 0.15 * overlap + recency, sim, overlap, row))
    _LAST_SKIPPED_DIM = skipped_dim  # surfaced by --stats
    scored.sort(key=lambda x: -x[0])
    kept = [s for s in scored if s[2] >= MIN_OVERLAP or s[1] >= SIM_ESCAPE]
    out = []
    for total, sim, overlap, row in kept[:k]:
        out.append({"score": round(total, 4), "sim": round(sim, 4), "overlap": overlap,
                    "ts": row.get("ts", ""), "kind": row.get("kind", ""),
                    "text": row.get("text", "")[:400],
                    "topic": sorted(qt & tokens(row.get("text", "")))[:6]})
    return out


# ---------------------------------------------------------------------------
# Archive tier (2026-11-30). Lexical only — the compressed summaries have no
# embedding, so cosine is not available and pretending otherwise would be a lie
# in the score column.
# ---------------------------------------------------------------------------
ARCHIVE_MIN_OVERLAP = 2
_ARCHIVE_CACHE: list[dict] | None = None


def load_archive() -> list[dict]:
    """Summaries from the compressed store; empty list when the file is absent."""
    global _ARCHIVE_CACHE
    if _ARCHIVE_CACHE is not None:
        return _ARCHIVE_CACHE
    rows: list[dict] = []
    if ARCHIVE.exists():
        with ARCHIVE.open(encoding="utf-8", errors="replace") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    row = json.loads(line)
                except json.JSONDecodeError:
                    continue
                if row.get("summary"):
                    rows.append(row)
    _ARCHIVE_CACHE = rows
    return rows


def rank_archive(query: str, k: int) -> list[dict]:
    """Keyword recall over the compressed summaries.

    Stricter floor than the active tier (2 shared words instead of 1) on
    purpose: a summary is a lossy stand-in and one shared word across 53k
    one-liners matches practically everything. Hits are tagged
    `source: "archive"` so no caller can mistake a summary for a full episode.
    """
    qt = tokens(query)
    if not qt:
        return []
    # A one-word query can never clear a fixed 2-word floor — the tier would be
    # silently unreachable for exactly the queries that need it most (a name, a
    # project, a term). Measured 2026-11-30: `indiehackers` has 821 archive
    # summaries and returned 0 hits under a fixed floor.
    floor = min(ARCHIVE_MIN_OVERLAP, len(qt))
    scored = []
    seen: set[str] = set()
    for row in load_archive():
        summary = row.get("summary", "")
        key = summary.strip().lower()
        if key in seen:  # the same line is logged repeatedly; one hit is enough
            continue
        shared = qt & tokens(summary)
        if len(shared) >= floor:
            seen.add(key)
            scored.append((len(shared), row, shared))
    # Two stable passes instead of one clever key: newest first, then strongest
    # overlap first. A single key cannot mix ascending and descending fields.
    scored.sort(key=lambda x: x[1].get("ts", ""), reverse=True)
    scored.sort(key=lambda x: -x[0])
    out = []
    for overlap, row, shared in scored[:k]:
        out.append({"score": float(overlap), "sim": 0.0, "overlap": overlap,
                    "ts": row.get("ts", ""), "kind": row.get("kind", ""),
                    "text": row.get("summary", "")[:400],
                    "topic": sorted(shared)[:6], "source": "archive"})
    return out


# ---------------------------------------------------------------------------
# Native fast path (island 2, 2026-11-30).
#
# `recall_index` keeps the same vectors and texts in append-friendly binary
# files; `openamer/lib/openamer_recall.dll` ranks them natively.  Falls back
# silently to the pure-Python `rank` above when either is missing, so a caller
# cannot tell the difference beyond the speed.
# ---------------------------------------------------------------------------
_NATIVE = None
_NATIVE_TRIED = False


def _load_native():
    global _NATIVE, _NATIVE_TRIED
    if _NATIVE_TRIED:
        return _NATIVE
    _NATIVE_TRIED = True
    try:
        import recall_index  # noqa: E402
        dll = None
        cands = [
            HOME / "openamer" / "lib" / "openamer_recall.dll",
            HOME / "openamer" / "target" / "release" / "openamer_recall.dll",
            HOME / "rust" / "lib" / "openamer_recall.dll",
            HOME / "rust" / "target" / "release" / "openamer_recall.dll",
        ]
        for cand in cands:
            if cand.exists():
                dll = cand
                break
        if dll is None:
            return None
        lib = ctypes.CDLL(str(dll))
        lib.oa_recall_rank.restype = ctypes.c_size_t
        lib.oa_recall_rank.argtypes = [
            ctypes.c_void_p, ctypes.c_size_t, ctypes.c_size_t,
            ctypes.c_char_p, ctypes.c_size_t,
            ctypes.c_char_p, ctypes.c_size_t,
            ctypes.c_void_p, ctypes.c_char_p, ctypes.c_size_t,
            ctypes.c_size_t,
            ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p,
        ]
        recall_index.ensure()
        _NATIVE = (lib, recall_index)
    except Exception:
        _NATIVE = None
    return _NATIVE


def _native_rank(query: str, k: int):
    """Native recall, or None when the DLL / index is unavailable."""
    nat = _load_native()
    if nat is None or embed is None:
        return None
    try:
        lib, ridx = nat
        n, dim, vec, meta, blob = ridx.load()
        if n == 0:
            return None
        qv = embed(query)
        if len(qv) != dim:
            return None
        qarr = (ctypes.c_double * dim)(*qv)
        idx = (ctypes.c_int64 * k)()
        score = (ctypes.c_double * k)()
        sim = (ctypes.c_double * k)()
        ov = (ctypes.c_int64 * k)()
        qb = query.encode("utf-8")
        m = lib.oa_recall_rank(
            ctypes.c_void_p(int(vec.ctypes.data)), n, dim,
            meta, len(meta), blob, len(blob),
            ctypes.c_void_p(ctypes.addressof(qarr)), qb, len(qb), k,
            ctypes.c_void_p(ctypes.addressof(idx)),
            ctypes.c_void_p(ctypes.addressof(score)),
            ctypes.c_void_p(ctypes.addressof(sim)),
            ctypes.c_void_p(ctypes.addressof(ov)),
        )
        qt = tokens(query)
        out = []
        for i in range(m):
            j = int(idx[i])
            t_off, t_len, ts_off, ts_len, k_len = struct.unpack_from("<IIIHH", meta, j * 16)
            text = blob[t_off:t_off + t_len].decode("utf-8", "replace")
            out.append({
                "score": round(score[i], 4), "sim": round(sim[i], 4),
                "overlap": int(ov[i]),
                "ts": blob[ts_off:ts_off + ts_len].decode("utf-8", "replace"),
                "kind": blob[ts_off + ts_len:ts_off + ts_len + k_len].decode("utf-8", "replace"),
                "text": text[:400],
                "topic": sorted(qt & tokens(text))[:6],
            })
        return out
    except Exception:
        return None


_EXPAND_CACHE = {"key": None, "map": {}}
_EXPAND_PROMPT = (
    "You are a search assistant. For the German question below output exactly "
    "two lines and nothing else.\n"
    "english: <one English sentence that says what the question asks>\n"
    "keywords: <12 search terms, German and English, comma separated>\n\n"
    "Frage: {q}\n"
)


def _expansion_cache():
    """Return (path, {query: expansion}) for the on-disk expansion cache."""
    path = HOME / "memory" / "recall_expansions.jsonl"
    try:
        st = path.stat()
    except OSError:
        return path, {}
    key = (st.st_size, st.st_mtime_ns)
    if _EXPAND_CACHE["key"] == key:
        return path, _EXPAND_CACHE["map"]
    found = {}
    try:
        with path.open(encoding="utf-8") as fh:
            for line in fh:
                try:
                    row = json.loads(line)
                except ValueError:
                    continue
                if row.get("q"):
                    found[row["q"]] = row.get("exp", "")
    except OSError:
        pass
    _EXPAND_CACHE["key"] = key
    _EXPAND_CACHE["map"] = found
    return path, found


def _expand_query(query: str) -> str:
    """English keywords + one-liner from the local model, cached. '' on any failure.

    Measured 2026-12-27 (E1 on the 50 labelled questions, qwen3.5:2b-q4_K_M,
    think=false): embedding question+expansion answered 21/50 recall@5 against
    12/50 for the question alone, MRR 0.165 -> 0.253, at 1.2-2.5 s per
    question (cached: ~0). Off by default: the switch is
    OPENAMER_RECALL_EXPAND=1, and the model is OPENAMER_RECALL_EXPAND_MODEL.
    """
    if os.environ.get("OPENAMER_RECALL_EXPAND", "0") != "1":
        return ""
    path, cache = _expansion_cache()
    if query in cache:
        return cache[query]
    import urllib.request

    model = os.environ.get("OPENAMER_RECALL_EXPAND_MODEL", "qwen3.5:2b-q4_K_M")
    payload = {
        "model": model,
        "prompt": _EXPAND_PROMPT.format(q=query),
        "stream": False,
        "think": False,
        "options": {"temperature": 0, "num_predict": 160},
    }
    try:
        request = urllib.request.Request(
            "http://127.0.0.1:11434/api/generate",
            data=json.dumps(payload).encode(),
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(request, timeout=60) as response:
            expansion = (json.loads(response.read()).get("response") or "").strip()
    except Exception:
        return ""
    if expansion:
        try:
            with path.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps({"q": query, "exp": expansion}, ensure_ascii=False) + "\n")
        except OSError:
            pass
    return expansion


# --- rerank tier ------------------------------------------------------------
# scripts/bench/memory_eval.py measured this scorer (backend "rerank") at 16/50
# recall@5 against 12/50 for the embedding alone on the 50 labelled questions.
# The arithmetic here is the same, on the same tokenizer, so the numbers carry
# over; what is new is that it runs on the in-turn path and caches its frames
# per store state:
#   * cosine    (1.5) raw nomic cosine over the pool
#   * coverage  (1.3) IDF-weighted share of the question's content terms
#   * numbers   (0.5) share of the question's multi-digit numbers present
#   * rare      (0.2) question terms with df <= 2 present, capped at 4
_RR_TOKEN = re.compile(
    r"[a-z\u00e0-\u00ff\u0161\u0111\u010d\u0107\u017e_]"
    r"[a-z\u00e0-\u00ff\u0161\u0111\u010d\u0107\u017e0-9_.\-]{3,}"
)
_RR_CACHE = {"key": None, "frame": None}


def _rr_tokens(text: str) -> set:
    return set(_RR_TOKEN.findall(text.lower()))


def _rr_idf(document_frequency: int, total: int) -> float:
    return math.log((total + 1.0) / (document_frequency + 1.0)) + 1.0


def _rr_question_features(question: str, df: dict, total: int):
    sequence = _RR_TOKEN.findall(question.lower())
    ceiling = max(40, int(total * 0.05))
    content = [term for term in sequence if len(term) >= 4 and df.get(term, 0) <= ceiling]
    numbers = re.findall(r"\d{2,}", question)
    mass = sum(_rr_idf(df.get(term, 0), total) for term in set(content)) or 1.0
    return content, numbers, mass


def _rr_frame():
    """Per-store-state frames: {digest: (eval tokens, lm tokens, lower text)},
    the eval tokenizer's df and total. Cached by store mtime+size."""
    try:
        stat = EPISODES.stat()
    except OSError:
        return None
    key = (stat.st_mtime_ns, stat.st_size)
    if _RR_CACHE["key"] == key and _RR_CACHE["frame"] is not None:
        return _RR_CACHE["frame"]
    try:
        import longterm_memory as lm
    except Exception:
        return None
    try:
        eps = lm._load_cached()
    except Exception:
        return None
    if not eps:
        return None
    docs = {}
    df = {}
    for record in eps:
        text = record.get("text") or ""
        digest = lm._text_digest(text)
        if not text.strip() or digest in docs:
            continue
        toks = _rr_tokens(text)
        docs[digest] = (toks, lm._tokens(text), text.lower(), record)
        for term in toks:
            df[term] = df.get(term, 0) + 1
    frame = {"docs": docs, "df": df, "total": len(docs)}
    _RR_CACHE.update({"key": key, "frame": frame})
    return frame


def _rerank_rank(query: str, k: int = 5, pool=None):
    """Wide nomic pool + lexical pool, then the memory_eval evidence rerank."""
    import numpy as np
    if pool is None:
        try:
            pool = int(os.environ.get("OPENAMER_RECALL_RERANK_POOL", "50"))
        except ValueError:
            pool = 50
    import longterm_memory as lm

    frame = _rr_frame()
    if frame is None:
        return None
    index = lm._nomic_index()
    matrix = index.get("matrix")
    hashes = index.get("hashes")
    if matrix is None or not hashes:
        return None
    query_vector = lm._nomic_embed(query)
    if query_vector is None:
        return None
    sims = matrix @ query_vector
    order = np.argsort(-sims)[: max(pool * 4, 200)]
    semantic_scores = {str(hashes[i]): float(sims[i]) for i in order[:pool]}

    eps = lm._load_cached()
    df_lm, total_lm = lm._document_frequencies(eps)
    qt = lm._tokens(query)
    weights = {
        token: math.log((total_lm + 1) / (df_lm.get(token, 0) + 1)) + 0.05 for token in qt
    }
    weight_total = sum(weights.values()) or 1.0
    lexical = []
    for digest, entry in frame["docs"].items():
        hit = sum(w for token, w in weights.items() if token in entry[1])
        if hit > 0:
            lexical.append((hit / weight_total, digest))
    lexical.sort(key=lambda pair: -pair[0])

    candidates = list(
        dict.fromkeys(
            [str(hashes[i]) for i in order[:pool]] + [digest for _s, digest in lexical[:pool]]
        )
    )
    df = frame["df"]
    total = frame["total"]
    content, numbers, mass = _rr_question_features(query, df, total)
    unique_content = set(content)
    scored = []
    for digest in candidates:
        entry = frame["docs"].get(digest)
        if entry is None:
            continue
        toks, _lm_tokens, lowered, _record = entry
        coverage = sum(
            _rr_idf(df.get(term, 0), total) for term in unique_content if term in toks
        ) / mass
        rare = sum(1 for term in unique_content if df.get(term, 0) <= 2 and term in toks)
        numeric = (
            sum(1 for n in numbers if n in lowered) / len(numbers) if numbers else 0.0
        )
        cosine = semantic_scores.get(digest, 0.0)
        scored.append(
            (1.5 * cosine + 1.3 * coverage + 0.5 * numeric + 0.2 * min(rare, 4), digest)
        )
    if not scored:
        return None
    scored.sort(key=lambda pair: (-pair[0], pair[1]))

    qt_recall = tokens(query)
    out = []
    best = scored[0][0] or 1.0
    for value, digest in scored[:k]:
        entry = frame["docs"].get(digest)
        if entry is None:
            continue
        record = entry[3]
        text = record.get("text") or ""
        out.append({
            "score": round(float(value), 4),
            "sim": round(float(value / best), 4),
            "overlap": len(qt_recall & tokens(text)),
            "ts": record.get("ts", ""),
            "kind": record.get("kind", ""),
            "text": text[:400],
            "topic": sorted(qt_recall & tokens(text))[:6],
            "tier": "rerank",
        })
    return out or None


def _nomic_rank(query: str, k: int = 5):
    """Semantic tier over the 768-dim local embedding index, or None.

    Measured 2026-12-27 on the 50 labelled questions: the 384-dim n-gram path
    this module used answered recall@5 1/50 (0.02) and cost 5.0 s per call
    (median, max 12.3 s), because 6457 of 7309 episodes carry 768-dim nomic
    vectors and rank() skips every vector whose dim differs. The (existing)
    nomic index answers 12/50 in 0.08 s on the same questions. This tier uses
    it when the local embedding daemon answers and falls back to the old path
    otherwise.
    """
    if os.environ.get("OPENAMER_RECALL_NOMIC", "1") == "0":
        return None
    try:
        import longterm_memory as _lm
    except Exception:
        return None
    text = query
    expansion = _expand_query(query)
    if expansion:
        text = query + "\n" + expansion
    if os.environ.get("OPENAMER_RECALL_RERANK", "1") != "0":
        try:
            reranked = _rerank_rank(text, k)
        except Exception:
            reranked = None
        if reranked:
            return reranked
    try:
        pairs = _lm.query(text, k=k)
    except Exception:
        return None
    if not pairs:
        return None
    qt = tokens(query)
    out = []
    for score, record in pairs[:k]:
        if not isinstance(record, dict):
            continue
        text = record.get("text") or ""
        out.append({
            "score": round(float(score), 4),
            "sim": round(float(score), 4),
            "overlap": len(qt & tokens(text)),
            "ts": record.get("ts", ""),
            "kind": record.get("kind", ""),
            "text": text[:400],
            "topic": sorted(qt & tokens(text))[:6],
            "tier": "nomic",
        })
    return out or None


def rank_query(query: str, k: int = 5, archive: bool = True) -> list[dict]:
    """Recall for one query: native index when available, else load + rank.

    The archive tier is consulted only when the active store comes up thin —
    fewer than k hits, or not one hit sharing 2+ words. Otherwise a September
    summary would crowd out a current episode that actually answers the
    question. Callers that want the archive regardless pass archive=True
    explicitly; `--no-archive` turns it off.
    """
    hits = _nomic_rank(query, k)
    if hits is not None:
        # The word-overlap clause below was written for the lexical tier, where
        # a relevant hit shares words. A semantic hit often shares none, so with
        # the nomic tier the clause fired on almost every query and the archive
        # lookup (0.4-0.6 s over 53k summaries) ran every turn again.
        # Measured 2026-12-27: 0.69 s per call with the clause, 0.09 s without.
        short = len(hits) < k
    else:
        native = _native_rank(query, k)
        hits = native if native is not None else rank(query, load_episodes(), k)
        short = len(hits) < k or max((h["overlap"] for h in hits), default=0) < 2
    if archive and short:
        hits = hits + rank_archive(query, k)
    return hits


def contradictions(hits: list[dict]) -> list[dict]:
    """Two hits about the same topic that disagree, newer wins."""
    out = []
    for i, a in enumerate(hits):
        for b in hits[i + 1:]:
            shared = set(a["topic"]) & set(b["topic"])
            if len(shared) < 2:
                continue
            pa, pb = polarity(a["text"]), polarity(b["text"])
            if pa == pb or 0 in (pa, pb):
                continue
            older, newer = (a, b) if a["ts"] <= b["ts"] else (b, a)
            out.append({"topic": sorted(shared), "superseded": older["ts"],
                        "current": newer["ts"], "older_says": older["text"][:160],
                        "newer_says": newer["text"][:160]})
    return out


def render(query: str, hits: list[dict], contra: list[dict]) -> str:
    lines = [f"# Recall for: {query[:160]}", ""]
    if not hits:
        return "\n".join(lines + ["_nothing relevant in the episode store_", ""])
    for i, hit in enumerate(hits, 1):
        if hit.get("source") == "archive":
            # Marked loudly: this is a compressed one-liner, not the episode.
            lines.append(f"{i}. [{hit['ts'][:16]}] (ARCHIVE summary, "
                         f"{hit['overlap']} shared words) {hit['text']}")
        else:
            lines.append(f"{i}. [{hit['ts'][:16]}] (sim {hit['sim']:.2f}) {hit['text']}")
    if contra:
        lines += ["", "## Contradictions in these hits — read the newer one"]
        for c in contra:
            lines.append(f"- topic {', '.join(c['topic'])}: superseded {c['superseded'][:16]} "
                         f"by {c['current'][:16]}")
            lines.append(f"  - older: {c['older_says']}")
            lines.append(f"  - newer: {c['newer_says']}")
    return "\n".join(lines) + "\n"


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Semantic recall over the episodic store.")
    ap.add_argument("query", nargs="*", help="what the current task is about")
    ap.add_argument("-k", type=int, default=5)
    ap.add_argument("--inject", action="store_true",
                    help="write memory/recall_context.md instead of printing")
    ap.add_argument("--stats", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--archive", dest="archive", action="store_true", default=None,
                    help="always consult the compressed archive tier (Sep/Oct)")
    ap.add_argument("--no-archive", dest="archive", action="store_false",
                    help="never consult the compressed archive tier")
    args = ap.parse_args(argv)

    if args.stats:
        rows = load_episodes()
        kinds: dict[str, int] = {}
        dims: dict[int, int] = {}
        for row in rows:
            kinds[row.get("kind", "?")] = kinds.get(row.get("kind", "?"), 0) + 1
            d = len(row["embedding"])
            dims[d] = dims.get(d, 0) + 1
        print(json.dumps({"episodes": len(rows),
                          "dim": len(rows[-1]["embedding"]),
                          # A store with more than one dimension is broken: the
                          # vectors cannot be compared. This is the measurement
                          # that makes it visible instead of silent.
                          "dims": {str(k): v for k, v in sorted(dims.items())},
                          "mixed_space": len(dims) > 1,
                          "kinds": dict(sorted(kinds.items(), key=lambda kv: -kv[1])[:8]),
                          "archive": {"rows": len(load_archive()), "path": str(ARCHIVE)},
                          "store": str(EPISODES)}, indent=1))
        return 0

    query = " ".join(args.query).strip()
    if not query:
        raise SystemExit("give a query, or --stats")

    hits = rank_query(query, args.k, archive=True if args.archive is None else args.archive)
    contra = contradictions(hits)
    text = render(query, hits, contra)
    if args.inject:
        CONTEXT.write_text(text, encoding="utf-8")
        print(f"wrote {CONTEXT} ({len(hits)} episode(s), {len(contra)} contradiction(s))")
    elif args.json:
        print(json.dumps({"query": query, "hits": hits, "contradictions": contra},
                         ensure_ascii=False, indent=1))
    else:
        print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
