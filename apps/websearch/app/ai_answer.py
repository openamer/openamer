#!/usr/bin/env python3
"""KI-Uebersicht: a grounded answer built from the search hits.

Uses a keyless OpenAI-compatible endpoint (Pollinations) and caches every
answer in SQLite so a repeated query costs nothing. Falls back to the local
Mini-OpenAmer core (127.0.0.1:8081) when the cloud route is down.
"""
import json, sqlite3, time, urllib.request

AI_URL = "https://text.pollinations.ai/openai"
AI_MODEL = "openai-fast"
LOCAL_URL = "http://127.0.0.1:8081/v1/chat/completions"

def _db():
    import os
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "search.db")
    con = sqlite3.connect(p, timeout=20)
    con.execute("CREATE TABLE IF NOT EXISTS ai_cache("
                "q TEXT PRIMARY KEY, answer TEXT, sources TEXT, ts REAL)")
    return con

SYS = ("Du bist die KI-Uebersicht einer Suchmaschine. Antworte auf Deutsch in 2 bis 4 "
       "Saetzen, ausschliesslich gestuetzt auf die gegebenen Quellen. Setze nach jeder "
       "Aussage die Quellennummer in eckigen Klammern, z.B. [1]. Reichen die Quellen "
       "nicht, sage das kurz. Keine Einleitung, keine Wiederholung der Frage.")


def _prompt(q, sources):
    parts = []
    for i, h in enumerate(sources[:6], 1):
        t = (h.get("title") or "")[:120]
        b = (h.get("snippet") or "")[:400]
        parts.append("[%d] %s -- %s" % (i, t, b))
    return "Frage: %s\n\nQuellen:\n%s" % (q, "\n".join(parts))

def _call(url, payload, timeout=22):
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        d = json.loads(r.read().decode("utf-8", "replace"))
    return (d["choices"][0]["message"]["content"] or "").strip()

def answer(q, sources):
    """Return {"answer": str, "cached": bool, "model": str} or None."""
    q = " ".join((q or "").split())[:200]
    if not q or not sources:
        return None
    con = _db()
    row = con.execute("SELECT answer, ts FROM ai_cache WHERE q = ?", (q.lower(),)).fetchone()
    if row and time.time() - row[1] < 86400 * 7:
        con.close()
        return {"answer": row[0], "cached": True, "model": AI_MODEL}
    msgs = [{"role": "system", "content": SYS},
            {"role": "user", "content": _prompt(q, sources)}]
    text = ""
    model = AI_MODEL
    try:
        text = _call(AI_URL, {"model": AI_MODEL, "messages": msgs, "max_tokens": 320})
    except Exception:
        try:
            text = _call(LOCAL_URL, {"model": "mini-openamer", "messages": msgs, "max_tokens": 220}, 40)
            model = "mini-openamer"
        except Exception:
            text = ""
    if not text:
        return None
    con.execute("INSERT OR REPLACE INTO ai_cache(q, answer, sources, ts) VALUES (?,?,?,?)",
                (q.lower(), text, json.dumps([h.get("url", "") for h in sources[:6]]), time.time()))
    con.commit()
    con.close()
    return {"answer": text, "cached": False, "model": model}
