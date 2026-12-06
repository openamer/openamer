#!/usr/bin/env python3
"""Auto-retrain pipeline (nightly cron): if new brain data -> redistill -> retrain -> hot-swap adapter.

Watchdog-style: stays silent (exit 0) unless it actually retrained, or an error occurs.
Guards: >= 10 NEW pairs, RAM check, min 24h between runs (marker file).
"""
import os
import json, os, subprocess, sys, datetime, pathlib, shutil
from pathlib import Path

T = pathlib.Path(os.path.join(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")), "scripts", "training"))
BRAIN = pathlib.Path(Path.home()) / ".openamer" / "a2a" / "openamer-brain.jsonl"
MARKER = T / ".last_retrain"
MIN_INTERVAL_H = 24
MIN_NEW_PAIRS = 10

def _train_python():
    """Return the interpreter that owns the training deps (torch/transformers/peft).

    The cron wrapper runs under the AGENT venv (openamer-agent/venv), whose
    huggingface-hub (1.2.3) is too old for its transformers build — training
    children must use the dedicated training venv (hub 1.30.0), which lives at
    ``$OPENAMER_HOME/venv`` next to the scripts tree.
    """
    env_py = os.environ.get("OPENAMER_TRAIN_PYTHON")
    if env_py and Path(env_py).exists():
        return env_py
    home = Path(os.environ.get("OPENAMER_HOME", str(Path.home() / "AppData" / "Local" / "openamer")))
    for cand in (home / "venv" / "Scripts" / "python.exe",
                 T.parent / "venv" / "Scripts" / "python.exe",
                 home / "openamer-agent" / "venv" / "Scripts" / "python.exe"):
        if cand.exists():
            return str(cand)
    return sys.executable

PY = _train_python()


def sh(cmd, timeout=7200):
    env = os.environ.copy()
    env.pop("PYTHONPATH", None)  # agent-shell PYTHONPATH shadows the training venv
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, encoding="utf-8", errors="replace", env=env)
    if r.returncode != 0:
        raise RuntimeError(f"cmd failed: {cmd}\n{r.stdout[-500:]}\n{r.stderr[-500:]}")
    return r.stdout

def main():
    if MARKER.exists():
        age_h = (datetime.datetime.now() - datetime.datetime.fromtimestamp(MARKER.stat().st_mtime)).total_seconds() / 3600
        if age_h < MIN_INTERVAL_H:
            return  # silent: too soon

    # count new brain records since marker
    with open(BRAIN, encoding="utf-8") as _fh:
        brain_ct = sum(1 for _ in _fh)
    last_ct = 0
    state = T / ".brain_count"
    if state.exists():
        last_ct = int(state.read_text(encoding="utf-8").strip() or 0)
    new = brain_ct - last_ct
    if new < MIN_NEW_PAIRS:
        return  # silent: not enough new data

    # RAM guard: bf16 halves the resident 2B weights, so an AVX512-BF16 host
    # needs ~5.5GB (measured: trained fine at 5.2GB free), not the fp32-
    # calibrated 8GB that blocked every run here.
    _dt = os.environ.get("OPENAMER_TRAIN_DTYPE", "auto").strip().lower()
    _min_gb = 8.0
    if _dt in {"bf16", "bfloat16"}:
        _min_gb = 5.5
    elif _dt == "auto":
        try:
            import torch as _t
            if _t.cpu._is_avx512_bf16_supported():
                _min_gb = 5.5
        except Exception:
            pass
    import ctypes
    class MEMORYSTATUSEX(ctypes.Structure):
        _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
    m = MEMORYSTATUSEX(); m.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
    ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    if m.ullAvailPhys < _min_gb * 1024**3:
        print(f"SKIP: only {m.ullAvailPhys//1024**3}GB RAM free (need {_min_gb:g}GB)")
        sys.exit(1)

    print(f"RETRAIN: {new} new brain records ({brain_ct} total)")
    out = sh([PY, str(T / "distill_sft.py")], timeout=600)
    print(out.strip())
    with open(T / "sft_openamer.jsonl", encoding="utf-8") as _fh1:
        pairs = sum(1 for _ in _fh1)
    if pairs < 20:
        print(f"ABORT: only {pairs} distilled pairs")
        sys.exit(1)

    print(f"[auto_retrain] using train interpreter: {PY}", flush=True)
    out = sh([PY, str(T / "finetune_cpu.py")], timeout=7200)
    print(out.strip()[-800:])

    # hot-swap: backup old adapter, move new one in, then tell the LIVE server
    # (dolphin architecture) to load it at runtime — zero downtime, no restart.
    adapter = T / "lora_out" / "adapter"
    backup = T / "adapter_backup"
    if backup.exists():
        shutil.rmtree(backup)
    if adapter.exists():
        shutil.copytree(adapter, backup)
    state.write_text(str(brain_ct), encoding="utf-8")
    MARKER.write_text(datetime.datetime.now().isoformat(), encoding="utf-8")

    # signal the LIVE server to hot-swap (best-effort: if it's down, the next
    # manual/cron start of serve_live.py picks up the new adapter anyway)
    try:
        import urllib.request
        req = urllib.request.Request(
            "http://localhost:8081/admin/swap",
            data=json.dumps({"adapter": str(adapter)}).encode(),
            headers={"Content-Type": "application/json"})
        resp = json.load(urllib.request.urlopen(req, timeout=120))
        print("HOT_SWAPPED:", resp.get("result"))
    except Exception as e:
        print(f"live server not reachable ({e}) — new adapter activates on next start")

    print("RETRAIN_OK adapter updated")

if __name__ == "__main__":
    main()
