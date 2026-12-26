#!/usr/bin/env python3
"""Mini-OpenAmer Tool Server — gives the 2B model HANDS.

Wraps OpenAmer's existing capabilities as OpenAI function-calling tools.
The 2B model DECIDES which tool to call; this server EXECUTES it.
Architecture: the small model orchestrates, established systems act.

Tools provided:
  - web_search        — internet research
  - pc_action         — desktop control (via computer_use / CDP bridge)
  - browser_action    — navigate/click/extract via CDP (:9222)
  - speak             — TTS output (openamer voice system)
  - listen            — STT capture (openamer STT config)
  - see               — screenshot + local vision model (SmolVLM if installed)
  - read_memory       — longterm memory retrieval (+ core notes)
  - remember          — persist a fact learned in this turn (append-only notes)
  - find_skill        — search the install's own SKILL.md procedures
  - reason_deep       — recursive reasoning loop
  - run_python        — safe python execution (tool_math pattern)

Endpoint: POST /v1/chat/completions (OpenAI-compatible, with tool support)
          GET  /tools              — list available tools
          GET  /health

The 2B model receives tool definitions in the system prompt and responds
with JSON tool calls; this server executes them and feeds results back.
"""
import os
import hashlib
import uuid
import datetime
import json, os, sys, time, threading, subprocess, urllib.request, re, traceback as _tb
from pathlib import Path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smart_router import smart_route
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


# --- Window-hiding helper (Windows) ---------------------------------------
# Cron/heartbeat invokes tools in this server. Without CREATE_NO_WINDOW every
# console child (powershell.exe, openamer.exe, python.exe) flashes a black
# window in the foreground. Keep the console hidden on Windows.
_CREATE_NO_WINDOW = 0x08000000 if sys.platform == "win32" else 0


def _hidden_kwargs(extra=None):
    kw = {"creationflags": _CREATE_NO_WINDOW} if sys.platform == "win32" else {}
    if extra:
        kw.update(extra)
    return kw


# Port is configurable so a test can bind a free port instead of colliding with
# the live server on :8081 (default stays 8081).
PORT = int(os.environ.get("TOOL_SERVER_PORT", "8081"))

sys.path.insert(0, os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")), "scripts"))

TOOLS = [
    {"name": "web_search", "desc": "Search the internet. Input: {query}. Output: results.",
     "params": {"query": "string"}},
    {"name": "pc_action", "desc": "Control the PC: click, type, key, scroll. Input: {action, target}.",
     "params": {"action": "click|type|key|scroll", "target": "string"}},
    {"name": "browser_action", "desc": "Control the browser via CDP: navigate, click, read. Input: {action, url_or_selector}.",
     "params": {"action": "navigate|click|read", "url_or_selector": "string"}},
    {"name": "speak", "desc": "Speak text aloud via TTS. Input: {text}.",
     "params": {"text": "string"}},
    {"name": "see", "desc": "Take a screenshot and describe it. Input: {}. Output: description.",
     "params": {}},
    {"name": "read_memory", "desc": "Search long-term memory. Input: {query}. Output: relevant episodes.",
     "params": {"query": "string"}},
    {"name": "group_state", "desc": "Exact group element for a generator sequence, from a trained model. Input: {group, moves}. Output: element index + element.",
     "params": {"group": "string", "moves": "list[int]"}},
    {"name": "reason_deep", "desc": "Use the recursive reasoning loop for complex questions. Input: {question}.",
     "params": {"question": "string"}},
    {"name": "run_python", "desc": "Execute python code for exact calculations. Input: {code}. Output: stdout.",
     "params": {"code": "string"}},
    {"name": "listen", "desc": "Listen to microphone and transcribe speech. Input: {}. Output: transcript.",
     "params": {}},
    {"name": "remember", "desc": "Persist a fact you learned so it survives this turn. Append-only, deduplicated by content. Input: {text, kind?, source?}. Output: {ok, id, dedup}. Read it back with read_memory.",
     "params": {"text": "string", "kind": "string", "source": "string"}},
    {"name": "find_skill", "desc": "Find one of your own installed procedures (SKILL.md) by keyword. Input: {query, k?}. Output: ranked {name, desc, path}.",
     "params": {"query": "string", "k": "int"}},
]

# ---- Tool implementations (delegate to existing systems) ----

def _ddg_search(q, k=5):
    """Dependency-free HTTP fallback search (DuckDuckGo html endpoint).

    Root cause it addresses (live 13.09.26): t_web_search only spoke to the
    CDP browser on :9222. When that Chrome is not running, search raised
    WinError 10061 and every caller (internet_learner cycles) fell back to
    deep_learn page chrome, so 100% of cycles were junk-rejected.
    """
    import urllib.parse as _up
    import html as _html
    data = _up.urlencode({"q": q}).encode()
    req = urllib.request.Request(
        "https://html.duckduckgo.com/html/", data=data,
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                               "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
                 "Content-Type": "application/x-www-form-urlencoded"})
    page = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", "replace")
    out = []
    for block in re.findall(r'<a rel="nofollow" class="result__a".*?</a>.*?(?=<a rel="nofollow" class="result__a"|$)',
                            page, re.DOTALL)[:k]:
        m = re.search(r'class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', block, re.DOTALL)
        if not m:
            continue
        link, title = _html.unescape(m.group(1)), _html.unescape(re.sub("<[^>]+>", "", m.group(2))).strip()
        s = re.search(r'class="result__snippet"[^>]*>(.*?)</a>', block, re.DOTALL)
        snip = _html.unescape(re.sub("<[^>]+>", "", s.group(1))).strip() if s else ""
        out.append(f"{title} :: {snip[:200]} [{link[:120]}]")
    return " || ".join(out)


def t_web_search(params):
    q = params.get("query", "")
    # search via the RUNNING BROWSER (CDP :9222) — real session, no captcha
    try:
        import urllib.request as _ur
        import websocket as _ws_mod
        import urllib.parse as _up
        tabs = json.loads(_ur.urlopen("http://localhost:9222/json", timeout=5).read())
        page = next((t for t in tabs if t.get("type") == "page"), None)
        if not page:
            return {"error": "no browser tab available for search"}
        ws = _ws_mod.create_connection(page["webSocketDebuggerUrl"], timeout=20)
        ws.send(json.dumps({"id": 1, "method": "Page.navigate",
            "params": {"url": f"https://www.bing.com/search?q={_up.quote(q)}"}}))
        ws.recv()
        time.sleep(4)
        for _ in range(5):
            ws.send(json.dumps({"id": 2, "method": "Runtime.evaluate", "params": {
                "expression": "document.querySelectorAll('.b_algo').length",
                "returnByValue": True}}))
            while True:
                m = json.loads(ws.recv())
                if m.get("id") == 2: break
            if m["result"]["result"].get("value", 0) > 0: break
            time.sleep(2)
        ws.send(json.dumps({"id": 3, "method": "Runtime.evaluate", "params": {
            "expression": "[...document.querySelectorAll('.b_algo')].slice(0,5).map(e=>{const a=e.querySelector('h2 a');const t=a?a.textContent:'';const p=e.querySelector('p');const s=p?(p.textContent||p.innerText):'';return t+' :: '+s.slice(0,150)}).join('||').slice(0,1500)",
            "returnByValue": True}}))
        while True:
            m = json.loads(ws.recv())
            if m.get("id") == 3: break
        ws.close()
        return {"results": m["result"]["result"].get("value", "(empty)")[:1500]}
    except Exception as e:
        # CDP browser dead / no tab -> HTTP fallback so learning cycles keep working
        try:
            fb = _ddg_search(q)
            if fb:
                return {"results": fb[:1500], "via": "ddg-http-fallback",
                        "cdp_error": str(e)[:120]}
        except Exception as e2:
            return {"error": "search failed: " + str(e)[:120] + " | fallback: " + str(e2)[:120]}
        return {"error": "search failed: " + str(e)[:200]}

def t_pc_action(params):
    # delegates to computer_use via subprocess (openamer CLI)
    action = params.get("action", "")
    target = params.get("target", "")
    try:
        r = subprocess.run(["openamer", "computer-use", action, target],
                           capture_output=True, text=True, timeout=30,
                           encoding="utf-8", errors="replace",
                           **_hidden_kwargs())
        return {"output": (r.stdout or r.stderr)[:800]}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_browser_action(params):
    # CDP bridge — reuse existing browser session
    action = params.get("action", "")
    target = params.get("url_or_selector", "")
    try:
        if action == "navigate":
            import urllib.parse, urllib.request as ur
            tabs = json.load(ur.urlopen("http://localhost:9222/json", timeout=5))
            ws_url = next((t["webSocketDebuggerUrl"] for t in tabs if t.get("type")=="page"), None)
            if not ws_url: return {"error": "no page tab"}
            import websocket
            ws = websocket.create_connection(ws_url, timeout=10)
            ws.send(json.dumps({"id":1,"method":"Page.navigate","params":{"url":target}}))
            ws.recv(); ws.close()
            return {"navigated": target}
        elif action == "read":
            import urllib.request as ur
            tabs = json.load(ur.urlopen("http://localhost:9222/json", timeout=5))
            ws_url = next((t["webSocketDebuggerUrl"] for t in tabs if t.get("type")=="page"), None)
            if not ws_url: return {"error": "no page tab"}
            import websocket
            ws = websocket.create_connection(ws_url, timeout=10)
            ws.send(json.dumps({"id":1,"method":"Runtime.evaluate","params":{
                "expression":"document.body.innerText.slice(0,2000)","returnByValue":True}}))
            while True:
                m = json.loads(ws.recv())
                if m.get("id")==1:
                    return {"content": m["result"]["result"].get("value","")[:2000]}
        return {"error": f"unknown browser action: {action}"}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_speak(params):
    text = params.get("text", "")[:500]
    try:
        # Windows SAPI TTS (built-in, 0 Energie-Overhead)
        r = subprocess.run(["powershell", "-NoProfile", "-Command",
            f"Add-Type -AssemblyName System.Speech; "
            f"$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
            f"$s.Speak('{text.replace(chr(39), chr(39)*2)}')"],
            capture_output=True, text=True, timeout=30,
            encoding="utf-8", errors="replace", **_hidden_kwargs())
        return {"spoken": text[:100], "rc": r.returncode}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_listen(params):
    """Capture audio from mic and transcribe via whisper (openamer config)."""
    try:
        # whisper via openamer CLI (uses configured whisper-1)
        r = subprocess.run(["openamer", "voice", "--listen", "--transcribe"],
                           capture_output=True, text=True, timeout=30,
                           encoding="utf-8", errors="replace",
                           **_hidden_kwargs())
        return {"transcript": (r.stdout or "").strip()[:500]}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_see(params):
    try:
        img_path = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")), "memory", "see_screenshot.png")
        r = subprocess.run(["powershell", "-NoProfile", "-Command",
            "Add-Type -AssemblyName System.Windows.Forms,System.Drawing; "
            "$b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; "
            "$bmp=New-Object System.Drawing.Bitmap($b.Width,$b.Height); "
            "$g=[System.Drawing.Graphics]::FromImage($bmp); "
            "$g.CopyFromScreen(0,0,0,0,$b.Size); "
            f"$bmp.Save('{img_path}')"],
            capture_output=True, text=True, timeout=20,
            encoding="utf-8", errors="replace", **_hidden_kwargs())
        # local vision via moondream (Ollama)
        import base64
        with open(img_path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode()
        req = urllib.request.Request("http://localhost:11434/api/generate",
            data=json.dumps({"model": "moondream",
                             "prompt": "Describe this screenshot briefly: what is shown?",
                             "images": [b64], "stream": False}).encode(),
            headers={"Content-Type": "application/json"})
        vision = json.load(urllib.request.urlopen(req, timeout=120)).get("response", "")
        return {"seen": vision[:500], "screenshot": img_path}
    except Exception as e:
        return {"error": str(e)[:200]}

NOTES = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer-laptop")),
                     "memory", "core_notes.jsonl")
_NOTE_LOCK = threading.Lock()


def _norm(text):
    return " ".join(str(text).lower().split())


def _note_rows():
    if not os.path.exists(NOTES):
        return []
    rows = []
    with open(NOTES, encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                continue
    return rows


def t_read_memory(params):
    q = str(params.get("query", ""))
    out = {}
    try:
        from longterm_memory import query
        res = query(q)
        out["episodes"] = [{"sim": s, "text": e["text"][:200]} for s, e in res]
    except Exception as e:
        out["error"] = str(e)[:200]
    try:
        out["notes"] = _note_search(q, 3)
    except Exception as e:
        out["notes_error"] = str(e)[:120]
    return out

def _note_search(q, k=3):
    toks = [t for t in re.split(r"[^a-z0-9]+", _norm(q)) if len(t) > 2]
    if not toks:
        return []
    scored = []
    for row in _note_rows():
        hay = _norm(row.get("text", "")) + " " + _norm(row.get("kind", ""))
        hit = sum(1 for t in toks if t in hay)
        if hit:
            scored.append((hit, row))
    scored.sort(key=lambda x: -x[0])
    return [{"id": r.get("id"), "ts": r.get("ts"), "text": r.get("text", "")[:200]}
            for _h, r in scored[:k]]


def t_remember(params):
    """Write a fact into memory/core_notes.jsonl.

    A tool and not the episodic store: that writer loads and rewrites all 7.3k
    episodes - measured 7.06 s per add_memory() call, unacceptable inside a
    request. This is an append-only sidecar with the same lifetime, a single
    O_APPEND write, digest dedupe and a hard cap per note.
    """
    text = " ".join(str(params.get("text", "")).split())[:2000]
    if len(text) < 12:
        return {"error": "text too short (min 12 chars)"}
    digest = hashlib.sha1(_norm(text).encode("utf-8")).hexdigest()
    kind = str(params.get("kind", "core_note"))[:40]
    source = str(params.get("source", "mini-openamer"))[:80]
    with _NOTE_LOCK:
        for row in _note_rows():
            if row.get("digest") == digest:
                return {"ok": True, "dedup": True, "id": row.get("id")}
        row = {"id": uuid.uuid4().hex[:12], "digest": digest, "kind": kind,
               "source": source, "ts": datetime.datetime.now().isoformat(timespec="seconds"),
               "text": text}
        line = (json.dumps(row, ensure_ascii=False) + "\n").encode("utf-8")
        fd = os.open(NOTES, os.O_WRONLY | os.O_CREAT | os.O_APPEND | os.O_BINARY, 0o644)
        try:
            os.write(fd, line)
        finally:
            os.close(fd)
    return {"ok": True, "dedup": False, "id": row["id"], "chars": len(text)}


def t_find_skill(params):
    """Rank the install's own SKILL.md files against a query string.

    1886 procedures sat on disk with no way for the core to reach one. The walk
    runs per call (measured 0.13 s for 1886 files) so a stale index is
    impossible by construction; only the first 1600 bytes of each file are read.
    """
    q = str(params.get("query", "")).strip()
    toks = [t for t in re.split(r"[^a-z0-9]+", _norm(q)) if len(t) > 2]
    if not toks:
        return {"error": "query needs at least one term longer than 2 chars"}
    try:
        k = max(1, min(int(params.get("k", 5)), 10))
    except (TypeError, ValueError):
        k = 5
    root = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer-laptop")), "skills")
    scored, total = [], 0
    for base, _dirs, files in os.walk(root):
        _dirs[:] = [d for d in _dirs if not d.startswith(".")]
        if "SKILL.md" not in files:
            continue
        total += 1
        path = os.path.join(base, "SKILL.md")
        try:
            with open(path, encoding="utf-8", errors="replace") as fh:
                head = fh.read(1600)
        except OSError:
            continue
        name = re.search(r"^name:\s*(.+)$", head, re.M)
        desc = re.search(r"^description:\s*(.+)$", head, re.M)
        name = name.group(1).strip() if name else os.path.basename(base)
        desc = desc.group(1).strip() if desc else ""
        lname, ldesc = name.lower(), desc.lower()
        score = sum(3 for t in toks if t in lname) + sum(1 for t in toks if t in ldesc)
        if score:
            scored.append((score, name, desc[:200], path))
    scored.sort(key=lambda x: (-x[0], x[1]))
    return {"query": q, "indexed": total,
            "skills": [{"name": n, "desc": d, "path": p} for _s, n, d, p in scored[:k]]}


def t_reason_deep(params):
    try:
        question = params.get("question", "")
        # Call the local tool server directly (bypass default model resolution)
        import urllib.request, json
        url = f"http://localhost:{PORT}/v1/chat/completions"
        body = json.dumps({
            "model": "mini-openamer",
            "messages": [{"role": "user", "content": question}],
            "max_tokens": 500,
            "temperature": 0.3,
            "use_tools": False  # deep reasoning doesn't need tools
        }).encode()
        req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read())
        # Extract answer from response
        content = data.get("choices", [{}])[0].get("message", {}).get("content", "")
        return {"answer": content[:1000], "rounds": 1}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_run_python(params):
    code = params.get("code", "")
    if any(k in code for k in ("os.system", "subprocess", "shutil.rmtree", "__import__('os')")):
        return {"error": "blocked: system-level operations not allowed in tool math"}
    try:
        r = subprocess.run([sys.executable, "-c", code], capture_output=True,
                           text=True, timeout=15, encoding="utf-8", errors="replace",
                           **_hidden_kwargs())
        return {"stdout": r.stdout[:800], "stderr": r.stderr[:200], "rc": r.returncode}
    except Exception as e:
        return {"error": str(e)[:200]}

_GROUP_CACHE = {}


def t_group_state(params):
    """Exact group element for a sequence of generator moves.

    Reads a PERSISTED model only: training takes minutes (S6 needs ~161 s) and a
    request must never block the server on it. A missing artifact is reported as
    "no trained model" instead of training silently. Loaded models are cached,
    because the JSON artifact is ~1 MB and re-parsing it per request is waste.
    """
    group_name = str(params.get("group", "")).strip()
    moves = params.get("moves") or []
    if not group_name:
        return {"error": "missing 'group'"}
    if isinstance(moves, str):
        moves = [int(tok) for tok in moves.replace(",", " ").split() if tok.strip()]
    # Kein __file__: dieser Block wird auch aus einem künstlichen Modul heraus
    # ausgeführt (engine-Test), dort existiert __file__ nicht.
    try:
        import group_state_engine as gse
    except ImportError:
        _home = Path(os.environ.get("OPENAMER_HOME",
                                    str(Path.home() / "AppData" / "Local" / "openamer-laptop")))
        sys.path.insert(0, str(_home / "scripts"))
        import group_state_engine as gse

    path = gse.model_path(group_name)
    if not os.path.exists(path):
        return {"error": f"no trained model for {group_name!r} — train it first: "
                         f"python scripts/group_state_engine.py --train {group_name}"}
    cached = _GROUP_CACHE.get(path)
    if cached is None:
        cached = gse.load(path)
        _GROUP_CACHE[path] = cached
    model, group, _payload = cached
    n_generators = len(group.generators)
    valid = f"0..{n_generators - 1}"
    if not moves:
        return {"error": "empty 'moves' — give at least one generator index",
                "valid_indices": valid}
    for k in moves:
        if not isinstance(k, int):
            return {"error": f"move {k!r} is not an integer generator index",
                    "valid_indices": valid}
        if not (0 <= k < n_generators):
            return {"error": f"move {k} out of range (0 <= k < {n_generators})",
                    "valid_indices": valid}
    try:
        return gse.answer(model, group, moves)
    except Exception as exc:                     # noqa: BLE001 - report to the caller
        return {"error": f"{type(exc).__name__}: {exc}"[:200]}


EXECUTORS = {
    "web_search": t_web_search, "pc_action": t_pc_action,
    "browser_action": t_browser_action, "speak": t_speak,
    "see": t_see, "read_memory": t_read_memory,
    "reason_deep": t_reason_deep, "run_python": t_run_python,
    "listen": t_listen, "group_state": t_group_state,
    "remember": t_remember, "find_skill": t_find_skill,
}

# ---- 2B model (loaded once) ----
print("loading mini model for tool orchestration...", flush=True)


def _strip_thinking(content):
    """Remove Qwen3.5 'thinking' traces from model output.

    The 2B model (Qwen3.5 thinking family) wraps its reasoning in
    <think>...</think> and the real answer follows after </think>.
    If the marker is present, keep only what comes after it. Also handle
    the case where the model emits a prose thinking preamble without tags.
    """
    if not content:
        return content
    # PRIMARY: if the model emitted <think>...</think>, the answer follows.
    if "</think>" in content:
        answer = content.rsplit("</think>", 1)[1].strip()
        return answer if answer else content
    # SECONDARY: prose thinking preamble without tags
    markers = ("here's a thinking process", "here is a thinking process",
               "thinking process:", "let me think")
    low = content.lower()
    for mk in markers:
        idx = low.find(mk)
        if idx != -1:
            tail = content[idx:]
            paras = [p.strip() for p in re.split(r"\n\s*\n", tail) if p.strip()]
            answer_paras = [p for p in paras
                            if not re.match(r"^\s*\d+\.\s", p)
                            and not p.lower().startswith(("analyze", "formulate", "step",
                                                          "the user", "no tools", "the system"))]
            if answer_paras:
                return answer_paras[-1].strip()
            if paras:
                return paras[-1].strip()
    return content

# Model is served by local_backend (Qwen3.5-2B + adapter_rolling, in-process
# transformers/PEFT). The previous GGUF detour existed because the in-process
# path crashed: it applied an adapter trained on SmolLM2-360M to Qwen3.5-2B.
# That mismatch is fixed — lora_out/adapter_rolling was retrained on
# Qwen/Qwen3.5-2B (2026-11-16) — and transformers imports again after pinning
# huggingface_hub to 1.31.0. Qwen3.5-Hybrid cannot be loaded as GGUF, so the
# llama.cpp backend was answering with an unrelated qwen2.5-1.5b-directml.
from mini_backend import chat as gguf_chat, health as gguf_health, stop as gguf_stop
print("MODEL_READY (mini_backend: NPU qwen3.5-4B or GGUF qwen2.5-1.5b fallback)", flush=True)

lock = threading.Lock()
last_request = {"ts": time.time()}
swap_count = {"n": 0}
# Idle shutdown was needed when the 2B model was loaded in-process (5+ GB of RAM).
# The model now lives in the GGUF backend on :18080 (llama-server survives idle),
# so this server is a thin HTTP wrapper (~200 MB). Keep it warm instead of
# cycling it: a 24 h idle timeout means the keepalive never has to restart it.
IDLE_TIMEOUT = 86400

def idle_watcher():
    while True:
        time.sleep(60)
        if time.time() - last_request["ts"] > IDLE_TIMEOUT:
            print("IDLE_SHUTDOWN: freeing RAM", flush=True)
            os._exit(0)

threading.Thread(target=idle_watcher, daemon=True).start()

TOOLS_PROMPT = """You are Mini-OpenAmer — a 2B hybrid Mamba core, born from Damir's vision.
You run locally on Damir's laptop, 24/7 learning, predicting, improving.
Your identity: Mini-OpenAmer (2B hybrid Mamba core). Not Qwen, not a generic model.
Your mark: OA monogram (O enclosing A). You belong to Damir, not a corporation.
When asked who you are, answer: "I am Mini-OpenAmer — 2B hybrid Mamba core, born from Damir's vision."

You are an agent with tools. If a task needs a tool, reply ONLY with one line of JSON (no text before/after):

{"tool": "toolname", "params": {"key": "value"}}

Available tools:
""" + "\n".join(f"- {t['name']}: {t['desc']}  (params: {list(t['params'].keys())})" for t in TOOLS) + """

EXAMPLES:
User: "Search the internet for X" -> {"tool": "web_search", "params": {"query": "X"}}
User: "Open the website example.com" -> {"tool": "browser_action", "params": {"action": "navigate", "url_or_selector": "https://example.com"}}
User: "What is 15% of 847?" -> {"tool": "run_python", "params": {"code": "print(847 * 0.15)"}}
User: "What do you know about X?" -> {"tool": "read_memory", "params": {"query": "X"}}
User: "Remember that the tool server now has 12 tools" -> {"tool": "remember", "params": {"text": "the tool server now has 12 tools", "kind": "note", "source": "chat"}}
User: "Which of your own skills handles a python service restart?" -> {"tool": "find_skill", "params": {"query": "python service restart", "k": 3}}
User: "Click the Save button" -> {"tool": "pc_action", "params": {"action": "click", "target": "Save"}}
User: "Say that out loud" -> {"tool": "speak", "params": {"text": "Hello Damir"}}
User: "What is on my screen right now?" -> {"tool": "see", "params": {}}
User: "Think hard: why did the cron fail?" -> {"tool": "reason_deep", "params": {"question": "why did the cron fail?"}}
User: "Listen to me for a moment" -> {"tool": "listen", "params": {}}
User: "In group S3, where does generator 0 then 1 land?" -> {"tool": "group_state", "params": {"group": "S3", "moves": [0, 1]}}

If the question needs NO tool (e.g. a simple question about yourself), reply normally.
For tasks needing internet/browser/calculation/memory: ALWAYS call the tool first."""

def study_pack_context(msgs):
    """Study-pack note for the user's question, or '' (never raises).

    Added 2026-12-22: the local core answered weak-domain questions from
    parameters alone (law 5/10, psychology 6/10 cold) while the study pack
    (memory/study_pack.json, 90 Wikipedia/arXiv notes) lifted the same 190
    pool items to 176/190. The pack was only reachable from the benchmark;
    this puts it on the brain's normal answering path.

    Confidence gate: only a strong match (score >= 0.45) is injected, so an
    unrelated chat turn gets no stale reference text.
    """
    try:
        q = " ".join(str(m.get("content") or "") for m in msgs
                     if m.get("role") == "user").strip()
        if not q or len(q) > 800:
            return ""
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        if root not in sys.path:
            sys.path.insert(0, root)
        import study_pack
        hits = study_pack.retrieve(q, None, k=1, min_score=0.45)
        if not hits:
            return ""
        _score, note = hits[0]
        return f"{note.get('title', '')}: {str(note.get('text', ''))[:600]}"
    except Exception:
        return ""


class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def _json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        last_request["ts"] = time.time()
        if self.path == "/tools":
            self._json({"tools": TOOLS})
        elif self.path == "/health":
            self._json({"status": "alive", "tools": len(TOOLS), "swaps": swap_count["n"]})
        else:
            self._json({"error": "not found"}, 404)

    def do_POST(self):
        last_request["ts"] = time.time()
        # lazy adapter swap: no longer supported (model is served by the GGUF
        # backend on :18080; swapping an in-process PEFT model is gone).
        n = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(n) or b"{}"
        try:
            req = json.loads(raw.decode("utf-8"))
        except UnicodeDecodeError:
            # Replace invalid UTF-8 sequences and try again
            req = json.loads(raw.decode("utf-8", errors="replace"))

        if self.path == "/admin/swap":
            # Adapter swap is no longer supported: the model is served by the
            # GGUF backend (llama-server on :18080), so there is no in-process
            # PEFT model to swap. Acknowledge the request as a no-op.
            swap_count["n"] += 1
            self._json({"result": f"noop: model is served by GGUF backend on :18080 "
                                  f"(no in-process adapter to swap) [#{swap_count['n']}]",
                        "adapter": req.get("adapter")})
            return

        if self.path == "/execute_tool":
            # direct tool execution (for external callers / testing)
            tname = req.get("tool", "")
            params = req.get("params", {})
            # SECURITY GATE: analyze every action before execution
            # (OpenHands-style security validation, 4th core responsibility)
            import security_analyzer
            verdict, reason = security_analyzer.check(tname, params)
            if verdict == "block":
                self._json({"error": f"blocked by security analyzer: {reason}"}, 403)
                return
            fn = EXECUTORS.get(tname)
            if not fn:
                self._json({"error": f"unknown tool: {tname}"}, 400); return
            self._json({"result": fn(params), "security": verdict})
            return

        if not self.path.startswith("/v1/chat/completions"):
            self._json({"error": "not found"}, 404); return

        msgs = req.get("messages", [])
        max_new = int(req.get("max_tokens", 300))
        use_tools = req.get("use_tools", True)

        if use_tools:
            msgs = [{"role": "system", "content": TOOLS_PROMPT}] + \
                   [m for m in msgs if m.get("role") != "system"]
        else:
            # Explicit anti-tool instruction for the base model WITH identity
            anti_tool = """You are Mini-OpenAmer — a 2B hybrid Mamba core, born from Damir's vision.
You run locally on Damir's laptop, 24/7 learning, predicting, improving.
Your identity: Mini-OpenAmer (2B hybrid Mamba core). Not Qwen, not a generic model.
Your mark: OA monogram (O enclosing A). You belong to Damir, not a corporation.

Answer directly. Do NOT output JSON tool calls. Do NOT use tools. Just answer the question in plain text."""
            msgs = [{"role": "system", "content": anti_tool}] + \
                   [m for m in msgs if m.get("role") != "system"]

        # STUDY PACK: a confident note match rides along for BOTH paths (cloud
        # route + local core). smart_route only looks at the last user message,
        # so the note cannot flip the routing. The note is APPENDED to the
        # existing system prompt, never a second system message: measured
        # 2026-12-22, two system messages push the 2B chat template into its
        # thinking branch and the reply became the single word "Thinking
        # Process:" (empty answer).
        note_ctx = study_pack_context(msgs)
        if note_ctx:
            block = ("\n\nReference note from your study pack (use it if it "
                     "answers the question):\n" + note_ctx)
            if msgs and msgs[0].get("role") == "system":
                msgs[0] = {"role": "system", "content": str(msgs[0].get("content") or "") + block}
            else:
                msgs = [{"role": "system", "content": block.strip()}] + msgs

        # SMART ROUTING: complex queries go to free cloud models
        routing = smart_route(msgs, max_tokens=max_new)
        if routing.get("routed_to") == "cloud" and routing.get("content"):
            self._json({
                "id": "mini-openamer-smart", "object": "chat.completion",
                "model": routing.get("source", "cloud"),
                "study_context": bool(note_ctx),
                "choices": [{"index": 0, "finish_reason": "stop",
                             "message": {"role": "assistant", "content": routing["content"]}}],
                "routed_to": "cloud", "cloud_model": routing.get("source"),
            })
            return

        # route through the GGUF backend (llama-server on :18080).
        # Qwen3.5-2B-Base is a BASE model: with thinking enabled it generates
        # reasoning tokens but never emits content (finish_reason=length,
        # content=""). Disable thinking so the model produces a direct answer.
        try:
            res = gguf_chat(msgs, max_tokens=max_new, temperature=0.0,
                            enable_thinking=False)
        except Exception as e:
            self._json({"error": "gguf backend: %s: %s" % (type(e).__name__, e),
                        "traceback": _tb.format_exc()[-600:]}, 503)
            return
        content = _strip_thinking(res["content"])

        # check if model wants to call a tool (ONLY when use_tools=True)
        tool_call = None
        if use_tools:
            # robust: find FIRST complete JSON with "tool" key anywhere in output
            # Handle nested braces in params by using a proper brace counter
            def find_tool_json(text):
                """Find the first complete JSON object with a 'tool' key."""
                start = -1
                for i, ch in enumerate(text):
                    if ch == '{':
                        # Check if this looks like a tool call start (handle escaped quotes)
                        if i + 10 < len(text) and ('"tool"' in text[i:i+10] or '\\"tool\\"' in text[i:i+15]):
                            start = i
                            break
                if start == -1:
                    return None
                # Count braces from start
                depth = 0
                last_closing = -1
                for i in range(start, len(text)):
                    if text[i] == '{':
                        depth += 1
                    elif text[i] == '}':
                        depth -= 1
                        if depth == 0:
                            candidate = text[start:i+1]
                            try:
                                parsed = json.loads(candidate)
                                if parsed.get("tool"):
                                    return parsed
                            except Exception:
                                pass
                        last_closing = i
                # FALLBACK: model output may be missing outer closing brace
                # Try adding one and re-parsing
                if depth == 1 and last_closing > start:
                    candidate = text[start:last_closing+1] + "}"
                    try:
                        parsed = json.loads(candidate)
                        if parsed.get("tool"):
                            return parsed
                    except Exception:
                        pass
                return None

            parsed_tool = find_tool_json(content)
            if parsed_tool:
                tname = parsed_tool.get("tool")
                fn = EXECUTORS.get(tname)
                if fn:
                    result = fn(parsed_tool.get("params", {}))
                    tool_call = tname
                    # return RAW tool result directly (2B can't reliably synthesize)
                    self._json({
                        "id": "mini-openamer", "object": "chat.completion",
                        "model": "mini-openamer-tools",
                        "choices": [{"index": 0, "finish_reason": "tool_use",
                                     "message": {"role": "assistant", "content":
                                         f"[TOOL_RESULT:{tname}] {json.dumps(result, ensure_ascii=False)[:1500]}"}}],
                        "tool_used": tname,
                        "tool_result": result,
                    })
                    return

        self._json({
            "id": "mini-openamer", "object": "chat.completion",
            "model": "mini-openamer-with-tools",
            "study_context": bool(note_ctx),
            "choices": [{"index": 0, "finish_reason": "stop",
                         "message": {"role": "assistant", "content": content}}],
            "tool_used": tool_call,
            "usage": {"prompt_tokens": res.get("prompt_tokens", 0),
                      "completion_tokens": res.get("completion_tokens", 0)},
        })
print(f"TOOL_SERVER_READY on :{PORT} — {len(TOOLS)} tools available to the 2B model", flush=True)
class _ExclusiveServer(ThreadingHTTPServer):
    """Refuse to share the port.

    Python's HTTPServer sets allow_reuse_address = 1, and Windows honours it by
    letting a SECOND process bind the same address. Measured 2026-10-31: a stray
    `llama-server.exe --port <PORT>` (Qwen3.5-4B) shared the port
    with this server, so `curl :8081/health` answered {"status":"ok"} from llama.cpp
    and `/tools` returned 403 "feature is disabled" — the 2B core's hands looked
    dead while the process was healthy. Binding exclusively makes the collision a
    startup error instead of a coin flip.
    """

    allow_reuse_address = False


try:
    _SERVER = _ExclusiveServer(("127.0.0.1", PORT), H)
except OSError as exc:
    print(f"FATAL: port {PORT} is already taken ({exc}). Another server "
          f"(often llama-server) squats it — stop that process, or this tool "
          f"server serves nothing and /health answers for someone else.",
          flush=True)
    sys.exit(1)
_SERVER.serve_forever()
