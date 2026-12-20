"""Behaviour test for rsi_nightly.run() -- the line a no_agent cron job delivers.

Two halves feed one stdout line each, so the selector is the whole product: a
wanted substring wins, otherwise the last line stands in. rsi_cycle's stdout
moved once (want="predictions:" while the script prints "[rsi] proposals: N")
and the cron silently reported the report tail instead of the proposals count.

Sandbox only: HERE is patched to a tmp dir, the child scripts are stubs.
"""

import importlib.util
import pathlib

SCRIPT = pathlib.Path(__file__).resolve().parents[2] / "scripts" / "training" / "rsi_nightly.py"


def _load():
    spec = importlib.util.spec_from_file_location("rsi_nightly", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    mod.HERE = None  # replaced per test
    return mod


def _child(directory: pathlib.Path, body: str) -> None:
    (directory / "child.py").write_text(body, encoding="utf-8")


def test_want_selects_the_matching_line(tmp_path):
    mod = _load()
    mod.HERE = str(tmp_path)
    _child(tmp_path, "print('noise')\nprint('[rsi] proposals: 3')\nprint('tail')\n")

    assert mod.run("child.py", want="proposals:") == "[rsi] proposals: 3"


def test_unmatched_want_falls_back_to_the_last_line(tmp_path):
    mod = _load()
    mod.HERE = str(tmp_path)
    _child(tmp_path, "print('noise')\nprint('[rsi] proposals: 3')\nprint('tail')\n")

    assert mod.run("child.py", want="predictions:") == "tail"


def test_missing_script_is_reported(tmp_path):
    mod = _load()
    mod.HERE = str(tmp_path)

    assert mod.run("gone.py") == "gone.py: MISSING"


def test_silent_failure_reports_the_exit_code(tmp_path):
    mod = _load()
    mod.HERE = str(tmp_path)
    _child(tmp_path, "raise SystemExit(3)\n")

    assert mod.run("child.py") == "exit 3, no output"
