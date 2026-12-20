"""Contract: the shipped tree carries no code derived from another project.

The marker convention still exists in the tooling (``openamer_cli.upstream_provenance``),
because the independence audit must be able to *read* a marker if one ever appears again.
What these tests describe is the fact underneath the convention: as of 2026-12-19 no
Python module and no desktop source file derives from another project any more, so the
tree is asserted to be marker-free and the notices are asserted to describe OpenAmer
alone.

A marker that reappears is not a formatting problem. It means code was taken from
somewhere else, the attribution obligation is live again, and these tests fail until the
marker and the notice entry are added deliberately.
"""

from __future__ import annotations

import json
import os
import pathlib
import re
import sys

import pytest

REPO = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO))

from openamer_cli.upstream_provenance import find_marker  # noqa: E402

# Directories that ship OpenAmer code. A provenance marker must not appear in any of them.
SHIPPED_PY_ROOTS = ("agent", "openamer_cli", "tools", "scripts")

# Tooling that legitimately contains the marker format: it reads, writes or documents
# markers. Nothing else may contain the token.
MARKER_TOOLING = frozenset(
    {
        "openamer_cli/upstream_provenance.py",
        "scripts/insert_provenance_marker.py",
        "scripts/audit_upstream_independence.py",
        "scripts/audit_upstream_independence_desktop.py",
        "scripts/port_from_upstream.py",
    }
)

COMMIT_RE = re.compile(r"^[0-9a-f]{7,40}$")
PATH_RE = re.compile(r"^(agent|hermes_cli)/[A-Za-z0-9_/]+\.py$")
TS_PATH_RE = re.compile(r"^apps/desktop/src/[A-Za-z0-9_./-]+\.tsx?$")

DESKTOP_AUDIT = REPO / "reports" / "upstream-independence-audit-desktop.json"
DESKTOP_ROOT = REPO / "apps" / "desktop" / "src"


def _marked_files(root: pathlib.Path, patterns: tuple[str, ...]) -> list[str]:
    """Return the files under ``root`` that carry a provenance marker, relative to it."""
    if not root.is_dir():
        return []

    marked = []

    for pattern in patterns:
        for path in sorted(root.rglob(pattern)):
            try:
                text = path.read_text(encoding="utf-8")
            except (OSError, UnicodeDecodeError):
                continue
            if "Upstream-Derived:" in text:
                marked.append(path.relative_to(root).as_posix())

    return marked


def _desktop_marker_files() -> list[str]:
    """Return the desktop files that carry a provenance marker.

    Read from the tree, not from the audit report: the report is a generated artifact that
    other automation rewrites, so a blocking test must not depend on its current shape
    (measured 2026-11-09: a `chore(reports)` cron commit replaced it with a pre-marker
    version and every marker vanished from it).
    """
    return _marked_files(DESKTOP_ROOT, ("*.ts", "*.tsx"))


def _python_marker_files() -> list[str]:
    """Return shipped Python files that carry a provenance marker, tooling excluded."""
    marked = []

    for name in SHIPPED_PY_ROOTS:
        for rel in _marked_files(REPO / name, ("*.py",)):
            rel_path = f"{name}/{rel}"
            if rel_path not in MARKER_TOOLING:
                marked.append(rel_path)

    return marked


def test_python_tree_derives_from_no_other_project():
    """No shipped Python module carries a provenance marker any more."""
    marked = _python_marker_files()
    assert marked == [], (
        "Python modules still declare code derived from another project: " + ", ".join(marked)
    )


def test_python_scan_is_not_vacuous():
    """The scan must actually reach the modules it claims to have cleared.

    Without this, a broken root name or glob would make the test above pass on any tree.
    """
    seen = sum(
        1 for name in SHIPPED_PY_ROOTS for _ in (REPO / name).rglob("*.py")
    )
    assert seen > 100, f"the Python marker scan only saw {seen} file(s)"


def test_desktop_tree_derives_from_no_other_project():
    """No desktop source file carries a provenance marker any more."""
    marked = _desktop_marker_files()
    assert marked == [], (
        "desktop files still declare code derived from another project: " + ", ".join(marked)
    )
    assert DESKTOP_ROOT.is_dir(), "the desktop source root is missing from the tree"


def test_notices_describe_this_project_alone():
    """NOTICE carries OpenAmer's own copyright and no third-party obligation.

    The derived desktop layer and the four derived Python modules are gone, so the
    attribution file that existed for them is gone too. If derived code ever returns, this
    fails: restore the notice and state the obligation here deliberately.
    """
    notice = (REPO / "NOTICE").read_text(encoding="utf-8")

    assert "Copyright" in notice
    assert "Damir" in notice
    assert "THIRD_PARTY_NOTICES" not in notice, (
        "NOTICE still points at a third-party notices file; the tree no longer needs one"
    )
    assert not (REPO / "THIRD_PARTY_NOTICES.md").exists(), (
        "THIRD_PARTY_NOTICES.md exists although no file in the tree is derived"
    )

    # README is where a reader looks first, so it may not describe inherited components
    # either -- and it may not link a file that no longer exists.
    readme = (REPO / "README.md").read_text(encoding="utf-8")
    assert "THIRD_PARTY_NOTICES" not in readme, (
        "README still links the deleted third-party notices file"
    )
    assert "Inherited" not in readme, (
        "README still claims inherited components; the tree carries none"
    )


def test_no_shipped_code_carries_a_foreign_copyright():
    """No code file attributes itself to another project.

    Assets keep their own licences (a bundled font ships the font's licence file, and it
    has to), but no *code* file may carry someone else's copyright line: that would mean
    code was taken, and then the marker-and-notice machinery has to come back with it.
    """
    foreign = re.compile(r"Copyright\s*(?:\(c\)|©)", re.IGNORECASE)
    ours = re.compile(r"Damir|Šaćirović|Sacirovic|OpenAmer|openamer|yyyy", re.IGNORECASE)
    offenders = []

    # Scan the directories that ship OpenAmer code, and skip anything that is an installed
    # environment rather than our source: a virtualenv or node_modules holds hundreds of
    # third-party copyright lines and is not part of this tree's claim. Prune the walk
    # instead of filtering afterwards -- node_modules is deep enough that walking into it
    # costs a minute.
    code_roots = ("agent", "openamer_cli", "tools", "scripts", "apps", "plugins", "tests")
    env_dirs = {"node_modules", "site-packages", "venv", "skills", "reports", "dist", "build",
                "release", "__pycache__"}
    suffixes = {".py", ".ts", ".tsx", ".js", ".mjs"}
    offenders = []

    for root in code_roots:
        for directory, subdirs, names in os.walk(REPO / root):
            subdirs[:] = [d for d in subdirs if d not in env_dirs and not d.startswith(".")]
            for name in names:
                path = pathlib.Path(directory) / name
                if path.suffix not in suffixes:
                    continue
                try:
                    text = path.read_text(encoding="utf-8")
                except (OSError, UnicodeDecodeError):
                    continue
                for number, line in enumerate(text.splitlines(), 1):
                    if foreign.search(line) and not ours.search(line):
                        offenders.append(f"{path.relative_to(REPO)}:{number}")

    assert offenders == [], "code files attributing themselves to another project: " + ", ".join(
        offenders
    )


def test_license_is_apache_2_everywhere():
    """One owner, one licence: Apache-2.0, declared the same way everywhere.

    The tree is OpenAmer's own work, so a manifest that declares something else is either
    a leftover from an older licence or a vendored package nobody noticed. Both are worth
    failing over, because the licence field is the first thing a downstream user reads.
    """
    license_text = (REPO / "LICENSE").read_text(encoding="utf-8")
    assert license_text.lstrip().startswith("Apache License")
    assert "Version 2.0" in license_text

    pyproject = (REPO / "pyproject.toml").read_text(encoding="utf-8")
    assert 'license = { text = "Apache-2.0" }' in pyproject, (
        "pyproject.toml does not declare Apache-2.0"
    )

    # Manifests live near the top; prune the deep trees that cannot hold one so this stays
    # a second-long check rather than a minute-long walk.
    env_dirs = {"node_modules", "site-packages", "venv", "__pycache__", "dist", "build",
                "release", "skills", "reports", "docs", "coverage"}
    offenders = []

    for directory, subdirs, names in os.walk(REPO):
        subdirs[:] = [d for d in subdirs if d not in env_dirs and not d.startswith(".")]
        if "package.json" not in names:
            continue
        path = pathlib.Path(directory) / "package.json"
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, UnicodeDecodeError, json.JSONDecodeError):
            continue
        if "name" not in data:
            continue
        if data.get("license") != "Apache-2.0":
            offenders.append(f"{path.relative_to(REPO)}: {data.get('license')!r}")

    assert offenders == [], "manifests that do not declare Apache-2.0: " + ", ".join(offenders)


def test_desktop_audit_report_agrees_with_the_tree():
    """A committed audit report must describe the tree it was generated from."""
    if not DESKTOP_AUDIT.is_file():
        pytest.skip("no audit report committed")
    data = json.loads(DESKTOP_AUDIT.read_text(encoding="utf-8"))
    if "files_with_marker" not in data:
        pytest.skip("committed report predates the marker field")
    listed = set(data["files_with_marker"])
    assert listed == set(_desktop_marker_files()), (
        "the audit report disagrees with the markers actually present in the tree"
    )


def test_marker_shape_helper_still_reads_a_marker():
    """The tooling contract survives even though the tree carries no marker.

    The audit has to be able to read a marker the day one comes back, so the reader and
    its writer are pinned here rather than deleted along with the last marker.
    """
    from openamer_cli.upstream_provenance import render

    line = render("hermes_cli/archive_safe.py", "abcdef1", "MIT")
    marker = find_marker(line)

    assert marker is not None
    assert COMMIT_RE.match(marker["commit"])
    assert PATH_RE.match(marker["path"])
    assert marker["license"].upper() == "MIT"
    assert TS_PATH_RE.match("apps/desktop/src/lib/json-format.ts")
