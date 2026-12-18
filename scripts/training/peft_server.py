"""OpenAI-compatible server: Qwen3.5-2B core + its LoRA adapter.

Separate process because tool_server.py runs on a bare CPython without torch.
Port 18081, the same shape mini_backend already uses for NPU (8099) and GGUF
(18080): mini_backend proxies to backends over HTTP.
"""
import json
import os
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

PORT = int(os.environ.get("PEFT_PORT", "18081"))
BASE = os.environ.get("PEFT_BASE", "Qwen/Qwen3.5-2B")


def _home() -> str:
    h = os.environ.get("OPENAMER_HOME")
    if h and os.path.isdir(h):
        return h
    return os.path.join(os.path.expanduser("~"), "AppData", "Local", "openamer-laptop")


ADAPTER = os.environ.get(
    "PEFT_ADAPTER", os.path.join(_home(), "memory", "models", "adapter_v9", "adapter")
)

# Module state, empty until load() runs. Declared here so that reading it
# before the model exists is a clear None instead of a NameError.
tok = None
model = None
ADAPTER_ACTIVE = False

def load():
    """Load base + adapter. Called from main only: importing this module
    must not allocate ~7 GB, or it cannot be tested at all."""
    global tok, model, ADAPTER_ACTIVE
    print(f"[peft] loading {BASE} + {ADAPTER}", flush=True)
    tok = AutoTokenizer.from_pretrained(BASE, trust_remote_code=True)
    if tok.pad_token is None:
        tok.pad_token = tok.eos_token
    model = AutoModelForCausalLM.from_pretrained(
        BASE, dtype=torch.float32, low_cpu_mem_usage=True, trust_remote_code=True
    ).eval()
    ADAPTER_ACTIVE = False
    if ADAPTER and os.path.isdir(ADAPTER):
        from peft import PeftModel

        model = PeftModel.from_pretrained(model, ADAPTER).eval()
        ADAPTER_ACTIVE = True
    else:
        print(f"[peft] adapter missing at {ADAPTER} - serving the base only", flush=True)
    print(f"[peft] READY adapter_active={ADAPTER_ACTIVE}", flush=True)


def answer(messages, max_tokens=300, temperature=0.0):
    """Greedy by default: a deterministic core is worth more than a creative one."""
    try:
        prompt = tok.apply_chat_template(
            messages, tokenize=False, add_generation_prompt=True, enable_thinking=False
        )
    except TypeError:
        prompt = tok.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
    ids = tok(prompt, return_tensors="pt")
    with torch.no_grad():
        out = model.generate(
            **ids,
            max_new_tokens=max_tokens,
            do_sample=temperature > 0,
            temperature=temperature or None,
            pad_token_id=tok.pad_token_id or tok.eos_token_id,
        )
    text = tok.decode(out[0][ids["input_ids"].shape[1]:], skip_special_tokens=True)
    return text.strip(), int(ids["input_ids"].shape[1])


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self._json({
                "status": "alive", "model": BASE, "adapter": ADAPTER,
                "adapter_active": ADAPTER_ACTIVE, "backend": "peft",
            })
        else:
            self._json({"error": "not found"}, 404)

    def do_POST(self):
        if not self.path.startswith("/v1/chat/completions"):
            self._json({"error": "not found"}, 404)
            return
        try:
            n = int(self.headers.get("Content-Length", "0"))
            req = json.loads(self.rfile.read(n) or b"{}")
            msgs = req.get("messages") or []
            text, ptok = answer(
                msgs,
                max_tokens=int(req.get("max_tokens", 300)),
                temperature=float(req.get("temperature", 0.0)),
            )
            self._json({
                "id": f"peft-{int(time.time()*1000)}", "object": "chat.completion",
                "model": BASE, "adapter_active": ADAPTER_ACTIVE,
                "choices": [{"index": 0, "message": {"role": "assistant", "content": text},
                             "finish_reason": "stop"}],
                "usage": {"prompt_tokens": ptok, "completion_tokens": len(text.split())},
            })
        except Exception as exc:
            self._json({"error": f"{type(exc).__name__}: {exc}"}, 500)


if __name__ == "__main__":
    load()
    print(f"PEFT_SERVER_READY on :{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
