"""``openamer search`` — the local OpenAmer web search engine.

The engine lives in ``apps/websearch`` (own crawler, own SQLite FTS5 index,
own ranking).  This subcommand starts it on 127.0.0.1:8090 and opens the UI.
"""
import json
import os
import sqlite3
import subprocess
import sys
import time
import urllib.parse
import urllib.request
import webbrowser
from pathlib import Path

PORT = 8090


def app_dir():
    """Locate apps/websearch in the install home or the source checkout."""
    cands = []
    env = os.environ.get("OPENAMER_HOME")
    if env:
        cands.append(Path(env) / "apps" / "websearch")
    cands.append(Path(__file__).resolve().parents[1] / "apps" / "websearch")
    for c in cands:
        if (c / "app" / "server.py").is_file():
            return c
    return None


def _up():
    try:
        return urllib.request.urlopen("http://127.0.0.1:%d/" % PORT, timeout=2).status == 200
    except Exception:
        return False


def _pages(d):
    db = d / "data" / "search.db"
    if not db.is_file():
        return 0
    try:
        con = sqlite3.connect(str(db))
        n = con.execute("SELECT COUNT(*) FROM pages").fetchone()[0]
        con.close()
        return int(n)
    except Exception:
        return 0


def _start(d):
    subprocess.Popen([sys.executable, str(d / "app" / "server.py")], cwd=str(d),
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(60):
        time.sleep(0.25)
        if _up():
            return True
    return False


def cmd_search(args):
    d = app_dir()
    if not d:
        print("OpenAmer Search is missing (apps/websearch not found).", file=sys.stderr)
        return 1
    if args.status:
        print(json.dumps({"running": _up(), "pages": _pages(d), "dir": str(d),
                          "url": "http://127.0.0.1:%d/" % PORT}))
        return 0
    if args.index:
        return subprocess.call([sys.executable, str(d / "app" / "indexer.py"),
                                "wikicrawl", "--n", str(args.index)], cwd=str(d))
    if not _up() and not _start(d):
        print("Could not start the search server on 127.0.0.1:%d" % PORT, file=sys.stderr)
        return 1
    url = "http://127.0.0.1:%d/" % PORT
    q = " ".join(args.query).strip()
    sep = "?"
    if q:
        url += sep + "q=" + urllib.parse.quote(q)
        sep = "&"
    if args.lang:
        url += sep + "hl=" + urllib.parse.quote(args.lang)
    print(url)
    if not args.no_browser:
        webbrowser.open(url)
    return 0


def build_search_parser(subparsers) -> None:
    """Attach the ``search`` top-level command."""
    p = subparsers.add_parser(
        "search", help="Open the local OpenAmer web search engine (own index + live web)")
    p.add_argument("query", nargs="*", help="query to search for")
    p.add_argument("--status", action="store_true",
                   help="show whether the engine is running and how many pages it indexed")
    p.add_argument("--index", type=int, default=0, metavar="N",
                   help="index N Wikipedia articles into the local index")
    p.add_argument("--lang", default="", help="UI language code (de, en, es, ...)")
    p.add_argument("--no-browser", action="store_true",
                   help="start the server without opening a browser")
    p.set_defaults(func=cmd_search)
