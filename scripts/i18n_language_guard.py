"""Audit + repair a locale catalog that was filled with the wrong language.

Failure found in `ae.ts` (Avestan): ~82% of its values were Azerbaijani, ~18%
Avestan. A user who picks Avestan reads Turkish.

Two modes:
  check  -> report how much of a locale is in a language that is not its own
  repair -> replace values carrying another language's markers with the English
            source string (the documented fallback), keeping native values

The parser is a small tokenizer rather than line regexes: catalogs contain
inline objects (`light: { label: 'Light' }`), arrow callbacks returning
template literals (``toggleFailed: (n) => `Failed ${n}` ``) and nested blocks.
A line-regex parser silently skips the last two — and those were exactly the
values that survived the first repair pass.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

I18N = Path(__file__).resolve().parents[1] / "apps" / "desktop" / "src" / "i18n"
AVESTAN = re.compile(r"[\U00010B00-\U00010B3F]")

# Markers of Turkic languages (Azerbaijani specifically, given the content):
# schwa, dotless/dotted i, and the Turkish-specific consonants. ASCII `I` is
# deliberately NOT here — it flagged every English sentence starting with "If".
TURKIC = set("əğıöüşçƏĞİÖÜŞÇ")

# Per-locale characters that CANNOT occur in that language. A value holding one
# was written in some other language — measured, not guessed:
#   mi.ts (Maori) held Polish    -> "Kopiowanie nie powiodło się", "Delegowanie"
#   ae.ts (Avestan) held Turkic  -> "Söndür", "Yenidən skan et"
#   ps.ts (Pashto) held Romanian -> Latin sentences in an Arabic-script catalog
FORBIDDEN_CHARS: dict[str, set[str]] = {
    "mi": set("ąćęłńśźżĄĆĘŁŃŚŹŻ"),   # Polish diacritics: impossible in Maori
    "ae": TURKIC,
    "ha": set("ąćęłńźżĄĆĘŁŃŹŻ"),     # Hausa writes ɓ ɗ ƙ, never Polish marks
}

# Locales whose writing system is not Latin at all: a Latin sentence in one of
# these is foreign by definition. Mirrors i18n_verify_locales.NON_LATIN_SCRIPT.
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
    "sr": r"[\u0400-\u04FF]",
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

# The reverse direction: a Latin-script locale holding text in a DIFFERENT
# writing system. Measured 2026-11-19, an.ts (Aragonese) got
#     backendVersion: `后端 v${version}`
# from a translation run. Any non-Latin script inside a Latin catalog is a
# mistranslation; a product name is never the only content of a UI string.
OTHER_SCRIPTS = re.compile(
    "[\u0600-\u06FF"      # Arabic
    "\u0590-\u05FF"       # Hebrew
    "\u0400-\u04FF"       # Cyrillic
    "\u0370-\u03FF"       # Greek
    "\u0900-\u097F"       # Devanagari
    "\u0E00-\u0E7F"       # Thai
    "\uAC00-\uD7AF"       # Hangul
    "\u3040-\u30FF"       # Kana
    "\u4E00-\u9FFF]"      # Han
)

KEY_RE = re.compile(r"[A-Za-z_$][\w$]*")


class Token:
    """One parsed scalar value with the source span needed to replace it."""

    __slots__ = ("path", "start", "end", "quote", "value")

    def __init__(self, path: str, start: int, end: int, quote: str, value: str):
        self.path, self.start, self.end = path, start, end
        self.quote, self.value = quote, value

    def __repr__(self) -> str:  # pragma: no cover - debugging aid
        return f"Token({self.path!r}, {self.quote!r}, {self.value[:24]!r})"


def parse(src: str) -> list[Token]:
    """Extract every string-valued property with its dotted path and span.

    Handles single quotes, double quotes and template literals, in objects,
    arrays, inline objects and arrow callbacks.

    Two traps this must survive:

    * ``disabled: (name: string) => `Off: ${name}` `` — a parameter type
      annotation looks exactly like a property (identifier + colon). Without
      paren tracking, ``name:`` becomes the "key" and the real value is
      attached to the wrong path (or dropped entirely, which is how 455
      Azerbaijani template values escaped the first repair pass).
    * object *keys* must never be recorded as values.
    """
    tokens: list[Token] = []
    stack: list[str] = []
    paren_depth = 0
    pending_key: str | None = None
    expect_key = False
    i, n = 0, len(src)

    while i < n:
        ch = src[i]

        if ch == "{":
            stack.append(pending_key if pending_key is not None else "-")
            pending_key = None
            expect_key = True
            # A brace opens a fresh object context: any enclosing call
            # parentheses (`defineLocale({ ... })`) are irrelevant inside it.
            paren_depth = 0
            i += 1
            continue

        if ch == "}":
            if stack:
                stack.pop()
            pending_key = None
            expect_key = False
            paren_depth = 0
            i += 1
            continue

        if ch in "([":
            paren_depth += 1
            i += 1
            continue

        if ch in ")]":
            paren_depth = max(0, paren_depth - 1)
            i += 1
            continue

        # A key is an identifier followed by ':' at object level.
        if expect_key and paren_depth == 0 and (ch.isalpha() or ch in "_$"):
            m = KEY_RE.match(src, i)
            if m:
                j = m.end()
                while j < n and src[j] in " \t":
                    j += 1
                if j < n and src[j] == ":":
                    pending_key = m.group(0)
                    expect_key = False
                    i = j + 1
                    continue
                i = m.end()
                continue

        if ch in "'\"`":
            quote = ch
            j = i + 1
            buf = []
            while j < n:
                c = src[j]
                if c == "\\" and j + 1 < n:
                    buf.append(src[j:j + 2])
                    j += 2
                    continue
                if c == quote:
                    break
                buf.append(c)
                j += 1
            if pending_key is not None:
                path = ".".join([p for p in stack if p != "-"] + [pending_key])
                tokens.append(Token(path, i, j + 1, quote, "".join(buf)))
                pending_key = None
            expect_key = False
            i = j + 1
            continue

        if ch == ",":
            expect_key = True
            i += 1
            continue

        i += 1

    return tokens


def values_by_path(path: Path) -> dict[str, str]:
    return {t.path: t.value for t in parse(path.read_text(encoding="utf-8"))}


def _locale_scripts(tokens) -> set[str]:
    """The scripts this catalog actually uses, calibrated from its own values."""
    import i18n_script_calibration as cal
    return cal.locale_scripts([t.value for t in tokens])


def is_foreign(text: str, locale: str = "ae",
               allowed: "set[str] | None" = None) -> bool:
    """True when the value is visibly not written in ``locale``'s language.

    Three signals, in order of confidence:

    * a character that cannot occur in the language (Polish diacritics in Maori,
      Turkish letters in Avestan) — decisive when present;
    * with ``allowed`` given (the locale's own calibrated script set), a value
      written in a script the rest of that file never uses;
    * without it, the older rule: a Latin sentence in a catalog that uses a
      different writing system.

    A hand-written table of "which script does language X use" was wrong twice
    (46,046 false positives for Tajik/Tatar/Uyghur/Chinese, then again for
    Telugu/Kannada/Malayalam), which is why calibration reads the scripts from
    the file itself — see i18n_script_calibration.
    """
    if not isinstance(text, str):
        return False
    if AVESTAN.search(text):
        return False
    letters = [c for c in text if c.isalpha()]
    if len(letters) < 3:
        return False

    forbidden = FORBIDDEN_CHARS.get(locale)
    if forbidden and any(c in forbidden for c in text):
        return True

    if allowed is not None:
        if len(letters) >= 4:
            import i18n_script_calibration as cal
            return cal.is_outlier(text, allowed)
        return False

    pattern = NON_LATIN_SCRIPT.get(locale)
    if pattern and len(letters) >= 4 and not re.search(pattern, text):
        return True

    # A Latin-script catalog must not contain another writing system at all.
    if not pattern and OTHER_SCRIPTS.search(text):
        return True

    return False


def check(code: str, verbose: bool = True) -> int:
    path = I18N / f"{code}.ts"
    en = values_by_path(I18N / "en.ts")
    tokens = parse(path.read_text(encoding="utf-8"))
    allowed = _locale_scripts(tokens)
    foreign = [t for t in tokens
               if t.value != en.get(t.path) and is_foreign(t.value, code, allowed)]
    native = [t for t in tokens if AVESTAN.search(t.value)]
    english = [t for t in tokens if en.get(t.path) == t.value]
    if verbose:
        print(f"{code}.ts: {len(tokens)} values | native script {len(native)} | "
              f"english-source {len(english)} | foreign {len(foreign)}")
        for t in foreign[:8]:
            print(f"   FOREIGN {t.path} = {t.value[:64]}")
    return 0 if not foreign else 1


BASELINE = Path(__file__).resolve().parent / "i18n_script_baseline.json"
# Files in the i18n directory that are not locale catalogs.
NOT_CATALOGS = {
    "catalog", "context", "define-locale", "index", "languages",
    "plugin-i18n", "runtime", "types", "context.test", "languages.test",
    "runtime.test", "plugin-i18n.test",
}


def catalog_codes() -> list[str]:
    """Every locale catalog file in the i18n directory, sorted."""
    return sorted(p.stem for p in I18N.glob("*.ts") if p.stem not in NOT_CATALOGS)


def foreign_tokens(code: str, i18n: Path | None = None) -> list[Token]:
    """Tokens whose value is visibly not written in ``code``'s language.

    The detector ``measure()`` counts, exposed so a repair tool can rewrite
    exactly what the guard flags instead of guessing which values are foreign.
    """
    base = i18n or I18N
    path = base / f"{code}.ts"
    if not path.exists():
        return []
    en = values_by_path(base / "en.ts")
    tokens = parse(path.read_text(encoding="utf-8"))
    allowed = _locale_scripts(tokens)
    return [t for t in tokens
            if t.value != en.get(t.path) and is_foreign(t.value, code, allowed)]


def measure(code: str) -> dict:
    """Foreign share of one catalog — locale-agnostic.

    Deliberately does NOT use the Avestan regex that `check()` uses for its
    `native script` column: that makes the old report ae-specific and reports 0
    native values for every other locale.
    """
    path = I18N / f"{code}.ts"
    if not path.exists():
        return {"code": code, "missing": True}
    en = values_by_path(I18N / "en.ts")
    tokens = parse(path.read_text(encoding="utf-8"))
    foreign = foreign_tokens(code)
    total = len(tokens)
    return {
        "code": code,
        "values": total,
        "english_source": sum(1 for t in tokens if en.get(t.path) == t.value),
        "foreign": len(foreign),
        "foreign_pct": round(100.0 * len(foreign) / max(1, total), 2),
        "examples": [f"{t.path} = {t.value[:60]}" for t in foreign[:3]],
    }


def load_baseline() -> set[str]:
    """Locales whose foreign share is already known — reported, not fatal."""
    if not BASELINE.exists():
        return set()
    import json
    try:
        data = json.loads(BASELINE.read_text(encoding="utf-8"))
    except (ValueError, OSError):
        return set()
    return set(data.get("known", []))


def check_all(threshold_pct: float = 1.0, baseline: set[str] | None = None,
              verbose: bool = True, codes: list[str] | None = None) -> int:
    """Run the guard over every catalog; fail only on NEW violations.

    A locale at or below the threshold passes. A locale above it passes when it
    is in the baseline (damage we measured and accepted for now) and fails when
    it is not (damage the next change introduced). This is the difference
    between a gate that guards the property and a gate that cannot be satisfied.
    """
    baseline = baseline or set()
    rows: list[dict] = []
    new_bad: list[dict] = []
    for code in (codes if codes is not None else catalog_codes()):
        m = measure(code)
        if m.get("missing"):
            continue
        rows.append(m)
        if m["foreign_pct"] > threshold_pct and code not in baseline:
            new_bad.append(m)

    rows.sort(key=lambda r: -r["foreign_pct"])
    if verbose:
        print(f"{len(rows)} catalog(s) checked, threshold {threshold_pct}% foreign")
        for r in rows[:20]:
            flag = "NEW" if r["code"] in {b["code"] for b in new_bad} else (
                "known" if r["code"] in baseline else "")
            print(f"  {r['code']:8s} {r['foreign_pct']:6.2f}%  "
                  f"foreign {r['foreign']:5d}/{r['values']:5d}  {flag}")
        if new_bad:
            print("\nNEW violations (not in the baseline):")
            for r in new_bad:
                print(f"  {r['code']}: {r['foreign_pct']}% foreign")
                for ex in r["examples"]:
                    print(f"     {ex}")
        elif rows and rows[0]["foreign_pct"] > threshold_pct:
            print("only known violations — pass (baseline: "
                  f"{len(baseline)} locale(s))")
    return 1 if new_bad else 0


def _reencode(value: str, quote: str) -> str:
    """Re-delimit an already-escaped TS string value for a different quote.

    The value comes out of the *source text*, so it is already escaped for
    TypeScript. Escaping it again is a bug, not a safety net: a template holding
    a real newline came back as a literal backslash-n and the UI printed "\\n".
    Only the delimiter conflict is handled here — the target quote must be
    escaped (and backticks / `${` when the target is not a template).
    """
    SENTINEL = "\x00"
    if quote == "`":
        # Inside a template literal a bare backtick ends the string.
        return value.replace("\\`", SENTINEL).replace("`", "\\`").replace(SENTINEL, "\\`")
    if quote == "'":
        return value.replace("\\'", SENTINEL).replace("'", "\\'").replace(SENTINEL, "\\'")
    if quote == '"':
        return value.replace('\\"', SENTINEL).replace('"', '\\"').replace(SENTINEL, '\\"')
    return value  # pragma: no cover - defensive


def repair(code: str, dry: bool = False) -> int:
    path = I18N / f"{code}.ts"
    # newline="" on both ends: without it Python translates every "\n" to
    # os.linesep on Windows, so repairing one value rewrites an LF catalog as
    # CRLF and the diff becomes the whole file instead of the repaired lines.
    # Measured 2026-12-05 on `ae`: 160 real edits produced a 6,607-line diff.
    # (`Path.read_text` only grew a `newline` argument in 3.13; this runs on 3.11.)
    with path.open(encoding="utf-8", newline="") as fh:
        src = fh.read()
    en = values_by_path(I18N / "en.ts")
    tokens = parse(src)
    allowed = _locale_scripts(tokens)

    edits: list[tuple[int, int, str]] = []
    missing = 0
    for t in tokens:
        if t.value == en.get(t.path) or not is_foreign(t.value, code, allowed):
            continue
        if t.path not in en:
            missing += 1
            continue
        repl = _reencode(en[t.path], t.quote)
        edits.append((t.start, t.end, t.quote + repl + t.quote))

    for start, end, text in sorted(edits, reverse=True):
        src = src[:start] + text + src[end:]

    if not dry:
        with path.open("w", encoding="utf-8", newline="") as fh:
            fh.write(src)
    print(f"{code}: replaced {len(edits)} foreign value(s) with the English "
          f"source; {missing} had no English counterpart; dry={dry}")
    return 0


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "check"
    code = sys.argv[2] if len(sys.argv) > 2 else "ae"
    if mode == "check":
        if code in ("--all", "all"):
            thr = 1.0
            for arg in sys.argv[3:]:
                if arg.startswith("--threshold="):
                    thr = float(arg.split("=", 1)[1])
            raise SystemExit(check_all(thr, load_baseline()))
        raise SystemExit(check(code))
    if mode == "repair":
        raise SystemExit(repair(code, dry="--dry" in sys.argv))
    print(__doc__)
    raise SystemExit(2)
