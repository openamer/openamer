"""The Windows desktop update button needs OPENAMER_HOME/openamer-setup.exe staged.

Measured 2026-12-29: the desktop showed the terminal-only "update from your
terminal" card because the staged Tauri updater was missing -- a locally built
desktop (loader-swap / ``openamer desktop --build-only``) never runs the Tauri
installer that copies itself into OPENAMER_HOME, so resolveUpdaterBinary()
(a plain fileExists) returned null.

``_ensure_staged_desktop_updater`` builds the setup window once and stages the
copy; it must stay best-effort so a missing toolchain never fails a good build.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path


def _cli_main():
    from openamer_cli import main as cli_main

    return cli_main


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
