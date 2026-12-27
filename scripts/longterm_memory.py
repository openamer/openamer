#!/usr/bin/env python3
"""Long-term episodic memory for OpenAmer — local, embedding-based, forever.

Builds a persistent vector index over conversation highlights (user turns +
assistant key answers + insights) from the brain dataset + session DB.
Retrieval: cosine similarity via local char-n-gram embeddings (no Ollama).

Storage: memory_store.jsonl (append-only, the "episodes") + in-memory cosine
(brute-force is fine < 100k).

CLI:
  python longterm_memory.py index        # (re)build index from brain data
  python longterm_memory.py add "text"   # add one episode
  python longterm_memory.py query "..."  # top-5 relevant episodes
  python longterm_memory.py backfill [N] # embed episodes missing vectors
  python longterm_memory.py stats
"""
import datetime
import hashlib
import json
import math
import re
import os
import sys
import threading
import time
import uuid
from pathlib import Path

# Lokales semantisches Embedding (kein Ollama, kein Netzwerk, kein Modell-Download).
sys.path.insert(0, str(Path(__file__).resolve().parent))
from embeddings import embed, EMBED_DIM  # noqa: E402

import numpy as np

BASE = os.environ.get(
    "OPENAMER_HOME",
    str(Path(os.environ.get("LOCALAPPDATA", Path.home() / "AppData" / "Local")) / "openamer-laptop"),
)
STORE = os.path.join(BASE, "memory", "longterm_episodes.jsonl")
BRAIN = os.path.join(BASE, "a2a", "openamer-brain.jsonl")
EMBED_MODEL = "openamer-local"

# --- True-semantic retrieval (local model, no network) ----------------------
# The character-n-gram embedder above encodes the *shape* of a text, not its
# meaning: measured 2026-11-24 on 50 labelled questions, recall@5 was 7/50, and
# on the 45 questions phrased in different words than their episode it was 3/45.
# The same 50 questions score 12/50 with vectors from a real (local) embedding
# model. Fusing both rankings scored 14/50 - inside the noise of n=50 and 20x
# slower - so the model is used alone and the n-gram path only as fallback.
# See reports/memory-eval/comparison.json and
# missions/beyond-all/MEMORY-RETRIEVAL.md.
#
# The model is served by the local Ollama daemon, so no network is involved and
# no download happens at query time. When the daemon is down the query falls
# back to the n-gram + IDF path instead of failing.
NOMIC_INDEX = os.path.join(BASE, "memory", "embeddings-nomic.npz")
NOMIC_DELTA = os.path.join(BASE, "memory", "embeddings-nomic-delta.jsonl")
NOMIC_URL = "http://127.0.0.1:11434/api/embed"
NOMIC_MODEL = "nomic-embed-text"
NOMIC_DOC_PREFIX = "search_document: "
NOMIC_QUERY_PREFIX = "search_query: "  # the model is trained asymmetrically

_NOMIC_CACHE = {"key": None, "hashes": None, "matrix": None}


os.makedirs(os.path.dirname(STORE), exist_ok=True)

def _load():
    """Load every episode that carries text.

    A vector is optional on purpose: an episode written while the embedding
    service was down is still a memory, and hybrid retrieval can reach it by its
    words. Requiring an embedding here silently deleted ~1,000 such records from
    every search, which is the opposite of what a memory store is for.
    Foreign/heartbeat lines without text are still skipped, so one bad line
    cannot crash index/query/stats.
    """
    if not os.path.exists(STORE):
        return []
    out = []
    with open(STORE, encoding="utf-8") as fh:
        for l in fh:
            try:
                e = json.loads(l)
            except json.JSONDecodeError:
                continue
            if isinstance(e, dict) and "text" in e:
                out.append(e)
    return out


def _load_all() -> list:
    """Every stored record that carries text, WITH or WITHOUT an embedding.

    ``_load()`` filters out records without a vector because cosine search cannot
    use them. Listing, scoping and id lookup do not need a vector at all, so they
    must not inherit that filter: when the embedder was down, ``add_memory``
    returned an id that ``get_all_memories`` could never return again — a memory
    you just wrote was already unfindable (measured 23.11.26, scoping tests red).
    """
    if not os.path.exists(STORE):
        return []
    out = []
    with open(STORE, encoding="utf-8") as fh:
        for line in fh:
            try:
                e = json.loads(line)
            except json.JSONDecodeError:
                continue
            if isinstance(e, dict) and "text" in e:
                out.append(e)
    return out

def _save(episodes):
    """Write the store back without losing a single byte the store already held.

    ``_load()`` deliberately yields only records carrying both ``text`` and an
    ``embedding``, so index/query/stats can never crash on a foreign line. The bug
    was that ``_save()`` wrote back exactly that list and therefore DELETED every
    record ``_load()`` had skipped. Measured 2026-10-10 before the fix: 2898 of
    3065 records were ``kind="compressed"`` with no embedding, so one ``index`` run
    would have erased 3 MB of real episodes. Skipped records - and an unparseable
    line, which is data too - are now carried through untouched.
    """
    kept_lines: list[str] = []
    if os.path.exists(STORE):
        with open(STORE, encoding="utf-8") as fh:
            for line in fh:
                if not line.strip():
                    continue
                try:
                    rec = json.loads(line)
                except json.JSONDecodeError:
                    kept_lines.append(line if line.endswith("\n") else line + "\n")
                    continue
                if not (isinstance(rec, dict) and "text" in rec):
                    kept_lines.append(json.dumps(rec, ensure_ascii=False) + "\n")
    # Write to a sibling file and swap it in. Truncating the real store first
    # means every concurrent reader sees a half-written memory, and a crash
    # between the truncate and the last line destroys the whole store. Measured
    # 2026-10-26: a query run against a saving store saw 5,110 of 8,095 episodes.
    # The staging name is unique per writer AND per call: two writers sharing
    # one ".new" file made os.replace raise PermissionError (WinError 5) on
    # Windows, and two threads in one process raced on the same name and lost
    # the file with FileNotFoundError. Left the cron job failing with
    # "Zugriff verweigert".
    staging = f"{STORE}.{os.getpid()}.{threading.get_ident()}.{uuid.uuid4().hex[:8]}.new"
    try:
        with open(staging, "w", encoding="utf-8") as handle:
            handle.writelines(kept_lines)
            for episode in episodes:
                handle.write(json.dumps(episode, ensure_ascii=False) + "\n")
            handle.flush()
            os.fsync(handle.fileno())
        # os.replace can still lose the race on Windows when another writer or
        # reader holds the target open (WinError 5 / 13). Retry briefly instead
        # of failing the whole run.
        for attempt in range(12):
            try:
                os.replace(staging, STORE)
                break
            except PermissionError:
                if attempt == 11:
                    raise
                time.sleep(0.25 * (attempt + 1))
    finally:
        if os.path.exists(staging):
            try:
                os.unlink(staging)
            except OSError:
                pass

_LOAD_CACHE = {"key": None, "episodes": None, "size": 0, "tail": b""}


_TAIL_BYTES = 256


def _read_tail(size: int) -> bytes:
    """The bytes just before `size`; proves the parsed prefix is still the same."""
    if size <= 0:
        return b""
    start = max(0, size - _TAIL_BYTES)
    try:
        with open(STORE, "rb") as fh:
            fh.seek(start)
            return fh.read(size - start)
    except OSError:
        return b""


def _load_tail(offset: int):
    """Parse the bytes appended since `offset`.

    Returns (records, consumed) or None when the tail cannot be trusted.
    `consumed` ends at the last newline, so a line still being written is left
    for the next call instead of being parsed half-way.
    """
    try:
        with open(STORE, "rb") as fh:
            fh.seek(offset)
            blob = fh.read()
    except OSError:
        return None
    if not blob:
        return [], 0
    cut = blob.rfind(b"\n")
    if cut < 0:
        return [], 0
    blob = blob[: cut + 1]
    records = []
    for raw in blob.splitlines():
        if not raw.strip():
            continue
        try:
            record = json.loads(raw.decode("utf-8", "replace"))
        except json.JSONDecodeError:
            return None
        if isinstance(record, dict) and "text" in record:
            records.append(record)
    return records, len(blob)


def _load_cached():
    """`_load()` with an mtime-keyed cache, returning a shallow copy.

    Parsing ~7300 JSONL lines that carry 768-float vectors costs ~1.3 s, and
    that cost was paid after *every* store write: an append changes mtime, so
    the whole file was parsed again. The cache therefore remembers where the
    parsed bytes ended (`size`) and a fingerprint of the bytes just before that
    point (`tail`). Growth with an unchanged fingerprint is an append: only the
    new tail is parsed (measured 2026-12-27: 1.33 s -> 0.01 s per append). A
    rewrite, or any mismatch, falls back to the full `_load()`.

    The copy is deliberate: callers may append to the list they get, and
    mutating the cache would be a data leak between calls.
    """
    try:
        stat = os.stat(STORE)
    except OSError:
        return _load()
    key = (stat.st_mtime_ns, stat.st_size)
    if _LOAD_CACHE["key"] == key and _LOAD_CACHE["episodes"] is not None:
        return list(_LOAD_CACHE["episodes"])
    episodes = _LOAD_CACHE["episodes"]
    offset = int(_LOAD_CACHE.get("size") or 0)
    cached_tail = _LOAD_CACHE.get("tail") or b""
    if (
        episodes is not None
        and offset > 0
        and offset <= stat.st_size
        and cached_tail
        and _read_tail(offset) == cached_tail
    ):
        tail = _load_tail(offset)
        if tail is not None:
            added, consumed = tail
            if consumed:
                episodes = episodes + list(added)
                new_size = offset + consumed
                _LOAD_CACHE.update(
                    key=(stat.st_mtime_ns, new_size),
                    episodes=episodes,
                    size=new_size,
                    tail=_read_tail(new_size),
                )
                return list(episodes)
    episodes = _load()
    _LOAD_CACHE.update(
        key=key, episodes=episodes, size=stat.st_size, tail=_read_tail(stat.st_size)
    )
    return list(episodes)


def _cos(a, b):
    # An episode written while the embedding service was unreachable has no
    # vector. Skipping it keeps recall working instead of crashing the query on
    # the first such record. (`is None` rather than `not a': a numpy vector
    # raises "truth value of an array is ambiguous".)
    if a is None or b is None or len(a) == 0 or len(b) == 0:
        return None
    # Vectors from different embedding models are NOT comparable. Measured
    # 2026-12-02 on this store: 3107 episodes carry 768 dimensions and 3014
    # carry 384. zip() silently truncates to the shorter one, so a 384-dim
    # vector was scored against the FIRST 384 numbers of a 768-dim query --
    # unrelated coordinates -- and roughly half the store was unreachable by
    # any query while still returning confident-looking scores.
    if len(a) != len(b):
        return None
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)) or 1
    nb = math.sqrt(sum(y * y for y in b)) or 1
    return dot / (na * nb)


def _text_digest(text):
    return hashlib.sha1((text or "").strip().encode()).hexdigest()[:12]


def _nomic_embed(text, prefix=NOMIC_QUERY_PREFIX, timeout=3.0):
    """Embed one text with the local model. None when it is unreachable.

    A short timeout is deliberate: a dead Ollama daemon must make memory queries
    fall back, not block for a minute.
    """
    if not text or not text.strip():
        return None
    import urllib.request

    body = json.dumps({"model": NOMIC_MODEL, "input": prefix + text}).encode()
    request = urllib.request.Request(NOMIC_URL, data=body, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            vector = json.loads(response.read())["embeddings"][0]
    except Exception:
        return None
    array = np.asarray(vector, dtype=np.float32)
    norm = float(np.linalg.norm(array)) or 1.0
    return array / norm


def _nomic_index():
    """Load the vector index (npz + append-only delta), cached per file state.

    The delta exists so a memory written a second ago is retrievable now: writing
    into the npz on every `add_episode` would rewrite ~25 MB per memory. The
    maintenance script folds the delta into the npz and truncates it.
    """
    stamps = []
    for path in (NOMIC_INDEX, NOMIC_DELTA):
        try:
            stat = os.stat(path)
            stamps.append((stat.st_mtime_ns, stat.st_size))
        except OSError:
            stamps.append(None)
    key = tuple(stamps)
    if _NOMIC_CACHE["key"] == key and _NOMIC_CACHE["hashes"] is not None:
        return _NOMIC_CACHE

    hashes = []
    rows = []
    if stamps[0] is not None:
        try:
            data = np.load(NOMIC_INDEX, allow_pickle=False)
            hashes = [str(h) for h in data["hashes"]]
            rows = list(data["vectors"].astype(np.float32))
        except (OSError, ValueError, KeyError):
            hashes, rows = [], []
    if stamps[1] is not None:
        try:
            with open(NOMIC_DELTA, encoding="utf-8") as fh:
                for line in fh:
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        record = json.loads(line)
                        hashes.append(str(record["h"]))
                        rows.append(np.asarray(record["v"], dtype=np.float32))
                    except (json.JSONDecodeError, KeyError, TypeError, ValueError):
                        continue
        except OSError:
            pass
    if not rows:
        _NOMIC_CACHE.update(key=key, hashes=[], matrix=None)
        return _NOMIC_CACHE

    matrix = np.vstack(rows)
    norms = np.linalg.norm(matrix, axis=1, keepdims=True)
    norms[norms == 0] = 1.0
    _NOMIC_CACHE.update(key=key, hashes=hashes, matrix=matrix / norms)
    return _NOMIC_CACHE


def _nomic_append(text, vector):
    """Append one vector to the delta store. Best effort: a failure only means
    the maintenance script has to embed this record later."""
    try:
        with open(NOMIC_DELTA, "a", encoding="utf-8") as fh:
            fh.write(json.dumps({"h": _text_digest(text), "v": [round(float(x), 5) for x in vector]}) + "\n")
    except OSError:
        pass


def _nomic_ranking(question, episodes, k=5, pool=300):
    """Top-k episodes by local-model similarity, or None if the model is absent."""
    if os.environ.get("OPENAMER_MEMORY_SEMANTIC", "1") == "0":
        return None
    index = _nomic_index()
    if index.get("matrix") is None or not index.get("hashes"):
        return None
    query_vector = _nomic_embed(question)
    if query_vector is None:
        return None

    by_digest = {}
    for record in episodes:
        by_digest.setdefault(_text_digest(record.get("text", "")), record)

    scores = index["matrix"] @ query_vector
    order = np.argsort(-scores)[: max(pool, k)]
    picked = []
    for position in order:
        record = by_digest.get(index["hashes"][position])
        if record is None:  # indexed, but not loadable (no n-gram vector) - skip
            continue
        picked.append((float(scores[position]), record))
        if len(picked) >= k:
            break
    if not picked:
        return None
    best = picked[0][0] or 1.0
    return [(round(value / best, 3), record) for value, record in picked]


def add_episode(text, kind="manual", meta=None):
    eps = _load()
    ep = {"ts": datetime.datetime.now().isoformat(), "kind": kind,
          "text": text[:6000], "meta": meta or {}}
    ep["embedding"] = embed(text)
    eps.append(ep)
    _save(eps)
    # Also index the new memory for semantic retrieval, otherwise it is invisible
    # to `query()` until the next maintenance run - the exact failure this module
    # already had once (a memory you just wrote was unfindable).
    vector = _nomic_embed(ep["text"], prefix=NOMIC_DOC_PREFIX, timeout=1.5)
    if vector is not None:
        _nomic_append(ep["text"], vector)
    return len(eps)

def index_brain(max_episodes=3000):
    """Index user turns + assistant answers as episodes (dedup by text hash)."""
    eps = _load()
    have = {e.get("text", "")[:200] for e in eps}
    added = 0
    skipped = 0
    with open(BRAIN, encoding="utf-8") as fh:
        for line in fh:
            if added >= max_episodes:
                break
            try:
                d = json.loads(line)
            except json.JSONDecodeError:
                continue
            for m in d.get("messages", []):
                if m.get("role") not in ("user", "assistant"):
                    continue
                t = (m.get("content") or "").strip()
                if len(t) < 60 or t[:200] in have or t.startswith("[IMPORTANT:"):
                    continue
                ep = {"ts": datetime.datetime.now().isoformat(),
                      "kind": f"brain_{m['role']}", "text": t[:6000], "meta": {}}
                try:
                    ep["embedding"] = embed(t)
                except (OSError, ValueError, KeyError) as exc:
                    # A dead embedder must not index nothing in silence: that is
                    # exactly how this store stayed frozen for 17 days with every
                    # status green. Catch only what an embed can raise on its way
                    # out - urlopen/HTTP (OSError), a bad JSON body (ValueError),
                    # a body without "embedding" (KeyError) - record it on the row
                    # and count it. A programming error still surfaces instead of
                    # being swallowed into "0 indexed, all good".
                    ep["embedding"] = None
                    ep["embed_error"] = f"{type(exc).__name__}: {exc}"
                    skipped += 1
                eps.append(ep)
                have.add(t[:200])
                added += 1
                if added % 50 == 0:
                    _save(eps)
                    print(f"  ... {len(eps)} episodes indexed")
    _save(eps)
    return len(eps), skipped

# Words that carry no retrieval signal. Kept deliberately short: a long list
# starts eating the identifiers that matter most in this store (file names,
# command fragments, error codes).
_STOPWORDS = frozenset(
    "the and for with that this from were was has have not but you der die das und "
    "ist nicht ein eine mit auf für den dem des ich wir sie es zu von im".split()
)

_TOKEN_RE = re.compile(r"[a-z0-9_\-]{4,}")


def _tokens(text):
    return {word for word in _TOKEN_RE.findall(text.lower()) if word not in _STOPWORDS}


def _keyword_score(query_tokens, text):
    """Share of the query's content words that appear in the episode.

    Exact identifiers - channel names, file paths, commands, error codes - are
    what a person actually searches for, and embeddings are weakest exactly
    there. Measured on this store: recall@5 went from 3/24 to 18/24 when this
    term was added, with no query made worse.
    """
    if not query_tokens:
        return 0.0
    return len(query_tokens & _tokens(text)) / len(query_tokens)


# Inverse document frequency is what makes search work on this corpus: a probe
# of three words is usually two common ones ("scan", "version") plus one rare one
# ("helix", "9222"). Without IDF, thousands of episodes tie at a perfect token
# overlap and the ordering inside that tie is arbitrary - measured, that cost 5
# of 16 hits. IDF lets the rare word decide.
_IDF_CACHE = {"key": None, "df": None, "n": 0}


def _document_frequencies(eps):
    """Token -> number of episodes containing it, cached per store version."""
    try:
        stamp = (len(eps), os.path.getmtime(STORE))
    except OSError:
        stamp = (len(eps), 0)
    if _IDF_CACHE["key"] == stamp:
        return _IDF_CACHE["df"], _IDF_CACHE["n"]
    df = {}
    for record in eps:
        for token in _tokens(record.get("text", "")):
            df[token] = df.get(token, 0) + 1
    _IDF_CACHE.update({"key": stamp, "df": df, "n": len(eps)})
    return df, len(eps)


def _keyword_score(query_tokens, text, df, total):
    """IDF-weighted share of the query's content words present in the episode.

    Returned in [0, 1]: 1 means every query term appears and they are all rare.
    """
    if not query_tokens or total <= 0:
        return 0.0
    weight_total = 0.0
    weight_hit = 0.0
    present = _tokens(text)
    for token in query_tokens:
        occurrences = df.get(token, 0)
        # A term in most episodes separates nothing; floor it at a tiny weight.
        weight = math.log((total + 1) / (occurrences + 1)) + 0.05
        weight_total += weight
        if token in present:
            weight_hit += weight
    return weight_hit / weight_total if weight_total else 0.0


# Reciprocal-rank-fusion constant: how fast the influence of a lower rank decays.
_RRF_K = 60


def _expansion_terms(records, query_tokens, df, total, limit=12):
    """Terms that the first-pass hits share, but the question did not contain.

    Pseudo-relevance feedback: the top of a first ranking is usually on topic even
    when it misses the exact memory, and its vocabulary bridges the gap a
    paraphrase leaves. "Wie speichere ich Erinnerungen dauerhaft" shares no term
    with an episode about `embedding`, but the episodes it does reach are on the
    same subject and carry that word.

    A term qualifies when it is rare enough to separate (document frequency below
    5 %) and appears in at least two of the sampled records - one occurrence can be
    an accident.
    """
    if not records:
        return []
    ceiling = max(2, int(total * 0.05))
    counts = {}
    for record in records:
        for token in _tokens(record.get("text", "")):
            if token in query_tokens:
                continue
            if df.get(token, total) > ceiling:
                continue
            counts[token] = counts.get(token, 0) + 1
    candidates = [(count, token) for token, count in counts.items() if count >= 2]
    candidates.sort(key=lambda pair: (-pair[0], pair[1]))
    return [token for _count, token in candidates[:limit]]


def query(q, k=5, pool=300, expand=True):
    """Hybrid retrieval by reciprocal rank fusion of a semantic and a lexical list.

    Why fusion and not a weighted sum, why not max():

    - A weighted sum compares a cosine with a term overlap, and they do not share
      a scale. Measured here: a perfect rare-term match scored 0.40 while a
      mediocre cosine scored 0.45, so a memory written without an embedding could
      never win.
    - max() fixes the scale but not the meaning: every corpus has a nearest
      neighbour, so the top cosine is routinely near 1.0 whether or not it is the
      right record, while an IDF match of 1.0 really does mean every rare term is
      present. Taking the larger of the two therefore ends in a tie that order
      decides.

    Rank fusion sidesteps both: each signal proposes its own ordering, a record
    that appears high in *either* list wins, and a record that appears in *both*
    wins clearly. Ties inside a list are what made an earlier attempt at this
    worse than the blend it replaced - the lexical list is IDF-weighted now, so
    its scores are continuous and its ranks mean something.
    """
    eps = _load_cached()
    if not eps:
        return []

    # Primary path: local embedding model + cosine. Measured on 50 labelled
    # questions this returns the right episode for 12 of 50 (recall@5); the
    # n-gram + IDF path below returns it for 7, and fusing the two reached 14 -
    # inside the noise of n=50, at 20x the latency. So the model is used alone
    # when it is reachable, not blended.
    semantic = _nomic_ranking(q, eps, k=k)
    if semantic is not None:
        return semantic

    qv = embed(q)
    query_tokens = _tokens(q)
    df, total = _document_frequencies(eps)

    semantic = []
    if qv:
        for index, record in enumerate(eps):
            vector = record.get("embedding")
            if not vector:
                continue
            similarity = _cos(qv, vector)
            if similarity is not None and similarity > 0:
                semantic.append((similarity, index))
        semantic.sort(key=lambda pair: -pair[0])

    # Any overlap may form a ranking. A floor was tried here (0.35) and made
    # retrieval worse: one term matching out of three is exactly the case where
    # the lexical list carries the answer. Measured: a threshold dropped a
    # paraphrase that had climbed from rank 1,393 to 4 back out of the top 40.
    lexical = []
    for index, record in enumerate(eps):
        overlap = _keyword_score(query_tokens, record.get("text", ""), df, total)
        if overlap > 0:
            lexical.append((overlap, index))
    lexical.sort(key=lambda pair: -pair[0])

    def fuse(lexical_ranking):
        combined = {}
        for ranking in (semantic[:pool], lexical_ranking[:pool]):
            for position, (_score, index) in enumerate(ranking, start=1):
                combined[index] = combined.get(index, 0.0) + 1.0 / (_RRF_K + position)
        return combined

    fused = fuse(lexical)

    # Expand only as a rescue: when the question shares no content word with the
    # corpus at all. Measured, letting it fire unconditionally costs precision -
    # 'Nachricht an Telegram' went from rank 4 to 11 - while the case it exists for
    # ('Erinnerungen dauerhaft speichern', no shared vocabulary) moved from
    # unreachable to rank 151.
    if expand and not lexical:
        first_pass = sorted(fused.items(), key=lambda pair: -pair[1])[:10]
        extra = _expansion_terms([eps[index] for index, _v in first_pass], query_tokens, df, total)
        if extra:
            wide_tokens = query_tokens | set(extra)
            wider = []
            for index, record in enumerate(eps):
                overlap = _keyword_score(wide_tokens, record.get("text", ""), df, total)
                if overlap > 0:
                    wider.append((overlap, index))
            wider.sort(key=lambda pair: -pair[0])
            fused = fuse(wider)

    if not fused:
        return []
    ordered = sorted(fused.items(), key=lambda pair: -pair[1])[:k]
    best = ordered[0][1]
    return [(round(value / best, 3), eps[index]) for index, value in ordered]


def backfill_embeddings(limit=None, checkpoint=25):
    """Give episodes without a vector the embedding they were denied.

    A record written while the embedder was down carries `embed_error` instead of
    a vector. Dropping it before search and bending the ranking so it can compete
    without one are both wrong repairs: the memory is intact, only its index is
    missing. Embed it.

    Progress is written every `checkpoint` rows, so a run killed mid-way keeps
    what it already earned and the next run continues.
    """
    eps = _load()
    missing = [e for e in eps if not e.get("embedding") and e.get("text")]
    if limit:
        missing = missing[:limit]
    fixed = 0
    failed = 0
    reasons = {}
    for position, record in enumerate(missing, start=1):
        try:
            vector = embed(record["text"])
        except (OSError, ValueError, KeyError) as exc:
            failed += 1
            name = type(exc).__name__
            reasons[name] = reasons.get(name, 0) + 1
            continue
        if not vector:
            failed += 1
            reasons["empty"] = reasons.get("empty", 0) + 1
            continue
        record["embedding"] = vector
        record.pop("embed_error", None)
        fixed += 1
        if position % checkpoint == 0:
            _save(eps)
    if fixed:
        _save(eps)
    return {"candidates": len(missing), "fixed": fixed, "failed": failed, "reasons": reasons}


def stats():
    eps = _load()
    kinds = {}
    for e in eps:
        kinds[e["kind"]] = kinds.get(e["kind"], 0) + 1
    return {"total": len(eps), "kinds": kinds, "file": STORE}

# ---------------------------------------------------------------------------
# Mem0-style structured memory API (add/search/get_all/update/delete)
# with user_id / agent_id / run_id scoping for multi-profile isolation.
# ---------------------------------------------------------------------------

def add_memory(text, user_id=None, agent_id=None, run_id=None, kind="memory",
               meta=None, history=True):
    """Store a memory with structured scoping (Mem0-style API).

    Returns the memory id.
    """
    eps = _load()
    mem_id = uuid.uuid4().hex[:12]
    ep = {
        "id": mem_id,
        "ts": datetime.datetime.now().isoformat(),
        "kind": kind,
        "text": text[:6000],
        "user_id": user_id,
        "agent_id": agent_id,
        "run_id": run_id,
        "meta": meta or {},
        "history": [],
    }
    try:
        ep["embedding"] = embed(text)
    except (OSError, ValueError, KeyError) as exc:
        ep["embedding"] = None
        ep["embed_error"] = f"{type(exc).__name__}: {exc}"
    if history:
        ep["history"].append({"action": "add", "ts": ep["ts"], "text": text[:6000]})
    eps.append(ep)
    _save(eps)
    return mem_id


def search_memory(query, user_id=None, agent_id=None, run_id=None, k=5):
    """Search memories with optional scoping (Mem0-style API)."""
    eps = _load()
    scoped = []
    for e in eps:
        if user_id is not None and e.get("user_id") != user_id:
            continue
        if agent_id is not None and e.get("agent_id") != agent_id:
            continue
        if run_id is not None and e.get("run_id") != run_id:
            continue
        scoped.append(e)
    if not scoped:
        return []
    qv = embed(query)
    query_tokens = _tokens(query)
    df = {}
    for e in scoped:
        for t in _tokens(e.get("text", "")):
            df[t] = df.get(t, 0) + 1
    total = len(scoped)
    semantic = []
    if qv:
        for i, e in enumerate(scoped):
            v = e.get("embedding")
            if not v:
                continue
            sim = _cos(qv, v)
            if sim is not None and sim > 0:
                semantic.append((sim, i))
        semantic.sort(key=lambda x: -x[0])
    lexical = []
    for i, e in enumerate(scoped):
        overlap = _keyword_score(query_tokens, e.get("text", ""), df, total)
        if overlap > 0:
            lexical.append((overlap, i))
    lexical.sort(key=lambda x: -x[0])
    combined = {}
    for ranking in (semantic[:300], lexical[:300]):
        for pos, (_, idx) in enumerate(ranking, start=1):
            combined[idx] = combined.get(idx, 0.0) + 1.0 / (60 + pos)
    if not combined:
        return []
    ordered = sorted(combined.items(), key=lambda x: -x[1])[:k]
    best = ordered[0][1]
    return [(round(v / best, 3), scoped[i]) for i, v in ordered]


def get_all_memories(user_id=None, agent_id=None, run_id=None, limit=100):
    """List all memories with optional scoping.

    Uses _load_all(): a memory written while the embedder was down is still a
    memory and must be listable.
    """
    eps = _load_all()
    result = []
    for e in eps:
        if user_id is not None and e.get("user_id") != user_id:
            continue
        if agent_id is not None and e.get("agent_id") != agent_id:
            continue
        if run_id is not None and e.get("run_id") != run_id:
            continue
        result.append(e)
    # ``limit`` used to slice from the FRONT of the store, i.e. the OLDEST N. Any
    # caller that wrote a memory and then listed its scope did not see it as soon
    # as the scope held more than ``limit`` records -- measured 23.11.26 with 182
    # records for one user_id: the record just written was missing from a
    # limit=10 listing. A limit means "the N most recent".
    return result[-limit:] if limit else result


def update_memory(mem_id, new_text, user_id=None):
    """Update a memory by id, tracking history (works without an embedding)."""
    eps = _load_all()
    for e in eps:
        if e.get("id") != mem_id:
            continue
        if user_id is not None and e.get("user_id") != user_id:
            continue
        old_text = e.get("text", "")
        e["text"] = new_text[:6000]
        e["ts"] = datetime.datetime.now().isoformat()
        if "history" not in e:
            e["history"] = []
        e["history"].append({"action": "update", "ts": e["ts"],
                            "old": old_text[:200], "new": new_text[:200]})
        try:
            e["embedding"] = embed(new_text)
        except (OSError, ValueError, KeyError):
            e["embedding"] = None
        _save(eps)
        return True
    return False


def delete_memory(mem_id, user_id=None):
    """Delete a memory by id."""
    eps = _load()
    for i, e in enumerate(eps):
        if e.get("id") != mem_id:
            continue
        if user_id is not None and e.get("user_id") != user_id:
            continue
        eps.pop(i)
        _save(eps)
        return True
    return False


def memory_history(mem_id):
    """Get change history for a memory."""
    eps = _load()
    for e in eps:
        if e.get("id") == mem_id:
            return e.get("history", [])
    return []


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "stats"
    if cmd == "index":
        # Optional per-run cap: the default 3000 would need ~92 minutes at the
        # measured 1.85 s per fresh embedding and could never finish inside a
        # cron window. Progress is saved every 50 rows, so bounded runs work the
        # backlog off across several runs instead of being killed mid-way.
        cap = int(sys.argv[2]) if len(sys.argv) > 2 else 3000
        total, skipped = index_brain(cap)
        print(f"indexed: {total} episodes ({skipped} embed failures)")
        if skipped:
            # A failed embed means the store did not grow. Say so loudly: the old
            # blind `continue` let a broken embedder freeze this store for 17 days
            # while every status stayed green.
            sys.exit(1)
    elif cmd == "add":
        print("episodes:", add_episode(sys.argv[2]))
    elif cmd == "backfill":
        limit = int(sys.argv[2]) if len(sys.argv) > 2 else None
        result = backfill_embeddings(limit)
        print(json.dumps(result, indent=1))
        if result["failed"]:
            sys.exit(1)
    elif cmd == "query":
        for s, e in query(" ".join(sys.argv[2:])):
            print(f"[{s}] ({e['kind']}) {e['text'][:200]}")
    else:
        print(json.dumps(stats(), indent=1))
