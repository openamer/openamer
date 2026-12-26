#!/usr/bin/env python3
"""
Unified Mini-OpenAmer Backend — auto-selects NPU (Qwen3.5-4B) when ready,
falls back to GGUF/DirectML (qwen2.5-1.5b) otherwise.

API identical to local_backend.py / gguf_backend.py:
    chat(messages, max_tokens, temperature, enable_thinking) -> dict
    health() -> dict
    stop() -> None
"""

import json
import os
import sys
import threading
import time
import urllib.request
from pathlib import Path

OPENAMER_HOME = os.environ.get(
    "OPENAMER_HOME",
    str(Path.home() / "AppData" / "Local" / "openamer-laptop"),
)
TRAINING = os.path.join(OPENAMER_HOME, "scripts", "training")

# NPU backend
NPU_MODEL_DIR = os.path.join(os.path.expanduser("~"), "npu-models", "qwen3.5-4b-rai190")
NPU_HOST = os.environ.get("NPU_HOST", "127.0.0.1")
NPU_PORT = int(os.environ.get("NPU_PORT", "18081"))
# The NPU server has been observed listening on more than one port: 18081 is
# npu_server.py's own default, 8099 is where the keepalive cron starts it. A
# hardcoded port silently produced HTTP 503 for every local call whenever the
# running server disagreed, which is exactly the "local intelligence is dead"
# failure this module exists to prevent. Probe the candidates and remember the
# one that actually answered.
_npu_port_live = None
NPU_PORT_CANDIDATES = []
for _cand in (os.environ.get("NPU_PORT"), "18081", "8099", "18082"):
    if _cand:
        try:
            _cand_i = int(_cand)
        except ValueError:
            continue
        if _cand_i not in NPU_PORT_CANDIDATES:
            NPU_PORT_CANDIDATES.append(_cand_i)

# GGUF/DirectML backend (existing)
GGUF_HOST = os.environ.get("MINI_GGUF_HOST", "127.0.0.1")
GGUF_PORT = int(os.environ.get("MINI_GGUF_PORT", "18080"))
# One identity across the system: the file served on :18080 is
# mini-openamer-2b-q4.gguf. The request body used to name a DirectML 1.5B that
# is not on this port any more, so logs and reports mislabelled the answering
# model.
GGUF_MODEL_ID = os.environ.get("MINI_GGUF_MODEL", "mini-openamer-2b-q4")

# PEFT backend: the 2B base with its LoRA adapter, served by peft_server.py
# in the venv that has torch. Proxied over HTTP like the NPU and GGUF backends.
PEFT_HOST = os.environ.get("MINI_PEFT_HOST", "127.0.0.1")
PEFT_PORT = int(os.environ.get("MINI_PEFT_PORT", "18081"))
PEFT_MODEL_ID = os.environ.get("MINI_PEFT_MODEL", "mini-openamer-2b-adapter-v9")

# State
_backend = None  # "npu" | "gguf" | None
_lock = threading.Lock()
_calls = 0
# health-ok is not chat-ok: the NPU device can wedge (measured 2026-12-04, after
# laptop standby the runtime returned 0xc01e0200 "device is unable to continue"
# and closed every chat connection) while /health still answers "ok". After a
# failed NPU chat, skip the NPU for a cooldown window so every later call does
# not pay a dead round-trip; the keepalive reaps and restarts the server.
_npu_cooldown_until = 0.0
NPU_CHAT_FAIL_COOLDOWN_S = int(os.environ.get("NPU_CHAT_FAIL_COOLDOWN_S", "600"))

SELF_KNOWLEDGE_PATH = os.path.join(
    OPENAMER_HOME, "memory", "self_model", "self_knowledge.md"
)


def _load_self_knowledge() -> str:
    """Read the runtime self-knowledge card (generated, not hand-written).

    The card lets the 2B answer questions about OpenAmer's own constitution,
    tokenomics and history from sources instead of guessing. It is context, not
    weights, and never training data. Missing file degrades to empty string so
    the backend still answers.
    """
    try:
        with open(SELF_KNOWLEDGE_PATH, encoding="utf-8") as fh:
            return fh.read().strip()
    except OSError:
        return ""


NPU_HEALTH_TIMEOUT_S = 6  # a cold NPU server needs ~6 s to load before /health answers


def _npu_health_ok(port: int) -> bool:
    """True when the NPU server on ``port`` reports status ok."""
    try:
        with urllib.request.urlopen(
            f"http://{NPU_HOST}:{port}/health", timeout=NPU_HEALTH_TIMEOUT_S
        ) as r:
            return json.loads(r.read()).get("status") == "ok"
    except Exception:
        return False


def _probe_npu_port():
    """First NPU port whose /health answers 'ok', else None.

    Caches the winner in _npu_port_live so the hot chat path does not re-probe on
    every call; a cached port that stopped answering is re-probed once.
    """
    global _npu_port_live
    if _npu_port_live is not None and _npu_health_ok(_npu_port_live):
        return _npu_port_live
    _npu_port_live = None
    for port in NPU_PORT_CANDIDATES:
        if _npu_health_ok(port):
            _npu_port_live = port
            return port
    return None


def _check_npu_ready() -> bool:
    """Check if NPU model directory exists and server responds on any candidate port."""
    if not os.path.isdir(NPU_MODEL_DIR):
        return False
    required = ["genai_config.json", "tokenizer.json", "text.bin", "dd_metastate_Llm_Token_aie2_token_modellayers.0input_layernormMLADFRMSNORM.fconst"]
    if not all(os.path.exists(os.path.join(NPU_MODEL_DIR, f)) for f in required):
        return False
    return _probe_npu_port() is not None


def _check_gguf_ready() -> bool:
    """Check if GGUF backend responds."""
    try:
        with urllib.request.urlopen(f"http://{GGUF_HOST}:{GGUF_PORT}/health", timeout=3) as r:
            return json.loads(r.read()).get("status") == "ok"
    except Exception:
        return False


# The NPU artefact is compiled for 4096 tokens: the attention_mask buckets stop
# at padded_4096 (256/512/1024/2048/3072/4096), so the 262144 in the HF config
# is what the weights were trained for, not what this build can attend over.
# llama.cpp on the GGUF side carries 131072 live (verified with a needle at
# 24k). A prompt longer than the NPU window is silently amputated - the brain
# "forgets" and every verdict about it becomes a verdict about the window.
NPU_MAX_CTX = int(os.environ.get("NPU_MAX_CTX", "4096"))


def _check_peft_ready() -> bool:
    """True when peft_server answers and actually has an adapter attached."""
    try:
        url = f"http://{PEFT_HOST}:{PEFT_PORT}/health"
        with urllib.request.urlopen(url, timeout=15) as r:
            d = json.loads(r.read())
        return bool(d.get("adapter_active"))
    except Exception:
        return False


def _prompt_tokens(messages) -> int:
    """Conservative token estimate: Qwen averages ~3 chars per token, so
    dividing by 3 over-estimates and never lets a prompt slip past the limit."""
    chars = sum(len(str(m.get("content") or "")) for m in messages)
    return chars // 3 + 8 * len(messages)


def _fits_npu(messages, max_tokens: int) -> bool:
    return _prompt_tokens(messages) + max_tokens <= NPU_MAX_CTX


# Measured 2026-12-13 on this box: the CPU GGUF backend evaluates prompts at
# ~37 tok/s (logs/gguf_server.log task 135: 32,497 tokens in 878s). The client
# gives up at the 300s timeout in chat(), but llama.cpp does NOT abandon the
# work: one 100,051-token request kept the ONLY slot busy for 6,717s of prompt
# processing (1h52m, 95% done, still running when it was killed) and blocked the
# whole NPU->GGUF->brain chain plus an agent serve process behind it. A prompt
# that cannot finish inside the client timeout must therefore be refused here,
# loudly, instead of leaving a multi-hour zombie task on the server.
# 8000 tokens ~= 216s at the measured rate: inside the timeout with headroom.
GGUF_MAX_PROMPT_TOKENS = int(os.environ.get("MINI_GGUF_MAX_PROMPT_TOKENS", "8000"))


def _fits_gguf(messages, max_tokens: int) -> bool:
    return _prompt_tokens(messages) + max_tokens <= GGUF_MAX_PROMPT_TOKENS


def _select_backend() -> str:
    """Select best available backend, preferring NPU."""
    global _backend
    with _lock:
        if _backend:
            return _backend
        # Allow forced backend via env for testing
        forced = os.environ.get("MINI_FORCE_BACKEND", "").lower()
        if forced in ("npu", "gguf", "peft"):
            _backend = forced
            print(f"BACKEND_FORCED_BY_ENV: {_backend}", flush=True)
            return _backend
        # Check NPU via direct import using RyzenAI venv python path
        npu_venv_python = os.environ.get(
            "NPU_VENV_PYTHON", r"C:\Program Files\RyzenAI\1.9.0\venv\Scripts\python.exe"
        )
        forced_npu = os.environ.get("NPU_FORCE", "").lower()
        if forced_npu:
            # Try a quick import test via subprocess
            import json, subprocess
            try:
                result = subprocess.run(
                    [npu_venv_python, "-c",
                     "import onnxruntime_genai; print('NPU OK')"],
                    capture_output=True, text=True, timeout=15
                )
                if result.returncode == 0 and "NPU OK" in result.stdout:
                    _backend = "npu"
                    print("BACKEND_SELECTED: NPU (RyzenAI venv import successful)", flush=True)
                else:
                    _backend = "gguf"
                    print("BACKEND_SELECTED: GGUF (NPU import failed)", flush=True)
            except Exception as e:
                _backend = "gguf"
                print(f"BACKEND_SELECTED: GGUF (NPU check error: {e})", flush=True)
            return _backend
        # Opt-in: MINI_PEFT=1 prefers the adapter-bearing 2B core over the NPU,
        # but only when peft_server reports an adapter actually attached - a base
        # model behind this backend would answer worse than GGUF.
        if os.environ.get("MINI_PEFT", "").lower() in ("1", "true", "yes") and _check_peft_ready():
            _backend = "peft"
            print("BACKEND_SELECTED: PEFT (Qwen3.5-2B + LoRA adapter)", flush=True)
            return _backend
        if _check_npu_ready() and time.time() >= _npu_cooldown_until:
            _backend = "npu"
            print("BACKEND_SELECTED: NPU (Qwen3.5-4B on RyzenAI)", flush=True)
        elif _check_gguf_ready():
            _backend = "gguf"
            print("BACKEND_SELECTED: GGUF/DirectML (qwen2.5-1.5b)", flush=True)
        else:
            # Try to start GGUF as default fallback
            _backend = "gguf"
            print("BACKEND_SELECTED: GGUF (will start on demand)", flush=True)
        return _backend


def chat(messages, max_tokens=300, temperature=0.0, enable_thinking=True,
         _reselect_attempted=False):
    global _calls
    backend = _select_backend()

    # Inject identity system prompt
    MINI_OPENAMER_SYSTEM = "You are Mini-OpenAmer — a 2B hybrid Mamba core, born from Damir's vision.\nYou run locally on Damir's laptop, 24/7 learning, predicting, improving.\nYour identity: Mini-OpenAmer (2B hybrid Mamba core). Not Qwen, not a generic model.\nYour mark: OA monogram (O enclosing A). You belong to Damir, not a corporation.\nWhen asked who you are, answer: \"I am Mini-OpenAmer — 2B hybrid Mamba core, born from Damir's vision.\""

    has_system = any(m.get("role") == "system" for m in messages)
    full_messages = messages
    if not has_system:
        system = MINI_OPENAMER_SYSTEM
        card = _load_self_knowledge()
        if card:
            system = f"{system}\n\n{card}"
        full_messages = [{"role": "system", "content": system}] + messages

    if backend == "npu" and not _fits_npu(full_messages, max_tokens):
        # Route, do not truncate: a 4096-token NPU build cannot hold this
        # conversation, and llama.cpp would keep the tail only.
        print(f"CONTEXT_ROUTE: npu->gguf (~{_prompt_tokens(full_messages)}+{max_tokens}"
              f" tok > NPU_MAX_CTX {NPU_MAX_CTX})", flush=True)
        backend = "gguf"

    if backend == "gguf" and not _fits_gguf(full_messages, max_tokens):
        # Fail fast and honestly: the CPU backend is ~37 tok/s, so a prompt this
        # size outlives the client timeout and llama.cpp keeps grinding on the
        # only slot long after the caller is gone (measured: 1h52m). Refusing is
        # the only option that leaves the server usable for everybody else.
        raise RuntimeError(
            f"Mini-OpenAmer GGUF refuses this prompt: ~{_prompt_tokens(full_messages)}"
            f"+{max_tokens} tokens > MINI_GGUF_MAX_PROMPT_TOKENS {GGUF_MAX_PROMPT_TOKENS}."
            " The CPU 2B evaluates ~37 tok/s, so this would outlive the 300s client"
            " timeout and keep llama.cpp's single slot busy for hours. Send agent-sized"
            " prompts to a cloud tier."
        )

    if backend == "npu":
        body = json.dumps({
            "model": "qwen3.5-4b-npu",
            "messages": full_messages,
            "max_tokens": max_tokens,
            "temperature": temperature,
            "enable_thinking": enable_thinking,
        }).encode()
        port = _probe_npu_port() or NPU_PORT
        url = f"http://{NPU_HOST}:{port}/v1/chat/completions"
        model_name = "Mini-OpenAmer-NPU-Qwen3.5-4B"
    elif backend == "peft":
        # The 2B core with its adapter attached. Same request shape as GGUF so
        # the response handling below stays one path.
        body = json.dumps({
            "model": PEFT_MODEL_ID,
            "messages": full_messages,
            "max_tokens": max_tokens,
            "temperature": temperature,
            "enable_thinking": False,
        }).encode()
        url = f"http://{PEFT_HOST}:{PEFT_PORT}/v1/chat/completions"
        model_name = "Mini-OpenAmer-2B-PEFT"
    else:
        # GGUF backend - Qwen3.5-2B-Base is a BASE model, disable thinking
        body = json.dumps({
            "model": GGUF_MODEL_ID,
            "messages": full_messages,
            "max_tokens": max_tokens,
            "temperature": temperature,
            "enable_thinking": False,  # force False for BASE model
            "chat_template_kwargs": {"enable_thinking": False},
            "stop": ["\n\n", "USER:", "ASSISTANT:", "###", "```", "```json", "```python"],
        }).encode()
        url = f"http://{GGUF_HOST}:{GGUF_PORT}/v1/chat/completions"
        model_name = "Mini-OpenAmer-2B-Q4-GGUF"

    req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            d = json.loads(r.read())
    except Exception as e:
        global _backend, _npu_cooldown_until
        # health-ok is not chat-ok: a wedged NPU device (0xc01e0200 after
        # standby) still answers /health but closes every chat connection.
        # Skip the NPU for a cooldown window and answer via GGUF instead of
        # returning HTTP 503 while a healthy backend sits idle.
        if backend == "npu" and not _reselect_attempted:
            _npu_cooldown_until = time.time() + NPU_CHAT_FAIL_COOLDOWN_S
            _backend = None
            print(f"NPU chat failed ({type(e).__name__}: {e}); cooling down "
                  f"{NPU_CHAT_FAIL_COOLDOWN_S}s, retrying via GGUF", flush=True)
            return chat(messages, max_tokens, temperature, enable_thinking,
                        _reselect_attempted=True)
        # The backend choice is cached from process start, but the world moves:
        # measured 23.11.26, the tool server selected "gguf" while the NPU was
        # still booting and then kept posting to the dead :18080 for every later
        # call, returning HTTP 503 through a healthy NPU. Re-select once before
        # giving up, so a decision made at import cannot outlive its truth.
        if not _reselect_attempted:
            _backend = None
            chosen = _select_backend()
            if chosen != backend:
                print(f"backend changed {backend} -> {chosen}, retrying", flush=True)
                return chat(messages, max_tokens, temperature, enable_thinking,
                            _reselect_attempted=True)
        raise

    c = d["choices"][0]["message"]
    usage = d.get("usage", {}) or {}
    _calls += 1

    content = c.get("content", "") or ""
    reasoning = c.get("reasoning_content", "") or ""

    return {
        "content": content,
        "reasoning": reasoning,
        "tok_per_s": d.get("timings", {}).get("predicted_per_second", 0),
        "prompt_tokens": usage.get("prompt_tokens", 0),
        "completion_tokens": usage.get("completion_tokens", 0),
        "model": model_name,
    }


def health() -> dict:
    backend = _select_backend()
    if backend == "npu":
        port = _probe_npu_port()
        if port is not None:
            try:
                with urllib.request.urlopen(f"http://{NPU_HOST}:{port}/health", timeout=3) as r:
                    h = json.loads(r.read())
                h["selected_backend"] = "npu"
                h["npu_port"] = port
                return h
            except Exception:
                pass
    # GGUF health
    try:
        with urllib.request.urlopen(f"http://{GGUF_HOST}:{GGUF_PORT}/health", timeout=3) as r:
            h = json.loads(r.read())
        h["selected_backend"] = "gguf"
        return h
    except Exception as e:
        return {
            "status": "down",
            "error": str(e),
            "selected_backend": backend,
            "npu_model_dir": NPU_MODEL_DIR,
            "npu_model_dir_exists": os.path.isdir(NPU_MODEL_DIR),
        }


def stop():
    global _backend, _calls
    with _lock:
        _backend = None
        _calls = 0


def force_backend(name: str):
    """Force a specific backend for testing. name: 'npu' | 'gguf' | 'auto'."""
    global _backend
    with _lock:
        if name == "auto":
            _backend = None
        else:
            _backend = name
        print(f"BACKEND_FORCED: {_backend}", flush=True)


if __name__ == "__main__":
    print(json.dumps(health(), ensure_ascii=False, indent=2))
    r = chat([{"role": "user", "content": "Sag in einem Satz, wer du bist."}], max_tokens=40)
    print(json.dumps(r, ensure_ascii=False, indent=2))