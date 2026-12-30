"""The Windows desktop update button needs OPENAMER_HOME/openamer-setup.exe staged.

Measured 2026-12-29: the desktop showed the terminal-only "update from your
terminal" card because the staged Tauri updater was missing -- a locally built
desktop (loader-swap / ``openamer desktop --build-only``) never runs the Tauri
installer that copies itself into OPENAMER_HOME, so resolveUpdaterBinary()
(a plain fileExists) returned null.

``_ensure_staged_desktop_updater`` stages the setup window: the GitHub release
copy first (works without a Rust toolchain), the local cargo build otherwise.
It must stay best-effort so a missing toolchain never fails a good build.
"""

from __future__ import annotations

import io
import subprocess
import sys
from pathlib import Path

import pytest


def _cli_main():
    from openamer_cli import main as cli_main

    return cli_main


@pytest.fixture(autouse=True)
def _no_release_download(request, monkeypatch):
    """Keep the stage helper offline; the download path has its own tests."""
    if "download" in request.node.name:
        return
    cli = _cli_main()
    monkeypatch.setattr(cli, "_download_staged_desktop_updater", lambda dest: False)


def _fake_project(tmp_path: Path) -> Path:
    root = tmp_path / "repo"
    installer = root / "apps" / "bootstrap-installer"
    (installer / "src-tauri").mkdir(parents=True)
    (installer / "src-tauri" / "Cargo.toml").write_text("[package]\n", encoding="utf-8")
    (installer / "dist").mkdir(parents=True)
    (installer / "dist" / "index.html").write_text("<html></html>", encoding="utf-8")
    return root


def _windows_home(tmp_path: Path, monkeypatch) -> Path:
    home = tmp_path / "oa-home"
    home.mkdir()
    monkeypatch.setenv("OPENAMER_HOME", str(home))
    monkeypatch.setattr(sys, "platform", "win32")
    return home


class _FakeResponse:
    def __init__(self, payload: bytes) -> None:
        self._buf = io.BytesIO(payload)

    def read(self, n: int = -1) -> bytes:
        return self._buf.read(n)

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False


def test_non_windows_is_a_noop(tmp_path, monkeypatch):
    cli = _cli_main()
    monkeypatch.setattr(sys, "platform", "linux")
    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path / "nope"))

    cli._ensure_staged_desktop_updater(_fake_project(tmp_path))

    assert not (tmp_path / "nope" / "openamer-setup").exists()


def test_existing_staged_binary_is_left_alone(tmp_path, monkeypatch):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    (home / "openamer-setup.exe").write_bytes(b"MZ")

    calls = []
    monkeypatch.setattr(cli.subprocess, "run", lambda *a, **k: calls.append(a))

    cli._ensure_staged_desktop_updater(_fake_project(tmp_path))

    assert calls == []


def test_release_tag_from_version():
    cli = _cli_main()

    assert cli._release_tag_for_version("2026.12.29") == "v261229"
    assert cli._release_tag_for_version("2027.01.05") == "v270105"
    assert cli._release_tag_for_version("nonsense") == ""


def test_download_stages_the_release_binary(tmp_path, monkeypatch):
    cli = _cli_main()
    import urllib.request

    from openamer_cli import __version__ as version

    # The expected URL is derived from the package version instead of a literal
    # date. The literal ("v261229") went stale the hour 2026.12.30 was bumped
    # in and turned this test red on the daily release commit, which blocked
    # the release pipeline for the whole day (CI run 52659779808, 2026-12-30).
    year, month, day = (int(p) for p in version.split("."))
    stamp = f"{year % 100:02d}{month:02d}{day:02d}"
    expected = f"/releases/download/v{stamp}/OpenAmer-Setup-{stamp}-win-x64.exe"

    seen = {}

    def fake_urlopen(url, timeout=0):
        seen["url"] = url
        return _FakeResponse(b"MZ" + b"\0" * 1_000_100)

    monkeypatch.setattr(urllib.request, "urlopen", fake_urlopen)
    dest = tmp_path / "home" / "openamer-setup.exe"

    assert cli._download_staged_desktop_updater(dest) is True
    assert dest.is_file()
    assert seen["url"].endswith(expected), seen["url"]


def test_download_rejects_a_tiny_error_page(tmp_path, monkeypatch):
    cli = _cli_main()
    import urllib.request

    monkeypatch.setattr(
        urllib.request, "urlopen", lambda url, timeout=0: _FakeResponse(b"<html>404</html>")
    )
    dest = tmp_path / "home" / "openamer-setup.exe"

    assert cli._download_staged_desktop_updater(dest) is False
    assert not dest.exists()


def test_release_download_beats_the_cargo_build(tmp_path, monkeypatch):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    project = _fake_project(tmp_path)
    called = []
    monkeypatch.setattr(cli.subprocess, "run", lambda *a, **k: called.append(a))
    monkeypatch.setattr(
        cli,
        "_download_staged_desktop_updater",
        lambda dest: (dest.write_bytes(b"MZ-gh"), True)[1],
    )

    cli._ensure_staged_desktop_updater(project)

    assert (home / "openamer-setup.exe").read_bytes() == b"MZ-gh"
    assert called == []


def test_missing_cargo_warns_instead_of_raising(tmp_path, monkeypatch, capsys):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    monkeypatch.setattr(cli.shutil, "which", lambda name: None)

    cli._ensure_staged_desktop_updater(_fake_project(tmp_path))

    out = capsys.readouterr().out
    assert "cargo" in out
    assert "terminal dialog" in out
    assert not (home / "openamer-setup.exe").exists()


def test_builds_and_stages_the_setup_binary(tmp_path, monkeypatch):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    project = _fake_project(tmp_path)
    built_exe = (
        project
        / "apps"
        / "bootstrap-installer"
        / "src-tauri"
        / "target"
        / "release"
        / "OpenAmer-Setup.exe"
    )
    seen: list[tuple[list[str], object]] = []

    def fake_run(cmd, **kwargs):
        seen.append((cmd, kwargs.get("cwd")))
        built_exe.parent.mkdir(parents=True, exist_ok=True)
        built_exe.write_bytes(b"MZ-setup")
        return subprocess.CompletedProcess(cmd, 0)

    monkeypatch.setattr(cli.shutil, "which", lambda name: "C:/tools/cargo.exe")
    monkeypatch.setattr(cli.subprocess, "run", fake_run)

    cli._ensure_staged_desktop_updater(project)

    staged = home / "openamer-setup.exe"
    assert staged.is_file()
    assert staged.read_bytes() == b"MZ-setup"
    assert len(seen) == 1
    assert "custom-protocol" in " ".join(seen[0][0])


def test_failed_cargo_build_does_not_stage_a_broken_binary(tmp_path, monkeypatch, capsys):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    project = _fake_project(tmp_path)
    monkeypatch.setattr(cli.shutil, "which", lambda name: "C:/tools/cargo.exe")
    monkeypatch.setattr(
        cli.subprocess,
        "run",
        lambda cmd, **k: subprocess.CompletedProcess(cmd, 101),
    )

    cli._ensure_staged_desktop_updater(project)

    assert not (home / "openamer-setup.exe").exists()
    assert "not staged" in capsys.readouterr().out


def test_missing_frontend_without_npm_warns(tmp_path, monkeypatch, capsys):
    cli = _cli_main()
    home = _windows_home(tmp_path, monkeypatch)
    project = _fake_project(tmp_path)
    (project / "apps" / "bootstrap-installer" / "dist" / "index.html").unlink()

    monkeypatch.setattr(
        cli.shutil, "which", lambda name: "C:/tools/cargo.exe" if name == "cargo" else None
    )
    called = []
    monkeypatch.setattr(cli.subprocess, "run", lambda *a, **k: called.append(a))

    cli._ensure_staged_desktop_updater(project)

    assert called == []
    assert "dist" in capsys.readouterr().out
    assert not (home / "openamer-setup.exe").exists()
