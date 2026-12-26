#!/usr/bin/env python3
"""OpenAmer Search - HTTP server + ranking engine (stdlib only)."""
import base64, html, json, math, os, re, sqlite3, sys, threading, time, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
DB_PATH = os.path.join(ROOT, "data", "search.db")
STATIC = os.path.join(HERE, "static")
PORT = int(os.environ.get("SEARCH_PORT", "8090"))
LOCAL = sqlite3.connect  # alias

STOP = set("der die das und oder ein eine einen einem eines ist sind war im in am an auf fur für mit von zu den dem des nicht auch als bei aus nach wie sich es er sie wir ihr ich du man wir wird werden wurde haben hat hatte the a an and or of in on at to for with is are was were be by from as it this that not but".split())

def con():
    c = sqlite3.connect(DB_PATH, timeout=15)
    c.row_factory = sqlite3.Row
    return c


TOK = re.compile(r"[\w\u00c0-\u024f]+", re.UNICODE)

def tr(key):
    return i18n.t(getattr(_L, "lang", "de"), key)

def tokens(q):
    t = [x for x in TOK.findall(q.lower()) if x][:12]
    core = [x for x in t if x not in STOP]
    return core or t

def parse_ops(q):
    """Search operators, like a real engine: "exact phrase", -exclude, site:host, OR."""
    site = None
    m = re.search(r"site:(\S+)", q, re.I)
    if m:
        site = m.group(1).lower().lstrip("www.")
        q = q[:m.start()] + q[m.end():]
    words = q.split()
    negs = [w[1:].strip('"') for w in words if w.startswith("-") and len(w) > 1]
    q = " ".join(w for w in words if not (w.startswith("-") and len(w) > 1))
    phrases = [x for x in re.findall(r'"([^"]+)"', q) if x.strip()]
    or_mode = bool(re.search(r"(^|\s)OR(\s|$)", q))
    return q, site, negs, phrases, or_mode


def fts_expr(toks, mode="and"):
    # stop words only when there is something left to search for
    core = [t for t in toks if t not in STOP] or toks
    if mode == "and":
        return " AND ".join(f'"{t}"*' if len(t) > 2 else f'"{t}"' for t in core)
    return " OR ".join(f'"{t}"*' if len(t) > 2 else f'"{t}"' for t in core)

def snippet(body, toks, width=200):
    if not body:
        return ""
    low = body.lower()
    pos = -1
    for t in toks:
        p = low.find(t)
        if p >= 0 and (pos < 0 or p < pos):
            pos = p
    if pos < 0:
        pos = 0
    start = max(0, pos - 70)
    if start > 0:
        sp = body.find(" ", start - 1, pos)
        if sp != -1:
            start = sp + 1
    chunk = body[start:start + width]
    if len(body) > start + width:
        chunk = chunk[:chunk.rfind(" ")] if " " in chunk[-30:] else chunk
    esc = html.escape(chunk)
    for t in sorted(set(toks), key=len, reverse=True):
        if len(t) < 2:
            continue
        esc = re.sub(r"(?i)(" + re.escape(html.escape(t)) + r")", r"<b>\1</b>", esc)
    return ("..." if start > 0 else "") + esc + "..."

def row_to_hit(r, toks):
    title = r["title"] or r["domain"]
    body = r["description"] or ""
    return {
        "id": r["id"], "url": r["url"], "domain": r["domain"],
        "title": title, "snippet": snippet(r["body"] or body, toks),
        "rank": round(float(r["rank"] or 0), 6), "score": round(float(r["score"]), 4),
        "source": "index",
    }


def clicks_for(c, ids, q):
    if not ids:
        return {}
    marks = ",".join("?" * len(ids))
    rows = c.execute(f"SELECT page_id, COUNT(*) n FROM clicks WHERE page_id IN ({marks}) GROUP BY page_id",
                     list(ids)).fetchall()
    return {r["page_id"]: r["n"] for r in rows}

def search_index(q, page=1, per=10):
    q, site, negs, phrases, or_mode = parse_ops(q)
    toks = tokens(q)
    if not toks and not phrases:
        return [], 0
    c = con()
    def run(mode):
        expr = fts_expr(toks, mode)
        for ph in phrases:
            expr = f'({expr}) AND "{ph}"' if expr else f'"{ph}"'
        for ng in negs:
            expr = f'({expr}) NOT "{ng}"' if expr else expr
        try:
            return c.execute("""SELECT p.id,p.url,p.domain,p.title,p.description,p.body,p.rank,
                bm25(pages_fts, 10.0, 4.0, 1.0) AS score
                FROM pages_fts JOIN pages p ON p.id = pages_fts.rowid
                WHERE pages_fts MATCH ? ORDER BY score LIMIT 400""", (expr,)).fetchall()
        except sqlite3.OperationalError:
            return []
    rows = run("or") if or_mode else run("and")
    if len(rows) < 5 and not or_mode:
        rows = run("or")
    if site:
        rows = [r for r in rows if site in (r["domain"] or "").lower()]
    clk = clicks_for(c, [r["id"] for r in rows], q)
    # site chrome (nav/footer) repeats a term on most pages of one host; a term
    # found only in chrome must not outrank a page that really talks about it
    dom_tot, dom_hit = {}, {}
    for r in rows:
        d = r["domain"]
        dom_tot[d] = dom_tot.get(d, 0) + 1
        blob = ((r["title"] or "") + " " + (r["description"] or "") + " " +
                (r["body"] or "")[:4000]).lower()
        for tk in toks:
            if tk in blob:
                dom_hit[(d, tk)] = dom_hit.get((d, tk), 0) + 1
    scored = []
    for r in rows:
        sc = -float(r["score"])
        tt = (r["title"] or "").lower()
        dd = (r["description"] or "").lower()
        in_t = sum(1 for tk in toks if tk in tt)
        in_d = sum(1 for tk in toks if tk in dd)
        bl = (r["body"] or "").lower()
        # a page that names the term in its title beats one that only mentions
        # it in the body; description alone is a half signal
        if tt.strip() == " ".join(toks) or tt.strip() == q.strip().lower():
            sc *= 12.0       # exact title match is the strongest signal
        elif in_t:
            sc *= 3.0
        elif in_d:
            sc *= 1.15
        else:
            sc *= 0.45
        # a term in the first few hundred characters weighs more than one buried
        # deep in a long page (download boilerplate, footer)
        pos = min([bl.find(tk) for tk in toks if bl.find(tk) >= 0] or [10 ** 6])
        if pos < 400:
            sc *= 1.25
        elif pos > 4000:
            sc *= 0.85
        sc *= 0.8 + min(1.0, float(r["rank"] or 0) * 25.0)
        sc *= 1.0 + 0.08 * math.log1p(clk.get(r["id"], 0))
        d = r["domain"]
        if dom_tot.get(d, 0) >= 3 and in_t == 0 and in_d == 0:
            frac = sum(dom_hit.get((d, tk), 0) for tk in toks) / (dom_tot[d] * len(toks))
            if frac > 0.7:
                sc *= 0.35
        scored.append((sc, r))
    scored.sort(key=lambda x: -x[0])
    # domain diversity: two hits per host first, then the rest as overflow so a
    # thin index (few hosts) still fills a full page of ten
    picked, per_dom = [], {}
    for sc, r in scored:
        k = r["domain"]
        n = per_dom.get(k, 0)
        per_dom[k] = n + 1
        # third and later hits from one host stay in the ranking but weigh less,
        # so a strong result is never pushed behind a weak one from elsewhere
        picked.append((sc if n < 2 else sc * 0.75, r))
    picked.sort(key=lambda x: -x[0])

    total = len(scored)
    start = (page - 1) * per
    out = []
    for sc, r in picked[start:start + per]:
        d = row_to_hit(r, toks)
        d["score"] = round(sc, 4)
        out.append(d)
    c.close()
    return out, total

_BING_OP = None
UA_WEB = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
          "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")

def _bing_opener():
    global _BING_OP
    if _BING_OP is None:
        import http.cookiejar, urllib.request
        cj = http.cookiejar.CookieJar()
        op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
        op.addheaders = [("User-Agent", UA_WEB),
                         ("Accept-Language", "de-DE,de;q=0.9,en;q=0.6")]
        try:
            op.open("https://www.bing.com/", timeout=12).read(20000)
        except Exception:
            pass
        _BING_OP = op
    return _BING_OP

def _unwrap(link):
    link = html.unescape(link)
    if "bing.com/ck/a" in link:
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(link).query)
        u = (qs.get("u") or [""])[0]
        if u.startswith("a1"):
            s2 = u[2:] + "=" * (-(len(u) - 2) % 4)
            try:
                return base64.urlsafe_b64decode(s2).decode("utf-8", "replace")
            except Exception:
                return ""
        return ""
    return link

def _strip(x):
    return html.unescape(re.sub(r"<[^>]+>", "", x)).strip()

import threading
import i18n
_L = threading.local()

from websearch import search_web
from verticals import images, videos, news, calc, wiki_summary, wiki_search
from ai_answer import answer as ai_answer

def log_query(q):
    if not q.strip():
        return
    c = con()
    c.execute("""INSERT INTO queries(q,hits,last) VALUES(?,1,?)
                 ON CONFLICT(q) DO UPDATE SET hits=hits+1, last=excluded.last""",
              (q.strip().lower(), time.time()))
    c.commit(); c.close()

def suggest(prefix, n=8):
    c = con()
    rows = c.execute("SELECT q FROM queries WHERE q LIKE ? ORDER BY hits DESC, last DESC LIMIT ?",
                     (prefix.lower() + "%", n)).fetchall()
    c.close()
    return [r["q"] for r in rows]


MARK = ('<svg class="mark" viewBox="0 0 48 48" aria-hidden="true" width="1em" height="1em">'
        '<circle cx="24" cy="24" r="20.5" fill="none" stroke="currentColor" stroke-width="4.6"/>'
        '<path d="M15.5 34 L24 13.5 L32.5 34 M19.4 27.5 H28.6" fill="none" stroke="currentColor"'
        ' stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>')

def logo(text="OpenAmer", cls="logo"):
    """OpenAmer mark: an O enclosing an A, wordmark split at the brand boundary."""
    head, tail = text[:4], text[4:]
    return ('<span class="%s brand">' % cls) + MARK + '<span class="w"><span class="w1">' + \
           html.escape(head) + '</span><span class="w2">' + html.escape(tail) + '</span></span></span>'

TABS = [("tab_all", "all"), ("tab_images", "images"), ("tab_news", "news"),
        ("tab_videos", "videos"), ("tab_index", "index"), ("tab_web", "web")]

def lang_pick(q, t, lang):
    opts = "".join('<option value="%s"%s>%s</option>' % (
        c, " selected" if c == lang else "", html.escape(nm))
        for c, nm in i18n.choices())
    return ('<form method="get" action="/search" class="lf">'
            '<input type="hidden" name="q" value="%s"><input type="hidden" name="t" value="%s">'
            '<select name="hl" onchange="this.form.submit()" aria-label="language">%s</select></form>'
            % (html.escape(q), html.escape(t), opts))

def tabs_html(q, t):
    out = ""
    for label_key, val in TABS:
        cls = "tab on" if (t or "all") == val else "tab"
        out += f'<a class="{cls}" href="/search?q={urllib.parse.quote(q)}&t={val}">{tr(label_key)}</a>'
    return out

def page(q, t, inner, meta=""):
    m = ('<div class="meta">' + meta + '</div>') if meta else ""
    lang = getattr(_L, "lang", "de")
    rtl = ' dir="rtl"' if lang in i18n.RTL else ''
    return f"""<!doctype html><html lang="{lang}"{rtl}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(q)} - OpenAmer Search</title>
<link rel="stylesheet" href="/static/style.css"></head><body>
<div class="top">
  <a href="/" class="logo-sm">{logo("OpenAmer", "logo sm")}</a>
  <form class="bar" action="/search" method="get" autocomplete="off">
    <input class="q" name="q" value="{html.escape(q)}" aria-label="{tr('search')}">
    <input type="hidden" name="t" value="{t if t in ('images','news','videos','index','web') else 'all'}">
    <input type="hidden" name="hl" value="{lang}">
    <button class="go" type="submit">{tr("search")}</button>
  </form>
  <div class="tabs">{tabs_html(q, t)}<span class="langpick">{lang_pick(q, t, lang)}</span></div>
</div>
<main>
  {m}
  {inner}
</main>
<footer class="foot"><span>OpenAmer Search</span> &middot; Index &middot; Ranking
&middot; <a href="/stats">Index</a></footer>
</body></html>"""

AI_BOX = """<div class="ai" id="aibox">
  <div class="ai-h">__AI__ <span class="ai-tag">Beta</span></div>
  <div class="ai-b" id="aibody"><span class="ai-wait">&hellip;</span></div>
</div>
<script>
(function(){
  var box = document.getElementById('aibox'), body = document.getElementById('aibody');
  var el = document.querySelector('input[name=q]');
  var q = el ? el.value : '';
  var x = new XMLHttpRequest();
  x.open('GET', '/api/ai?q=' + encodeURIComponent(q), true);
  x.timeout = 30000;
  x.onload = function(){
    var d;
    try { d = JSON.parse(x.responseText); } catch (e) { box.remove(); return; }
    if (!d.answer) { box.remove(); return; }
    var out = '', parts = String(d.answer).split(/\\n+/);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p) continue;
      p = p.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>').replace(/\\[(\\d+)\\]/g, '<sup class="ref">[$1]</sup>');
      out += '<p>' + p + '</p>';
    }
    var src = '';
    if (d.sources && d.sources.length) {
      src = '<div class="ai-src">__SRC__: ' + d.sources.length + '</div>';
    }
    body.innerHTML = out + src;
  };
  x.onerror = x.ontimeout = function(){ box.remove(); };
  x.send();
})();
</script>"""

def ai_box(lang):
    return (AI_BOX.replace("__AI__", html.escape(i18n.t(lang, "ai")))
                  .replace("__SRC__", html.escape(i18n.t(lang, "sources"))))

def hit_html(h, q, src):
    title = html.escape(html.unescape(h["title"] or ""))
    dom = html.escape(h["domain"] or "")
    url = html.escape(h["url"] or "")
    label = (' <span class="badge">%s</span>' % html.escape(
        h.get("provider") or "Web")) if h["source"] == "web" else ''
    link = ("/goto?id=%d&q=%s" % (h["id"], urllib.parse.quote(q))) if h["id"] else url
    sn = h["snippet"] or ""
    toks = tokens(q)
    if h["source"] == "web":
        for tk in sorted(set(toks), key=len, reverse=True):
            if len(tk) > 2:
                sn = re.sub(r"(?i)(" + re.escape(tk) + r")", r"<b>\1</b>", sn)
    return ('<div class="hit"><div class="cite">' + dom + label +
            '</div><a class="t" href="' + link + '" target="_blank" rel="noopener">' +
            title + '</a><div class="sn">' + sn + '</div></div>')

def _ago(ts):
    try:
        d = max(0, time.time() - float(ts))
    except Exception:
        return ""
    if d < 3600:
        m = int(d // 60)
        return ("vor %d Min." % m) if m > 0 else "gerade eben"
    if d < 86400:
        return "vor %d Std." % int(d // 3600)
    if d < 86400 * 30:
        return "vor %d Tg." % int(d // 86400)
    return ""

def render_home():
    lang = getattr(_L, "lang", "de")
    rtl = ' dir="rtl"' if lang in i18n.RTL else ''
    return f"""<!doctype html><html lang="{lang}"{rtl}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>OpenAmer Search</title><link rel="stylesheet" href="/static/style.css"></head>
<body class="homebody">
<div class="home">
  {logo("OpenAmer", "logo big")}
  <form class="bar big" action="/search" method="get" autocomplete="off">
    <input class="q" name="q" autofocus placeholder="{tr('ph')}" aria-label="{tr('search')}" autocomplete="off">
    <input type="hidden" name="hl" value="{lang}">
    <button class="go" type="submit">{tr("search")}</button>
  </form>
  <div class="btns">
    <a class="btn" href="/search?q=openamer&amp;hl={lang}">OpenAmer</a>
    <a class="btn" href="/lucky?q=openamer&amp;hl={lang}">{tr("lucky")}</a>
  </div>
  <div class="under"><a href="/stats">Index</a> &middot; {lang_pick("", "all", lang)}</div>
  <div class="ops" style="margin-top:14px;font-size:12px;opacity:.75;line-height:1.7">
    <code>"exakter Satz"</code> &middot; <code>-wort</code> &middot; <code>site:domain</code> &middot; <code>OR</code>
  </div>
</div></body></html>"""

def render_stats():
    c = con()
    q = lambda sql: c.execute(sql).fetchone()[0]
    n = q("SELECT COUNT(*) FROM pages")
    doms = q("SELECT COUNT(DISTINCT domain) FROM pages")
    bytes_ = q("SELECT COALESCE(SUM(LENGTH(body)),0) FROM pages")
    links = q("SELECT COUNT(*) FROM links")
    terms = q("SELECT COUNT(*) FROM queries")
    top = c.execute("SELECT domain, COUNT(*) n FROM pages GROUP BY domain ORDER BY n DESC LIMIT 20").fetchall()
    c.close()
    rows = "".join("<tr><td>%s</td><td>%d</td></tr>" % (html.escape(r["domain"]), r["n"]) for r in top)
    return f"""<!doctype html><html lang="de"><head><meta charset="utf-8">
<title>Index - OpenAmer Search</title>
<link rel="stylesheet" href="/static/style.css"></head><body><div class="top">
<a href="/" class="logo-sm">{logo("OpenAmer", "logo sm")}</a></div>
<main><div class="meta">Index-Statistik (live gemessen)</div>
<table class="st"><tr><th>Kennzahl</th><th>Wert</th></tr>
<tr><td>Seiten im Index</td><td>{n}</td></tr>
<tr><td>Domains</td><td>{doms}</td></tr>
<tr><td>Text-Bytes</td><td>{bytes_}</td></tr>
<tr><td>Link-Kanten</td><td>{links}</td></tr>
<tr><td>Suchanfragen gespeichert</td><td>{terms}</td></tr></table>
<div class="section">Top-Domains</div><table class="st">
<tr><th>Domain</th><th>Seiten</th></tr>{rows}</table>
<p><a href="/">zur&uuml;ck zur Suche</a></p></main></body></html>"""

def render_images(q):
    t0 = time.time()
    imgs = images(q, 32)
    tiles = []
    for i in imgs:
        tiles.append('<a class="it" href="%s" target="_blank" rel="noopener">'
                     '<img src="%s" alt="%s" loading="lazy"><span class="it-c">%s</span></a>'
                     % (html.escape(i["page"]), html.escape(i["thumb"]), html.escape(i["title"]),
                        html.escape(i["title"][:70])))
    if not tiles:
        tiles.append('<div class="nohits">%s</div>' % html.escape(tr("nohits")))
    dt2 = ("%.2f" % (time.time() - t0)).replace(".", ",")
    meta = "%d %s &middot; Wikimedia Commons &middot; %s s" % (
        len(imgs), html.escape(tr("tab_images")), dt2)
    return page(q, "images", '<div class="imggrid">' + "".join(tiles) + "</div>", meta)

def render_news(q):
    t0 = time.time()
    items = news(q, 25)
    rows = []
    for n in items:
        ag = _ago(n.get("ts"))
        when = (' <span>' + html.escape(ag) + '</span>') if ag else ''
        rows.append('<div class="nw"><div class="nw-src">%s%s</div>'
                    '<a class="t" href="%s" target="_blank" rel="noopener">%s</a></div>'
                    % (html.escape(n.get("source") or ""), when,
                       html.escape(n["url"]), html.escape(html.unescape(n["title"]))))
    if not rows:
        rows.append('<div class="nohits">%s</div>' % html.escape(tr("nohits")))
    dt2 = ("%.2f" % (time.time() - t0)).replace(".", ",")
    meta = "%d %s &middot; Google News + Bing News &middot; %s s" % (
        len(items), html.escape(tr("tab_news")), dt2)
    return page(q, "news", "\n".join(rows), meta)

def render_videos(q):
    t0 = time.time()
    vids = videos(q, 16)
    rows = []
    for v in vids:
        u = "https://www.youtube.com/watch?v=" + v["id"]
        rows.append('<div class="vid"><a class="vth" href="%s" target="_blank" rel="noopener">'
                    '<img src="%s" alt=""><span class="vl">%s</span></a>'
                    '<div class="vm"><a class="vt2" href="%s" target="_blank" rel="noopener">%s</a>'
                    '<div class="vmeta">%s &middot; %s &middot; %s</div></div></div>'
                    % (html.escape(u), html.escape(v["thumb"]), html.escape(v["length"]),
                       html.escape(u), html.escape(v["title"]), html.escape(v["channel"]),
                       html.escape(v["views"]), html.escape(v["age"])))
    if not rows:
        rows.append('<div class="nohits">%s</div>' % html.escape(tr("nohits")))
    dt2 = ("%.2f" % (time.time() - t0)).replace(".", ",")
    meta = "%d %s &middot; YouTube &middot; %s s" % (len(vids), html.escape(tr("tab_videos")), dt2)
    return page(q, "videos", "\n".join(rows), meta)

def knowledge_panel(q, idx):
    title = ""
    qn = q.strip().lower()
    for h in idx[:5]:
        if (h.get("domain") or "").endswith("wikipedia.org") and \
                (h.get("title") or "").strip().lower() == qn:
            title = h["title"]
            break
    if not title:
        try:
            title = wiki_search(q)
        except Exception:
            title = ""
    if not title or len(title) > 90:
        return ""
    try:
        sm = wiki_summary(title)
    except Exception:
        sm = None
    if not sm:
        return ""
    img = ('<img class="kb-img" src="%s" alt="" loading="lazy">' % html.escape(sm["thumb"])) if sm.get("thumb") else ""
    return ('<aside class="kb">' + img + '<h3><a href="' + html.escape(sm.get("url") or "") +
            '" target="_blank" rel="noopener">' + html.escape(sm.get("title") or title) +
            '</a></h3><p>' + html.escape(sm.get("extract") or "") +
            '</p><div class="kb-src">Wikipedia</div></aside>')

def render_results(q, t, page_no, t0):
    t = t or "all"
    if t == "images":
        return render_images(q)
    if t == "news":
        return render_news(q)
    if t == "videos":
        return render_videos(q)
    if t == "web":
        web, idx, total = search_web(q, 20), [], 0
        total = len(web)
    elif t == "index":
        idx, total = search_index(q, page_no, 10)
        web = []
    else:
        idx, total = search_index(q, page_no, 10)
        web = search_web(q, 10)
    rows = [hit_html(h, q, t) for h in idx]
    seen = {h["domain"] for h in idx}
    if web:
        if t in ("all", "web"):
            rows.append('<div class="section">{tr("liveweb")}</div>')
        for h in web:
            if t == "all" and h["domain"] in seen:
                continue
            seen.add(h["domain"])
            rows.append(hit_html(h, q, t))
    pre = ""
    if t in ("all", "index"):
        r = calc(q)
        if r:
            pre += ('<div class="calc"><span class="calc-q">' + html.escape(r[0]) +
                    '</span> = <b>' + html.escape(r[1]) + '</b></div>')
    if t == "all":
        pre += ai_box(getattr(_L, "lang", "de"))
    if not rows:
        rows.append('<div class="nohits">' + html.escape(tr("nohits")) + '</div>')
    kb = knowledge_panel(q, idx) if t in ("all", "index") else ""
    inner = pre + '<div class="cols"><div class="results">' + "\n".join(rows) + '</div>' + kb + '</div>'
    if t == "index" and total > 10:
        npages = min(10, (total + 9) // 10)
        parts = [(f'<a class="pg" href="/search?q={urllib.parse.quote(q)}&t=index&page={i}">{i}</a>'
                  if i != page_no else f'<span class="pg on">{i}</span>')
                 for i in range(1, npages + 1)]
        if page_no < npages:
            parts.append(f'<a class="pg" href="/search?q={urllib.parse.quote(q)}&t=index&page={page_no+1}">' + html.escape(tr("next")) + ' &raquo;</a>')
        inner += '<nav class="pager">' + " ".join(parts) + "</nav>"
    dt2 = ("%.2f" % (time.time() - t0)).replace(".", ",")
    _lang = getattr(_L, "lang", "de")
    meta = ("%d %s" % (total, i18n.results(_lang))) + " &middot; " + dt2 + " s"
    return page(q, t, inner, meta)

class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = "OpenAmerSearch/1.0"

    def log_message(self, fmt, *a):
        sys.stderr.write("%s %s\n" % (time.strftime("%H:%M:%S"), fmt % a))

    def send(self, code, body, ctype="text/html; charset=utf-8"):
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def redirect(self, loc):
        self.send_response(302)
        self.send_header("Location", loc)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        t0 = time.time()
        u = urllib.parse.urlparse(self.path)
        g = lambda k, d="": (urllib.parse.parse_qs(u.query).get(k) or [d])[0]
        q = g("q").strip()
        src = g("src", "") or g("t", "") or "all"
        _hl = g("hl", "")
        _L.lang = _hl if _hl in i18n.LANGS else i18n.detect(
            self.headers.get("Accept-Language", ""), i18n.config_language())
        try:
            page = max(1, int(g("page", "1") or 1))
        except ValueError:
            page = 1
        if u.path == "/":
            if q:
                return self.redirect("/search?q=" + urllib.parse.quote(q))
            return self.send(200, render_home())
        if u.path == "/search":
            if not q:
                return self.redirect("/")
            log_query(q)
            return self.send(200, render_results(q, src, page, t0))
        if u.path == "/lucky":
            hits, _ = search_index(q or "openamer", 1, 1)
            if hits:
                return self.redirect(hits[0]["url"])
            w = search_web(q or "openamer", 1)
            return self.redirect(w[0]["url"] if w else "/")
        if u.path == "/api/search":
            if src == "web":
                hits, total = search_web(q, 10), 0
                total = len(hits)
            else:
                hits, total = search_index(q, page, 10)
            return self.send(200, json.dumps({"q": q, "src": src, "total": total,
                "ms": round((time.time() - t0) * 1000),
                "hits": hits}, ensure_ascii=False),
                "application/json; charset=utf-8")
        if u.path == "/api/images":
            return self.send(200, json.dumps({"q": q, "images": images(q, 32)},
                             ensure_ascii=False), "application/json; charset=utf-8")
        if u.path == "/api/news":
            return self.send(200, json.dumps({"q": q, "news": news(q, 25)},
                             ensure_ascii=False), "application/json; charset=utf-8")
        if u.path == "/api/videos":
            return self.send(200, json.dumps({"q": q, "videos": videos(q, 16)},
                             ensure_ascii=False), "application/json; charset=utf-8")
        if u.path == "/api/ai":
            srcs, _ = search_index(q, 1, 6)
            if not srcs:
                w = search_web(q, 6)
                srcs = [{"title": h["title"], "snippet": h["snippet"], "url": h["url"]} for h in w]
            r = ai_answer(q, srcs) or {}
            r["sources"] = [h.get("url", "") for h in srcs[:6]]
            r["model"] = r.get("model") or ""
            return self.send(200, json.dumps(r, ensure_ascii=False),
                             "application/json; charset=utf-8")
        if u.path == "/suggest":
            return self.send(200, json.dumps({"q": q, "suggestions": suggest(q)}),
                             "application/json; charset=utf-8")
        if u.path == "/goto":
            try:
                pid = int(g("id", "0"))
            except ValueError:
                return self.redirect("/")
            c = con()
            r = c.execute("SELECT url FROM pages WHERE id=?", (pid,)).fetchone()
            if r:
                c.execute("INSERT INTO clicks(page_id,q,ts) VALUES(?,?,?)",
                          (pid, q[:200], time.time()))
                c.commit()
            c.close()
            return self.redirect(r["url"] if r else "/")
        if u.path == "/stats":
            return self.send(200, render_stats())
        if u.path.startswith("/static/"):
            fn = os.path.basename(u.path)
            fp = os.path.join(STATIC, fn)
            if os.path.isfile(fp):
                ct = "text/css" if fn.endswith(".css") else "application/javascript"
                if fn.endswith(".svg"):
                    ct = "image/svg+xml"
                with open(fp, "rb") as f:
                    return self.send(200, f.read(), ct)
        return self.send(404, "<h1>404</h1>")

def main():
    # clicks table lives here so the indexer schema stays crawl-only
    c = con()
    c.execute("""CREATE TABLE IF NOT EXISTS clicks(page_id INTEGER, q TEXT, ts REAL)""")
    c.execute("CREATE INDEX IF NOT EXISTS ix_clicks ON clicks(page_id)")
    c.commit(); c.close()
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), H)
    print(f"OpenAmer Search on http://127.0.0.1:{PORT}  (db={DB_PATH})", flush=True)
    srv.serve_forever()

if __name__ == "__main__":
    main()
