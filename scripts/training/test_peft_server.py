"""peft_server must be importable without loading a 2B model.

The server used to do ~7 GB of work at import time, which made it untestable and
made `import peft_server` a memory event. These tests pin the split: module-level
state stays empty, only load() fills it.
"""
import importlib.util
import os
import pathlib

import pytest

pytest.importorskip("torch")
pytest.importorskip("transformers")

SRC = pathlib.Path(__file__).with_name("peft_server.py")


def _import(monkeypatch, **env):
    for key, value in env.items():
        monkeypatch.setenv(key, value)
    spec = importlib.util.spec_from_file_location("peft_server_under_test", SRC)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_import_allocates_no_model(monkeypatch):
    module = _import(monkeypatch)
    assert module.model is None
    assert module.tok is None
    assert module.ADAPTER_ACTIVE is False


def test_load_and_answer_are_the_entry_points(monkeypatch):
    module = _import(monkeypatch)
    assert callable(module.load)
    assert callable(module.answer)


def test_port_and_adapter_come_from_the_environment(monkeypatch, tmp_path):
    adapter = tmp_path / "adapter"
    adapter.mkdir()
    module = _import(monkeypatch, PEFT_PORT="18099", PEFT_ADAPTER=str(adapter))
    assert module.PORT == 18099
    assert module.ADAPTER == str(adapter)
