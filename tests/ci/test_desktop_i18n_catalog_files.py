"""Only real locale catalogs may live in ``apps/desktop/src/i18n/``.

Why: PR #525 shipped ``tg.broken.ts`` -- a 200 KB backup of the Tajik catalog
that the fill pipeline leaves behind when it cannot parse its own output.
TypeScript rejected it (``error TS1002: Unterminated string literal`` at line
2084 plus 800 more), which turned ``check:lint`` red; the ``All required checks
pass`` aggregator then failed and cancelled every still-running Python slice, so
two slices reported failure without a single failing test in them.

The invariant pinned here is narrow on purpose: a stem containing a dot is a
backup or an intermediate file, never a module and never a locale code
(``zh-hant`` and ``torbeski`` are hyphenated, not dotted). No allowlist to keep
in sync, no false positives on real modules such as ``define-locale.ts``.
"""
from __future__ import annotations

from pathlib import Path

I18N = Path(__file__).resolve().parents[2] / "apps" / "desktop" / "src" / "i18n"


def _stems() -> list[str]:
    return sorted(p.name[: -len(".ts")] for p in I18N.glob("*.ts"))


def test_no_dotted_stem_in_the_catalog_directory() -> None:
    # ``*.test.ts`` is the only dotted form that is legitimate.
    offenders = [stem for stem in _stems() if "." in stem and not stem.endswith(".test")]
    assert not offenders, (
        f"backup/intermediate files in the catalog dir: {offenders} -- "
        "tg.broken.ts cost a red CI run on 2026-11-28 (TS1002, then the "
        "aggregator cancelled two Python slices)"
    )


def test_filenames_are_ascii() -> None:
    odd = [p.name for p in I18N.iterdir() if p.is_file() and not p.name.isascii()]
    assert not odd, f"non-ASCII filename in the catalog dir: {odd}"
