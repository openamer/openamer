#!/usr/bin/env python3
"""OpenAmer Search - crawler + FTS5 index builder.

Own index, own ranking. No external search API needed for indexing.
Only stdlib + (optional) ddgs for the live-web fallback in the server.
"""
import argparse, hashlib, json, os, re, sqlite3, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse, urldefrag, quote
from urllib.robotparser import RobotFileParser
import urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.abspath(os.path.join(HERE, "..", "data", "search.db"))
UA = "OpenAmerSearch/1.0 (self-hosted indexer; +https://openamer.com)"
SKIP_EXT = (".jpg",".jpeg",".png",".gif",".svg",".webp",".pdf",".zip",".gz",".exe",
            ".mp3",".mp4",".avi",".mkv",".ico",".css",".js",".woff",".woff2",".ttf")
SKIP_HOSTS = ("duckduckgo.com","google.com","facebook.com","twitter.com","x.com",
              "instagram.com","tiktok.com","pinterest.com","amazon.com","youtube.com")


class Extract(HTMLParser):
    """Pulls title, meta description, visible text, outbound links."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""; self.desc = ""; self.text = []
        self.links = []; self.skip = 0; self.lang = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style", "noscript", "svg"):
            self.skip += 1
        if tag == "html" and a.get("lang"):
            self.lang = a["lang"][:12]
        if tag == "meta" and (a.get("name") or "").lower() == "description":
            self.desc = (a.get("content") or "").strip()[:400]
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript", "svg") and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if self.skip:
            return
        s = data.strip()
        if not s:
            return
        if not self.title:
            pass
        self.text.append(s)

    def result(self):
        body = re.sub(r"\s+", " ", " ".join(self.text)).strip()
        return body


SCHEMA = """
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS pages(
  id INTEGER PRIMARY KEY, url TEXT UNIQUE NOT NULL, domain TEXT NOT NULL,
  title TEXT DEFAULT '', description TEXT DEFAULT '', body TEXT DEFAULT '',
  lang TEXT DEFAULT '', fetched_at REAL DEFAULT 0, status INTEGER DEFAULT 0,
  content_hash TEXT DEFAULT '', depth INTEGER DEFAULT 0, rank REAL DEFAULT 1.0);
CREATE VIRTUAL TABLE IF NOT EXISTS pages_fts USING fts5(
  title, description, body, content='pages', content_rowid='id',
  tokenize="unicode61 remove_diacritics 2");
CREATE TRIGGER IF NOT EXISTS pages_ai AFTER INSERT ON pages BEGIN
  INSERT INTO pages_fts(rowid,title,description,body)
  VALUES(new.id,new.title,new.description,new.body); END;
CREATE TRIGGER IF NOT EXISTS pages_ad AFTER DELETE ON pages BEGIN
  INSERT INTO pages_fts(pages_fts,rowid,title,description,body)
  VALUES('delete',old.id,old.title,old.description,old.body); END;
CREATE TRIGGER IF NOT EXISTS pages_au AFTER UPDATE ON pages BEGIN
  INSERT INTO pages_fts(pages_fts,rowid,title,description,body)
  VALUES('delete',old.id,old.title,old.description,old.body);
  INSERT INTO pages_fts(rowid,title,description,body)
  VALUES(new.id,new.title,new.description,new.body); END;
CREATE TABLE IF NOT EXISTS links(src INTEGER, dst INTEGER, UNIQUE(src,dst));
CREATE TABLE IF NOT EXISTS frontier(url TEXT PRIMARY KEY, depth INTEGER,
  queued_at REAL, status TEXT DEFAULT 'new');
CREATE TABLE IF NOT EXISTS queries(q TEXT PRIMARY KEY, hits INTEGER DEFAULT 1,
  last REAL DEFAULT 0);
"""

def db(path=DB_PATH):
    con = sqlite3.connect(path, timeout=30)
    con.executescript(SCHEMA)
    con.commit()
    return con


def norm(url):
    url, _ = urldefrag(url.strip())
    if not url.lower().startswith(("http://", "https://")):
        return None
    u = urlparse(url)
    if not u.netloc:
        return None
    return f"{u.scheme}://{u.netloc}{u.path}" + (f"?{u.query}" if u.query else "")

def should_skip(url):
    u = urlparse(url)
    host = (u.hostname or "").lower()
    if not host or any(host.endswith(h) for h in SKIP_HOSTS):
        return True
    if u.path.lower().endswith(SKIP_EXT):
        return True
    if len(url) > 300:
        return True
    return False

_robots = {}
def allowed(url):
    u = urlparse(url)
    host = u.netloc
    rp = _robots.get(host)
    if host not in _robots:
        rp = RobotFileParser()
        try:
            rp.set_url(f"{u.scheme}://{host}/robots.txt")
            rp.read()
        except Exception:
            rp = None
        _robots[host] = rp
    if rp is None:
        return True
    try:
        return rp.can_fetch(UA, url)
    except Exception:
        return True

def fetch(url, timeout=12):
    req = urllib.request.Request(url, headers={"User-Agent": UA,
        "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
        "Accept-Language": "de-DE,de;q=0.8,en;q=0.6"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            ctype = r.headers.get("Content-Type", "")
            if "html" not in ctype and "xml" not in ctype:
                return (r.status, ctype, "")
            raw = r.read(900_000)
            enc = "utf-8"
            m = re.search(rb'charset=["\']?([\w\-]+)', ctype.encode() + raw[:2000])
            if m:
                enc = m.group(1).decode("ascii", "ignore")
            try:
                return (r.status, ctype, raw.decode(enc, "replace"))
            except LookupError:
                return (r.status, ctype, raw.decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        return (e.code, "", "")
    except Exception:
        return (0, "", "")


def index_page(con, url, html, depth=0):
    m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    title = re.sub(r"\s+", " ", m.group(1)).strip()[:200] if m else ""
    ex = Extract()
    try:
        ex.feed(html)
    except Exception:
        return 0
    body = ex.result()
    if len(body) < 150:
        return 0
    desc = ex.desc or body[:220]
    h = hashlib.sha1(body.encode("utf-8", "ignore")).hexdigest()[:16]
    dom = (urlparse(url).hostname or "").lower()
    row = con.execute("SELECT id, content_hash FROM pages WHERE url=?", (url,)).fetchone()
    if row and row[1] == h:
        return 0
    con.execute("""INSERT INTO pages(url,domain,title,description,body,lang,
        fetched_at,status,content_hash,depth) VALUES(?,?,?,?,?,?,?,?,?,?)
        ON CONFLICT(url) DO UPDATE SET title=excluded.title,
        description=excluded.description, body=excluded.body,
        lang=excluded.lang, fetched_at=excluded.fetched_at,
        status=excluded.status, content_hash=excluded.content_hash""",
        (url, dom, title, desc, body, ex.lang, time.time(), 200, h, depth))
    pid = con.execute("SELECT id FROM pages WHERE url=?", (url,)).fetchone()[0]
    links = 0
    for href in ex.links:
        nu = norm(urljoin(url, href))
        if not nu or nu == url or should_skip(nu):
            continue
        if (urlparse(nu).hostname or "").lower() != dom:
            continue
        con.execute("INSERT OR IGNORE INTO links(src,dst) SELECT ?, id FROM pages WHERE url=?", (pid, nu))
        con.execute("INSERT OR IGNORE INTO frontier(url,depth,queued_at) VALUES(?,?,?)",
                    (nu, depth + 1, time.time()))
        links += 1
    return links

def crawl(con, max_pages=300, max_depth=2, workers=8):
    done = 0
    t0 = time.time()
    while done < max_pages:
        rows = con.execute("""SELECT url, depth FROM frontier WHERE status='new'
            AND depth<=? ORDER BY depth, queued_at LIMIT ?""",
            (max_depth, min(workers, max_pages - done))).fetchall()
        if not rows:
            break
        def job(r):
            url, depth = r
            con2 = db()
            con2.execute("UPDATE frontier SET status='fetching' WHERE url=?", (url,))
            con2.commit()
            st, ct, html = fetch(url) if allowed(url) else (0, "", "")
            n = 0
            if html:
                try:
                    n = index_page(con2, url, html, depth)
                except Exception:
                    n = 0
            con2.execute("UPDATE frontier SET status=? WHERE url=?",
                         ("done" if html else "fail", url))
            con2.commit()
            con2.close()
            return (url, len(html), n)
        with ThreadPoolExecutor(max_workers=workers) as ex:
            for url, ln, n in ex.map(job, rows):
                done += 1
                if done % 25 == 0 or done <= 3:
                    print(f"[{done}/{max_pages}] {ln:7d}b  {url[:90]}", flush=True)
        con.commit()
        print(f"  .. {done} pages in {time.time()-t0:.0f}s", flush=True)
    return done


def pagerank(con, iters=12, d=0.85):
    ids = [r[0] for r in con.execute("SELECT id FROM pages")]
    n = len(ids)
    if not n:
        return 0
    con.execute("CREATE INDEX IF NOT EXISTS ix_links_dst ON links(dst)")
    out = {}
    for s, c in con.execute("SELECT src, COUNT(*) FROM links GROUP BY src"):
        out[s] = c
    inbound = {}
    for s, t in con.execute("SELECT src, dst FROM links"):
        inbound.setdefault(t, []).append(s)
    r = {i: 1.0 / n for i in ids}
    for _ in range(iters):
        nr = {}
        dang = sum(r[i] for i in ids if not out.get(i))
        for i in ids:
            s = d * dang / n
            for src in inbound.get(i, ()):
                s += d * r.get(src, 0) / out.get(src, 1)
            nr[i] = s + (1 - d) / n
        r = nr
    con.executemany("UPDATE pages SET rank=? WHERE id=?", [(v, k) for k, v in r.items()])
    con.commit()
    return n

def seeds_wikipedia(n=100, lang="de"):
    url = (f"https://{lang}.wikipedia.org/w/api.php?action=query&list=random"
           f"&rnnamespace=0&rnlimit={min(n,500)}&format=json")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    data = json.loads(urllib.request.urlopen(req, timeout=20).read())
    return [f"https://{lang}.wikipedia.org/wiki/" + quote(p["title"].replace(" ", "_"))
            for p in data["query"]["random"]]

def wikicrawl(con, n=200, lang="de", batch=20):
    """Wikipedia via official API (robots.txt blocks generic crawlers)."""
    got = 0
    while got < n:
        url = (f"https://{lang}.wikipedia.org/w/api.php?action=query&generator=random"
               f"&grnnamespace=0&grnlimit={batch}&prop=extracts|info&explaintext=1"
               f"&inprop=url&exlimit=max&format=json&formatversion=2")
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            data = json.loads(urllib.request.urlopen(req, timeout=25).read())
        except Exception as e:
            print("wiki api fail:", e)
            break
        pages = data.get("query", {}).get("pages", [])
        for pg in pages:
            body = (pg.get("extract") or "").strip()
            if len(body) < 200:
                continue
            con.execute("""INSERT INTO pages(url,domain,title,description,body,lang,
                fetched_at,status,content_hash,depth) VALUES(?,?,?,?,?,?,?,?,?,0)
                ON CONFLICT(url) DO NOTHING""",
                (pg["fullurl"], f"{lang}.wikipedia.org", pg["title"], body[:220],
                 body, lang, time.time(), 200,
                 hashlib.sha1(body.encode()).hexdigest()[:16]))
            got += 1
        con.commit()
        print(f"  wiki {lang}: {got}/{n}", flush=True)
    return got

def _wiki_api(url, tries=5):
    """Wikimedia API with backoff: a bulk run hits 429 within seconds otherwise."""
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            return json.loads(urllib.request.urlopen(req, timeout=25).read())
        except Exception as e:
            last = e
            if "429" in str(e) or "503" in str(e):
                time.sleep(2.0 * (i + 1))
                continue
            raise
    raise last

def wikicats(con, cats, lang="de", per=500, depth=1):
    """Index whole articles of Wikipedia categories via generator=categorymembers.

    generator + exlimit=max returns full plaintext extracts (20 per request);
    the plain titles= path silently drops to 1 article per call.
    """
    seen, total = set(), 0
    queue = [(c, 0) for c in cats]
    while queue:
        cat, dep = queue.pop(0)
        cont = {}
        got = 0
        while True:
            q = {"action": "query", "generator": "categorymembers",
                 "gcmtitle": "Kategorie:" + cat, "gcmlimit": "50",
                 "gcmtype": "page|subcat", "prop": "extracts|info",
                 "explaintext": "1", "inprop": "url", "exlimit": "max",
                 "format": "json"}
            q.update(cont)
            try:
                d = _wiki_api("https://%s.wikipedia.org/w/api.php?%s" % (
                    lang, urllib.parse.urlencode(q)))
            except Exception as e:
                print("  cat fail", cat, str(e)[:70]); break
            for pg in d.get("query", {}).get("pages", {}).values():
                t = pg["title"]
                if t.startswith(("Kategorie:", "Category:")):
                    if dep < depth:
                        queue.append((t.split(":", 1)[1], dep + 1))
                    continue
                body = (pg.get("extract") or "").strip()
                if len(body) < 200 or t in seen:
                    continue
                seen.add(t)
                con.execute("""INSERT INTO pages(url,domain,title,description,body,lang,
                    fetched_at,status,content_hash,depth) VALUES(?,?,?,?,?,?,?,?,?,0)
                    ON CONFLICT(url) DO NOTHING""",
                    (pg.get("fullurl") or ("https://%s.wikipedia.org/wiki/%s" % (
                        lang, urllib.parse.quote(t.replace(" ", "_")))),
                     "%s.wikipedia.org" % lang, t, body[:220],
                     body, lang, time.time(), 200,
                     hashlib.sha1(body.encode()).hexdigest()[:16]))
                total += 1
                got += 1
                if total >= per:
                    break
            con.commit()
            time.sleep(0.6)
            if total >= per or "continue" not in d:
                break
            cont = {k: v for k, v in d["continue"].items()}
        print("  cat %-28s dep=%d -> %d pages (total %d)" % (cat[:28], dep, got, total), flush=True)
        if total >= per:
            break
    return total

def main(argv=None):
    ap = argparse.ArgumentParser(description="OpenAmer Search indexer")
    sub = ap.add_subparsers(dest="cmd")
    c = sub.add_parser("crawl")
    c.add_argument("--seeds", default=os.path.join(HERE, "..", "data", "seeds.txt"))
    c.add_argument("--max-pages", type=int, default=300)
    c.add_argument("--depth", type=int, default=2)
    c.add_argument("--workers", type=int, default=8)
    c.add_argument("--also-wiki", type=int, default=0, help="add N random wikipedia articles")
    sub.add_parser("pagerank")
    s = sub.add_parser("seeds")
    s.add_argument("--wikipedia", type=int, default=100)
    s.add_argument("--lang", default="de")
    w = sub.add_parser("wikicrawl")
    w.add_argument("--n", type=int, default=200)
    w.add_argument("--lang", default="de")
    k = sub.add_parser("wikicats")
    k.add_argument("--lang", default="de")
    k.add_argument("--per", type=int, default=200)
    k.add_argument("--depth", type=int, default=1)
    k.add_argument("cats", nargs="+")
    sub.add_parser("status")
    a = ap.parse_args(argv)
    con = db()
    if a.cmd == "seeds":
        urls = seeds_wikipedia(a.wikipedia, a.lang)
        open(os.path.join(HERE, "..", "data", "seeds.txt"), "w", encoding="utf-8").write("\n".join(urls))
        print(f"wrote {len(urls)} seeds")
    elif a.cmd == "crawl":
        seeds = [l.strip() for l in open(a.seeds, encoding="utf-8")
                 if l.strip() and not l.startswith("#")]
        if a.also_wiki:
            seeds += seeds_wikipedia(a.also_wiki)
        for u in seeds:
            nu = norm(u)
            if nu and not should_skip(nu):
                con.execute("INSERT OR IGNORE INTO frontier(url,depth,queued_at) VALUES(?,?,?)",
                            (nu, 0, time.time()))
        con.commit()
        print(f"seeds queued: {len(seeds)}  depth={a.depth}  max_pages={a.max_pages}")
        n = crawl(con, a.max_pages, a.depth, a.workers)
        print(f"crawled {n} pages, indexing pagerank ...")
        print("pagerank on", pagerank(con), "pages")
    elif a.cmd == "wikicrawl":
        print("wiki pages:", wikicrawl(con, a.n, a.lang))
    elif a.cmd == "wikicats":
        print("cat pages:", wikicats(con, a.cats, a.lang, a.per, a.depth))
        print("pagerank on", pagerank(con), "pages")
    elif a.cmd == "pagerank":
        print("pagerank on", pagerank(con), "pages")
    elif a.cmd == "status":
        q = lambda s: con.execute(s).fetchone()[0]
        print("pages      :", q("SELECT COUNT(*) FROM pages"))
        print("links      :", q("SELECT COUNT(*) FROM links"))
        print("frontier   :", q("SELECT COUNT(*) FROM frontier"),
              "new:", q("SELECT COUNT(*) FROM frontier WHERE status='new'"))
        print("index bytes:", q("SELECT COALESCE(SUM(LENGTH(body)),0) FROM pages"))
    else:
        ap.print_help()
    con.close()

if __name__ == "__main__":
    main()
