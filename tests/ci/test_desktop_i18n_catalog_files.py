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

import re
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


# --- no catalog may double the noun of a plural ternary ---------------------
#
# Measured 2026-12-05 (issue #586): the translator's placeholder mask encoded
# `${count}` as MASK+"0"+MASK and the ternary as MASK+"1"+MASK. The sentinels
# are invisible, so the model saw the bare digits 0 and 1 -- exactly the
# ternary's decision point -- and emitted "0 Werkzeug1", which unmask restored
# as a doubled word. A scan of the shipped catalogs after that run found 11
# such strings in 6 files: bg, fr, hi (7), tr, zh, zh-hant.
#
# The masking fix (letters instead of digits) removes the cause. This test
# guards the symptom in the artifacts that shipped, because a catalog is what
# the user reads.
_DOUBLED_PLURAL = re.compile(
    r"(?<![\w$])(?P<word>[^\s${}'\"`]{2,})"
    r"(?=\$\{[^{}]*===\s*1\s*\?\s*['\"](?P=word)['\"])"
)


def test_no_catalog_emits_the_plural_noun_twice() -> None:
    offenders = []
    for path in sorted(I18N.glob("*.ts")):
        for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            m = _DOUBLED_PLURAL.search(line)
            if m:
                offenders.append(f"{path.name}:{lineno}: {line.strip()[:120]}")
    assert not offenders, (
        "plural noun emitted as prose and again inside the ternary "
        f"({len(offenders)} string(s)):\n" + "\n".join(offenders)
    )
