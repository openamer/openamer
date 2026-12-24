"""State machine of the Kaggle adapter watchdog.

The failure modes that cost real time are all silent ones: polling forever after
a finished run, announcing success with no files on disk, or downloading the same
adapter twice. Every ``kaggle`` call is faked here so the test stays offline.
"""
import importlib.util
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[2] / "scripts" / "kaggle_adapter_watch.py"


@pytest.fixture
def mod(tmp_path, monkeypatch):
    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path))
    spec = importlib.util.spec_from_file_location("kaggle_adapter_watch", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _fake(monkeypatch, mod, status, on_output=None):
    calls = []
    sent = []

    class Result:
        def __init__(self, out=""):
            self.stdout = out
            self.stderr = ""

    def run(cmd, **kwargs):
        joined = " ".join(str(c) for c in cmd)
        calls.append(joined)
        if "status" in joined:
            return Result('kernel has status "%s"' % status)
        if "output" in joined and on_output is not None:
            on_output(Path(kwargs["cwd"]))
        return Result()

    monkeypatch.setattr(mod.subprocess, "run", run)
    monkeypatch.setattr(mod, "notify", sent.append)
    return calls, sent


def test_a_running_kernel_stays_silent(mod, monkeypatch):
    calls, sent = _fake(monkeypatch, mod, "KernelWorkerStatus.RUNNING")
    assert mod.main() == 0
    assert len(calls) == 1, calls
    assert sent == [], "a running kernel must not notify"
    assert not mod.STATE.exists(), "nothing to remember while it still runs"


def test_a_failed_kernel_is_reported_once(mod, monkeypatch):
    calls, sent = _fake(monkeypatch, mod, "KernelWorkerStatus.ERROR")
    assert mod.main() == 0
    assert len(sent) == 1 and "gescheitert" in sent[0]
    assert mod.STATE.is_file()
    assert mod.main() == 0
    assert len(calls) == 1, "the second tick must not poll again"


def test_complete_pulls_the_adapter_and_reports_it(mod, monkeypatch):
    def write_adapter(cwd):
        cwd.mkdir(parents=True, exist_ok=True)
        (cwd / "adapter_config.json").write_text("{}", encoding="utf-8")

    calls, sent = _fake(monkeypatch, mod, "KernelWorkerStatus.COMPLETE", write_adapter)
    assert mod.main() == 0
    assert any("output" in c for c in calls), calls
    assert (mod.DEST / "adapter_config.json").is_file()
    assert len(sent) == 1 and "geladen" in sent[0]
    assert "adapter_config.json" in mod.STATE.read_text(encoding="utf-8")


def test_complete_without_files_is_reported_as_a_failure_not_a_success(mod, monkeypatch):
    _calls, sent = _fake(monkeypatch, mod, "KernelWorkerStatus.COMPLETE")
    assert mod.main() == 0
    assert len(sent) == 1 and "kein Output" in sent[0]
