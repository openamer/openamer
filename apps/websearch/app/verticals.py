#!/usr/bin/env python3
"""Verticals for OpenAmer Search: images, videos, news, calculator, knowledge panel."""
import ast, json, math, operator, re, time, html as _html
import urllib.parse, urllib.request, urllib.error

UA_API = "OpenAmerSearch/1.0 (self-hosted search engine; +https://openamer.com)"
UA_WEB = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
          "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")

UA_API = "OpenAmerSearch/1.0 (self-hosted search engine; +https://openamer.com)"

UA_WEB = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
          "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")

def _get(url, ua=UA_API, timeout=20, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": ua,
                "Accept-Language": "de-DE,de;q=0.9,en;q=0.6"})
            return urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8", "replace")
        except Exception as e:
            last = e
            if any(c in str(e) for c in ("429", "433", "503")):
                time.sleep(1.5 * (i + 1))
                continue
            raise
    raise last

def images(q, n=24):
    """Wikipedia article images first (thematic), Commons search as fill."""
    qq = (q or "").strip()
    if not qq:
        return []
    out = _wiki_images(q, n)
    seen = {x["thumb"] for x in out}
    url = ("https://commons.wikimedia.org/w/api.php?action=query&generator=search"
           "&gsrsearch=%s&gsrnamespace=6&gsrlimit=%d&prop=imageinfo"
           "&iiprop=url|size&iiurlwidth=320&format=json"
           % (urllib.parse.quote(qq), min(n, 50)))
    try:
        d = json.loads(_get(url))
    except Exception:
        return out
    pages = d.get("query", {}).get("pages", {}) or {}
    for p in sorted(pages.values(), key=lambda x: x.get("index", 99)):
        ii = (p.get("imageinfo") or [{}])[0]
        if not ii.get("thumburl"):
            continue
        if ii.get("thumburl") in seen:
            continue
        out.append({"title": p.get("title", "").replace("File:", ""),
                    "thumb": ii.get("thumburl", ""),
                    "url": ii.get("url", ""),
                    "page": ii.get("descriptionurl", ""),
                    "w": ii.get("width", 0), "h": ii.get("height", 0)})
    return out[:n]

def _walk(obj, key, out):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == key:
                out.append(v)
            else:
                _walk(v, key, out)
    elif isinstance(obj, list):
        for x in obj:
            _walk(x, key, out)

def videos(q, n=12):
    """YouTube search via the public results page (ytInitialData)."""
    out = []
    qq = (q or "").strip()
    if not qq:
        return out
    url = "https://www.youtube.com/results?search_query=%s&hl=de" % urllib.parse.quote(qq)
    try:
        h = _get(url, ua=UA_WEB, timeout=25)
    except Exception:
        return out
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", h, re.S)
    if not m:
        return out
    try:
        d = json.loads(m.group(1))
    except Exception:
        return out
    found = []
    _walk(d, "videoRenderer", found)
    for v in found[:n]:
        try:
            title = "".join(r.get("text", "") for r in v["title"]["runs"])
        except Exception:
            continue
        owner = ""
        for r in (v.get("ownerText") or {}).get("runs", []):
            owner += r.get("text", "")
        thumbs = (v.get("thumbnail") or {}).get("thumbnails") or []
        out.append({"id": v.get("videoId", ""), "title": title, "channel": owner,
                    "length": (v.get("lengthText") or {}).get("simpleText", ""),
                    "age": (v.get("publishedTimeText") or {}).get("simpleText", ""),
                    "views": (v.get("viewCountText") or {}).get("simpleText", ""),
                    "thumb": thumbs[-1]["url"] if thumbs else ""})
    return out

def _rss_items(xml, limit=25):
    out = []
    for it in re.findall(r"<item>(.*?)</item>", xml, re.S)[:limit]:
        def g(tag):
            m = re.search(r"<%s[^>]*>(.*?)</%s>" % (tag, tag), it, re.S)
            return _html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else ""
        out.append({"title": g("title"), "url": g("link"), "date": g("pubDate"),
                    "source": g("source"), "snippet": g("description")})
    return out

def news(q, n=20):
    """Google News + Bing News RSS, deduped and sorted by date."""
    qq = (q or "").strip()
    if not qq:
        return []
    feeds = [
        "https://news.google.com/rss/search?q=%s&hl=de&gl=DE&ceid=DE:de" % urllib.parse.quote(qq),
        "https://www.bing.com/news/search?q=%s&format=rss&count=20" % urllib.parse.quote(qq),
    ]
    items = []
    for f in feeds:
        try:
            items += _rss_items(_get(f))
        except Exception:
            continue
    from email.utils import parsedate_to_datetime
    seen, out = set(), []
    for it in items:
        # Google News appends " - Source" to the headline; the source is a field already
        if " - " in it["title"] and it.get("source"):
            head, _, tail = it["title"].rpartition(" - ")
            if tail.strip().lower() == it["source"].strip().lower():
                it["title"] = head.strip()
        key = it["title"].lower()[:60]
        if not it["title"] or key in seen:
            continue
        seen.add(key)
        if not it["source"]:
            host = urllib.parse.urlparse(it["url"]).hostname or ""
            it["source"] = host.replace("www.", "")
        try:
            it["ts"] = parsedate_to_datetime(it["date"]).timestamp()
        except Exception:
            it["ts"] = 0.0
        out.append(it)
    out.sort(key=lambda x: -x["ts"])
    fresh = [x for x in out if x["ts"] > time.time() - 3 * 365 * 86400]
    if len(fresh) >= 3:
        out = fresh
    return out[:n]

_BIN = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
        ast.Div: operator.truediv, ast.Pow: operator.pow, ast.Mod: operator.mod,
        ast.FloorDiv: operator.floordiv}

_FUN = {"sqrt": math.sqrt, "sin": math.sin, "cos": math.cos, "log": math.log,
        "log10": math.log10, "abs": abs, "round": round, "tan": math.tan,
        "pi": math.pi, "e": math.e, "exp": math.exp}

def _ev(n):
    if isinstance(n, ast.Constant):
        return n.value
    if isinstance(n, ast.BinOp) and type(n.op) in _BIN:
        return _BIN[type(n.op)](_ev(n.left), _ev(n.right))
    if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)):
        v = _ev(n.operand)
        return -v if isinstance(n.op, ast.USub) else v
    if isinstance(n, ast.Name) and n.id in _FUN:
        return _FUN[n.id]
    if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in _FUN:
        return _FUN[n.func.id](*[_ev(a) for a in n.args])
    raise ValueError("no")

def calc(q):
    """Evaluate a plain arithmetic query. Returns (label, result) or None."""
    s = " ".join((q or "").split())
    if not s or len(s) > 140:
        return None
    m = re.fullmatch(r"([0-9.,]+)\s*%\s*(?:von|of)\s*([0-9.,]+)", s, re.I)
    if m:
        a, b = float(m.group(1).replace(",", ".")), float(m.group(2).replace(",", "."))
        return ("%s%% von %s" % (m.group(1), m.group(2)), "%g" % (a / 100 * b))
    if not re.fullmatch(r"[0-9a-z\s\+\-\*/\(\)\.,%\^]+", s):
        return None
    names = set(re.findall(r"[a-z]+", s))
    if not names.issubset(set(_FUN)):
        return None
    if not re.search(r"[0-9]", s) or not re.search(r"[\+\-\*/\(\)\^%]|sqrt|log|sin|cos|tan|abs|round|exp", s):
        return None
    expr = s.replace(",", ".").replace("^", "**").replace("%", "/100")
    if len(re.findall(r"[0-9]", expr)) > 40:
        return None
    try:
        val = _ev(ast.parse(expr, mode="eval").body)
    except Exception:
        return None
    if isinstance(val, float) and (val != val or val in (float("inf"), float("-inf"))):
        return None
    return (s, ("%.10g" % val) if isinstance(val, float) else str(val))

def wiki_summary(title, lang="de"):
    """Wikipedia REST summary for the knowledge panel."""
    if not title:
        return None
    u = ("https://%s.wikipedia.org/api/rest_v1/page/summary/%s"
         % (lang, urllib.parse.quote(title.replace(" ", "_"))))
    try:
        d = json.loads(_get(u))
    except Exception:
        return None
    if d.get("type") in ("disambiguation", "no-extract") or not d.get("extract"):
        return None
    return {"title": d.get("title", title), "extract": d.get("extract", ""),
            "thumb": (d.get("thumbnail") or {}).get("source", ""),
            "url": ((d.get("content_urls") or {}).get("desktop") or {}).get("page", "")}

def wiki_search(q, lang="de"):
    u = ("https://%s.wikipedia.org/w/api.php?action=query&list=search&srsearch=%s"
         "&srlimit=1&format=json" % (lang, urllib.parse.quote(q or "")))
    try:
        d = json.loads(_get(u))
        hits = d.get("query", {}).get("search", [])
        return hits[0]["title"] if hits else ""
    except Exception:
        return ""

def _wiki_images(q, n=24):
    """Fallback: article thumbnails from Wikipedia search (Commons busy)."""
    u = ("https://de.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=%s"
         "&gsrlimit=%d&prop=pageimages|info&piprop=thumbnail&pithumbsize=400"
         "&inprop=url&format=json" % (urllib.parse.quote(q), n))
    out = []
    try:
        d = json.loads(_get(u))
    except Exception:
        return out
    for pg in ((d.get("query") or {}).get("pages") or {}).values():
        th = (pg.get("thumbnail") or {}).get("source")
        if th:
            out.append({"title": pg.get("title", ""), "thumb": th,
                        "url": pg.get("fullurl", ""), "page": pg.get("fullurl", ""), "size": ""})
    return out
