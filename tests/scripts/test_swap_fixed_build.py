"""Behaviour test for the build swap helper.

The helper must never move trees while the app runs, and when it does run it must
put the repaired build at the live path and keep the broken one as a timestamped
sibling. Its target directory must come from the CLI (default: the checkout the
script lives in), never from a hardcoded user path.

SANDBOX RULE — read before adding a test here

    Every fixture in this file lives under pytest's ``tmp_path``. The real
    ``<repo>/apps/desktop/release`` tree is never used as input, never written,
    and never renamed. ``_assert_sandboxed`` guards each mutating fixture, and
    ``test_sandbox_never_touches_the_real_release_dir`` re-checks the real tree
    byte-for-byte (top level) after a full CLI run. A swap test that touches the
    developer's live build would replace the app the user is running.
"""

import importlib.util
import os
import pathlib

import pytest

SCRIPT = (
    pathlib.Path(__file__).resolve().parents[2]
    / "apps"
    / "desktop"
    / "scripts"
    / "swap-fixed-build.py"
)

# The checkout this test file belongs to. Only ever used to *prove* we did not
# touch it — never as a swap target.
REAL_DESKTOP_DIR = SCRIPT.parents[1]
REAL_RELEASE_DIR = REAL_DESKTOP_DIR / "release"


def _load():
    spec = importlib.util.spec_from_file_location("swap_fixed_build", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _assert_sandboxed(*paths):
    """Refuse to let a fixture point at the developer's real desktop checkout."""
    for path in paths:
        resolved = pathlib.Path(path).resolve()
        assert resolved != REAL_DESKTOP_DIR, f"fixture points at the real desktop dir: {resolved}"
        assert REAL_DESKTOP_DIR not in resolved.parents, (
            f"fixture lives inside the real desktop dir: {resolved}"
        )
        assert resolved != REAL_RELEASE_DIR, f"fixture points at the real release dir: {resolved}"


def _top_level_snapshot(root: pathlib.Path):
    """Cheap identity of a directory: names, kind, size, mtime — no recursion."""
    if not root.exists():
        return None
    return sorted(
        (entry.name, entry.is_dir(), entry.stat().st_size, entry.stat().st_mtime_ns)
        for entry in root.iterdir()
    )


def _sandbox_builds(tmp_path):
    """Create a broken live build and a repaired build, both inside tmp_path."""
    live = tmp_path / "release" / "win-unpacked"
    fix = tmp_path / "release" / "fix" / "win-unpacked"
    log = tmp_path / "release" / "fix-swap.log"
    (live / "assets").mkdir(parents=True)
    (live / "app.asar").write_text("broken", encoding="utf-8")
    (fix / "assets").mkdir(parents=True)
    (fix / "app.asar").write_text("fixed", encoding="utf-8")
    (fix / "logo.png").write_bytes(b"\x89PNG\r\n\x1a\n")
    _assert_sandboxed(live, fix, log)
    return live, fix, log


# ── swap mechanics ───────────────────────────────────────────────────────────


def test_swap_moves_repaired_build_into_place(tmp_path):
    mod = _load()
    live, fix, log = _sandbox_builds(tmp_path)

    mod.swap(live, fix, log)

    assert (live / "app.asar").read_text(encoding="utf-8") == "fixed"
    assert (live / "logo.png").exists(), "the repaired assets must arrive with the swap"
    assert not fix.exists()
    broken = list(live.parent.glob("win-unpacked.broken-*"))
    assert len(broken) == 1
    assert (broken[0] / "app.asar").read_text(encoding="utf-8") == "broken"
    assert "repaired build now at" in log.read_text(encoding="utf-8")


def test_swap_aborts_when_repaired_build_is_missing(tmp_path):
    mod = _load()
    live = tmp_path / "release" / "win-unpacked"
    fix = tmp_path / "release" / "fix" / "win-unpacked"
    log = tmp_path / "release" / "fix-swap.log"
    live.mkdir(parents=True)
    _assert_sandboxed(live, fix, log)

    with pytest.raises(SystemExit) as exc:
        mod.swap(live, fix, log)
    assert exc.value.code == 1

    assert (live / "app.asar").exists() is False
    assert "ABORT" in log.read_text(encoding="utf-8")


# ── CLI wiring: the target directory is an argument, not a constant ────────


def test_default_desktop_dir_is_resolved_from_the_script_location():
    """The default target is derived from the checkout, so no user path is baked in."""
    mod = _load()

    assert mod.DEFAULT_DESKTOP_DIR == SCRIPT.parent.parent
    assert (mod.DEFAULT_DESKTOP_DIR / "package.json").is_file(), (
        "the default must resolve to apps/desktop, the directory holding the desktop build"
    )

    source = SCRIPT.read_text(encoding="utf-8")
    for forbidden in ("C:\\", "C:/", "\\Users\\", "/Users/", "/home/"):
        assert forbidden not in source, (
            f"helper must not hardcode a machine path, found {forbidden!r}"
        )


def test_cli_swaps_only_the_given_desktop_dir(tmp_path, monkeypatch):
    """`--desktop-dir` retargets the whole helper; nothing else is assumed."""
    mod = _load()
    live, fix, log = _sandbox_builds(tmp_path)
    before = _top_level_snapshot(REAL_RELEASE_DIR)

    monkeypatch.setattr(mod, "app_process_count", lambda process=None: 0)
    rc = mod.main(
        ["--desktop-dir", str(tmp_path), "--process", "OpenAmer", "--timeout", "60"]
    )

    assert rc == 0
    assert (live / "app.asar").read_text(encoding="utf-8") == "fixed"
    assert not fix.exists()
    assert str(tmp_path) in log.read_text(encoding="utf-8")
    assert _top_level_snapshot(REAL_RELEASE_DIR) == before


def test_cli_parses_the_documented_flags():
    mod = _load()
    args = mod.build_parser().parse_args(
        ["--desktop-dir", "some/desktop", "--process", "OpenAmer.exe", "--timeout", "90"]
    )
    assert args.desktop_dir == pathlib.Path("some/desktop")
    assert args.timeout == 90
    assert mod.normalize_process_name(args.process) == "OpenAmer"


def test_cli_aborts_without_waiting_when_the_repaired_build_is_missing(tmp_path, monkeypatch):
    mod = _load()
    log = tmp_path / "release" / "fix-swap.log"

    def _never_probe(process=None):
        raise AssertionError("must not wait for a build that does not exist")

    monkeypatch.setattr(mod, "app_process_count", _never_probe)
    rc = mod.main(["--desktop-dir", str(tmp_path)])

    assert rc == 1
    assert "ABORT" in log.read_text(encoding="utf-8")


def test_waits_for_the_app_and_never_swaps_early(tmp_path, monkeypatch):
    """A process that keeps running means: log a timeout, touch nothing."""
    mod = _load()
    live, fix, log = _sandbox_builds(tmp_path)

    monkeypatch.setattr(mod, "app_process_count", lambda process=None: 1)
    assert mod.wait_for_exit("OpenAmer", timeout=0.02, log=log, poll=0.01) is False

    assert (live / "app.asar").read_text(encoding="utf-8") == "broken"
    assert fix.is_dir(), "the repaired build must stay where it is"
    text = log.read_text(encoding="utf-8")
    assert "ABORT" in text and "still running" in text


# ── process probe: doubt must always mean "still running" ───────────────────


@pytest.mark.skipif(os.name != "nt", reason="the Windows probe reports a single integer count")
def test_process_count_reads_zero_when_none_running(monkeypatch):
    mod = _load()

    class Done:
        stdout = "0\n"

    monkeypatch.setattr(mod.subprocess, "run", lambda *a, **k: Done())
    assert mod.app_process_count() == 0


@pytest.mark.skipif(os.name != "nt", reason="garbage from the Windows probe must not read as zero")
def test_process_count_assumes_running_on_garbage(monkeypatch):
    """A parse failure must never be read as 'safe to swap'."""
    mod = _load()

    class Garbage:
        stdout = "Get-Process : Zugriff verweigert\r\n"

    monkeypatch.setattr(mod.subprocess, "run", lambda *a, **k: Garbage())
    assert mod.app_process_count() == 1


def test_process_count_assumes_running_when_the_probe_is_unavailable(monkeypatch):
    """An unavailable probe is not evidence that the app exited."""

    def _boom(*args, **kwargs):
        raise OSError("probe binary missing")

    mod = _load()
    monkeypatch.setattr(mod.subprocess, "run", _boom)
    assert mod.app_process_count() == 1


def test_process_name_is_validated_before_it_reaches_the_probe():
    mod = _load()

    assert mod.normalize_process_name("OpenAmer.exe") == "OpenAmer"
    assert mod.normalize_process_name(None) == mod.DEFAULT_PROCESS
    assert "OpenAmer" in " ".join(mod.probe_command("OpenAmer"))

    with pytest.raises(SystemExit):
        mod.normalize_process_name("OpenAmer'; rm -rf /")
