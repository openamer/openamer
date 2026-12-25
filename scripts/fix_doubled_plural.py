#!/usr/bin/env python3
"""Remove a plural noun that a locale catalog emits twice.

The translator sees ``${count} Werkzeug${count === 1 ? 'Werkzeug' : 'Werkzeuge'}``
with the placeholders masked. It cannot tell that the noun in front of the
ternary is the same noun the ternary already chooses, so a share of its output
repeats it: "1 WerkzeugWerkzeug". The masking fix removes the cause for future
runs; catalogs that already shipped the symptom still read wrong, and every
re-translation can reintroduce it.

This script repairs the symptom mechanically and idempotently:

    word + "${x === 1 ? 'word' : ...}"   ->   "${x === 1 ? 'word' : ...}"

which renders "1 Werkzeug" / "2 Werkzeuge" again. It is the exact pattern the
CI guard ``tests/ci/test_desktop_i18n_catalog_files.py`` rejects, so running it
is always safe with respect to that gate.

Usage:
    python scripts/fix_doubled_plural.py            # report only
    python scripts/fix_doubled_plural.py --apply    # rewrite the catalogs
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
I18N = REPO / "apps" / "desktop" / "src" / "i18n"

DOUBLED = re.compile(
    r"(?<![\w$])(?P<word>[^\s${}'\"`]{2,})"
    r"(?=\$\{[^{}]*===\s*1\s*\?\s*['\"](?P=word)['\"])"
)


def catalogs() -> list[Path]:
    return [p for p in sorted(I18N.glob("*.ts")) if not p.name.endswith(".test.ts")]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="rewrite the files")
    args = ap.parse_args()

    total = 0
    touched = 0
    for path in catalogs():
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        new_lines = []
        hits = 0
        for line in text.split("\n"):
            fixed, n = DOUBLED.subn("", line)
            if n:
                hits += n
                new_lines.append(fixed)
            else:
                new_lines.append(line)
        if not hits:
            continue
        total += hits
        touched += 1
        print(f"{path.name}: {hits} doubled noun(s)")
        if args.apply:
            out = "\n".join(new_lines).encode("utf-8")
            # keep the original line endings: no CR appeared in a LF file and
            # the reverse, so the byte prefix decides nothing -- we simply
            # reuse whatever separators the file already had.
            if b"\r\n" in raw:
                out = out.replace(b"\n", b"\r\n")
            path.write_bytes(out)
    print(f"\n{total} occurrence(s) in {touched} file(s)"
          + (" -- rewritten" if args.apply else " -- report only, pass --apply"))
    return 0 if total == 0 or args.apply else 1


if __name__ == "__main__":
    sys.exit(main())
