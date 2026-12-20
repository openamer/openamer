#!/usr/bin/env python3
"""Fill the translation gap of every desktop locale, one worker per language.

Driver for the existing pipeline (i18n_translate_locale.py -> tmp JSON ->
i18n_write_locale.mjs). Checkpoint file: tmp/i18n_progress.json, so a killed
run resumes where it stopped instead of re-translating finished locales.

Usage:  python scripts/i18n_fill_all_driver.py [--workers 4] [--only fr,es]
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
I18N = REPO / "apps" / "desktop" / "src" / "i18n"
TMP = REPO / "tmp"
PROGRESS = TMP / "i18n_progress.json"
LOG = TMP / "i18n_fill_all.log"

SKIP = {
    "catalog",
    "types",
    "index",
    "define-locale",
    "plugin-i18n",
    "runtime",
    "languages",
    "en",
    "de",
}


def locales() -> list[str]:
    out = []
    for p in sorted(I18N.glob("*.ts")):
        stem = p.stem
        if stem in SKIP or ".test" in stem:
            continue
        out.append(stem)
    return out


def done_keys(loc: str) -> bool:
    src = (I18N / f"{loc}.ts").read_text(encoding="utf-8")
    return (
        "themeSearchPlaceholder" in src
        and "billingUi" in src
        and "customEndpoints" in src
    )


def log(msg: str) -> None:
    line = f"{time.strftime('%H:%M:%S')} {msg}"
    with open(LOG, "a", encoding="utf-8") as fh:
        fh.write(line + "\n")
    print(line, flush=True)


def run(loc: str, progress: dict) -> tuple[str, str]:
    if done_keys(loc):
        return loc, "already"
    t0 = time.time()
    tr = subprocess.run(
        [sys.executable, str(REPO / "scripts" / "i18n_translate_locale.py"), loc],
        cwd=REPO,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if tr.returncode != 0:
        return loc, f"translate rc={tr.returncode}"
    table = TMP / f"i18n_{loc}_translations.json"
    if not table.exists():
        return loc, "no translations file"
    wr = subprocess.run(
        [
            "node",
            str(REPO / "scripts" / "i18n_write_locale.mjs"),
            str(I18N / f"{loc}.ts"),
            str(table),
        ],
        cwd=REPO,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if wr.returncode != 0:
        return loc, f"write rc={wr.returncode}"
    return loc, f"ok {int(time.time() - t0)}s"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--only", default="")
    args = ap.parse_args()

    TMP.mkdir(exist_ok=True)
    progress = (
        json.loads(PROGRESS.read_text(encoding="utf-8")) if PROGRESS.exists() else {}
    )
    todo = [
        loc
        for loc in (args.only.split(",") if args.only else locales())
        if progress.get(loc, {}).get("state") not in {"ok", "already"}
    ]

    log(f"driver start: {len(todo)} locales, {args.workers} workers")
    failed: list[str] = []
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        for loc, state in pool.map(lambda l: run(l, progress), todo):
            progress[loc] = {
                "state": "ok" if state.startswith(("ok", "already")) else "failed",
                "detail": state,
                "at": time.strftime("%Y-%m-%dT%H:%M:%S"),
            }
            PROGRESS.write_text(json.dumps(progress, indent=1), encoding="utf-8")
            log(f"{loc}: {state}")
            if progress[loc]["state"] == "failed":
                failed.append(loc)
    # The model occasionally repeats a plural stem ("+ 1 ÄnderungÄnderung");
    # the repo's fixer repairs that class without inventing words.
    fix = subprocess.run(
        [
            sys.executable,
            str(REPO / "scripts" / "i18n_fix_plural_double_word.py"),
            "--apply",
        ],
        cwd=REPO,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    log(
        f"plural fixer rc={fix.returncode} {(fix.stdout or '').strip().splitlines()[-1:]}"
    )

    log(
        f"driver done: {len(todo) - len(failed)} ok, {len(failed)} failed {failed[:10]}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
