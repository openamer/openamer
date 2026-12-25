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
  - remember          — persist a learned fact (append-only, deduped)
  - find_skill        — find one of your own installed procedures
  - write_memory      — add episode
  - reason_deep       — recursive reasoning loop
  - run_python        — safe python execution (tool_math pattern)

Endpoint: POST /v1/chat/completions (OpenAI-compatible, with tool support)
          GET  /tools              — list available tools
          GET  /health

The 2B model receives tool definitions in the system prompt and responds
with JSON tool calls; this server executes them and feeds results back.
"""
import os
import json, os, sys, time, threading, subprocess, urllib.request, re
import datetime, hashlib, uuid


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

from pathlib import Path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smart_router import smart_route
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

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
    {"name": "reason_deep", "desc": "Use the recursive reasoning loop for complex questions. Input: {question}.",
     "params": {"question": "string"}},
    {"name": "run_python", "desc": "Execute python code for exact calculations. Input: {code}. Output: stdout.",
     "params": {"code": "string"}},
    {"name": "listen", "desc": "Listen to microphone and transcribe speech. Input: {}. Output: transcript.",
     "params": {}},
    {"name": "group_state",
     "desc": "Exact composed state over a long sequence of group operations. "
             "Use when state must be tracked perfectly across many steps "
             "(parity, modular counting, permutation composition) — a task "
             "recurrent nets fail at. Input: {group, moves}. Output: element + "
             "correctness vs an independent computation.",
     "params": {"group": "S5|S6|A5|D12|Z10", "moves": "list of generator indices"}},
    {"name": "remember", "desc": "Persist a fact you learned so it survives this turn. "
                                "Append-only, deduplicated by content. Input: {text, kind?, source?}. "
                                "Output: {ok, id, dedup}. Read it back with read_memory.",
     "params": {"text": "string", "kind": "string", "source": "string"}},
    {"name": "find_skill", "desc": "Find one of your own installed procedures (SKILL.md) by keyword. "
                                  "Input: {query, k?}. Output: ranked {name, desc, path}.",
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
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=30,
            **_hidden_kwargs())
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
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20,
            **_hidden_kwargs())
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

def t_read_memory(params):
    try:
        from longterm_memory import query
        res = query(params.get("query", ""))
        return {"episodes": [{"sim": s, "text": e["text"][:200]} for s, e in res]}
    except Exception as e:
        return {"error": str(e)[:200]}

def t_reason_deep(params):
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from reasoning_loop import recursive_ask
        r = recursive_ask(params.get("question", ""))
        return {"answer": r["answer"][:1000], "rounds": r["rounds"]}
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

# ---- group-state tracker: the learned architecture, as a callable tool ----
# The group-state model (scripts/group_state_engine.py) is a real trained model
# persisted to JSON. It is loaded LAZILY on first use so the server's start-up
# stays unchanged, and a failure here must never take the server down.
# Artifacts are produced OUT OF BAND (group_state_engine.py --train <GROUP>);
# a request never trains, because S6 needs ~100 s and would blow the timeout.
_GROUP_CACHE = {}


def t_group_state(params):
    """Exact composed state over a sequence of group operations.

    Deliberately a TOOL rather than layers inside the language model:
    Mini-OpenAmer is a LoRA fine-tune of Qwen served as GGUF, so there is no
    nn.Module to attach a layer to. What can be delivered honestly is this —
    when the agent needs state kept perfectly across many steps, it calls a
    mechanism that provably does so, instead of asking a recurrent net to.

    Every answer is verified against an independent group-theoretic
    computation, and `correct: false` is reported rather than hidden.

    LAYOUT NOTE: training on demand inside a request was a mistake — S6 takes
    ~100 s to train, which blew the caller's timeout and looked like a hang.
    A request now only ever LOADS a persisted model; if none exists it says so
    and names the command to produce one. That keeps request latency bounded
    (measured 0.22 ms of actual computation).
    """
    try:
        name = str(params.get("group", "S5")).upper()
        moves = params.get("moves", [])
        if isinstance(moves, str):
            moves = [int(x) for x in moves.replace(",", " ").split()]
        moves = [int(x) for x in moves]

        from group_state_engine import load, model_path, answer
        p = model_path(name)
        if not os.path.exists(p):
            return {"error": f"no trained model for {name}",
                    "fix": f"python scripts/group_state_engine.py --train {name}",
                    "note": "training on demand would exceed the request timeout"}
        if name not in _GROUP_CACHE:
            m, g, _ = load(p)
            _GROUP_CACHE[name] = (m, g)
        m, g = _GROUP_CACHE[name]
        VALID = f"0..{g.num_gens - 1}"

        if not moves:
            return {"error": "no moves given",
                    "usage": {"group": name, "moves": [0, 1, 2]},
                    "generators": g.num_gens,
                    "valid_indices": VALID}
        bad = [k for k in moves if not (0 <= k < g.num_gens)]
        if bad:
            return {"error": f"move index out of range: {bad}",
                    "group": name, "valid_indices": VALID,
                    "note": f"{name} has {g.num_gens} generator(s)"}

        r = answer(m, g, moves)
        return {"group": r["group"], "length": r["length"],
                "element_index": r["element_index"],
                "element": r["element"],
                "correct": r["correct"],
                "verified_against": "independent composition",
                "params": sum(p.n for p in m.params())}
    except Exception as e:
        return {"error": f"{type(e).__name__}: {str(e)[:200]}"}


NOTES = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")),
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
               "source": source,
               "ts": datetime.datetime.now().isoformat(timespec="seconds"),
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

    Procedures sat on disk with no way for the core to reach one. The walk runs
    per call (measured 0.13 s for 1886 files) so a stale index is impossible by
    construction; only the first 1600 bytes of each file are read.
    """
    q = str(params.get("query", "")).strip()
    toks = [t for t in re.split(r"[^a-z0-9]+", _norm(q)) if len(t) > 2]
    if not toks:
        return {"error": "query needs at least one term longer than 2 chars"}
    try:
        k = max(1, min(int(params.get("k", 5)), 10))
    except (TypeError, ValueError):
        k = 5
    root = os.path.join(os.environ.get("OPENAMER_HOME",
                                       str(Path.home() / "AppData" / "Local" / "openamer")), "skills")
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
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import PeftModel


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

BASE = "Qwen/Qwen3.5-2B"
ADAPTER = os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")), "scripts", "training", "lora_out", "adapter")
tok = AutoTokenizer.from_pretrained(BASE)
model = AutoModelForCausalLM.from_pretrained(BASE, dtype=torch.bfloat16, low_cpu_mem_usage=True)
model = PeftModel.from_pretrained(model, ADAPTER)
model.eval()  # CPU only on laptop (no GPU)
print("MODEL_READY", flush=True)

lock = threading.Lock()
last_request = {"ts": time.time()}
swap_count = {"n": 0}
IDLE_TIMEOUT = 1800

def idle_watcher():
    while True:
        time.sleep(60)
        if time.time() - last_request["ts"] > IDLE_TIMEOUT:
            print("IDLE_SHUTDOWN: freeing RAM", flush=True)
            os._exit(0)

threading.Thread(target=idle_watcher, daemon=True).start()

TOOLS_PROMPT = """You are an agent with tools. If a task needs a tool, reply ONLY with one line of JSON (no text before/after):

{"tool": "toolname", "params": {"key": "value"}}

Available tools:
""" + "\n".join(f"- {t['name']}: {t['desc']}  (params: {list(t['params'].keys())})" for t in TOOLS) + """

EXAMPLES:
User: "Search the internet for X" -> {"tool": "web_search", "params": {"query": "X"}}
User: "Open the website example.com" -> {"tool": "browser_action", "params": {"action": "navigate", "url_or_selector": "https://example.com"}}
User: "What is 15% of 847?" -> {"tool": "run_python", "params": {"code": "print(847 * 0.15)"}}
User: "What do you know about X?" -> {"tool": "read_memory", "params": {"query": "X"}}
User: "Track state through these S5 moves: 0 1 2 3 0" -> {"tool": "group_state", "params": {"group": "S5", "moves": [0, 1, 2, 3, 0]}}
User: "Remember that the tool server now has 12 tools" -> {"tool": "remember", "params": {"text": "the tool server now has 12 tools", "kind": "note", "source": "chat"}}
User: "Which of your own skills handles a python service restart?" -> {"tool": "find_skill", "params": {"query": "python service restart", "k": 3}}
User: "Click the Save button" -> {"tool": "pc_action", "params": {"action": "click", "target": "Save"}}
User: "Say that out loud" -> {"tool": "speak", "params": {"text": "Hello"}}
User: "What is on my screen right now?" -> {"tool": "see", "params": {}}
User: "Listen to me for a moment" -> {"tool": "listen", "params": {}}
User: "Think hard: why did the cron fail?" -> {"tool": "reason_deep", "params": {"question": "why did the cron fail?"}}

If the question needs NO tool (e.g. a simple question about yourself), reply normally.
For tasks needing internet/browser/calculation/memory: ALWAYS call the tool first."""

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
        # lazy adapter swap: check for pending swap request
        flag = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".swap_request")
        if os.path.exists(flag):
            with open(flag, encoding="utf-8") as _fh:
                new_adapter = _fh.read().strip()
            os.remove(flag)
            try:
                with lock:
                    model.load_adapter(new_adapter, adapter_name="default", is_trainable=True)
                    model.set_adapter("default")
                    print(f"[lazy-swap] adapter reloaded from {new_adapter}", flush=True)
            except Exception as e:
                print(f"[lazy-swap] failed: {str(e)[:200]}", flush=True)
        n = int(self.headers.get("Content-Length", 0))
        req = json.loads(self.rfile.read(n) or b"{}")

        if self.path == "/admin/swap":
            # write a swap-request file; the server checks it before each request
            # and reloads the adapter lazily (avoids in-memory PEFT issues on CPU)
            new_adapter = req.get("adapter", ADAPTER)
            flag = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".swap_request")
            with open(flag, "w", encoding="utf-8") as f:
                f.write(new_adapter)
            swap_count["n"] += 1
            self._json({"result": f"OK: swap queued (#{swap_count['n']}) — applied on next request"})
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

        # SMART ROUTING: complex queries go to free cloud models
        routing = smart_route(msgs, max_tokens=max_new)
        if routing.get("routed_to") == "cloud" and routing.get("content"):
            self._json({
                "id": "mini-openamer-smart", "object": "chat.completion",
                "model": routing.get("source", "cloud"),
                "choices": [{"index": 0, "finish_reason": "stop",
                             "message": {"role": "assistant", "content": routing["content"]}}],
                "routed_to": "cloud", "cloud_model": routing.get("source"),
            })
            return

        text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)
        ids = tok(text, return_tensors="pt")
        with torch.no_grad(), lock:
            out = model.generate(**ids, max_new_tokens=max_new, do_sample=False,
                                 pad_token_id=tok.eos_token_id)
        content = tok.decode(out[0][ids["input_ids"].shape[1]:], skip_special_tokens=True).strip()
        content = _strip_thinking(content)

        # check if model wants to call a tool
        tool_call = None
        # robust: find FIRST complete JSON with "tool" key anywhere in output
        m = re.search(r'\{\s*"tool"\s*:\s*"[a-z_]+"\s*,\s*"params"\s*:\s*\{[^}]*\}\s*\}', content)
        if m:
            try:
                parsed = json.loads(m.group(0))
                tname = parsed.get("tool")
                fn = EXECUTORS.get(tname)
                if fn:
                    result = fn(parsed.get("params", {}))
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
            except Exception as e:
                pass

        self._json({
            "id": "mini-openamer", "object": "chat.completion",
            "model": "mini-openamer-with-tools",
            "choices": [{"index": 0, "finish_reason": "stop",
                         "message": {"role": "assistant", "content": content}}],
            "tool_used": tool_call,
            "usage": {"prompt_tokens": ids["input_ids"].shape[1],
                      "completion_tokens": max_new},
        })

print(f"TOOL_SERVER_READY on :8081 — {len(TOOLS)} tools available to the 2B model", flush=True)
ThreadingHTTPServer(("127.0.0.1", 8081), H).serve_forever()
