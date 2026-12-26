"""Regression test: a scratch OPENAMER_HOME must never be adopted as the install.

Bug (observed live 2026-09-19): the cron shell exported
``OPENAMER_HOME=/c/tmp/oa-home`` -- an empty scratch directory that merely
EXISTED. ``_resolve_home()`` accepted any existing directory, so the autopilot
cycle resolved its whole world into that scratch dir:

* ``compute_fitness()`` scored ZERO skills while the real home held 110,
* ``main()`` hit its "fresh install" branch and created a brand-new
  ``C:/tmp/oa-home/skills``,
* the run then reported ``exit 2`` / "5 mutations generated" / "2 species
  promoted" against the phantom population -- a green evolution report for work
  that never touched the real 110 skills,
* the empty snapshot was appended to the append-only history ledger and, because
  ``fitness_trend()`` compares first vs last, made the ecosystem look like it had
  collapsed: ``auto_tune()`` flipped to "declining -> exploit winners, prune
  faster".

The same scratch dir was reached by ``scripts/autonomous_loop.py``, which
reported "0 tasks, everything clean" while running against an empty population.

Second, independent half of the same bug class (Linux CI, 2026-09-19): with no
``OPENAMER_HOME`` set and a home that has no ``~/AppData/Local``, the *fallback*
was ``$HOME/AppData/Local/openamer`` -- a Windows-only path that does not exist
on the runner. ``_is_install_root()`` then returned False for the fallback, so
the module reported the phantom-home condition against a correctly-configured
checkout, and ``main()`` created ``skills/`` inside a bogus ``AppData`` tree
under the runner home. The checkout is a valid home (it ships ``skills/``,
``cron/`` and ``.env``), so the fallback must resolve to it.
"""
import importlib.util
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
ENGINE = REPO / "scripts" / "darwin_engine.py"


def _load_fresh(monkeypatch, env_home: str | None):
    """Import darwin_engine under a controlled OPENAMER_HOME."""
    if env_home is None:
        monkeypatch.delenv("OPENAMER_HOME", raising=False)
    else:
        monkeypatch.setenv("OPENAMER_HOME", env_home)
    spec = importlib.util.spec_from_file_location(
        "darwin_engine_phantom_probe", ENGINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_scratch_home_is_not_adopted(tmp_path, monkeypatch):
    """A dir that exists but carries no install markers falls back to default."""
    scratch = tmp_path / "oa-home"
    (scratch / "skills").mkdir(parents=True)  # exists, but is not an install

    mod = _load_fresh(monkeypatch, "/c" + str(scratch).replace("\\", "/").lstrip("C:"))

    assert mod.HOME != scratch, "scratch dir adopted as OPENAMER_HOME"
    assert mod._is_install_root(mod.HOME), "fallback home is not a real install"
    assert (mod.HOME / "skills").is_dir()


def test_fallback_home_resolves_without_a_windows_appdir(tmp_path, monkeypatch):
    """The default must not be a path under ~/AppData/Local on a non-Windows host.

    On a Linux CI runner ``~`` has no ``AppData/Local`` at all, so the old
    ``local / "openamer"`` default resolved to ``$HOME/AppData/Local/openamer``
    -- a path that does not exist. ``_is_install_root()`` then returned False for
    the fallback, which is precisely the phantom-home signal this module exists
    to reject: the module accused a correctly-configured checkout of being a
    scratch dir. The checkout itself is a valid home (it ships skills/, cron/
    and .env), so it must be the fallback.
    """
    fake_home = tmp_path / "runner"
    fake_home.mkdir()
    monkeypatch.setenv("HOME", str(fake_home))
    monkeypatch.setenv("USERPROFILE", str(fake_home))
    monkeypatch.delenv("OPENAMER_HOME", raising=False)

    mod = _load_fresh(monkeypatch, None)

    # The Windows-only default under the *fake* home is what must not be adopted.
    # Asserting `"AppData" not in mod.HOME.parts` was too broad a proxy: the shipped
    # install legitimately lives under %LOCALAPPDATA%/openamer-laptop, so the fallback
    # onto that checkout also contains "AppData" and the assertion failed whenever the
    # suite ran from the install instead of from a git clone. Compare against the
    # actual wrong answer the docstring describes.
    phantom = fake_home / "AppData" / "Local" / "openamer"
    assert mod.HOME != phantom, (
        f"fallback home {mod.HOME} is the Windows-only default on a host without "
        f"~/AppData/Local")
    assert mod.HOME.exists(), f"fallback home {mod.HOME} does not exist"
    assert mod._is_install_root(mod.HOME), (
        f"fallback home {mod.HOME} is not a real install root")
    assert (mod.HOME / "skills").is_dir()


def test_real_install_root_is_respected(tmp_path, monkeypatch):
    """A genuine home (carries config.yaml) is still honoured."""
    real = tmp_path / "real-home"
    (real / "skills").mkdir(parents=True)
    (real / "config.yaml").write_text("model: {}\n", encoding="utf-8")

    mod = _load_fresh(monkeypatch, str(real))
    assert mod.HOME == real


@pytest.mark.parametrize("marker", ["config.yaml", ".env", "cron", "memories",
                                    "openamer-agent"])
def test_every_install_marker_counts(tmp_path, marker):
    """Each documented marker alone identifies an install root."""
    home = tmp_path / "home"
    home.mkdir()
    target = home / marker
    if "." in marker:
        target.write_text("x", encoding="utf-8")
    else:
        target.mkdir()
        # A directory marker only proves an install when it carries content.
        (target / "placeholder.json").write_text("{}\n", encoding="utf-8")
    mod = _load_fresh_without_import(marker_home=home)
    assert mod._is_install_root(home) is True


@pytest.mark.parametrize("marker", ["cron", "memories"])
def test_empty_dir_marker_is_not_an_install(tmp_path, marker):
    """An EMPTY ``cron``/``memories`` dir must not pass as an install.

    Bug (observed live 2026-09-23): ``OPENAMER_HOME=C:/Users/damir/_vaultfinal``
    -- a stray scratch tree holding empty ``cron/`` and ``memories/`` dirs plus
    an empty ``skills/``. ``_is_install_root`` used ``.exists()``, so those two
    empty dirs satisfied it and the scratch tree was adopted over the real
    185-skill install. ``swarm_os`` then read an EMPTY swarm
    (``{"workers": {}, "tasks": {}}``) and every autonomous-loop run -- 781 of
    them, all reporting ``last_status: "ok"`` -- returned a clean
    "0 tasks, everything clean" while the real swarm (108 tasks, 1 worker) was
    never touched. The loop also stamped its grid-duel state into the phantom
    home, so the real machine's daily duel was silently skipped.
    """
    home = tmp_path / "empty-marker-home"
    (home / marker).mkdir(parents=True)
    mod = _load_fresh_without_import(marker_home=home)
    assert mod._is_install_root(home) is False


def test_vaultfinal_style_scratch_home_is_rejected(tmp_path, monkeypatch):
    """The exact live shape: empty cron+memories+skills must not be adopted."""
    scratch = tmp_path / "_vaultfinal"
    for d in ("cron", "memories", "skills"):
        (scratch / d).mkdir(parents=True)
    monkeypatch.setenv("OPENAMER_HOME", str(scratch))
    mod = _load_fresh(monkeypatch, str(scratch))
    assert mod.HOME != scratch, "empty-marker scratch home was adopted"
    assert mod._is_install_root(mod.HOME)


def _load_fresh_without_import(marker_home: Path):
    """Load the module purely to exercise its markers (env untouched)."""
    spec = importlib.util.spec_from_file_location(
        "darwin_engine_marker_probe", ENGINE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


@pytest.mark.parametrize("empty_file", ["executions.db", "cache.json", "x"])
def test_zero_byte_marker_content_is_not_an_install(tmp_path, empty_file):
    """A marker dir holding only a 0-BYTE file must not prove an install.

    Bug (observed live 2026-09-23, 15-minute autopilot cron): the scratch tree
    ``OPENAMER_HOME=C:/Users/damir/_vaultfinal`` carried ``cron/executions.db``
    at 0 bytes plus an empty ``memories/``. ``any(p.iterdir())`` was satisfied
    by the 0-byte file, so the scratch tree won over the real 189-skill install:
    autopilot evolved a 3-skill phantom population and wrote a 2-skill snapshot
    into the append-only history ledger, which flipped ``auto_tune()`` into
    "declining -> exploit winners, prune faster".
    """
    home = tmp_path / "vaultfinal-style"
    (home / "cron").mkdir(parents=True)
    (home / "cron" / empty_file).write_bytes(b"")     # present, but empty
    (home / "memories").mkdir()
    (home / "skills").mkdir()
    mod = _load_fresh_without_import(marker_home=home)
    assert mod._is_install_root(home) is False, (
        "a 0-byte marker file was accepted as an install root"
    )


def test_nonempty_marker_file_still_counts(tmp_path):
    """The real install (cron/ with live content) must still be honoured."""
    home = tmp_path / "real-home"
    (home / "cron").mkdir(parents=True)
    (home / "cron" / "jobs.json").write_text('{"jobs": []}', encoding="utf-8")
    (home / "skills").mkdir()
    mod = _load_fresh_without_import(marker_home=home)
    assert mod._is_install_root(home) is True


def test_live_vaultfinal_shape_falls_back_to_real_install(tmp_path, monkeypatch):
    """End-to-end on the exact live scratch shape: adopt the real install."""
    # Isolate $HOME first. The default chain ends at ``~/.openamer``, and on the CI
    # runner an earlier test in the same slice had already created that tree with a
    # two-skill population — so the fallback resolved the residue instead of the
    # checkout and this assertion measured runner state, not the fallback logic.
    fake_home = tmp_path / "runner"
    fake_home.mkdir()
    monkeypatch.setenv("HOME", str(fake_home))
    monkeypatch.setenv("USERPROFILE", str(fake_home))

    scratch = tmp_path / "vaultfinal"
    (scratch / "cron").mkdir(parents=True)
    (scratch / "cron" / "executions.db").write_bytes(b"")   # 0 bytes, as live
    (scratch / "memories").mkdir()
    (scratch / "skills").mkdir()
    (scratch / "skills" / "darwin-cron-guard").mkdir()
    (scratch / "skills" / "darwin-cron-guard" / "SKILL.md").write_text(
        "---\nname: darwin-cron-guard\n---\n", encoding="utf-8")

    monkeypatch.setenv("OPENAMER_HOME", str(scratch))
    mod = _load_fresh(monkeypatch, str(scratch))

    assert mod.HOME != scratch, "scratch tree adopted as OPENAMER_HOME"
    assert mod._is_install_root(mod.HOME), "fallback is not a real install"
    assert (mod.HOME / "skills").is_dir()
    assert len(list((mod.HOME / "skills").iterdir())) > 3, (
        "fell back to a home with a phantom-sized population"
    )


def test_autopilot_refuses_non_install_home(tmp_path, monkeypatch, capsys):
    """Even with an empty skills dir, a non-install home must not report success."""
    mod = _load_fresh(monkeypatch, None)
    scratch = tmp_path / "scratch"
    scratch.mkdir()
    (scratch / "skills").mkdir()
    monkeypatch.setattr(mod, "HOME", scratch)
    monkeypatch.setattr(mod, "SKILLS_DIR", scratch / "skills")
    monkeypatch.setattr(mod, "DARWIN_DIR", scratch / "darwin")
    monkeypatch.setattr(mod, "REPORTS_DIR", scratch / "reports")
    monkeypatch.setattr(mod, "FITNESS_FILE", scratch / "reports" / "f.json")
    monkeypatch.setattr(mod, "HISTORY_FILE", scratch / "reports" / "h.jsonl")
    monkeypatch.setattr(mod, "REPORT_FILE", scratch / "reports" / "r.md")
    monkeypatch.setattr(mod, "PROBE_FILE", scratch / "reports" / "p.json")
    monkeypatch.setattr(mod, "TUNING_FILE", scratch / "darwin" / "tuning.json")

    code = mod.autopilot(min_executions=2)
    out = capsys.readouterr().out
    assert code == 1, "phantom home reported a successful evolution cycle"
    assert "REFUSING" in out


def test_empty_snapshots_excluded_from_trend(tmp_path, monkeypatch):
    """A zero-skill snapshot must not make the ecosystem look collapsed."""
    mod = _load_fresh(monkeypatch, None)
    hist = tmp_path / "hist.jsonl"
    import json
    # Snapshots carry the formula version that produced them; fitness_trend
    # only compares within one definition (see FITNESS_FORMULA_VERSION).
    ver = mod.FITNESS_FORMULA_VERSION
    rows = [
        {"when": "t1", "formula": ver, "skills": {"a": 10.0, "b": 5.0}},
        {"when": "t2", "formula": ver, "skills": {}},   # phantom-home snapshot
        {"when": "t3", "formula": ver, "skills": {"a": 12.0, "b": 6.0}},
    ]
    hist.write_text("\n".join(json.dumps(r) for r in rows) + "\n",
                    encoding="utf-8")
    monkeypatch.setattr(mod, "HISTORY_FILE", hist)

    trend = mod.fitness_trend()
    assert trend["population_trend"] == "rising", trend
    assert trend["measured"] == 2


def test_cron_wrapper_reaches_real_population():
    """End-to-end: the poisoned env still yields a real (non-phantom) population."""
    # The scratch dir must be *real* for this test to mean anything: the whole
    # point is that it EXISTS yet must not be adopted. Hardcoding C:/tmp/oa-home
    # made the assertion vacuous on Linux, where it never exists.
    scratch = Path(tempfile.mkdtemp(prefix="oa-home-"))
    (scratch / "skills").mkdir(exist_ok=True)
    env = {"OPENAMER_HOME": str(scratch).replace("\\", "/"),
           "PATH": __import__("os").environ.get("PATH", ""),
           "SYSTEMROOT": __import__("os").environ.get("SYSTEMROOT", "")}
    for keep in ("HOME", "USERPROFILE", "HOMEDRIVE", "HOMEPATH", "TMPDIR", "LANG"):
        if keep in __import__("os").environ:
            env[keep] = __import__("os").environ[keep]
    proc = subprocess.run(
        [sys.executable, str(ENGINE), "--autopilot"],
        cwd=str(REPO), capture_output=True, text=True, encoding="utf-8",
        errors="replace", timeout=420, env=env,
    )
    out = proc.stdout + proc.stderr
    # The scratch dir existed, so the poison was live.
    #
    # The invariant is NOT "a real install is always found" - that depends on the
    # machine. Measured 2026-11-16: a CI checkout carries only `cron/` of the
    # home markers (`config.yaml`, `.env`, `memories`, `openamer-agent` are not
    # committed), so it is not an install root and refusing is the CORRECT
    # outcome there. Asserting "REFUSING not in out" made the test pass on a
    # developer machine and fail on every runner, for a product that was right.
    #
    # What must hold everywhere: the phantom population is never scored, the
    # scratch home is never written to, and the cycle ends in exactly one of the
    # two honest states - reached a real population, or refused loudly.
    assert "fitness computed for 0 skills" not in out, out
    assert not (scratch / "darwin").exists(), (
        f"darwin state was written into the scratch home {scratch}")
    reached = "fitness computed for" in out
    refused = "REFUSING" in out
    assert reached or refused, out
    if reached:
        assert "REFUSING" not in out, out
    shutil.rmtree(scratch, ignore_errors=True)
