#!/usr/bin/env python3
"""Start OpenAmer Search and open it in the browser.

    python apps/websearch/run.py

On first start (no index yet) it seeds the index from Wikipedia so the
search box is not empty. Everything else stays local on 127.0.0.1:8090.
"""
import os
import subprocess
import sys
import time
import urllib.request
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(ROOT, "app")
PORT = 8090
URL = "http://127.0.0.1:%d/" % PORT


def up():
    try:
        return urllib.request.urlopen(URL, timeout=2).status == 200
    except Exception:
        return False


def main():
    db = os.path.join(ROOT, "data", "search.db")
    if not os.path.exists(db):
        print("No index yet - seeding 200 Wikipedia articles ...", flush=True)
        subprocess.call([sys.executable, os.path.join(APP, "indexer.py"),
                         "wikicrawl", "--n", "200"], cwd=ROOT)
    if not up():
        subprocess.Popen([sys.executable, os.path.join(APP, "server.py")], cwd=ROOT)
        for _ in range(60):
            time.sleep(0.25)
            if up():
                break
    print("OpenAmer Search:", URL, flush=True)
    webbrowser.open(URL)


if __name__ == "__main__":
    main()
