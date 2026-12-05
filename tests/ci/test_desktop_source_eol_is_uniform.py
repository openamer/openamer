"""Files Prettier formats must not mix LF and CRLF line endings.

`.prettierrc` sets ``endOfLine: "auto"``, which keeps the line ending Prettier
finds instead of normalising it. On a file that mixes the two, "auto" resolves
to CRLF and rewrites *every* line — so the diff becomes the whole file instead
of the line that actually changed.

Measured 2026-12-04 on ``apps/desktop/src/i18n/de.ts``: 3 CRLF lines out of
3311 made ``prettier --write`` emit 3312 CRLF lines, and a controlled fixture
(200 LF lines plus one CRLF line) came back with 200 carriage returns. The
file has to be compared against itself to see this, which is what the
assertions below do.

The consequence is not cosmetic. ``npm run fix`` runs Prettier over
``apps/desktop/src`` and ``apps/desktop/electron``, so every mixed file became
a full-file line-ending flip in the auto-format bot's patch: 12 such files were
enough to turn that patch into a ~290-file diff that could not be reviewed and
never converged.

Why "mixed" and not "LF everywhere": ``apps/desktop/electron`` is stored with
CRLF and ``apps/desktop/src`` mostly with LF. Pinning one convention repo-wide
is a separate decision. What is not negotiable is that a single file must not
carry both, because that is the input which makes "auto" rewrite the file.

Note on coverage: the check reads the working tree, so it is decisive where the
checkout preserves the stored bytes (CI, ``core.autocrlf=false``). On a Windows
checkout with ``core.autocrlf=true`` every file reads back as CRLF and the check
cannot fail — the CI run is what guards this.
"""

from __future__ import annotations

from pathlib import Path

_REPO_ROOT = Path(__file__).resolve().parents[2]
_DESKTOP = _REPO_ROOT / "apps" / "desktop"

# Prettier's scope in apps/desktop/package.json:
#   prettier --write 'src/**/*.{ts,tsx}' 'electron/**/*.ts' vite.config.ts
_FORMATTED_ROOTS = (_DESKTOP / "src", _DESKTOP / "electron")
_SUFFIXES = (".ts", ".tsx")


def _formatted_files() -> list[Path]:
    return sorted(
        p
        for root in _FORMATTED_ROOTS
        for p in root.rglob("*")
        if p.is_file() and p.suffix in _SUFFIXES
    )


def test_the_scope_is_not_empty() -> None:
    """Guard against the assertions below silently matching nothing."""
    files = _formatted_files()
    assert len(files) > 200, f"expected the desktop sources, found {len(files)} files"


def test_no_formatted_file_mixes_line_endings() -> None:
    offenders = []
    for path in _formatted_files():
        raw = path.read_bytes()
        crlf = raw.count(b"\r\n")
        lf = raw.count(b"\n")
        cr = raw.count(b"\r")
        if cr == 0:
            continue  # all LF
        if crlf == lf and cr == crlf:
            continue  # all CRLF
        offenders.append(
            f"{path.relative_to(_REPO_ROOT).as_posix()} "
            f"(CRLF={crlf}, bare LF={lf - crlf}, lone CR={cr - crlf})"
        )
    assert not offenders, (
        "these files mix LF and CRLF line endings: "
        + ", ".join(offenders)
        + " -- .prettierrc sets endOfLine: 'auto', which resolves a mixed file to "
        "CRLF and rewrites every line, so `npm run fmt` turns the file into a "
        "whole-file diff instead of a one-line change"
    )
