"""Regression: daily-release.py must stamp *valid* versions.

The daily release previously wrote a bare compact date id (e.g. "260816",
without dots) into pyproject.toml, openamer_cli/__init__.py and
apps/desktop/package.json. That is NOT valid semver (electron-builder rejects
it with `Invalid version`) nor PEP-440. The fix must write punctuated CalVer
(YYYY.M.D) into every version field while keeping the compact vYYMMDD *tag*.
"""
import importlib.util
import json
import re
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[2]
SCRIPT = REPO_ROOT / "scripts" / "daily-release.py"


def _load_dr():
    """Load scripts/daily-release.py by path (module name has a hyphen)."""
    spec = importlib.util.spec_from_file_location("daily_release", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture
def dr(monkeypatch, tmp_path):
    mod = _load_dr()
    # Redirect the three version files to a scratch tree.
    pkg = tmp_path / "openamer_cli"
    pkg.mkdir(parents=True)
    (pkg / "__init__.py").write_text(
        '__version__ = "0.0.1"\n__release_date__ = "1970.01.01"\n', encoding="utf-8"
    )
    (tmp_path / "pyproject.toml").write_text(
        '[project]\nversion = "0.0.1"\n', encoding="utf-8"
    )
    desk = tmp_path / "apps" / "desktop"
    desk.mkdir(parents=True)
    (desk / "package.json").write_text(
        '{\n  "name": "openamer",\n  "version": "0.0.1"\n}\n', encoding="utf-8"
    )
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs" / "index.html").write_text(
        '<span class="pill">Open source · Apache-2.0 <em>· v0.0.1</em></span>\n'
        '<div class="row">◆ OpenAmer <span>v0.0.1 · provider: local · tools: 126</span></div>\n'
        '<span>not a version: v0.0.10 and v0.0.1x</span>\n',
        encoding="utf-8",
    )
    monkeypatch.setattr(mod, "VERSION_FILE", pkg / "__init__.py")
    monkeypatch.setattr(mod, "PYPROJECT_FILE", tmp_path / "pyproject.toml")
    monkeypatch.setattr(mod, "DESKTOP_PKG", desk / "package.json")
    monkeypatch.setattr(mod, "DOCS_INDEX", tmp_path / "docs" / "index.html")
    return mod


def _stamp(dr, tmp_path):
    """Run the stamping and return the three file texts."""
    dr.update_version_files("260816", "2026.8.16")
    return {
        "init": (tmp_path / "openamer_cli" / "__init__.py").read_text(encoding="utf-8"),
        "pyproject": (tmp_path / "pyproject.toml").read_text(encoding="utf-8"),
        "desktop": (tmp_path / "apps" / "desktop" / "package.json").read_text(encoding="utf-8"),
    }


def test_version_files_get_valid_calver(dr, tmp_path):
    t = _stamp(dr, tmp_path)

    m = re.search(r'__version__\s*=\s*"([^"]+)"', t["init"])
    assert m and re.fullmatch(r"\d+\.\d+\.\d+", m.group(1)), f"init version {m and m.group(1)!r}"

    m2 = re.search(r'^version\s*=\s*"([^"]+)"', t["pyproject"], re.MULTILINE)
    assert m2 and re.fullmatch(r"\d+\.\d+\.\d+", m2.group(1)), f"pyproject {m2 and m2.group(1)!r}"

    pkgdata = json.loads(t["desktop"])
    assert re.fullmatch(r"\d+\.\d+\.\d+", pkgdata["version"]), f"desktop {pkgdata['version']!r}"
    assert pkgdata["version"] == "2026.8.16"


def test_all_three_versions_agree(dr, tmp_path):
    t = _stamp(dr, tmp_path)
    v_init = re.search(r'__version__\s*=\s*"([^"]+)"', t["init"]).group(1)
    v_py = re.search(r'^version\s*=\s*"([^"]+)"', t["pyproject"], re.MULTILINE).group(1)
    v_desktop = json.loads(t["desktop"])["version"]
    assert v_init == v_py == v_desktop == "2026.8.16"


def test_version_is_pep440_parseable(dr, tmp_path):
    import packaging.version as pv
    t = _stamp(dr, tmp_path)
    m = re.search(r'__version__\s*=\s*"([^"]+)"', t["init"]).group(1)
    parsed = str(pv.Version(m))
    assert parsed == m, f"PEP-440 failed to round-trip {m!r} -> {parsed!r}"


def test_landing_page_version_follows_the_bump(dr, tmp_path):
    """The hero pill and the terminal mock in docs/index.html carry the
    version. Left manual they went stale within a day (fix PRs on 12-29,
    12-31, 01-02), so the same bump that writes the other version fields
    must write these two."""
    dr.update_version_files("260816", "2026.8.16")
    html = (tmp_path / "docs" / "index.html").read_text(encoding="utf-8")
    assert html.count("v2026.8.16") == 2
    assert "· v0.0.1<" not in html
    # tokens that merely share the prefix must survive
    assert "v0.0.10 and v0.0.1x" in html


def test_tag_stays_compact_but_version_is_dotted(dr):
    """The git tag keeps vYYMMDD; only the version fields become dotted."""
    tag = dr.today_compact()
    assert re.fullmatch(r"v\d{6}", tag), f"tag {tag!r} must stay vYYMMDD"
    assert tag[1:].count(".") == 0
    date_str = dr.today_date_str()
    assert date_str.count(".") == 2, f"date_str {date_str!r} must be YYYY.M.D"



# ── version drift: a published release whose bump never merged ───────────────
#
# Measured 2026-11-20: the tag v261120 and its EXE existed, main still said
# 2026.11.18, and `openamer update` therefore had no reason to offer the build.
# The run used to exit at "Tag already exists — nothing to do", so the drift
# could never heal itself.


def test_release_action_creates_when_today_has_no_tag(dr):
    assert dr.release_action(False, "2026.11.18", "2026.11.20") == "create"


def test_release_action_noops_when_tag_and_version_agree(dr):
    assert dr.release_action(True, "2026.11.20", "2026.11.20") == "noop"


def test_release_action_repairs_a_drifted_version(dr):
    assert dr.release_action(True, "2026.11.18", "2026.11.20") == "repair"


def test_repair_stamps_the_version_and_never_creates_a_tag(dr, tmp_path, monkeypatch):
    from types import SimpleNamespace

    calls = []

    def fake_git(*args):
        calls.append(args)
        return SimpleNamespace(returncode=0, stdout="", stderr="")

    monkeypatch.setattr(dr, "git", fake_git)
    monkeypatch.setattr(
        dr.subprocess, "run", lambda *a, **k: SimpleNamespace(returncode=0, stdout="", stderr="")
    )
    published = []
    monkeypatch.setattr(
        dr,
        "publish_version_bump",
        lambda branch, tag, date_str: (published.append((branch, tag, date_str)), (True, True))[1],
    )

    assert dr.repair_version_drift("v261120", "2026.11.20") == 0

    init = (tmp_path / "openamer_cli" / "__init__.py").read_text(encoding="utf-8")
    pyproject = (tmp_path / "pyproject.toml").read_text(encoding="utf-8")
    desktop = (tmp_path / "apps" / "desktop" / "package.json").read_text(encoding="utf-8")

    assert '"2026.11.20"' in init and 'version = "2026.11.20"' in pyproject and '"2026.11.20"' in desktop
    assert [c for c in calls if c and c[0] == "tag"] == [], "repair must not create a tag"
    assert any(c and c[0] == "commit" for c in calls), "repair must commit the bump"
    assert published == [("release/v261120-bump", "v261120", "2026.11.20")]
