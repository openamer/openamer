#!/usr/bin/env python3
"""Force a locale catalog into the Latin alphabet used by Torbeski/Našinski
and Goranski.

Why a mechanical step is needed even though the translator is told to write
Latin: measured 2026-12-25 on `torbeski --only-prefix composer.promptLab`,
the model answered 6 of 9 sampled strings in Macedonian Cyrillic
("Лабораторија за промпти") although the language profile says "NEVER in
Cyrillic". A prompt instruction is not a guarantee; a code point filter is.

The target alphabet is the one the Prizren Našinski word list is printed in
(1497 entries, all Latin): a b c č ć d dž đ e f g h i j k l lj m n nj o p r
s š t u v z ž.

Mapping follows Gora phonology (Wikipedia "Gora dialect"): the reflex of
*/tj, dj/ is /tɕ, dʑ/ written ć, đ - not the Macedonian ќ, ѓ.

Values without Cyrillic are left byte-identical. Keys, import paths and
template placeholders pass through untouched.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

# Digraphs first, then single letters. Both alphabets (Serbian/Macedonian and
# Russian) are covered: the model drifted into Russian letters such as й, ы,
# ь, ю, я in an earlier run, and a partial table left them behind.
MAP = [
    # digraphs / special letters
    ("љ", "lj"), ("њ", "nj"), ("џ", "dž"), ("Љ", "Lj"), ("Њ", "Nj"), ("Џ", "Dž"),
    ("ќ", "ć"), ("Ќ", "Ć"), ("ѓ", "đ"), ("Ѓ", "Đ"),
    ("ћ", "ć"), ("Ћ", "Ć"),
    ("ђ", "đ"), ("Ђ", "Đ"),
    ("ѕ", "dz"), ("Ѕ", "Dz"),
    # Russian-only letters that must not survive
    ("й", "j"), ("Й", "J"),
    ("ы", "i"), ("Ы", "I"),
    ("ь", ""), ("Ь", ""),
    ("ъ", "ă"), ("Ъ", "Ă"),
    ("ю", "ju"), ("Ю", "Ju"),
    ("я", "ja"), ("Я", "Ja"),
    ("щ", "šč"), ("Щ", "Šč"),
    ("э", "e"), ("Э", "E"),
    ("ё", "jo"), ("Ё", "Jo"),
    ("і", "i"), ("І", "I"), ("ї", "ji"), ("Ї", "Ji"), ("є", "je"), ("Є", "Je"),
    ("ў", "u"), ("Ў", "U"),
    # base alphabet
    ("а", "a"), ("б", "b"), ("в", "v"), ("г", "g"), ("д", "d"), ("е", "e"),
    ("ж", "ž"), ("з", "z"), ("и", "i"), ("ј", "j"), ("к", "k"), ("л", "l"),
    ("м", "m"), ("н", "n"), ("о", "o"), ("п", "p"), ("р", "r"), ("с", "s"),
    ("т", "t"), ("у", "u"), ("ф", "f"), ("х", "h"), ("ц", "c"), ("ч", "č"),
    ("ш", "š"),
    ("А", "A"), ("Б", "B"), ("В", "V"), ("Г", "G"), ("Д", "D"), ("Е", "E"),
    ("Ж", "Ž"), ("З", "Z"), ("И", "I"), ("Ј", "J"), ("К", "K"), ("Л", "L"),
    ("М", "M"), ("Н", "N"), ("О", "O"), ("П", "P"), ("Р", "R"), ("С", "S"),
    ("Т", "T"), ("У", "U"), ("Ф", "F"), ("Х", "H"), ("Ц", "C"), ("Ч", "Č"),
    ("Ш", "Š"),
]

CYR = re.compile(r"[\u0400-\u04FF]")
STR = re.compile(r"(?P<q>['\"`])(?P<body>(?:\\.|(?!\1).)*)(?P=q)", re.S)

# Words the dialect uses that a standard-Serbian translation reaches for.
# Sourced from the Prizren Našinski word list (tmp/glasinski_glossary.json);
# only applied as whole words, never inside another word.
GLOSSARY_FIXES = [  # disabled: not invertible, see note
    ("__never__", "__never__"),
]
_UNUSED_FIXES = [
    (r"\bporuka\b", "aber"),
    (r"\bobičaj\b", "adet"),
    (r"\brazum\b", "akal"),
    (r"\bkuća\b", "doma"),
    (r"\bkuću\b", "domu"),
    (r"\bsa\b", "so"),
    (r"\bpotrebno\b", "trebe"),
]


def translit(text: str) -> str:
    out = text
    for src, dst in MAP:
        out = out.replace(src, dst)
    return out


def apply_glossary(text: str) -> str:
    out = text
    for pat, rep in GLOSSARY_FIXES:
        out = re.sub(pat, rep, out, flags=re.IGNORECASE)
    return out


def convert(text: str) -> str:
    def repl(m: re.Match) -> str:
        body = m.group("body")
        if not CYR.search(body):
            return m.group(0)
        return m.group("q") + apply_glossary(translit(body)) + m.group("q")

    return STR.sub(repl, text)


def main() -> int:
    dry = "--dry-run" in sys.argv
    glossary = "--glossary" in sys.argv
    paths = [Path(a) for a in sys.argv[1:] if not a.startswith("--")]
    if not paths:
        print("usage: latinize_locale.py <catalog.ts> [--dry-run] [--glossary]")
        return 2
    for p in paths:
        text = p.read_text(encoding="utf-8")
        before = len(CYR.findall(text))
        new = convert(text)
        if glossary:
            new = STR.sub(lambda m: m.group("q") + apply_glossary(m.group("body")) + m.group("q"), new)
        after = len(CYR.findall(new))
        if not dry and new != text:
            p.write_text(new, encoding="utf-8", newline="")
        print(f"{p.name}: Cyrillic code points {before} -> {after}"
              + (" (dry run)" if dry else ""))
        if after:
            print(f"  !! {after} remain — extend MAP")
            return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
