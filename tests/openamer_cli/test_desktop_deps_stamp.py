"""Skip the npm ci when the desktop workspace deps already match the lockfile.

Measured 2026-12-29 on this Windows laptop: a desktop rebuild spent 99s of its
153s inside ``npm ci`` -- wiping node_modules and reinstalling the whole
workspace tree -- although package-lock.json had not changed. The stamp makes
that cost one-off.
"""

from __future__ import annotations

from pathlib import Path


def _cli_main():
    from openamer_cli import main as cli_main

    return cli_main


def _project(tmp_path: Path) -> Path:
    root = tmp_path / "repo"
    (root / "node_modules").mkdir(parents=True)
    (root / "package.json").write_text('{"name": "oa"}\n', encoding="utf-8")
    (root / "package-lock.json").write_text('{"lockfileVersion": 3}\n', encoding="utf-8")
    return root


def test_no_node_modules_is_never_fresh(tmp_path):
    cli = _cli_main()
    root = tmp_path / "repo"
    root.mkdir()

    assert cli._desktop_deps_fresh(root) is False


def test_missing_stamp_is_not_fresh(tmp_path):
    cli = _cli_main()

    assert cli._desktop_deps_fresh(_project(tmp_path)) is False


def test_stamp_round_trip_makes_deps_fresh(tmp_path):
    cli = _cli_main()
    root = _project(tmp_path)

    cli._write_desktop_deps_stamp(root)

    assert cli._desktop_deps_fresh(root) is True


def test_lockfile_change_invalidates_the_stamp(tmp_path):
    cli = _cli_main()
    root = _project(tmp_path)
    cli._write_desktop_deps_stamp(root)

    (root / "package-lock.json").write_text('{"lockfileVersion": 3, "x": 1}\n', encoding="utf-8")

    assert cli._desktop_deps_fresh(root) is False


def test_corrupt_stamp_is_not_fresh(tmp_path):
    cli = _cli_main()
    root = _project(tmp_path)

    (root / "node_modules" / ".openamer-desktop-deps.json").write_text("{not json", encoding="utf-8")

    assert cli._desktop_deps_fresh(root) is False
