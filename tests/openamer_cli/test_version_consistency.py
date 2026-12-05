"""The version in pyproject.toml and in __init__.py must be the same string.

Measured 03.12.26: pyproject said 2026.12.01 while __init__.py still said
2026.11.24, so `openamer --version` reported a release that was four tags old.
A bump that touches only one of the two places reintroduces exactly that.
"""

from __future__ import annotations

import pathlib
import tomllib

import openamer_cli


def _pyproject_version() -> str:
    root = pathlib.Path(__file__).resolve().parents[2]
    data = tomllib.loads((root / "pyproject.toml").read_text(encoding="utf-8"))
    return data["project"]["version"]


def test_pyproject_and_dunder_version_agree():
    assert openamer_cli.__version__ == _pyproject_version()


def test_release_date_matches_version():
    assert openamer_cli.__release_date__ == openamer_cli.__version__
