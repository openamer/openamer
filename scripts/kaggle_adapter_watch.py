"""Pull the Kaggle LoRA adapter once the kernel finishes.

Zero-token watchdog: silent while the kernel runs, one message when there is an
adapter to integrate or a failure to report. Without it the result is only
visible to whoever remembers to poll kaggle.com -- and a GPU run that finished
at 02:00 is worthless if nobody picks it up.

The output pulls with ``-p .`` from inside DEST on purpose: the Kaggle CLI
mangles an absolute Windows path (``C:/x`` becomes ``C_/x``) and fails.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME")
            or Path.home() / "AppData" / "Local" / "openamer-laptop")
PY = HOME / "openamer-agent" / ".venv" / "Scripts" / "python.exe"
KERNEL = "damirsacirovic/openamer-lora-train"
STATE = HOME / "memory" / "kaggle_adapter_watch.json"
DEST = HOME / "memory" / "models" / "adapter_v9"


def kaggle(*args, timeout=900):
    return subprocess.run([str(PY), "-m", "kaggle", *args], capture_output=True,
                          text=True, timeout=timeout, stdin=subprocess.DEVNULL)


def notify(msg):
    subprocess.run([sys.executable, str(HOME / "scripts" / "notification-engine.py"),
                    "--send", msg, "--channel", "desktop"],
                   check=False, timeout=90, stdin=subprocess.DEVNULL)


def _remember(payload):
    """Write the one-shot marker. A fresh HOME has no memory/ yet."""
    STATE.parent.mkdir(parents=True, exist_ok=True)
    STATE.write_text(json.dumps(payload), encoding="utf-8")


def main():
    state = {}
    if STATE.is_file():
        try:
            state = json.loads(STATE.read_text(encoding="utf-8"))
        except ValueError:
            state = {}
    if state.get("done"):
        return 0
    status = (kaggle("kernels", "status", KERNEL).stdout or "").strip()
    if "COMPLETE" not in status:
        if "ERROR" in status or "CANCEL" in status:
            _remember({"done": True, "status": status})
            notify("Kaggle-LoRA-Run gescheitert: " + status)
        return 0                      # still running: stay silent
    DEST.mkdir(parents=True, exist_ok=True)
    got = subprocess.run([str(PY), "-m", "kaggle", "kernels", "output", KERNEL, "-p", "."],
                         cwd=str(DEST), capture_output=True, text=True, timeout=1800,
                         stdin=subprocess.DEVNULL)
    files = sorted(p.name for p in DEST.rglob("*") if p.is_file())
    _remember({"done": bool(files), "status": status,
               "files": files[:40], "at": DEST.as_posix()})
    if files:
        notify("Kaggle-Adapter geladen: " + DEST.as_posix()
               + " (" + str(len(files)) + " Dateien)")
    else:
        notify("Kaggle-Run COMPLETE, aber kein Output geladen: "
               + (got.stderr or got.stdout or "")[:200])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
