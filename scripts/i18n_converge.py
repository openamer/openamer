#!/usr/bin/env python3
"""Converge every desktop locale to full translation, one budgeted pass at a time.

This is the "never stop until 100%" loop, built on the existing pieces instead of
a new translator:

    measure -> (translate the worst locale) -> deliver cache -> normalize -> measure

Every pass is bounded by a time budget so it can run from cron without pinning
the machine: each language gets a slice, the ledger records where the pass
stopped, and the next pass resumes with the worst locale again. Progress is
monotonic because the translator only ADDS to the cache and delivery only writes
from a cache that was just measured.

    python scripts/i18n_converge.py --budget-minutes 25
    python scripts/i18n_converge.py --budget-minutes 5 --only vo,sn,ie
    python scripts/i18n_converge.py --report          # no work, just the table

Ledger: $OPENAMER_HOME/reports/i18n-converge-ledger.jsonl
"""
from __future__ import annotations

import argparse
import datetime as dt
import importlib.util
import json
import os
import pathlib
import re
import subprocess
import sys
import time

REPO = pathlib.Path(__file__).resolve().parent.parent
SCRIPTS = REPO / "scripts"
sys.path.insert(0, str(SCRIPTS))

from i18n_deliver_locales import (extract, measure, strip_brand_names_in_catalog,
                                  strip_foreign_in_catalog)  # noqa: E402

import i18n_policy as policy  # noqa: E402

PY = sys.executable
TARGET = 0.999
BATCH_SIZE = 12             # models consistently return full arrays for <= 12; larger batches
                            # return empty or wrong-length arrays (measured 2026-11-17 on ik/ps/ve)
WORKERS = 4                 # fewer workers = more headroom per model; total concurrency ~same
SECONDS_PER_BATCH = 35      # remeasured at BATCH_SIZE 12: ~12 strings in 25-35 s (~20-30/min/worker)
SLICE_SECONDS = 12 * 60     # one locale per slice, so one slot can advance two locales
HOME = pathlib.Path(os.environ.get(
    "OPENAMER_HOME",
    str(pathlib.Path.home() / "AppData" / "Local" / "openamer-laptop"),
))
LEDGER = HOME / "reports" / "i18n-converge-ledger.jsonl"


def run(args: list[str], timeout: float) -> subprocess.CompletedProcess:
    return subprocess.run(args, capture_output=True, text=True, cwd=str(REPO),
                          encoding="utf-8", errors="replace", timeout=max(30, timeout))


def normalize(locale: str) -> None:
    """Re-apply the two catalog rules the caches can violate."""
    run([PY, str(SCRIPTS / "i18n_fix_plural_double_word.py"), "--apply"], 240)
    run([PY, str(SCRIPTS / "i18n_fix_aria_hotkeys.py"), "--apply"], 120)


def strict(locale: str) -> tuple[bool, str]:
    """Close the last few real gaps that the batch translator leaves English.

    The batch pass deliberately does not push: a short word answered in English
    stays English. Without this step the loop sits at 98-99% forever (measured
    2026-11-16: `sk 98.3% -> 98.4%`, `se 96.9% -> 97.3%`). Cheap when there is
    nothing to do: it measures first and returns immediately.
    """
    r = run([PY, str(SCRIPTS / "i18n_strict_fill.py"), locale], 420)
    return r.returncode == 0, ("" if r.returncode == 0 else r.stderr.strip()[-160:])


def deliver(locale: str) -> tuple[bool, str]:
    """Deliver a locale from its cache -- but never across writing systems.

    Measured 2026-11-17: the translator answered several locales in the wrong
    script entirely (Arabic in Dzongkha, Korean in Bhojpuri, Cyrillic in Cree).
    Coverage went UP, so every earlier gate called it progress. A snapshot
    before/after delivery makes the switch visible: if the catalog gained
    foreign-script strings the previous file is restored and the delivery counts
    as failed, so the next pass translates again instead of keeping garbage.

    Returns (ok, reason). Measured 2026-11-17 on `ve`: the delivery was refused
    silently (`delivered: false`, empty reason) while the cache held 50.8 % real
    translations against a 41.4 % catalog. Two 12-minute passes were lost with no
    trace of why, so the reason is now carried out to the ledger.
    """
    target = REPO / "apps" / "desktop" / "src" / "i18n" / f"{locale}.ts"
    before = target.read_bytes() if target.exists() else None
    r = run([PY, str(SCRIPTS / "i18n_deliver_locales.py"), "--deliver", "--only", locale], 240)
    if r.returncode != 0:
        detail = (r.stderr or r.stdout or "").strip().splitlines()
        return False, (detail[-1][:160] if detail else f"deliver exit {r.returncode}")
    ok, why = script_ok(locale, before, target)
    if not ok:
        if before is not None:
            target.write_bytes(before)
        print(f"  {locale:>8} delivery rejected: {why}", file=sys.stderr)
        return False, f"script-rejected: {why}"
    stripped = guard_repair(locale)
    if stripped:
        print(f"  {locale:>8} language-guard: {stripped} foreign value(s) -> English",
              file=sys.stderr)
    return True, ""


def guard_repair(locale: str) -> int:
    """Strip foreign-script values the writing-system gate cannot see.

    ``i18n_script_check.foreign_values`` knows the expected script per locale,
    but it does not know every script. Measured 2026-12-05: ``ae`` shipped 160
    values carrying Greek letters and ``oj`` 30 with Inuktitut syllabics — the
    gate found 0 in both, and only 7 of ``dv``'s 36 mixed Tamil/Ethiopic/Myanmar
    values. The language guard carries the broader detector (OTHER_SCRIPTS:
    Arabic, Hebrew, Cyrillic, Greek, Devanagari, Thai, Hangul, Kana, Han) and its
    ``repair`` mode replaces those values with the English source. Run it after
    every delivery, because the guard is a blocking CI check: a catalog it would
    flag must never leave this loop.
    """
    r = run([PY, str(SCRIPTS / "i18n_language_guard.py"), "repair", locale], 300)
    if r.returncode != 0:
        return 0
    m = re.search(r"replaced (\d+) foreign", r.stdout or "")
    return int(m.group(1)) if m else 0


def script_mod():
    """Load the writing-system gate (scripts/i18n_script_check.py) by path."""
    path = SCRIPTS / "i18n_script_check.py"
    spec = importlib.util.spec_from_file_location("i18n_script_check", path)
    if spec is None or spec.loader is None:
        return None
    module = importlib.util.module_from_spec(spec)
    sys.modules.setdefault("i18n_script_check", module)
    spec.loader.exec_module(module)
    return module


def script_ok(locale: str, before: bytes | None, target: pathlib.Path) -> tuple[bool, str]:
    """True when the delivery introduced no text from a foreign script."""
    mod = script_mod()
    if mod is None or before is None or not target.exists():
        return True, ""
    old = before.decode("utf-8", errors="replace")
    new = target.read_text(encoding="utf-8", errors="replace")
    expected = mod.expected_script(locale, old)
    was = len(mod.foreign_values(mod.values(old), expected))
    bad = mod.foreign_values(mod.values(new), expected)
    if len(bad) > was:
        hint = f" e.g. {bad[0][1]}" if bad else ""
        return False, f"foreign-script values {was} -> {len(bad)}{hint}"
    return True, ""


def script_gap_count(locale: str) -> int:
    """How many catalog values carry a foreign writing system right now.

    A catalog can be 100% "complete" by coverage and still be wrong: the converge
    loop once declared 6 locales finished while they held Arabic, Hangul or CJK
    text. Those never come back as pending on a coverage-only rule, so they would
    stay wrong forever. Counting them makes the selection honest.
    """
    mod = script_mod()
    target = REPO / "apps" / "desktop" / "src" / "i18n" / f"{locale}.ts"
    if mod is None or not target.exists():
        return 0
    text = target.read_text(encoding="utf-8", errors="replace")
    expected = mod.expected_script(locale, text)
    return len(mod.foreign_values(mod.values(text), expected))


def eligible(locale: str, only: list[str]) -> bool:
    """May the loop spend a slot on this locale?

    A fallback-only locale (scripts/i18n_policy.py) may not: for an extinct
    language the only way to reach 100% is to invent the strings, and that is
    what shipped once already. An explicit --only is an operator override.
    """
    return bool(only) or not policy.is_fallback_only(locale)


def needs_work(row: dict) -> bool:
    """A locale is pending when it misses strings OR speaks a foreign script."""
    return (row.get("real_gaps", 1) > 0) or (row.get("script_gaps", 0) > 0)


SETTLED_AFTER = 3  # zero-progress passes before a locale stops being retried
SHARE_EPS = 1e-6   # slack when comparing shares; the ledger rounds to 4 places


def settled_locales(current: list[dict] | None = None,
                    after: int = SETTLED_AFTER) -> set[str]:
    """Locales that plateaued AND have not regressed since.

    ``--order nearest`` closes the almost-done locales first, which is right
    until the remainder is untranslatable. Measured 2026-11-29: ``af`` sat at
    98.16% through five consecutive passes with ``delta_pts: 0.0`` while two
    other locales were at 26% -- every slot re-picked the locale that cannot
    move, because the 25 values it "misses" are proper nouns and symbols
    ('MCP', 'URL', 'A-Z', '0', 'discord') that are already correct in
    Afrikaans. Evidence beats guessing which strings are untranslatable: a
    locale that delivered nothing N times in a row is done for this translator.

    A plateau is only evidence about the catalog that was measured. When
    ``en.ts`` grows afterwards, every locale's share drops while its own file
    is untouched, so the old verdict is stale -- the locale now misses fresh
    keys that no pass will ever pick up. Measured 2026-12-04: ``af``/``ca``/
    ``ia``/``lb`` sat frozen at ~98.1% since 2026-11-29, yet a forced
    ``--only af`` filled its 22 missing ``menu.*`` keys in a single slice.
    So a locale stays settled only while its current share is at or above the
    share it plateaued at; a drop below that un-settles it.
    """
    if not LEDGER.is_file():
        return set()
    try:
        rows = [json.loads(line) for line in
                LEDGER.read_text(encoding="utf-8").splitlines() if line.strip()]
    except (OSError, ValueError):
        return set()  # a broken ledger must never stop convergence
    tail: dict[str, list[tuple[float, float]]] = {}
    for row in rows:
        locale = row.get("locale")
        if not locale:
            continue
        delta = float(row.get("delta_pts") or 0.0)
        after_share = float(row.get("after") or 0.0)
        tail[locale] = (tail.get(locale, []) + [(delta, after_share)])[-after:]
    now = {r["locale"]: float(r.get("share") or 0.0)
           for r in (current or []) if r.get("locale")}
    settled: set[str] = set()
    for locale, hist in tail.items():
        if len(hist) < after or any(delta for delta, _ in hist):
            continue
        plateau = max(share for _, share in hist)
        if locale in now and now[locale] < plateau - SHARE_EPS:
            continue  # en.ts grew since the plateau: fresh keys, retry
        settled.add(locale)
    return settled


def translate(locale: str, seconds: float) -> tuple[bool, str]:
    """Fill the cache for one locale, bounded by BATCH COUNT, not by a kill.

    i18n_translate_locale.py writes its cache once, at the end. Killing it on a
    timeout throws away every batch it completed - measured 2026-11-16 on the
    first cron pass: `sn` and `ie` came out at exactly their starting coverage
    with `translated: false`, because a 12-minute slice killed runs that needed
    ~35. So the slice is a `--limit <batches>` count: the child finishes and
    writes its own cache.
    """
    batches = max(4, int(seconds // SECONDS_PER_BATCH))
    cmd = [PY, str(SCRIPTS / "i18n_translate_locale.py"), locale,
           "--workers", str(WORKERS), "--batch-size", str(BATCH_SIZE), "--limit", str(batches)]
    try:
        r = run(cmd, batches * SECONDS_PER_BATCH * 3 + 120)
    except subprocess.TimeoutExpired:
        return False, "timeout"
    return r.returncode == 0, ("" if r.returncode == 0 else r.stderr.strip()[-160:])


def ledger(row: dict) -> None:
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    row["ts"] = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    with LEDGER.open("a", encoding="utf-8", newline="\n") as fh:
        fh.write(json.dumps(row, ensure_ascii=False) + "\n")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--budget-minutes", type=float, default=25.0)
    ap.add_argument("--only", default="")
    ap.add_argument("--order", choices=["worst", "nearest"], default="nearest",
                    help="nearest = close the almost-done locales first")
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--json", default="")
    ap.add_argument("--no-normalize", action="store_true",
                    help="skip the global catalog fixers; required when several converge "
                         "processes run in parallel, because those fixers rewrite every "
                         "catalog and would clobber a sibling process's delivery")
    args = ap.parse_args()

    en = extract("en")
    if en is None:
        print("cannot extract en.ts", file=sys.stderr)
        return 2

    wanted = [s for s in args.only.split(",") if s]
    rows = []
    held_back = []
    for locale in (wanted or sorted(p.stem for p in (REPO / "apps/desktop/src/i18n").glob("*.ts")
                                    if p.stem not in {"catalog", "types", "index", "languages",
                                                      "context", "runtime", "plugin-i18n",
                                                      "define-locale", "en",
                                                      # Orphan catalog: not in languages.ts /
                                                      # catalog.ts, so the model has no language
                                                      # name for it and "translates" it by
                                                      # chopping the value (measured 2026-12-29:
                                                      # `OpenAmer Desktop v${version}` came back as
                                                      # `OpenAmer Deskto v` and `Desk'top v`).
                                                      # Keep it out of the loop until it is a
                                                      # declared locale.
                                                      "torbeski-mk"}
                                    and not p.stem.endswith(".test"))):
        # A fallback-only locale (scripts/i18n_policy.py) must never be
        # "converged": for an extinct language the only way to reach 100% is
        # to invent the strings. Measured 2026-12-27: ae reached 100% that way
        # and shipped 878 random Avestan-script values. --only stays an
        # explicit operator override.
        if not eligible(locale, wanted):
            held_back.append(locale)
            continue
        row = measure(locale, en)
        if row:
            rows.append(row)
    # Order matters for what "progress" looks like. `nearest` closes the locales
    # that are almost done first - measured 2026-11-16: 60 locales sat at >=90%,
    # i.e. ~25-250 strings each, which is a few minutes of work per locale and
    # turns "0 locales complete" into a real number. `worst` is the old order.
    if args.order == "nearest":
        rows.sort(key=lambda r: (r["share"] < TARGET, -(r["share"])))
    else:
        rows.sort(key=lambda r: r["share"])

    for row in rows:
        row["script_gaps"] = script_gap_count(row["locale"])
    # An explicit --only is an operator override: never filter it away.
    settled = set() if wanted else settled_locales(rows)
    pending = [r for r in rows if needs_work(r) and r["locale"] not in settled]
    stuck = sorted(r["locale"] for r in rows if needs_work(r) and r["locale"] in settled)
    done = len(rows) - len(pending) - len(stuck)
    parts = [f"start: {done}/{len(rows)} at target", f"{len(pending)} pending"]
    if held_back:
        names = ",".join(held_back)
        parts.append(f"{len(held_back)} fallback-only ({names})")
    if stuck:
        more = "..." if len(stuck) > 8 else ""
        parts.append(f"{len(stuck)} settled (no progress in {SETTLED_AFTER} passes: "
                     f"{','.join(stuck[:8])}{more})")
    if pending:
        parts.append(f"worst {pending[0]['locale']}:{pending[0]['share']*100:.1f}%")
    print(", ".join(parts))

    if not args.report and pending:
        deadline = time.monotonic() + args.budget_minutes * 60
        for row in pending:
            remaining = deadline - time.monotonic()
            if remaining < 60:
                print("budget exhausted; next pass continues")
                break
            locale = row["locale"]
            before = row["share"]
            slice_s = min(remaining * 0.8, SLICE_SECONDS)
            # One snapshot for the WHOLE pass: translate, strict, deliver and
            # normalize can each touch the catalog, so the writing-system rule is
            # enforced once at the end rather than on the delivery step alone.
            target = REPO / "apps" / "desktop" / "src" / "i18n" / f"{locale}.ts"
            snapshot = target.read_bytes() if target.exists() else None
            translated, reason = translate(locale, slice_s)
            strict_ok, strict_reason = strict(locale)
            delivered, deliver_reason = deliver(locale)
            if not delivered and deliver_reason:
                reason = f"{reason} deliver: {deliver_reason}".strip()
            if not args.no_normalize:
                normalize(locale)
            clean, why = script_ok(locale, snapshot, target)
            if not clean:
                # Second chance instead of throwing the pass away: the offending
                # values fall back to English and the rest of the delivery stays.
                # Measured 2026-11-17 on `ve`: one CJK string rejected ~1 000
                # good strings, twice, because strict_fill writes into the
                # catalog and never passes the cache filter.
                stripped = strip_foreign_in_catalog(locale, en)
                if stripped:
                    clean, why = script_ok(locale, snapshot, target)
                    if clean:
                        reason = f"{reason} stripped {stripped} foreign-script value(s)".strip()
                if not clean:
                    if snapshot is not None:
                        target.write_bytes(snapshot)
                    delivered = False
                    reason = f"{reason} script-rejected: {why}".strip()
            # Brand names are not vocabulary. The model translates them anyway
            # (measured 2026-11-20: 72 values in 17 catalogs, `Discord` ->
            # `Onenigheid`), so every pass ends with a deterministic repair.
            brands = strip_brand_names_in_catalog(locale, en)
            if brands:
                reason = f"{reason} restored {brands} brand name(s)".strip()
            after_row = measure(locale, en)
            after = after_row["share"] if after_row else before
            ledger({"locale": locale, "before": before, "after": after,
                    "translated": translated, "reason": reason,
                    "no_progress": abs(after - before) < 1e-9,
                    "strict": strict_ok, "strict_reason": strict_reason,
                    "delivered": delivered, "budget_s": round(slice_s),
                    "script_gaps_before": row.get("script_gaps", 0),
                    "delta_pts": round((after - before) * 100, 2)})
            # "(cap reached)" was a lie when the share did not move: the cap is
            # not what stopped it, the remainder is untranslatable. Say which.
            verdict = ("  DONE" if after >= TARGET
                       else "  no progress" if abs(after - before) < 1e-9
                       else "  (cap reached)")
            print(f"  {locale:>8} {before*100:5.1f}% -> {after*100:5.1f}%{verdict}"
                  f"{'  [' + reason + ']' if reason else ''}")

    final = [measure(r["locale"], en) for r in rows]
    final = [r for r in final if r]
    shares = [r["share"] for r in final]
    at_target = sum(1 for r in final if r.get("real_gaps", 1) == 0)
    script_dirty = [r["locale"] for r in final if script_gap_count(r["locale"]) > 0]
    below50 = sum(1 for s in shares if s < 0.5)
    print(f"final: {at_target}/{len(final)} complete (0 real gaps)   below50={below50}   "
          f"min={min(shares)*100:.1f}%   median={sorted(shares)[len(shares)//2]*100:.1f}%")
    if script_dirty:
        print(f"foreign script still present in {len(script_dirty)}: {','.join(sorted(script_dirty)[:20])}")
    if args.json:
        out = pathlib.Path(args.json)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"locales": final}, indent=1, ensure_ascii=False), encoding="utf-8")
        print(f"json -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
