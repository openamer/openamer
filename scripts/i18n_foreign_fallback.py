"""Replace foreign-script values in a catalog with their English source literal.

The rolling i18n publisher machine-translates newly added keys. For exotic
locales the model can emit the wrong script -- Sanskrit fragments in Avestan
(`ae`), Tamil/Amharic/Burmese mixed into Thaana in Dhivehi (`dv`), Inuktitut
syllabics in Ojibwa (`oj`) -- which `i18n_language_guard.py check --all` reports
as a NEW violation and turns the blocking CI check red.

A wrong language is worse than a known English fallback: it claims to be the
user's. So every flagged value is set to the exact source literal from `en.ts`
-- byte-identical, so quoting and escaping cannot break. No vocabulary is
invented and no locale is removed.

Usage:
    python scripts/i18n_foreign_fallback.py              # every locale the guard flags
    python scripts/i18n_foreign_fallback.py ae dv oj     # explicit locales
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import i18n_language_guard as guard  # noqa: E402

I18N = guard.I18N


def _read(path: Path) -> str:
    with open(path, encoding="utf-8", newline="") as fh:
        return fh.read()


def _write(path: Path, text: str) -> None:
    with open(path, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)


def english_literals(i18n: Path = I18N) -> dict[str, str]:
    """dotted path -> the exact source literal used in ``en.ts``."""
    src = _read(i18n / "en.ts")
    return {t.path: src[t.start:t.end] for t in guard.parse(src)}


def fallback(code: str, literals: dict[str, str], i18n: Path = I18N) -> tuple[int, int]:
    """Rewrite one catalog's foreign values. Returns ``(replaced, flagged)``."""
    path = i18n / f"{code}.ts"
    src = _read(path)
    crlf = "\r\n" in src
    tokens = guard.foreign_tokens(code, i18n)
    replaced = 0
    # Walk backwards so earlier spans stay valid while the string shifts.
    for tok in sorted(tokens, key=lambda t: t.start, reverse=True):
        lit = literals.get(tok.path)
        if lit is None:
            continue
        if crlf and "\r\n" not in lit:
            lit = lit.replace("\n", "\r\n")
        src = src[:tok.start] + lit + src[tok.end:]
        replaced += 1
    if replaced:
        _write(path, src)
    return replaced, len(tokens)


def flagged_locales(threshold_pct: float = 1.0, i18n: Path = I18N) -> list[str]:
    """Locales the guard reports as NEW violations."""
    known = guard.load_baseline()
    out = []
    for code in guard.catalog_codes():
        m = guard.measure(code)
        if not m.get("missing") and m["foreign_pct"] > threshold_pct and code not in known:
            out.append(code)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("codes", nargs="*",
                    help="locales to repair (default: every locale the guard flags)")
    args = ap.parse_args()
    codes = args.codes or flagged_locales()
    if not codes:
        print("nothing to repair: no NEW foreign violations")
        return 0
    literals = english_literals()
    for code in codes:
        replaced, flagged = fallback(code, literals)
        print(f"{code}: {replaced}/{flagged} foreign values -> English source")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
