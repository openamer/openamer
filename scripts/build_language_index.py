#!/usr/bin/env python3
"""Generate the public language index from the actual locale data.

The claim "OpenAmer speaks your language" has to be checkable, not asserted.
This script reads the three surfaces that actually ship languages and writes
two public artifacts from them:

  * ``website/static/api/languages.json`` -- machine-readable index
    (served at https://openamer.com/docs/api/languages.json)
  * ``website/docs/reference/languages.md`` -- the human page with the table

Surfaces measured:
  1. ``locales/_languages.json``      -- the advertised language set
  2. ``locales/<code>.yaml``          -- CLI / gateway catalogs (translation share)
  3. ``apps/desktop/src/i18n/*.ts``   -- desktop app catalogs (+ registration in
                                         ``languages.ts``)

"Translated share" is the honest metric used by ``scripts/i18n_audit.py``:
the fraction of values that differ from the English catalog. A file that
exists but is byte-identical to English counts as 0%, never as done.

Usage:
    python scripts/build_language_index.py            # write both artifacts
    python scripts/build_language_index.py --check    # exit 1 if they are stale
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
LOCALES = REPO / "locales"
LANG_MAP = LOCALES / "_languages.json"
I18N_DIR = REPO / "apps" / "desktop" / "src" / "i18n"
LANGUAGES_TS = I18N_DIR / "languages.ts"
OUT_JSON = REPO / "website" / "static" / "api" / "languages.json"
OUT_MD = REPO / "website" / "docs" / "reference" / "languages.md"
README = REPO / "README.md"
LANDING = REPO / "docs" / "index.html"

# Right-to-left scripts. Measured from the locale set, not guessed: these are
# the codes whose primary script is RTL.
RTL = {"ar", "dv", "fa", "he", "ku", "ps", "sd", "ug", "ur", "yi"}

# Files in apps/desktop/src/i18n/ that are infrastructure, not languages.
NON_LOCALE_TS = {
    "index", "languages", "types", "catalog", "runtime", "define-locale",
    "plugin-i18n", "catalog.test", "languages.test", "runtime.test",
}


def _load_yaml_flat(path: Path) -> dict[str, str]:
    import yaml
    data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}

    def flatten(node, prefix=""):
        out = {}
        for key, value in node.items():
            full = f"{prefix}.{key}" if prefix else key
            if isinstance(value, dict):
                out.update(flatten(value, full))
            else:
                out[full] = value
        return out

    return flatten(data)


# One literal = one value. The old pattern scanned the raw file for anything
# between two single quotes, so a multi-line template literal broke into
# fragments such as ",\n      " that ALSO exist in en.ts -- and each fragment was
# counted as an untranslated string. Measured 2026-12-26: 125 freshly translated
# torbeski lines moved the reported share from 95.7% down to 75.1%.
_LITERAL_RE = re.compile(r"`((?:[^`\\]|\\.)*)`|'((?:[^'\\]|\\.)*)'")


def _ts_strings(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    return [tpl if tpl else sq for tpl, sq in _LITERAL_RE.findall(text)]


def collect() -> dict:
    names: dict[str, str] = json.loads(LANG_MAP.read_text(encoding="utf-8"))

    # --- desktop registration + native names -------------------------------
    ts_src = LANGUAGES_TS.read_text(encoding="utf-8")
    options = {}
    for code, body in re.findall(r"\{\s*id:\s*'([^']+)',(.*?)\}", ts_src, re.S):
        native = re.search(r"name:\s*'((?:[^'\\]|\\.)*)'", body)
        english = re.search(r"englishName:\s*'((?:[^'\\]|\\.)*)'", body)
        options[code] = {
            "native": native.group(1) if native else code,
            "english": english.group(1) if english else names.get(code, code),
        }

    # --- english baselines --------------------------------------------------
    en_yaml = _load_yaml_flat(LOCALES / "en.yaml")
    en_strings = set(_ts_strings(I18N_DIR / "en.ts"))

    rows = []
    for code, english_name in names.items():
        yaml_path = LOCALES / f"{code}.yaml"
        cli_total = cli_done = 0
        if yaml_path.exists():
            cat = _load_yaml_flat(yaml_path)
            cli_total = len(en_yaml)
            cli_done = sum(
                1
                for key, value in cat.items()
                if key in en_yaml and value != en_yaml[key]
            )

        ts_path = I18N_DIR / f"{code}.ts"
        desktop_strings = _ts_strings(ts_path) if ts_path.exists() else []
        desktop_total = len(desktop_strings)
        desktop_done = sum(1 for value in desktop_strings if value not in en_strings)

        registered = code in options
        native = options.get(code, {}).get("native", english_name)

        rows.append(
            {
                "code": code,
                "english_name": english_name,
                "native_name": native,
                "rtl": code in RTL,
                "cli": {
                    "catalog": yaml_path.exists(),
                    "keys": cli_total,
                    "translated_share": round(cli_done / cli_total, 4) if cli_total else 0.0,
                },
                "desktop": {
                    "catalog": ts_path.exists(),
                    "registered": registered,
                    "strings": desktop_total,
                    "translated_share": (
                        round(desktop_done / desktop_total, 4) if desktop_total else 0.0
                    ),
                },
            }
        )

    rows.sort(key=lambda r: r["english_name"].lower())

    two_letter = [r for r in rows if len(r["code"]) == 2]
    summary = {
        "locales_total": len(rows),
        "iso_639_1_two_letter": len(two_letter),
        "non_iso_locales": [r["code"] for r in rows if len(r["code"]) != 2],
        "rtl_locales": sorted(RTL & {r["code"] for r in rows}),
        "desktop_registered": sum(1 for r in rows if r["desktop"]["registered"]),
        "desktop_catalogs": sum(1 for r in rows if r["desktop"]["catalog"]),
        "cli_catalogs": sum(1 for r in rows if r["cli"]["catalog"]),
        "cli_keys": len(en_yaml),
        "cli_at_least_90pct": sum(1 for r in rows if r["cli"]["translated_share"] >= 0.90),
        "cli_at_least_50pct": sum(1 for r in rows if r["cli"]["translated_share"] >= 0.50),
        "desktop_at_least_50pct": sum(
            1 for r in rows if r["desktop"]["translated_share"] >= 0.50
        ),
        "fully_english_locales": [
            r["code"]
            for r in rows
            if r["code"] != "en"
            and r["cli"]["translated_share"] < 0.02
            and r["desktop"]["translated_share"] < 0.02
        ],
    }
    return {"summary": summary, "languages": rows}


def render_markdown(index: dict) -> str:
    s = index["summary"]
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    lines = [
        "---",
        "title: Languages",
        "sidebar_label: Languages",
        "description: >-",
        f"  Every language OpenAmer ships: {s['locales_total']} locales, measured from the locale data, not advertised.",
        "---",
        "",
        "# Languages",
        "",
        f"OpenAmer ships **{s['locales_total']} locales**. Every one of them has a real",
        "catalog in the repository — this page is generated from those files, so the",
        "numbers below are measurements, not marketing.",
        "",
        "| Measured fact | Value |",
        "|---|---|",
        f"| Locales with a CLI/gateway catalog | {s['cli_catalogs']} |",
        f"| Locales registered in the desktop app | {s['desktop_registered']} |",
        f"| Locales with a desktop catalog file | {s['desktop_catalogs']} |",
        f"| ISO 639-1 two-letter codes covered | {s['iso_639_1_two_letter']} |",
        f"| Locales outside ISO 639-1 | {', '.join(f'`{c}`' for c in s['non_iso_locales'])} |",
        f"| Right-to-left locales | {', '.join(f'`{c}`' for c in s['rtl_locales'])} |",
        f"| CLI catalogs at ≥90% translated | {s['cli_at_least_90pct']} of {s['cli_catalogs']} |",
        f"| CLI catalogs at ≥50% translated | {s['cli_at_least_50pct']} of {s['cli_catalogs']} |",
        f"| Desktop catalogs at ≥50% translated | {s['desktop_at_least_50pct']} of {s['desktop_catalogs']} |",
        "",
        "Translation share means: the fraction of values that differ from the English",
        "catalog. A catalog that exists but was never translated counts as 0% here —",
        "declared is not done.",
        "",
        "## How a language is measured",
        "",
        "1. `locales/_languages.json` declares the advertised set — one entry per locale.",
        "2. `locales/<code>.yaml` is the CLI/gateway catalog, checked key by key against",
        "   `locales/en.yaml` (the baseline).",
        "3. `apps/desktop/src/i18n/<code>.ts` is the desktop catalog; it counts only if",
        "   `languages.ts` registers the code as well.",
        "",
        "Nothing on this page is typed by hand: `scripts/build_language_index.py` reads",
        "the three sources and writes this file plus",
        "[`api/languages.json`](/docs/api/languages.json) (`--check` fails when the page",
        "is stale).",
        "",
        "## Add or fix a language",
        "",
        "```bash",
        "python scripts/build_language_index.py      # regenerate this page + the JSON",
        "python scripts/i18n_audit.py                 # per-catalog translation share",
        "python scripts/i18n_gap_report.py            # what is still English",
        "```",
        "",
        "A new language is done when its catalog differs from English, the desktop",
        "`languages.ts` registers the code, and the generated table above shows it.",
        "",
        "## The full list",
        "",
        f"Generated {today} from the repository. RTL = right-to-left script.",
        "",
        "| Code | Language | English | CLI | Desktop | Dir |",
        "|---|---|---|---|---|---|",
    ]
    for row in index["languages"]:
        cli = f"{row['cli']['translated_share'] * 100:.0f}%" if row["cli"]["catalog"] else "—"
        desk = (
            f"{row['desktop']['translated_share'] * 100:.0f}%"
            if row["desktop"]["catalog"]
            else "—"
        )
        if not row["desktop"]["registered"] and row["desktop"]["catalog"]:
            desk += " (unregistered)"
        lines.append(
            f"| `{row['code']}` | {row['native_name']} | {row['english_name']} | {cli} | {desk} | "
            f"{'RTL' if row['rtl'] else 'LTR'} |"
        )
    lines.append("")
    return "\n".join(lines)


def _read_raw(path: Path) -> str:
    """Read without newline translation (Path.read_text gained `newline` in 3.13)."""
    with open(path, encoding="utf-8", newline="") as handle:
        return handle.read()


_GENERATED_LINE = re.compile(r"^Generated \d{4}-\d{2}-\d{2} from the repository\.", re.M)
_DATE_PLACEHOLDER = "Generated <DATE> from the repository."


def _freeze_date(existing: str, rendered: str) -> str:
    """Keep the committed date when nothing but the date moved.

    The page states the day it was last *materially* generated. Letting that
    date float makes ``--check`` fail at 00:00 UTC every day until someone
    regenerates by hand -- measured 2026-11-29: the required CI check went red
    on every open PR overnight, on a diff of one line containing today's date.

    So: compare the two renderings with the date removed. Identical means the
    only difference is the calendar, and the file is left exactly as it is.
    """
    old = _GENERATED_LINE.search(existing)
    new = _GENERATED_LINE.search(rendered)
    if not old or not new:
        return rendered
    if (existing[:old.start()] + _DATE_PLACEHOLDER + existing[old.end():]) == (
        rendered[:new.start()] + _DATE_PLACEHOLDER + rendered[new.end():]
    ):
        return existing
    return rendered


_LANG_HEADING = re.compile(r"^## (\d+) languages\b", re.M)
_LANG_SECTION = re.compile(r"^## [^\n]*languages[^\n]*measured[^\n]*$", re.M | re.I)


def _readme_locale_section(text: str) -> str:
    """Return the README paragraph that states the locale headline, whitespace-collapsed.

    Collapsed because the numbers are re-wrapped by hand: a check that keys on
    line breaks breaks every time someone reflows the paragraph, and a check that
    nobody trusts gets deleted.
    """
    match = _LANG_SECTION.search(text)
    if not match:
        return ""
    rest = text[match.end():]
    nxt = re.search(r"^## ", rest, re.M)
    section = rest[: nxt.start()] if nxt else rest
    return re.sub(r"\s+", " ", section)


def _membership_drift(listed: set[str], summary: dict) -> list[str]:
    """Compare a page's named non-ISO code list against the declared set.

    Shared by both pages on purpose: duplicated drift logic is the same defect
    this module exists to catch.
    """
    want = set(summary.get("non_iso_locales") or [])
    missing, extra = sorted(want - listed), sorted(listed - want)
    out = [f"omits declared locale(s): {', '.join(missing)}"] if missing else []
    return out + ([f"names undeclared locale(s): {', '.join(extra)}"] if extra else [])


def readme_drift(summary: dict) -> list[str]:
    """Compare the locale numbers in README.md against the measured summary.

    ``--check`` guarded the two generated artifacts but not the README, and that
    is the page a stranger actually reads. Measured 2026-12-25 it advertised
    "186 locales ... zh-hant and torbeski ... 174 of the 186 at least 90%"
    while the data held 187 locales (``goranski`` had been added), the same
    185 of 187 at 90% and 50%, and ten RTL codes. The identical drift was
    recorded on 2026-11-27 (188 advertised, 186 real) -- the generated page was
    fixed then, the paragraph was not. So the paragraph is checked here.

    Returns one readable message per disagreement, empty when the README agrees.
    """
    total = summary.get("locales_total") or 0
    if not total:
        return []  # nothing measured to compare against; not a verdict
    try:
        text = README.read_text(encoding="utf-8")
    except OSError as exc:
        return [f"README.md unreadable: {exc}"]

    problems: list[str] = []
    section = _readme_locale_section(text)
    if not section:
        return ["README.md: the locale section ('## N languages — measured, not advertised') is gone"]

    heading = _LANG_HEADING.search(text)
    if not heading or int(heading.group(1)) != total:
        got = heading.group(1) if heading else "no number"
        problems.append(f"heading says {got} languages, measured {total}")

    bold = re.search(r"\*\*(\d+) locales\*\*", section)
    if not bold or int(bold.group(1)) != total:
        got = bold.group(1) if bold else "no number"
        problems.append(f"body says '**{got} locales**', measured {total}")

    iso = re.search(r"all (\d+) ISO 639-1 codes", section)
    want_iso = summary.get("iso_639_1_two_letter")
    if not iso or int(iso.group(1)) != want_iso:
        got = iso.group(1) if iso else "no number"
        problems.append(f"body says {got} ISO 639-1 codes, measured {want_iso}")

    rtl = re.search(r"(\d+) of them right-to-left", section)
    want_rtl = len(summary.get("rtl_locales") or [])
    if not rtl or int(rtl.group(1)) != want_rtl:
        got = rtl.group(1) if rtl else "no number"
        problems.append(f"body says {got} right-to-left locales, measured {want_rtl}")

    # The non-ISO codes are named individually because that is what went stale:
    # a locale was added and the "plus a and b" list kept its old membership.
    named = re.search(r"ISO 639-1 codes plus (.*?) (\d+) of them right-to-left", section)
    if not named:
        problems.append("body no longer lists the non-ISO codes before the right-to-left count")
    else:
        listed = set(re.findall(r"`([^`]+)`", named.group(1)))
        problems.extend("body " + p for p in _membership_drift(listed, summary))

    for threshold, key, label in (
        (90, "cli_at_least_90pct", r"(\d+) of the (\d+) CLI catalogs are at least 90% translated"),
        (50, "cli_at_least_50pct", r"(\d+) of (\d+) at least 50%"),
    ):
        match = re.search(label, section)
        want = summary.get(key)
        if not match:
            problems.append(f"body no longer states the 'at least {threshold}%' count")
            continue
        if int(match.group(1)) != want or int(match.group(2)) != total:
            problems.append(
                f"body says {match.group(1)} of {match.group(2)} at least {threshold}%, "
                f"measured {want} of {total}"
            )

    return problems


_LANDING_METRIC = re.compile(
    r'<div class="num" data-count="(\d+)">\d+</div>\s*<div class="lbl">UI locales</div>'
)


def landing_drift(summary: dict) -> list[str]:
    """Compare the locale numbers on the openamer.com landing page (docs/index.html).

    `docs/CNAME` is `openamer.com` and the canonical link is `https://openamer.com/`,
    so this file is the page a stranger lands on -- and its locale card linked to
    the generated per-catalog page while advertising a different total. Measured
    2026-12-25: the hero metric and the card both said 186 with "zh-hant and
    torbeski", against 187 with three non-ISO codes.

    Returns one readable message per disagreement, empty when the page agrees.
    """
    total = summary.get("locales_total") or 0
    if not total:
        return []  # nothing measured to compare against; not a verdict
    try:
        text = LANDING.read_text(encoding="utf-8")
    except OSError as exc:
        return [f"docs/index.html unreadable: {exc}"]

    problems: list[str] = []

    metric = _LANDING_METRIC.search(text)
    if not metric:
        problems.append("the 'UI locales' metric block is gone")
    elif int(metric.group(1)) != total:
        problems.append(f"the 'UI locales' metric says {metric.group(1)}, measured {total}")

    card = re.search(r"<h3>(\d+) languages — measured</h3>(.*?)</p>", text, re.S)
    if not card:
        problems.append("the 'N languages — measured' card is gone")
        return problems

    if int(card.group(1)) != total:
        problems.append(f"the languages card says {card.group(1)}, measured {total}")

    body = re.sub(r"\s+", " ", card.group(2))

    iso = re.search(r"all (\d+) ISO(?:&nbsp;| )639-1 codes", body)
    want_iso = summary.get("iso_639_1_two_letter")
    if not iso or int(iso.group(1)) != want_iso:
        got = iso.group(1) if iso else "no number"
        problems.append(f"the languages card says {got} ISO 639-1 codes, measured {want_iso}")

    named = re.search(
        r"ISO(?:&nbsp;| )639-1 codes plus (.*?) (\d+) of them right-to-left", body
    )
    if not named:
        problems.append("the languages card no longer names the non-ISO codes")
        return problems

    listed = set(re.findall(r"<code>([^<]+)</code>", named.group(1)))
    problems.extend(
        "the languages card " + p for p in _membership_drift(listed, summary)
    )

    want_rtl = len(summary.get("rtl_locales") or [])
    if int(named.group(2)) != want_rtl:
        problems.append(
            f"the languages card says {named.group(2)} right-to-left, measured {want_rtl}"
        )

    return problems


def _inputs_dirty() -> bool:
    """True when the catalogs this index is derived from differ from HEAD.

    Only then is a byte mismatch ambiguous, and the ambiguity is real: the i18n
    converge cron (``scripts/cron-i18n-converge.py``, ``*/30``, a pass of up to
    20 minutes) writes the catalogs continuously and regenerates these two
    artifacts only at the END of its pass. So for most of every half hour the
    working tree is legitimately mid-flight, and a byte comparison against it
    reports "stale" for a reason no code change caused -- measured 2026-11-30
    10:44: the index was written at 10:44:28 and a catalog 11 s later, and the
    nightly watchdog came back red on this test with 86 catalog files dirty.
    A gate that cannot go green while the writer runs is an invisible outage.

    With the inputs clean the verdict stays strict, which is the case that
    matters: the committed pair is what ships, and CI judges it on a clean
    checkout.
    """
    try:
        p = subprocess.run(
            ["git", "-C", str(REPO), "status", "--porcelain", "--",
             str(LOCALES.relative_to(REPO)), str(I18N_DIR.relative_to(REPO))],
            capture_output=True, text=True, timeout=60,
            # Windows headless: a Popen child that inherits an invalid stdin
            # handle dies with WinError 6 ("Das Handle ist ungültig").
            stdin=subprocess.DEVNULL,
        )
    except (OSError, subprocess.SubprocessError):
        return False  # cannot tell -> keep the strict verdict
    return p.returncode == 0 and bool(p.stdout.strip())


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="fail if artifacts are stale")
    args = ap.parse_args()

    index = collect()
    payload = json.dumps(index, ensure_ascii=False, indent=2, sort_keys=False) + "\n"
    rendered = render_markdown(index)
    markdown = _freeze_date(_read_raw(OUT_MD) if OUT_MD.exists() else "", rendered)

    if args.check:
        stale = []
        if not OUT_JSON.exists() or _read_raw(OUT_JSON) != payload:
            stale.append(str(OUT_JSON.relative_to(REPO)))
        if not OUT_MD.exists() or _read_raw(OUT_MD) != markdown:
            stale.append(str(OUT_MD.relative_to(REPO)))
        drift = readme_drift(index["summary"])
        if drift:
            stale.extend("README.md: " + p for p in drift)
        drift = landing_drift(index["summary"])
        if drift:
            stale.extend("docs/index.html: " + p for p in drift)
        if stale:
            if _inputs_dirty():
                print(
                    "stale: " + ", ".join(stale)
                    + " -- but the locale catalogs have uncommitted changes "
                    "(i18n converge cron mid-pass), so the working tree is not a "
                    "verdict on the committed pair; CI checks that on a clean tree",
                    file=sys.stderr,
                )
                return 0
            print("stale: " + ", ".join(stale), file=sys.stderr)
            return 1
        print("language index up to date")
        return 0

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_MD.parent.mkdir(parents=True, exist_ok=True)
    # LF everywhere: the artifacts are compared byte-for-byte by --check on
    # every OS, so the writer must not let Windows insert CRLF.
    OUT_JSON.write_text(payload, encoding="utf-8", newline="\n")
    OUT_MD.write_text(markdown, encoding="utf-8", newline="\n")
    s = index["summary"]
    print(
        f"wrote {OUT_JSON.relative_to(REPO)} and {OUT_MD.relative_to(REPO)}\n"
        f"  locales={s['locales_total']} iso639_1={s['iso_639_1_two_letter']} "
        f"cli_catalogs={s['cli_catalogs']} desktop_registered={s['desktop_registered']} "
        f"cli>=90%={s['cli_at_least_90pct']} full_english={len(s['fully_english_locales'])}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
