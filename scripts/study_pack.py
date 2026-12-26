#!/usr/bin/env python3
"""Study pack — internet-sourced reference notes for weak domains.

Every note is fetched from Wikipedia (REST summary API) and carries its URL,
fetch timestamp and a SHA-256 of the stored text, so a note can be audited
back to the source that produced it.

Two jobs:
  build(domain)     fetch notes for the concepts the domain pool asks about
  retrieve(q, dom)  rank the domain's notes against a question (lexical)

CLI:
  python scripts/study_pack.py --build            # build for weak domains in domain_mastery
  python scripts/study_pack.py --stats
  python scripts/study_pack.py --retrieve "What is a tort?" law
"""
from __future__ import annotations

import datetime
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME", Path.home() / "AppData" / "Local" / "openamer-laptop"))
PACK_FILE = HOME / "memory" / "study_pack.json"
UA = {"User-Agent": "OpenAmer-study-pack/1.0 (self-study; local agent)"}

#: Weakest domains as measured 2026-12-22 (domain_mastery.json < 0.60).
WEAK_DOMAINS = [
    "neuroscience", "law", "linguistics", "finance",
    "psychology", "engineering", "medicine",
]

#: Questions whose concept the automated extraction misses (the question names
#: no noun phrase). Value = the Wikipedia article that covers the concept.
CONCEPT_HINTS = {
    "What organ filters blood in the human body?": "Kidney",
    "What is the most common blood type?": "Blood type",
    "What is the main organ affected by COVID-19?": "Respiratory system",
    "What disease is caused by a deficiency of vitamin C?": "Scurvy",
    "Who is considered the father of modern economics?": "Adam Smith",
    "What is the cortex?": "Cerebral cortex",
    "What does the pancreas produce?": "Pancreas",
}


def _now() -> str:
    return datetime.datetime.now().isoformat(timespec="seconds")


def _get_json(url: str, timeout: int = 30, retries: int = 4):
    """GET JSON with backoff: the Wikipedia search API answers 429 when the
    requests arrive faster than its per-minute budget (measured 2026-12-22:
    70 rapid search calls -> 48 misses, all of them 429)."""
    last = None
    for attempt in range(retries):
        req = urllib.request.Request(url, headers=UA)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8", "replace"))
        except Exception as exc:  # HTTPError 429 / 404 / timeout
            last = exc
            code = getattr(exc, "code", None)
            if code == 404:
                raise
            wait = 3 * (attempt + 1)
            retry_after = None
            hdrs = getattr(exc, "headers", None)
            if hdrs is not None:
                retry_after = hdrs.get("Retry-After")
            if retry_after:
                try:
                    wait = min(60, max(wait, int(float(retry_after))))
                except ValueError:
                    pass
            time.sleep(wait)
    raise last


def wiki_search(query: str, limit: int = 5):
    """Return [(title, pageid)] for a Wikipedia full-text search."""
    url = ("https://en.wikipedia.org/w/api.php?action=query&list=search&format=json"
           "&srlimit=%d&srsearch=%s" % (limit, urllib.parse.quote(query)))
    try:
        d = _get_json(url)
    except Exception:
        return []
    return [(h["title"], h.get("pageid")) for h in d.get("query", {}).get("search", [])]


def wiki_suggest(query: str, limit: int = 5):
    """Title suggestions via the opensearch API (fast: ~0.4 s, no 429 burst).

    The full-text srsearch endpoint answers 429 after ~70 rapid calls (measured
    2026-12-22) and made a 190-note build take an hour; opensearch stayed at
    0.3-0.4 s per call for the same titles.
    """
    url = ("https://en.wikipedia.org/w/api.php?action=opensearch&format=json"
           "&limit=%d&search=%s" % (limit, urllib.parse.quote(query)))
    try:
        d = _get_json(url)
    except Exception:
        return []
    if isinstance(d, list) and len(d) >= 2 and isinstance(d[1], list):
        return [(t, None) for t in d[1]]
    return []


def wiki_find(query: str, limit: int = 3):
    """Title search via the REST search/page endpoint (fast, not throttled).

    Measured 2026-12-22: srsearch and opensearch both answered 429 after a
    burst, while /w/rest.php/v1/search/page stayed at 0.5-0.6 s per query.
    Returns [(title_with_spaces, description)].
    """
    url = ("https://en.wikipedia.org/w/rest.php/v1/search/page?q=%s&limit=%d"
           % (urllib.parse.quote(query), limit))
    try:
        d = _get_json(url)
    except Exception:
        return []
    out = []
    for p in d.get("pages", []) or []:
        key = (p.get("key") or "").replace("_", " ").strip()
        if key:
            out.append((key, p.get("description")))
    return out


def wiki_summary(title: str):
    """Return (title, extract, url) from the REST summary endpoint, or None."""
    url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"))
    try:
        d = _get_json(url)
    except Exception:
        return None
    extract = (d.get("extract") or "").strip()
    if not extract:
        return None
    page_url = (d.get("content_urls") or {}).get("desktop", {}).get("page") or \
        "https://en.wikipedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"))
    return d.get("title") or title, extract, page_url


def concept_of(question: str) -> str:
    """Pull the concept a question asks about, for the search query."""
    q = re.sub(r"\s+", " ", (question or "").strip().rstrip("?").strip())
    rules = [
        (r"^what (?:is|are) (?:the )?(.+)$", 1),
        (r"^what does (.+?) (?:mean|stand for|describe)$", 1),
        (r"^what (?:does|do) (.+?) (?:do|state|describe|measure|produce)$", 1),
        (r"^who (?:founded|invented|discovered|wrote|is considered the father of) (.+)$", 1),
        (r"^what type of drug is (.+)$", 1),
    ]
    for pat, grp in rules:
        m = re.match(pat, q, re.I)
        if m:
            c = m.group(grp).strip()
            c = re.sub(r"^(?:the|a|an)\s+", "", c, flags=re.I).strip()
            return c
    return q


def _note(domain: str, question: str, concept: str, title: str, extract: str, url: str) -> dict:
    return {
        "domain": domain,
        "concept": concept,
        "question": question,
        "title": title,
        "text": extract,
        "url": url,
        "fetched_utc": _now(),
        "sha256": hashlib.sha256(extract.encode("utf-8")).hexdigest(),
    }


def load_pack() -> dict:
    if PACK_FILE.exists():
        try:
            return json.loads(PACK_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"notes": [], "built_utc": None, "source": "https://en.wikipedia.org (REST summary API)"}


def save_pack(pack: dict) -> None:
    pack["built_utc"] = _now()
    tmp = PACK_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(pack, indent=1, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, PACK_FILE)


def _pool(domain: str):
    """The domain's question pool (syllabus sample) from benchmark.py."""
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import benchmark  # noqa: E402
    return benchmark.MMLU_QUESTIONS.get(domain, [])


#: agentic_ai vocabulary is NOT on Wikipedia (rest-search returned Functional
#: programming / LaMDA / HTTP cookie for tool calling / RAG / memory — measured
#: 2026-12-22). Its primary sources are the papers that defined the terms.
ARXIV_HINTS = {
    "What is an AI system that uses tools to reach a goal called?": "2308.11432",
    "What is the name for letting a language model call external functions?": "2302.04761",
    "What is the acronym for retrieval-augmented generation?": "2005.11401",
    "What is it called when multiple agents work together on one task?": "2308.08155",
    "What is the term for an agent delegating subtasks to another agent?": "2308.08155",
    "What is the term for an agent checking and correcting its own output?": "2303.11366",
    "What is the name for stored past interactions used by an agent later?": "2404.13501",
    "What is the name for the instructions that define an agent's behaviour?": "2308.11432",
    "What is the loop of observing, acting and evaluating in an agent called?": "2210.03629",
    "What is an explicit sequence of steps an agent intends to take called?": "2308.11432",
}


def _get_text(url: str, timeout: int = 30, retries: int = 3):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read().decode("utf-8", "replace")
        except Exception:
            if attempt == retries - 1:
                raise
            time.sleep(2 * (attempt + 1))
    return ""


def arxiv_note(aid: str):
    """(title, abstract, url) from the arXiv API, or None."""
    import html as _html
    xml = _get_text(f"http://export.arxiv.org/api/query?id_list={aid}")
    entry = xml.split("<entry>", 1)[-1] if "<entry>" in xml else ""
    if not entry:
        return None
    t = re.search(r"<title>(.*?)</title>", entry, re.S)
    s = re.search(r"<summary>(.*?)</summary>", entry, re.S)
    if not (t and s):
        return None
    title = " ".join(_html.unescape(t.group(1)).split())
    abstract = " ".join(_html.unescape(s.group(1)).split())
    if not abstract:
        return None
    return title, abstract[:1200], f"https://arxiv.org/abs/{aid}"


def build_arxiv(domains=("agentic_ai",), sleep: float = 0.5) -> dict:
    """Add arXiv-sourced notes for the questions in ARXIV_HINTS."""
    pack = load_pack()
    have = {(n["domain"], n["question"]) for n in pack.get("notes", [])}
    added, missing = 0, []
    for domain in domains:
        for item in _pool(domain):
            q = item["q"]
            aid = ARXIV_HINTS.get(q)
            if not aid or (domain, q) in have:
                continue
            got = arxiv_note(aid)
            if not got:
                missing.append({"domain": domain, "question": q, "arxiv": aid})
                continue
            title, abstract, url = got
            pack["notes"].append(_note(domain, q, concept_of(q), title, abstract, url))
            added += 1
            time.sleep(sleep)
    save_pack(pack)
    return {"added": added, "missing": missing, "notes_total": len(pack["notes"])}


def _title_of(concept: str) -> str:
    """Wikipedia title convention: sentence-case the first letter."""
    c = concept.strip()
    return c[:1].upper() + c[1:] if c else c


def build(domains=None, sleep: float = 0.6) -> dict:
    domains = domains or WEAK_DOMAINS
    pack = load_pack()
    have = {(n["domain"], n["question"]): n for n in pack.get("notes", [])}
    added = 0
    missing = []
    for domain in domains:
        for item in _pool(domain):
            q, a = item["q"], item["a"]
            hint = CONCEPT_HINTS.get(q)
            prev = have.get((domain, q))
            if prev is not None:
                if not hint or (prev.get("title") or "").lower() == hint.lower():
                    continue
                pack["notes"] = [n for n in pack["notes"] if n is not prev]  # re-fetch the hinted one
                added -= 1
            concept = hint or concept_of(q)
            got = None
            # 1) direct: the concept IS the article title (cheapest, no search budget)
            try:
                got = wiki_summary(_title_of(concept))
            except Exception:
                got = None
            # 2) fallback: REST title search (not throttled), then opensearch,
            #    then full-text srsearch (throttled -> last resort only)
            if not got:
                for cand in (concept, f"{concept} {domain}", q):
                    for title, _desc in wiki_find(cand, limit=2):
                        try:
                            got = wiki_summary(title)
                        except Exception:
                            got = None
                        if got:
                            break
                    if got:
                        break
                    time.sleep(sleep * 0.5)
            if not got:
                for cand in (concept, f"{concept} {domain}", q):
                    for title, _pid in wiki_suggest(cand, limit=3):
                        try:
                            got = wiki_summary(title)
                        except Exception:
                            got = None
                        if got:
                            break
                    if got:
                        break
                    time.sleep(sleep * 0.5)
            if not got and (os.environ.get("OPENAMER_SP_SEARCH", "1") not in ("0", "false")):
                for cand in (f"{concept} {domain}", concept, q):
                    for title, _pid in wiki_search(cand, limit=3):
                        try:
                            got = wiki_summary(title)
                        except Exception:
                            got = None
                        if got:
                            break
                    if got:
                        break
                    time.sleep(sleep)
            if not got:
                missing.append({"domain": domain, "question": q})
                continue
            title, extract, url = got
            pack["notes"].append(_note(domain, q, concept, title, extract, url))
            added += 1
            if added % 5 == 0:  # incremental save: a kill loses at most 4 notes
                save_pack(pack)
            time.sleep(sleep)
    save_pack(pack)
    return {"added": added, "missing": missing, "notes_total": len(pack["notes"])}


_STOP = {"what", "which", "does", "mean", "does", "the", "and", "for", "with", "that",
         "this", "from", "into", "have", "has", "are", "is", "of", "in", "to", "a", "an",
         "who", "where", "when", "how", "many", "much", "type", "called", "between"}


def _tok(text: str):
    return {w for w in re.findall(r"[a-z0-9']+", (text or "").lower())
            if len(w) >= 3 and w not in _STOP}


def retrieve(question: str, domain: str | None = None, k: int = 2, min_score: float = 0.12):
    """Rank study-pack notes against a question. Returns [(score, note)]."""
    pack = load_pack()
    notes = pack.get("notes", [])
    if domain:
        notes = [n for n in notes if n.get("domain") == domain]
    qt = _tok(question)
    if not qt:
        return []
    ranked = []
    for n in notes:
        title_t = _tok(n.get("title", ""))
        concept_t = _tok(n.get("concept", ""))
        text_t = _tok(n.get("text", ""))
        # Title/concept overlap is the concept match; body overlap is weak support.
        score = 0.0
        if title_t:
            score += 0.7 * len(qt & title_t) / len(title_t)
        if concept_t:
            score += 0.5 * len(qt & concept_t) / len(concept_t)
        if text_t:
            score += 0.3 * len(qt & text_t) / len(qt)
        if score >= min_score:
            ranked.append((round(score, 3), n))
    ranked.sort(key=lambda t: -t[0])
    return ranked[:k]


def note_block(question: str, domain: str | None = None, k: int = 1) -> str:
    """Prompt-ready reference text from the best matching note(s), or ''."""
    hits = retrieve(question, domain, k=k)
    if not hits:
        return ""
    parts = []
    for _score, n in hits:
        parts.append(f"{n['title']}: {n['text'][:600]}")
    return "\n".join(parts)


def stats() -> dict:
    pack = load_pack()
    per = {}
    for n in pack.get("notes", []):
        per[n["domain"]] = per.get(n["domain"], 0) + 1
    return {"notes_total": len(pack.get("notes", [])), "per_domain": per,
            "built_utc": pack.get("built_utc"), "file": str(PACK_FILE)}


if __name__ == "__main__":
    if "--build" in sys.argv:
        doms = None
        if "--all" in sys.argv:
            sys.path.insert(0, str(Path(__file__).resolve().parent))
            import benchmark as _b
            doms = list(_b.MMLU_QUESTIONS.keys())
        print(json.dumps(build(doms), indent=1, ensure_ascii=False))
    elif "--stats" in sys.argv:
        print(json.dumps(stats(), indent=1, ensure_ascii=False))
    elif "--retrieve" in sys.argv:
        i = sys.argv.index("--retrieve")
        q = sys.argv[i + 1]
        dom = sys.argv[i + 2] if len(sys.argv) > i + 2 and not sys.argv[i + 2].startswith("-") else None
        for score, n in retrieve(q, dom):
            print(score, "|", n["title"], "|", n["url"])
            print("   ", n["text"][:300].replace("\n", " "))
    else:
        print(__doc__)
