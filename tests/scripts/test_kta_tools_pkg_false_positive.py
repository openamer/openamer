"""`has_tools_pkg` must not be satisfied by the vendored llama.cpp converter.

Measured 19.12.26 in the running cycle: `scripts/training/tools/` holds only
`convert_hf_to_gguf.py` (no `__init__.py`), yet the probe reported

    "our tool surface: 10 tool funcs in 622 lines, tools/ package: yes"

while the same verdict said "no per-tool module boundary" -- the flag was a
false positive from an unrelated directory and fed a phantom gap ("modular
tool packaging") into the competitor row.

A bare directory is therefore not a package. A real one -- `__init__.py` plus
at least one module that is not the vendored converter -- still counts.
Assertions read `result`, which carries the measurement on every branch.
"""
import importlib.util
import json
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
TRAINING = REPO / "scripts" / "training"
sys.path.insert(0, str(TRAINING))

_spec = importlib.util.spec_from_file_location(
    "kta", TRAINING / "knowledge_to_action.py"
)
kta = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(kta)

FAKE_TOOL_SERVER = "def t_web_search(params):\n    pass\n"

ROW = ("What did you learn about AI agent architecture 2026?",
       "Build your 2026 AI agent as a modular architecture with clear "
       "reasoning, memory, tool-access, and orchestration layers.")

VENDORED = {"convert_hf_to_gguf.py", "llama-convert"}


def _result(tools_files=(), tools_dir=False):
    d = tempfile.mkdtemp(prefix="kta_tools_pkg_ci_")
    (Path(d) / "online_buffer.jsonl").write_text(
        json.dumps({"u": ROW[0], "a": ROW[1]}) + "\n", encoding="utf-8")
    (Path(d) / "tool_server.py").write_text(FAKE_TOOL_SERVER, encoding="utf-8")
    if tools_dir:
        (Path(d) / "tools").mkdir()
        for name in tools_files:
            (Path(d) / "tools" / name).write_text("", encoding="utf-8")
    old = kta.T
    try:
        kta.T = d
        return kta.experiment_competitor_gap()["result"]
    finally:
        kta.T = old


def test_vendored_converter_dir_is_not_a_tools_package():
    assert "tools/ package: no" in _result(VENDORED, tools_dir=True)


def test_bare_module_without_init_is_not_a_package():
    assert "tools/ package: no" in _result({"search.py"}, tools_dir=True)


def test_real_tools_package_is_still_recognised():
    assert "tools/ package: yes" in _result(
        {"__init__.py", "search.py"}, tools_dir=True)
