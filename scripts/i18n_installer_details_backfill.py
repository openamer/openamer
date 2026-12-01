#!/usr/bin/env python3
"""Fill newly added setup-window strings into every EXISTING catalogue.

`i18n_installer_catalogs.py` derives its target list from `locales/*.yaml`, so a
run after adding strings also tries locales that have no installer catalogue
yet — those need the whole 100-string catalogue and a single reply for that size
comes back truncated ("bad reply (got 0, want 100)"), which looks like the
backfill is broken. It is not: the per-catalogue merge path only ever asks for
the strings a catalogue is missing (18 here).

This driver keeps that path and narrows the target set to the catalogues that
actually ship (the same set `tests/scripts/test_installer_catalogs.py` pins),
and it is resumable: a catalogue that is already complete is skipped without a
call, so re-running after a partial run costs only what is still missing.

    python scripts/i18n_installer_details_backfill.py            # fill
    python scripts/i18n_installer_details_backfill.py fr ja      # only these
"""
from __future__ import annotations

import json
import pathlib
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import i18n_installer_catalogs as gen  # noqa: E402

REPO = pathlib.Path(__file__).resolve().parents[1]
CATALOGS = REPO / "apps" / "bootstrap-installer" / "src" / "i18n" / "catalogs"


def shipped() -> list[str]:
    return sorted(path.stem for path in CATALOGS.glob("*.json"))


def main(argv: list[str]) -> int:
    english = gen.flatten(json.loads((CATALOGS / "en.json").read_text(encoding="utf-8")))
    env = gen.translate.load_env()
    wanted = argv or shipped()

    started = time.time()
    ok, skipped, failed = 0, 0, []

    for index, code in enumerate(wanted, start=1):
        result = gen.translate_locale(code, english, env, False)
        line = f"[{index}/{len(wanted)}] {code}: {result}"

        if result.startswith("skip"):
            skipped += 1
            print(line, flush=True)
            continue

        if result.startswith("ok"):
            ok += 1
            print(line, flush=True)
            continue

        failed.append(code)
        print(line, flush=True)

    print(
        f"\ndone in {time.time() - started:.0f}s — filled {ok}, already complete {skipped}, failed {len(failed)}",
        flush=True,
    )

    if failed:
        print("failed: " + " ".join(failed), flush=True)

    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
