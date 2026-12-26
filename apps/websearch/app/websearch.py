#!/usr/bin/env python3
"""Live-web layer: meta search over bot-friendly sources with real URLs.

No single scraping target is reliable for a self-hosted engine: Bing HTML
returns bot-poisoned results on this IP, DDG hands out expiring /go/v1
redirects. So each query fans out to sources that publish stable results on
purpose (Bing RSS, Wikipedia API, HN Algolia, Google News RSS) and every
result carries the provider it came from.
"""
import json, re, html, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

UA_BOT = "OpenAmerSearch/1.0 (self-hosted search engine; +https://openamer.com)"
UA_WEB = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
          "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")

def _get(url, ua=UA_BOT, timeout=8):
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read(400000).decode("utf-8", "replace")

def _clean(x):
    return html.unescape(re.sub(r"<[^>]+>", "", x or "")).strip()

def _toks(q):
    return [t for t in re.findall(r"[\w\u00c0-\u024f]+", q.lower()) if len(t) > 2]


def _rss_items(xml, limit=10):
    out = []
    for it in re.findall(r"<item>(.*?)</item>", xml, re.S)[:limit]:
        t = re.search(r"<title>(.*?)</title>", it, re.S)
        l = re.search(r"<link>(.*?)</link>", it, re.S)
        d = re.search(r"<description>(.*?)</description>", it, re.S)
        if not t or not l:
            continue
        out.append({"title": _clean(t.group(1))[:200],
                    "url": _clean(l.group(1)),
                    "snippet": _clean(d.group(1))[:320] if d else ""})
    return out

def src_bing_rss(q, n=10):
    xml = _get("https://www.bing.com/search?q=" + urllib.parse.quote(q) +
               "&format=rss&count=%d" % max(10, n), ua=UA_WEB)
    return _rss_items(xml, n)

def src_wikipedia(q, n=8, lang="de"):
    u = ("https://%s.wikipedia.org/w/api.php?action=query&list=search&srsearch=%s"
         "&srlimit=%d&format=json" % (lang, urllib.parse.quote(q), n))
    d = json.loads(_get(u))
    out = []
    for x in d.get("query", {}).get("search", []):
        title = x["title"]
        out.append({
            "title": title,
            "url": "https://%s.wikipedia.org/wiki/%s" % (
                lang, urllib.parse.quote(title.replace(" ", "_"))),
            "snippet": _clean(x.get("snippet", ""))[:320]})
    return out

def src_hn(q, n=6):
    u = ("https://hn.algolia.com/api/v1/search?query=%s&hitsPerPage=%d"
         % (urllib.parse.quote(q), n))
    d = json.loads(_get(u))
    out = []
    for h in d.get("hits", []):
        title = h.get("title") or h.get("story_title") or ""
        url = h.get("url") or h.get("story_url") or ""
        if not url:
            url = "https://news.ycombinator.com/item?id=%s" % h.get("objectID", "")
        out.append({"title": title[:200], "url": url,
                    "snippet": _clean(h.get("story_text") or "")[:320] or
                               ("%d points, %d comments on Hacker News" %
                                (h.get("points", 0), h.get("num_comments", 0)))})
    return out

def src_news(q, n=8):
    xml = _get("https://news.google.com/rss/search?q=" + urllib.parse.quote(q) +
               "&hl=de&gl=DE&ceid=DE:de")
    return _rss_items(xml, n)


def _plausible(q, hits):
    """Reject bot-poisoned result sets: real hits mention the query."""
    toks = _toks(q)
    if not toks or not hits:
        return bool(hits)
    blob = " ".join((h["title"] + " " + h["snippet"]).lower() for h in hits)
    hits_ok = sum(1 for t in toks if t in blob)
    return hits_ok >= max(1, (len(toks) + 1) // 2)

def search_web(q, n=10):
    jobs = {"bing": lambda: src_bing_rss(q, 10),
            "wikipedia": lambda: src_wikipedia(q, 6, "de"),
            "wikipedia-en": lambda: src_wikipedia(q, 4, "en"),
            "news": lambda: src_news(q, 8),
            "hn": lambda: src_hn(q, 5)}
    got = {}
    # do NOT use the executor as a context manager: its __exit__ waits for the
    # slowest source, which turned a 0.4 s query into 3.2 s
    ex = ThreadPoolExecutor(max_workers=5)
    futs = {ex.submit(fn): name for name, fn in jobs.items()}
    try:
        for f in as_completed(futs, timeout=4.5):
            name = futs[f]
            try:
                got[name] = f.result()
            except Exception:
                got[name] = []
    except Exception:
        pass
    ex.shutdown(wait=False)
    out, seen = [], set()
    for name in ("bing", "wikipedia", "wikipedia-en", "news", "hn"):
        items = got.get(name, [])
        if name == "bing" and not _plausible(q, items):
            items = []
        for h in items:
            url = h["url"].strip()
            key = url.split("#")[0].rstrip("/")
            if not url.startswith("http") or key in seen:
                continue
            seen.add(key)
            out.append({"id": None, "url": url,
                        "domain": urllib.parse.urlparse(url).hostname or "",
                        "title": h["title"], "snippet": html.escape(h["snippet"]),
                        "rank": 0.0, "score": 0.0, "source": "web",
                        "provider": name})
            if len(out) >= n:
                return out
    return out
