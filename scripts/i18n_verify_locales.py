#!/usr/bin/env python3
"""Verify a desktop locale file against the English source.

A locale is "complete" only when all of these hold:

1. it parses as TypeScript (no syntax errors),
2. it has exactly the same leaf set as en.ts (same paths, same count),
3. every string that was translated still carries the same ${…}
   placeholders as the English source,
4. no string contains a broken brand name ("OpenAmeric", "OpenAmerAI" …),
5. no string contains a leftover translation marker,
6. its "more changes" plural template repeats no stem word — the same rule
   apps/desktop/src/i18n/catalog.test.ts enforces in the UI suite, so a catalog
   that passes here cannot turn `check:test:ui` red.

Usage:
    python i18n_verify_locales.py            # all locales
    python i18n_verify_locales.py fr de      # specific locales
    python i18n_verify_locales.py --json     # machine-readable output
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
I18N = REPO / "apps" / "desktop" / "src" / "i18n"
SCRIPTS = REPO / "scripts"

sys.path.insert(0, str(SCRIPTS))

import i18n_policy as policy  # noqa: E402
from i18n_translate_locale import placeholders_intact  # noqa: E402

SKIP = {
    "catalog.ts", "types.ts", "index.ts", "define-locale.ts", "plugin-i18n.ts",
    "runtime.ts", "languages.ts",
}

# Words that must never appear in a translation.
BRAND_BROKEN = ["OpenAmeric", "OpenAmerAI", "OpenAmeriC", "OpenAmer Inc", "OpenAmerLLM"]
MARKER = "\uE000"

# --- duplicated stem in the "more changes" plural template ------------------
# apps/desktop/src/i18n/catalog.test.ts asserts that no locale repeats a stem
# word in `updates.moreChanges`: the plural branch is meant to SUPPLY the word,
# not repeat it. Measured 2026-12-04: `lu` converged to `mpindu` + `pindu`
# ("mpindupindupu") and turned `check:test:ui` red on the rolling PR, while every
# earlier gate called the catalog clean. Enforce the same rule here so such a
# catalog is held back BEFORE it can reach a branch.
MORE_CHANGES = re.compile(r"moreChanges:\s*count\s*=>\s*`([^`]*)`")
STEM_REPEAT = re.compile(r"([^\W\d_]{4,})\1", re.UNICODE)
_SPAN = re.compile(r"\$\{([^{}]*)\}")
_SPAN_IDENT = re.compile(r"^[A-Za-z_$][\w$]*$")
_SPAN_TERNARY = re.compile(r"===\s*1\s*\?")
_LITERAL = re.compile(r"'([^']*)'|\"([^\"]*)\"")


def _resolve_span(expr: str, n: int) -> str | None:
    """Value of one ``${…}`` for a count, or None when the shape is unknown."""
    expr = expr.strip()
    if _SPAN_IDENT.match(expr):
        return str(n)
    if _SPAN_TERNARY.search(expr):
        literals = [a if a is not None else b for a, b in _LITERAL.findall(expr)]
        if literals:
            return literals[0] if n == 1 else literals[-1]
    return None


def render_more_changes(template: str, n: int) -> str | None:
    """Render a plural template for `n`; None when a span cannot be resolved.

    Returning None rather than guessing keeps the check free of false positives:
    an unreadable template is left to the UI suite, which evaluates the real
    function.
    """
    out: list[str] = []
    pos = 0
    for m in _SPAN.finditer(template):
        out.append(template[pos:m.start()])
        value = _resolve_span(m.group(1), n)
        if value is None:
            return None
        out.append(value)
        pos = m.end()
    out.append(template[pos:])
    return "".join(out)


def repeated_stem(path: Path) -> list[str]:
    """Offenders in one catalog file's `updates.moreChanges` template."""
    hits: list[str] = []
    text = path.read_text(encoding="utf-8", errors="replace")
    for m in MORE_CHANGES.finditer(text):
        for n in (1, 2, 5):
            rendered = render_more_changes(m.group(1), n)
            if rendered is None:
                continue
            dup = STEM_REPEAT.search(rendered)
            if dup:
                hits.append(f"{n}: {dup.group(1)!r} in {rendered!r}")
    return hits


# --- doubled plural noun: prose word repeated by its own ternary ------------
# Same rule and same regex as
# tests/ci/test_desktop_i18n_catalog_files.py::test_no_catalog_emits_the_plural_noun_twice.
# Measured 2026-12-30: the rolling i18n publish wrote 10 such strings into
# eo, hi (7), zh-hant and zh. CI went red on the daily-release commit, the
# release gate refused to upload anything, and v261230 shipped with 0 assets.
# Holding the locale back here means the string never reaches a branch.
_DOUBLED_PLURAL = re.compile(
    r"(?<![\w$])(?P<word>[^\s${}'\"`]{2,})"
    r"(?=\$\{[^{}]*===\s*1\s*\?\s*['\"](?P=word)['\"])"
)


def doubled_plural(path: Path) -> list[str]:
    """Offenders in one catalog file: a noun emitted as prose and again in the ternary."""
    hits: list[str] = []
    for lineno, line in enumerate(
        path.read_text(encoding="utf-8", errors="replace").splitlines(), 1
    ):
        if _DOUBLED_PLURAL.search(line):
            hits.append(f"{lineno}: {line.strip()[:100]}")
    return hits


def extract(locale: str) -> dict:
    out = REPO / "tmp" / f"i18n_verify_{locale}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(
        ["node", str(SCRIPTS / "i18n_extract_locale.mjs"), str(I18N / f"{locale}.ts"), str(out)],
        capture_output=True, text=True, cwd=str(REPO),
        encoding='utf-8',
        errors='replace',
    )
    if r.returncode != 0:
        raise SystemExit(f"extract failed for {locale}: {r.stderr[-400:]}")
    return json.loads(out.read_text(encoding="utf-8"))


def parse_errors(locale: str) -> list[str]:
    r = subprocess.run(
        ["node", str(SCRIPTS / "_dbg_diag.mjs"), str(I18N / f"{locale}.ts")],
        capture_output=True, text=True, cwd=str(REPO),
        encoding='utf-8',
        errors='replace',
    )
    out = []
    for line in r.stdout.splitlines():
        if line.strip().startswith("line "):
            out.append(line.strip())
    return out


# Writing systems a locale MUST use. Only non-Latin ones are listed: for a
# Latin-script target, Latin text is expected input and a wrong-language fill
# cannot be told apart from a correct one without a language model, so no rule
# is honest there. For these the check is unambiguous — and it is the check that
# was missing when ps.ts (Pashto) shipped Romanian sentences and ae.ts
# (Avestan) shipped Azerbaijani ones.
NON_LATIN_SCRIPT = {
    "ar": r"[\u0600-\u06FF\u0750-\u077F]",
    "fa": r"[\u0600-\u06FF\u0750-\u077F]",
    "ps": r"[\u0600-\u06FF\u0750-\u077F]",
    "ur": r"[\u0600-\u06FF\u0750-\u077F]",
    "he": r"[\u0590-\u05FF]",
    "yi": r"[\u0590-\u05FF]",
    "ru": r"[\u0400-\u04FF]",
    "uk": r"[\u0400-\u04FF]",
    "bg": r"[\u0400-\u04FF]",
    # "sr" is deliberately absent: Serbian is digraphic and the shipped catalog
    # is latinica ("Kopiraj putanju", "Idi na … stranicu"). Asserting Cyrillic
    # flagged 500+ correct strings as mistranslations (measured 2026-11-23).
    "mk": r"[\u0400-\u04FF]",
    "el": r"[\u0370-\u03FF]",
    "hi": r"[\u0900-\u097F]",
    "mr": r"[\u0900-\u097F]",
    "ne": r"[\u0900-\u097F]",
    "th": r"[\u0E00-\u0E7F]",
    "ko": r"[\uAC00-\uD7AF\u1100-\u11FF]",
    "zh": r"[\u4E00-\u9FFF]",
    "ja": r"[\u3040-\u30FF\u4E00-\u9FFF]",
}


def wrong_script(locale: str, tgt_text: dict, en_text: dict) -> list[str]:
    """Values that were 'translated' into a different writing system entirely.

    Only counts values that actually differ from English: an untranslated
    fallback string is legitimately Latin and must not be flagged. Two or more
    Latin words is the threshold — a lone word is a product name or loanword,
    and codes, URLs and numbers carry no script.
    """
    pattern = NON_LATIN_SCRIPT.get(locale)
    if not pattern:
        return []
    rx = re.compile(pattern)
    bad = []
    for path, text in tgt_text.items():
        if not isinstance(text, str) or text == en_text.get(path):
            continue
        # Only prose carries a script. `${...}` holds identifier names, which are
        # Latin by nature, so measuring them flagged correct catalogues
        # (measured 2026-11-23: ru `${action} «${value}»` and zh
        # `订阅（${count}）` were refused as mistranslations).
        prose = re.sub(r"\$\{[^}]*\}", "", text)
        if len([c for c in prose if c.isalpha()]) < 4:
            continue
        # A lone Latin word is a product name, acronym or loanword ("Webhook",
        # "Terminal", "Model") — every language writes those the same way.
        # Wrong-script prose is a phrase left in Latin, i.e. two or more words.
        if len(re.findall(r"[A-Za-z]{2,}", prose)) < 2:
            continue
        if not rx.search(prose):
            bad.append(path)
    return bad


def fabricated(locale: str, values: dict, en_text: dict) -> list[str]:
    """Paths whose value is not the English source, for a fallback-only locale.

    Compared with whitespace collapsed: the generator re-wraps a ternary arrow
    function differently from en.ts, so a byte compare reports a rewrite that
    is the same text (measured: `assistant.thread.resumeWhenBackgroundDone`).
    Any real translation still differs after normalisation.
    """
    if not policy.is_fallback_only(locale):
        return []
    norm = lambda t: re.sub(r"\s+", " ", t).strip()  # noqa: E731
    return sorted(p for p, t in values.items()
                  if isinstance(t, str) and p in en_text
                  and norm(t) != norm(en_text[p]))


def verify(locale: str, en: dict) -> dict:
    data = extract(locale)
    leaves = data["leaves"]
    paths = {l["path"] for l in leaves}
    en_paths = {l["path"] for l in en["leaves"]}

    en_text = {l["path"]: l["text"] for l in en["leaves"]}
    tgt_text = {l["path"]: l["text"] for l in leaves}
    # Only real leaves carry prose; an object/array node reconstructs an
    # expression and must be compared as structure, never as a script sample.
    prose_text = {
        l["path"]: l["text"] for l in leaves if l.get("kind") not in ("object", "array")
    }

    missing = sorted(en_paths - paths)
    extra = sorted(paths - en_paths)

    # placeholder integrity — compare VARIABLES, not the words inside a
    # ternary: translating `${count === 1 ? 'item' : 'items'}` into another
    # language necessarily rewrites 'item'/'items', and an exact string
    # comparison reads that correct translation as a dropped placeholder.
    broken_ph = []
    for p, t in tgt_text.items():
        src = en_text.get(p)
        if src is None or not isinstance(t, str):
            continue
        if not placeholders_intact(src, t):
            broken_ph.append(p)

    # brand + marker
    brand_hits = []
    for p, t in tgt_text.items():
        if not isinstance(t, str):
            continue
        for bad in BRAND_BROKEN:
            if bad in t:
                brand_hits.append((p, bad))
        if MARKER in t:
            brand_hits.append((p, "marker"))

    # how much is actually translated (text differs from English)
    translatable = [p for p in en_text if p in tgt_text and isinstance(tgt_text[p], str)]
    translated = sum(1 for p in translatable if tgt_text[p] != en_text[p])
    untranslated = len(translatable) - translated

    return {
        "locale": locale,
        "leaves": len(leaves),
        "en_leaves": len(en_paths),
        "missing_sections": missing,
        "extra": extra,
        "broken_placeholders": broken_ph,
        "brand": brand_hits,
        "translated": translated,
        "untranslated": untranslated,
        "total_strings": len(translatable),
        "parse_errors": parse_errors(locale),
        "dup_stem": repeated_stem(I18N / f"{locale}.ts"),
        "doubled_plural": doubled_plural(I18N / f"{locale}.ts"),
        "wrong_script": wrong_script(locale, prose_text, en_text),
        # A fallback-only locale (see scripts/i18n_policy.py) is supposed to
        # hold the English source. Any value that differs was invented by a
        # model: the gate must refuse to publish it, however native its
        # script looks.
        "fabricated": fabricated(locale, prose_text, en_text),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("locales", nargs="*")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    en = extract("en")
    # `*.test.ts` files sit in this directory and export no object, so the
    # extractor refuses them -- but their stem (`catalog`, `languages`,
    # `runtime`) is also a plausible locale code, so they surfaced as three
    # phantom FATAL rows. In a bare `python scripts/i18n_verify_locales.py`
    # run they outnumbered the real defect they hid, which is how the one
    # genuinely broken catalogue (`lu`) stayed invisible in the audit output.
    # The publish gate was unaffected: it passes explicit locale codes.
    codes = args.locales or [
        p.stem for p in sorted(I18N.glob("*.ts"))
        if p.name not in SKIP and not p.name.endswith(".test.ts")
    ]

    results = []
    for loc in codes:
        try:
            results.append(verify(loc, en))
        except SystemExit as exc:
            print(f"FAIL {loc}: {exc}", file=sys.stderr)
            results.append({"locale": loc, "fatal": str(exc)})

    if args.json:
        print(json.dumps(results, ensure_ascii=False, indent=1))
        return 0

    bad = 0
    print(f"{'locale':10} {'leaves':>7} {'strings':>8} {'translated':>10} {'untr.':>6} "
          f"{'missing':>7} {'badPH':>6} {'brand':>6} {'parseErr':>9} {'dupStem':>7}")
    for r in results:
        if "fatal" in r:
            print(f"{r['locale']:10} FATAL {r['fatal'][:60]}")
            bad += 1
            continue
        ok = (not r["missing_sections"] and not r["extra"] and not r["broken_placeholders"]
              and not r["brand"] and not r["parse_errors"] and not r["dup_stem"]
              and not r["doubled_plural"]
              and not r["fabricated"])
        if not ok:
            bad += 1
        print(f"{r['locale']:10} {r['leaves']:>7} {r['total_strings']:>8} {r['translated']:>10} "
              f"{r['untranslated']:>6} {len(r['missing_sections']):>7} "
              f"{len(r['broken_placeholders']):>6} {len(r['brand']):>6} {len(r['parse_errors']):>9} "
              f"{len(r['dup_stem']):>7}")
        for key in ("missing_sections", "extra", "broken_placeholders", "dup_stem",
                    "doubled_plural"):
            if r[key]:
                print(f"    {key}: {r[key][:6]}")
        if r["brand"]:
            print(f"    brand: {r['brand'][:6]}")
        if r["parse_errors"]:
            print(f"    parse: {r['parse_errors'][:3]}")
    print(f"\n{bad} locale(s) with problems out of {len(results)}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
