#!/usr/bin/env python3
"""Translate the missing strings of a desktop locale, in batches.

The desktop locales were created with the PARTIAL pattern: only a handful of
sections were translated, everything else fell back to English. This script
fills the gap. It reads the English source (en.ts), the target locale, and
asks a translation model for the strings the target locale does not have yet.

Safety rules that matter more than speed:

* **Placeholders are never translated.** A string containing ``${name}`` is
  sent to the model with the placeholder masked, and the mask is restored
  afterwards. A model that renames ``${count}`` breaks the UI silently.
* **The brand name is never translated.** "OpenAmer" stays "OpenAmer".
* **Untranslated strings keep their English text**, so a partial run never
  produces a broken file.
* **Every batch is verified** against the source: same count, same order,
  no empty output. A failed batch is retried, then given up on (the English
  text stays).

Usage:
    python i18n_translate_locale.py fr            # fill the gaps in fr.ts
    python i18n_translate_locale.py fr --dry-run  # show what would change
    python i18n_translate_locale.py fr --model <id>
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import random
import re
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
I18N = REPO / "apps" / "desktop" / "src" / "i18n"


def _install_home() -> Path:
    """The OpenAmer install home that holds `auth.json` and `.env`.

    This used to be hardcoded as ``REPO.parent / "AppData" / "Local" /
    "openamer-laptop"``, which only resolves on an install whose repo lives at
    ``<drive>:\\openamer-agent``. On this laptop the repo sits *inside* the home
    (``<home>/openamer-agent``), so the path doubled into
    ``<home>/AppData/Local/openamer-laptop`` — a directory that does not exist.
    `codex_credentials()` then returned None and every i18n script silently
    skipped the Codex-OAuth backend (the one that costs nothing), fell through
    to the keyless endpoint and failed with `402 Payment Required`.

    Resolution order: explicit `OPENAMER_HOME`, then the repo's parent when it
    actually carries `auth.json`/`.env`, then `~/.openamer` (the pip-install
    location every other module in `openamer_cli` uses).
    """
    env = os.environ.get("OPENAMER_HOME", "").strip()
    if env:
        return Path(env).expanduser()
    for candidate in (REPO.parent, Path.home() / ".openamer"):
        if (candidate / "auth.json").exists() or (candidate / ".env").exists():
            return candidate
    return Path.home() / ".openamer"


HOME = _install_home()
ENV_FILE = HOME / ".env"

# Placeholders that must survive verbatim.
#
# A naive regex cannot be used here: an interpolation may itself contain an
# interpolation, e.g.
#     ${count === ${count === 1 ? 'item' : 'items'} ? 'item' : 'items'}
# A regex that stops at the first "}" would mask only the inner part and let
# the model rewrite the outer one — which produced broken output like
#     ${count === ${count === 1 ? 'item' : 'items'} ? 'item' : 'items'}
# and, worse, dropped the outer condition entirely. So the scanner counts
# braces.
def find_placeholders(text: str) -> list[tuple[int, int, str]]:
    """Return [(start, end, placeholder)] for every ${…} in text.

    An unbalanced `${` (no matching `}`) is a broken string: it is reported
    as a placeholder that runs to the end of the text, so the integrity
    check rejects the translation instead of silently accepting it.
    """
    out = []
    i = 0
    while True:
        start = text.find("${", i)
        if start < 0:
            break
        depth = 0
        j = start
        closed = False
        while j < len(text):
            if text.startswith("${", j):
                depth += 1
                j += 2
                continue
            if text[j] == "}":
                depth -= 1
                if depth == 0:
                    j += 1
                    closed = True
                    break
            j += 1
        if not closed:
            # unbalanced — report it as a broken placeholder
            out.append((start, len(text), text[start:]))
            break
        out.append((start, j, text[start:j]))
        i = j
    return out
# Model backends, tried in order. Each is (name, url, env-var, model).
# Order comes from scripts/i18n_backend_bench.py (measured 2026-11-17): Codex
# OAuth is fastest per string and not capped by a free tier; the Ollama cloud
# models answer in 1.5-4.5 s; Pollinations needs no key at all. OpenRouter's
# :free tier was exhausted (`free-models-per-day-high-balance`) and sits last on
# purpose -- a daily cap must not cost every batch a retry budget.
BACKENDS = [
    # Codex OAuth (ChatGPT Plus subscription) — the Responses API, not
    # chat/completions. Credentials come from OpenAmer's own auth.json, so no
    # API key is needed and no per-token billing applies.
    ("codex-gpt61", "https://chatgpt.com/backend-api/codex/responses",
     "CODEX_OAUTH", "gpt-6.1-sol"),
    ("ollama-deepseek", "https://ollama.com/v1/chat/completions",
     "OLLAMA_API_KEY", "deepseek-v4.1-flash"),
    ("ollama-minimax", "https://ollama.com/v1/chat/completions",
     "OLLAMA_API_KEY", "minimax-m3.1-flash"),
    ("pollinations", "https://text.pollinations.ai/openai",
     "NO_AUTH", "openai-fast"),
    ("ollama-gptoss", "https://ollama.com/v1/chat/completions",
     "OLLAMA_API_KEY", "gpt-oss:20b-cloud"),
    ("ollama-gemma", "https://ollama.com/v1/chat/completions",
     "OLLAMA_API_KEY", "gemma4:31b"),
    ("nemotron-free", "https://openrouter.ai/api/v1/chat/completions",
     "OPENROUTER_API_KEY", "nvidia/nemotron-3-ultra-550b-a55b:free"),
]

# The language name to put in the prompt, per locale code.
# The language name to put in the prompt, per locale code.
#
# Complete on purpose. `LANGUAGE_NAMES.get(locale, locale)` sent the raw
# ISO code when a name was missing, so the model was asked to translate into
# "tk" — which it read as Turkmen, Tagalog or Tsonga depending on the run.
# Measured 2026-11-19: Khmer inside Turkmen, Korean inside Aragonese, Telugu
# inside Akan, all traced to a code that had no name. The names below come
# from apps/desktop/src/i18n/languages.ts, the list the picker shows a user.
LANGUAGE_NAMES = {
    "aa": "Afar",
    "ab": "Abkhazian",
    "ae": "Avestan",
    "af": "Afrikaans",
    "ak": "Akan",
    "am": "Amharic",
    "an": "Aragonese",
    "ar": "Arabic",
    "as": "Assamese",
    "av": "Avaric",
    "ay": "Aymara",
    "az": "Azerbaijani",
    "ba": "Bashkir",
    "be": "Belarusian",
    "bg": "Bulgarian",
    "bh": "Bihari",
    "bi": "Bislama",
    "bm": "Bambara",
    "bn": "Bengali",
    "bo": "Tibetan",
    "br": "Breton",
    "bs": "Bosnian",
    "ca": "Catalan",
    "ce": "Chechen",
    "ch": "Chamorro",
    "co": "Corsican",
    "cr": "Cree",
    "cs": "Czech",
    "cu": "Church Slavic",
    "cv": "Chuvash",
    "cy": "Welsh",
    "da": "Danish",
    "de": "German",
    "dv": "Divehi",
    "dz": "Dzongkha",
    "ee": "Ewe",
    "el": "Greek",
    "en": "English",
    "eo": "Esperanto",
    "es": "Spanish",
    "et": "Estonian",
    "eu": "Basque",
    "fa": "Persian",
    "ff": "Fulah",
    "fi": "Finnish",
    "fj": "Fijian",
    "fo": "Faroese",
    "fr": "French",
    "fy": "Western Frisian",
    "ga": "Irish",
    "gd": "Scottish Gaelic",
    "gl": "Galician",
    "gn": "Guarani",
    "gu": "Gujarati",
    "gv": "Manx",
    "ha": "Hausa",
    "he": "Hebrew",
    "hi": "Hindi",
    "ho": "Hiri Motu",
    "hr": "Croatian",
    "ht": "Haitian Creole",
    "hu": "Hungarian",
    "hy": "Armenian",
    "hz": "Herero",
    "ia": "Interlingua",
    "id": "Indonesian",
    "ie": "Interlingue",
    "ig": "Igbo",
    "ii": "Sichuan Yi",
    "ik": "Inupiaq",
    "io": "Ido",
    "is": "Icelandic",
    "it": "Italian",
    "iu": "Inuktitut",
    "ja": "Japanese",
    "jv": "Javanese",
    "ka": "Georgian",
    "kg": "Kongo",
    "ki": "Kikuyu",
    "kj": "Kuanyama",
    "kk": "Kazakh",
    "kl": "Kalaallisut",
    "km": "Khmer",
    "kn": "Kannada",
    "ko": "Korean",
    "kr": "Kanuri",
    "ks": "Kashmiri",
    "ku": "Kurdish",
    "kv": "Komi",
    "kw": "Cornish",
    "ky": "Kyrgyz",
    "la": "Latin",
    "lb": "Luxembourgish",
    "lg": "Ganda",
    "li": "Limburgish",
    "ln": "Lingala",
    "lo": "Lao",
    "lt": "Lithuanian",
    "lu": "Luba-Katanga",
    "lv": "Latvian",
    "mg": "Malagasy",
    "mh": "Marshallese",
    "mi": "Maori",
    "mk": "Macedonian",
    "ml": "Malayalam",
    "mn": "Mongolian",
    "mr": "Marathi",
    "ms": "Malay",
    "mt": "Maltese",
    "my": "Burmese",
    "na": "Nauru",
    "nb": "Norwegian Bokmal",
    "nd": "North Ndebele",
    "ne": "Nepali",
    "ng": "Ndonga",
    "nl": "Dutch",
    "nn": "Norwegian Nynorsk",
    "no": "Norwegian",
    "nr": "South Ndebele",
    "nv": "Navajo",
    "ny": "Chichewa",
    "oc": "Occitan",
    "oj": "Ojibwa",
    "om": "Oromo",
    "or": "Oriya",
    "os": "Ossetian",
    "pa": "Punjabi",
    "pi": "Pali",
    "pl": "Polish",
    "ps": "Pashto",
    "pt": "Portuguese",
    "qu": "Quechua",
    "rm": "Romansh",
    "rn": "Kirundi",
    "ro": "Romanian",
    "ru": "Russian",
    "rw": "Kinyarwanda",
    "sa": "Sanskrit",
    "sc": "Sardinian",
    "sd": "Sindhi",
    "se": "Northern Sami",
    "sg": "Sango",
    "si": "Sinhala",
    "sk": "Slovak",
    "sl": "Slovenian",
    "sm": "Samoan",
    "sn": "Shona",
    "so": "Somali",
    "sq": "Albanian",
    "sr": "Serbian",
    "ss": "Swati",
    "st": "Southern Sotho",
    "su": "Sundanese",
    "sv": "Swedish",
    "sw": "Swahili",
    "ta": "Tamil",
    "te": "Telugu",
    "tg": "Tajik",
    "th": "Thai",
    "ti": "Tigrinya",
    "tk": "Turkmen",
    "tl": "Tagalog",
    "tn": "Tswana",
    "to": "Tonga",
    # Owner-supplied codes: neither is an ISO 639-1 language, so no bare name
    # exists that a model would resolve correctly. Both are South Slavic Torlak
    # dialects around Prizren, written in the Latin alphabet by their speakers
    # (the Nasinski word list from the Prizren region is entirely Latin). The
    # profile has to name the script explicitly, otherwise the model answers in
    # Cyrillic or falls back to standard Serbian.
    "torbeski": (
        "Torbeski (also called Nasinski), the South Slavic Torlak dialect spoken "
        "by the Torbesh community in the Zupa area around Prizren, Kosovo. "
        "Write it ONLY in the Latin alphabet (a b c c c d dz d e f g h i j k l "
        "lj m n nj o p r s s t u v z z with the diacritics c-caron, c-acute, "
        "d-stroke, s-caron, z-caron), NEVER in Cyrillic. It is close to Serbian "
        "and Macedonian but has its own everyday words (e.g. 'aber' = message, "
        "'adet' = custom, 'akal' = reason, 'aferim' = well done, 'doma' = house, "
        "'so' = with, 'som' = I am, 'trebe' = it is needed). Prefer those words "
        "over standard Serbian ones."
    ),
    "goranski": (
        "Goranski (also called Nasinski), the South Slavic Torlak dialect spoken "
        "by the Gorani community in the Gora region near Prizren, Kosovo. Write "
        "it ONLY in the Latin alphabet (a b c c c d dz d e f g h i j k l lj m n "
        "nj o p r s s t u v z z with the diacritics c-caron, c-acute, d-stroke, "
        "s-caron, z-caron), NEVER in Cyrillic. Grammar markers seen in the "
        "dialect: 'som' = I am, 'so' = with, 'trebe' = it is needed, 'ubava' = "
        "good/fine, and the past tense drops the final -l ('nacrtau' = he drew)."
    ),
    "tr": "Turkish",
    "ts": "Tsonga",
    "tt": "Tatar",
    "tw": "Twi",
    "ty": "Tahitian",
    "ug": "Uyghur",
    "uk": "Ukrainian",
    "ur": "Urdu",
    "uz": "Uzbek",
    "ve": "Venda",
    "vi": "Vietnamese",
    "vo": "Volapuk",
    "wa": "Walloon",
    "wo": "Wolof",
    "xh": "Xhosa",
    "yi": "Yiddish",
    "yo": "Yoruba",
    "za": "Zhuang",
    "zh": "Simplified Chinese",
    "zh-hant": "Traditional Chinese",
    "zu": "Zulu",
}

MASK = "\uE000"  # private use area marker

# Marker indices are LETTERS, never digits. A digit index reads as data: the
# private-use sentinels are invisible to the model, so `MASK0MASK MASK1MASK`
# looks like the prose "0 1", and for a plural string
# `${count} ${count === 1 ? 'Werkzeug' : 'Werkzeuge'}` that is exactly the
# ternary's own decision point -- the model "explains" it as `0 Werkzeug1` and
# unmask faithfully restores a doubled word (443 occurrences across 34
# catalogs, measured 2026-12-05, issue #586). Letters carry no such meaning.
_MASK_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
_MASK_TOKEN_RE = re.compile(r"\uE000([A-Z]+)\uE000")


def mask_token(index: int) -> str:
    """Encode a placeholder index as a letter token the model cannot read as data."""
    if index < 0:
        raise ValueError("mask index must be non-negative")
    out = ""
    n = index + 1  # bijective base-26: A..Z, AA..AZ, BA..
    while n:
        n, rem = divmod(n - 1, 26)
        out = _MASK_LETTERS[rem] + out
    return f"{MASK}{out}{MASK}"


# Human names for the writing systems we pin in the prompt. A model that is only
# told "translate into Pashto" will happily answer in Urdu, Persian or Russian;
# naming the script removes that freedom (measured 2026-11-17: `ps` came back in
# Cyrillic, `ve` in CJK, both rejected by the delivery gate).
SCRIPT_HUMAN = {
    "Arabic": "the Perso-Arabic script",
    "Cyrillic": "the Cyrillic script",
    "Hebrew": "the Hebrew script",
    "Greek": "the Greek alphabet",
    "Armenian": "the Armenian script",
    "Georgian": "the Georgian script",
    "Devanagari": "the Devanagari script",
    "Bengali": "the Bengali script",
    "Gurmukhi": "the Gurmukhi script",
    "Gujarati": "the Gujarati script",
    "Oriya": "the Odia script",
    "Tamil": "the Tamil script",
    "Telugu": "the Telugu script",
    "Kannada": "the Kannada script",
    "Malayalam": "the Malayalam script",
    "Sinhala": "the Sinhala script",
    "Thai": "the Thai script",
    "Lao": "the Lao script",
    "Tibetan": "the Tibetan script",
    "Myanmar": "the Myanmar script",
    "Khmer": "the Khmer script",
    "Ethiopic": "the Ethiopic (Ge'ez) script",
    "Cherokee": "the Cherokee syllabary",
    "CanadianAboriginal": "Canadian Aboriginal syllabics",
    "Yi": "the Yi syllabary",
    "Hangul": "Hangul",
    "CJK": "Chinese characters (and kana for Japanese)",
    "Thaana": "the Thaana script",
    "NKo": "the N'Ko script",
    "OlChiki": "the Ol Chiki script",
}


def script_requirement(locale: str) -> str:
    """A prompt sentence pinning the target writing system, or '' if unknown."""
    try:
        from i18n_script_check import LATIN_LOCALES, LOCALE_SCRIPT, expected_for
    except ImportError:
        return ""
    if locale in LATIN_LOCALES:
        return ("Write the translations in the Latin alphabet (product names such as "
                "OpenAmer stay as they are).")
    declared = LOCALE_SCRIPT.get(locale)
    if declared:
        names = [declared] if isinstance(declared, str) else list(declared)
    else:
        # Not declared anywhere: take the script from the committed catalog, the
        # same way the checker does. Empty means Latin.
        names = sorted(expected_for(locale))
        if not names:
            return ""
    human = " or ".join(SCRIPT_HUMAN.get(n, f"the {n} script") for n in names)
    return (f"Write every translation in {human}. Text in any other writing system "
            f"is wrong output, even if it is the right language spoken in another country.")


def foreign_ratio(texts: list[str], locale: str) -> float:
    """Share of non-empty strings written in a script this locale does not use."""
    try:
        from i18n_script_check import expected_for, foreign_values
    except ImportError:
        return 0.0
    useful = [t for t in texts if t.strip()]
    if not useful:
        return 0.0
    return len(foreign_values(useful, expected_for(locale))) / len(useful)


def load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    if not ENV_FILE.exists():
        return env
    for line in ENV_FILE.read_text(encoding="utf-8", errors="replace").splitlines():
        m = re.match(r"\s*([A-Z0-9_]+)\s*=\s*(.*)", line)
        if m:
            env[m.group(1)] = m.group(2).strip().strip('"').strip("'")
    return env


def _retry_after_seconds(exc: Exception) -> float | None:
    """Seconds the server asked us to wait, if it said so."""
    headers = getattr(exc, "headers", None)
    if not headers:
        return None
    raw = headers.get("Retry-After") or headers.get("retry-after")
    if not raw:
        return None
    try:
        return max(0.0, float(raw))
    except (TypeError, ValueError):
        return None


def codex_credentials() -> tuple[str, str] | None:
    """(access_token, chatgpt_account_id) from OpenAmer's own OAuth pool.

    The Codex backend runs on the ChatGPT subscription, not on platform
    credits: measured 2026-11-17, the plain OPENAI_API_KEY answered
    `credit_balance_exhausted` while this OAuth token answered HTTP 200.
    """
    p = HOME / "auth.json"
    if not p.exists():
        return None
    try:
        pool = json.loads(p.read_text(encoding="utf-8")).get("credential_pool", {})
        entries = pool.get("openai-codex") or []
        cred = entries[0] if entries else {}
        token = cred.get("access_token") or ""
        if not token:
            return None
        part = token.split(".")[1]
        part += "=" * (-len(part) % 4)
        claims = json.loads(base64.urlsafe_b64decode(part))
        account = claims.get("https://api.openai.com/auth", {}).get("chatgpt_account_id", "")
        return (token, account) if account else None
    except (OSError, ValueError, IndexError, KeyError):
        return None


# A runaway answer cannot be useful, and must not be able to fill memory.
MAX_STREAM_BYTES = 4 * 1024 * 1024


def call_codex(url: str, model: str, messages: list, timeout: int = 180) -> str:
    """Call the Codex Responses API and return the assistant text.

    Same wire protocol as the openai-codex provider: `store` must be false, the
    answer arrives as an SSE stream (`response.output_text.delta` events).
    """
    creds = codex_credentials()
    if creds is None:
        raise RuntimeError("no Codex OAuth credentials in auth.json")
    token, account = creds
    system = "\n\n".join(m["content"] for m in messages if m.get("role") == "system")
    user = "\n\n".join(m["content"] for m in messages if m.get("role") != "system")
    body = json.dumps({
        "model": model,
        "instructions": system,
        "input": [{"type": "message", "role": "user",
                   "content": [{"type": "input_text", "text": user}]}],
        "store": False,
        "stream": True,
    }).encode()
    req = urllib.request.Request(
        url, data=body,
        headers={"Content-Type": "application/json",
                 "Authorization": f"Bearer {token}",
                 "chatgpt-account-id": account,
                 "Accept": "text/event-stream",
                 "OpenAI-Beta": "responses=experimental"})
    out: list[str] = []
    # `urlopen(timeout=…)` bounds each socket read, not the call: a model that
    # streams a repetition loop keeps every individual read inside the timeout
    # and the request never ends. Measured 2026-11-18 on Tibetan (`bo`): the
    # process sat in `ssl.read` forever, and the caller had no way out. So the
    # deadline is wall-clock, and the answer also has a size ceiling.
    deadline = time.monotonic() + timeout
    streamed = 0
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        for raw in resp:
            if time.monotonic() > deadline:
                raise TimeoutError(f"codex stream exceeded {timeout}s")
            streamed += len(raw)
            if streamed > MAX_STREAM_BYTES:
                raise RuntimeError(f"codex stream exceeded {MAX_STREAM_BYTES} bytes")
            line = raw.decode("utf-8", "replace").strip()
            if not line.startswith("data:"):
                continue
            payload = line[5:].strip()
            if payload in ("", "[DONE]"):
                continue
            try:
                event = json.loads(payload)
            except json.JSONDecodeError:
                continue
            kind = event.get("type")
            if kind == "response.output_text.delta":
                out.append(event.get("delta", ""))
            elif kind == "response.failed":
                raise RuntimeError(f"codex failed: {json.dumps(event)[:200]}")
            elif kind == "response.completed":
                break
    text = "".join(out)
    if not text.strip():
        raise RuntimeError("codex returned an empty answer")
    return text


def call_model(url: str, model: str, key: str, messages: list, max_tokens: int = 4000,
               timeout: int = 180, attempts: int = 4) -> str:
    """Call the model, backing off on rate limits and transient failures.

    Measured 2026-11-17: the free backends answer HTTP 429 as soon as more than
    ~2 locale chains run in parallel, and the translator had no retry at all --
    a throttled batch was dropped, the batch budget shrank, and the locale made
    no progress. A 429 is a "come back later", not a failure, so it is retried
    with exponential backoff (honouring Retry-After when the server sends it).
    """
    is_codex = "/codex/responses" in url
    if not is_codex:
        body = json.dumps({
            "model": model,
            "messages": messages,
            "max_tokens": max_tokens,
            "temperature": 0,
        }).encode()
        req = urllib.request.Request(
            url, data=body,
            headers={"Content-Type": "application/json",
                     **({"Authorization": f"Bearer {key}"} if key != "NO_AUTH" else {})},
        )
    delay = 3.0
    last: Exception | None = None
    for attempt in range(1, attempts + 1):
        try:
            if is_codex:
                return call_codex(url, model, messages, timeout=timeout)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = json.loads(resp.read().decode())
            return data["choices"][0]["message"]["content"]
        except urllib.error.HTTPError as exc:
            last = exc
            # 4xx other than 408/429 is our fault: retrying wastes the budget.
            if exc.code not in (408, 429, 500, 502, 503, 504):
                raise
            # A daily cap is not a rate limit: it will not clear in 30 seconds.
            # Measured 2026-11-17: OpenRouter answered every request with
            # `free-models-per-day-high-balance`, and each retry burned the
            # batch's remaining budget for nothing.
            try:
                detail = exc.read().decode("utf-8", "replace")[:300].lower()
            except (OSError, ValueError):
                detail = ""
            if "per-day" in detail or "per day" in detail or "daily" in detail:
                raise
            if attempt == attempts:
                raise
            wait = _retry_after_seconds(exc) or delay
            if exc.code != 429:
                wait = min(wait, delay)
            print(f"    [{model}] HTTP {exc.code} -> retry {attempt}/{attempts - 1} "
                  f"in {wait:.0f}s", file=sys.stderr)
        except (urllib.error.URLError, TimeoutError, OSError, json.JSONDecodeError) as exc:
            last = exc
            if attempt == attempts:
                raise
            wait = delay
            print(f"    [{model}] {type(exc).__name__} -> retry {attempt}/{attempts - 1} "
                  f"in {wait:.0f}s", file=sys.stderr)
        time.sleep(wait + random.uniform(0, 1.5))
        delay = min(delay * 2, 30.0)
    raise last if last else RuntimeError("call_model exhausted attempts")


def mask_placeholders(text: str) -> tuple[str, list[str]]:
    """Replace every ${…} with a stable marker, remembering the originals."""
    found: list[str] = []
    out = []
    last = 0
    for start, end, ph in find_placeholders(text):
        out.append(text[last:start])
        out.append(mask_token(len(found)))
        found.append(ph)
        last = end
    out.append(text[last:])
    return "".join(out), found


def unmask_placeholders(text: str, found: list[str]) -> str:
    """Restore the original ${…} placeholders."""
    for i, ph in enumerate(found):
        text = text.replace(mask_token(i), ph)
    # any leftover marker (the model mangled or invented one) is dropped
    text = _MASK_TOKEN_RE.sub("", text)
    return text


def extract_json_array(text: str) -> list[str] | None:
    """Pull a JSON array of strings out of a model reply."""
    if not isinstance(text, str):
        return None
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```[a-zA-Z]*\n?", "", text)
        text = re.sub(r"\n?```$", "", text)
    start = text.find("[")
    if start < 0:
        return None
    depth = 0
    in_str = False
    esc = False
    for i in range(start, len(text)):
        c = text[i]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == '"':
                in_str = False
            continue
        if c == '"':
            in_str = True
        elif c == "[":
            depth += 1
        elif c == "]":
            depth -= 1
            if depth == 0:
                blob = text[start:i + 1]
                try:
                    parsed = json.loads(blob)
                except json.JSONDecodeError:
                    return None
                if isinstance(parsed, list) and all(isinstance(x, str) for x in parsed):
                    return parsed
                return None
    return None


def placeholder_shape(placeholder: str) -> tuple[bool, frozenset[str], frozenset[str]]:
    """Describe a ${…} placeholder structurally.

    Returns (balanced, identifiers, operators).

    The literal words inside a ternary may legitimately differ between
    languages — `${count === 1 ? 'notification' : 'notifications'}` becomes
    `${count === 1 ? 'Benachrichtigung' : 'Benachrichtigungen'}` in German.
    What must not change is the structure: the same variables, the same
    operators, and a balanced brace.
    """
    body = placeholder[2:-1] if placeholder.endswith("}") else placeholder[2:]
    balanced = placeholder.endswith("}")
    # strip string literals so their contents do not count as identifiers
    stripped = re.sub(r"'[^']*'|\"[^\"]*\"", "''", body)
    identifiers = frozenset(re.findall(r"[A-Za-z_$][A-Za-z0-9_$]*", stripped))
    operators = frozenset(re.findall(r"===|!==|==|!=|<=|>=|&&|\|\||\?|:|\+|\-|\*|/", stripped))
    return balanced, identifiers, operators


def placeholders_intact(original: str, translated: str) -> bool:
    """True when the translated string carries the same interpolations.

    The model must not add, drop or rename an interpolation. The WORDS
    inside a ternary may change — that is the translation:

        ${count === 1 ? 'message' : 'messages'}
        -> ${count === 1 ? 'Nachricht' : 'Nachrichten'}

    The ORDER may change too, because word order is language-specific —
    measured 2026-11-18, Japanese and Korean legitimately render
    ``${action} ${command}`` as ``${command} を${action}``, and a positional
    comparison called that "broken" in 8 strings. What must survive is the
    multiset of referenced variables.
    """
    src = [variables_in(ph) for _, _, ph in find_placeholders(original)]
    dst = [variables_in(ph) for _, _, ph in find_placeholders(translated)]
    if len(src) != len(dst):
        return False
    return sorted(v for vs in src for v in vs) == sorted(v for vs in dst for v in vs)


# JS keywords that appear inside an interpolation but name nothing: they must
# not count as variables, because a translation never touches them and a
# renamed-variable check would drown in false positives.
_LITERAL_WORDS = {
    "null", "true", "false", "undefined", "typeof", "void",
    "new", "in", "of", "instanceof", "return",
}


def variables_in(placeholder: str) -> list[str]:
    """The variable names referenced inside a ${…} placeholder.

    ``${count === 1 ? 'item' : 'items'}`` -> ['count']
    ``${ms !== null ? ` in ${ms}ms` : ''}`` -> ['ms', 'ms']

    Identifiers inside a quoted string or template literal are user-facing
    WORDS, not variables — translating them is exactly the translator's job,
    so they must not take part in the integrity comparison.

    Measured 2026-11-18: the naive regex returned
    ``['count', 'item', 'items']``, so every translated plural read as a
    dropped placeholder — 891 strings across 39 locales were declared broken
    while being perfectly correct. A gate that rejects correct work is worse
    than no gate: it trains everyone to ignore it.
    """
    body = _code_only(placeholder)
    body = body.replace("${", " ").replace("{", " ").replace("}", " ")
    names = re.findall(r"[A-Za-z_$][A-Za-z0-9_$]*", body)
    return [n for n in names if n not in _LITERAL_WORDS]


def _code_only(text: str) -> str:
    """Strip quoted literals from an interpolation, keeping its code.

    A template literal may hold its own interpolation
    (``\u0060 in ${ms}ms\u0060``); those variables ARE real references, so
    their code is kept while the literal words around them are dropped.
    """
    out: list[str] = []
    i, n = 0, len(text)
    while i < n:
        c = text[i]
        if c not in "'\"`":
            out.append(c)
            i += 1
            continue
        quote = c
        i += 1
        while i < n:
            if text[i] == "\\":
                i += 2
                continue
            if quote == "`" and text.startswith("${", i):
                depth, j = 0, i
                while j < n:
                    if text.startswith("${", j):
                        depth += 1
                        j += 2
                        continue
                    if text[j] == "}":
                        depth -= 1
                        if depth == 0:
                            j += 1
                            break
                    j += 1
                out.append(" " + _code_only(text[i + 2:j - 1]) + " ")
                i = j
                continue
            if text[i] == quote:
                i += 1
                break
            i += 1
        out.append(" ")
    return "".join(out)


def mask_variables_only(text: str) -> tuple[str, list[str]]:
    """Mask only the VARIABLE names inside an interpolation, not the whole thing.

    The regular masking hides a complete ``${…}`` from the model. That is
    right for ordinary strings, but wrong for the overlay strings: the words
    inside a ternary (``${count === 1 ? 'message' : 'messages'}``) ARE the
    text to translate, and hiding them makes the model return the English
    source unchanged.

    So here we mask only the identifiers that are code — the variable names —
    and leave everything else visible.
    """
    found: list[str] = []
    out = []
    last = 0
    for start, end, ph in find_placeholders(text):
        out.append(text[last:start])
        # Split the placeholder into code and literal parts. The code is
        # everything outside a quoted string; the literals are user-facing
        # text and must stay visible.
        code_parts = []
        literals = []
        i = 0
        while i < len(ph):
            c = ph[i]
            if c in "'\"":
                j = i + 1
                while j < len(ph):
                    if ph[j] == "\\":
                        j += 2
                        continue
                    if ph[j] == c:
                        break
                    j += 1
                literals.append(ph[i:j + 1])
                code_parts.append(f"\x01{len(literals) - 1}\x01")
                i = j + 1
                continue
            code_parts.append(c)
            i += 1
        code = "".join(code_parts)
        # now mask the identifiers inside the CODE part only. The leading "$"
        # of "${" is not an identifier — it is the interpolation marker.
        def repl(m):
            name = m.group(0)
            if name in {"true", "false", "null", "undefined"}:
                return name
            idx = len(found)
            found.append(name)
            return f"{MASK}ID{idx}{MASK}"
        code = re.sub(r"(?<![A-Za-z0-9_$])[A-Za-z_][A-Za-z0-9_]*", repl, code)
        code = re.sub(r"\$", "$", code)
        # put the literals back
        def put_literal(m):
            return literals[int(m.group(1))]
        code = re.sub(r"\x01(\d+)\x01", put_literal, code)
        out.append(code)
        last = end
    out.append(text[last:])
    return "".join(out), found


def unmask_variables(text: str, found: list[str]) -> str:
    """Restore the variable names that mask_variables_only hid."""
    for i, name in enumerate(found):
        text = text.replace(f"{MASK}ID{i}{MASK}", name)
    text = re.sub(f"{re.escape(MASK)}ID\\d+{re.escape(MASK)}", "", text)
    return text


def translate_batch(items: list[str], language: str, backend: tuple, env: dict,
                   force_translate: bool = False, extra_hint: str = "",
                   locale: str = "", timeout: int | None = None) -> list[str] | None:
    name, url, keyenv, model = backend
    if keyenv == "CODEX_OAUTH":
        # OAuth credentials live in OpenAmer's pool, not in .env.
        key = "codex" if codex_credentials() else ""
    elif keyenv == "NO_AUTH":
        # Keyless endpoints (Pollinations) reject nothing when no bearer is sent.
        key = "NO_AUTH"
    else:
        key = env.get(keyenv, "")
    if not key:
        return None
    masked = []
    placeholders = []
    for s in items:
        if force_translate:
            # Only the variable names are hidden — the words inside a ternary
            # must stay visible, they are what has to be translated.
            m, ph = mask_variables_only(s)
        else:
            m, ph = mask_placeholders(s)
        masked.append(m)
        placeholders.append(ph)
    payload = json.dumps(masked, ensure_ascii=False)
    if force_translate:
        # The overlay strings are interpolation-only. The model has to be
        # told explicitly that the WORDS inside the ternary are text and
        # must be translated, while the variable names must not change.
        system = (
            f"You are a professional software localizer translating a desktop app "
            f"into {language}. "
            f"Translate every element of the JSON array into {language}. "
            f"These strings are UI labels built from an interpolation. The text "
            f"inside the interpolation — for example the words in "
            f"`count === 1 ? 'message' : 'messages'` — IS user-facing text and "
            f"MUST be translated into {language}. Only the variable names and the "
            f"code around them stay as they are. "
            f"Rules: keep the array length and order; keep every U+E000 marker "
            f"(and the digits between two markers) exactly as it is; never translate "
            f"the product name OpenAmer; output ONLY a JSON array of strings, "
            f"no commentary, no code fence."
        )
    else:
        system = (
            f"You are a professional software localizer translating a desktop app "
            f"into {language}. "
            f"Translate every element of the JSON array into {language}. "
            "Rules: keep the array length and order; keep every U+E000 marker "
            "(and the digits between two markers) exactly as it is; never translate "
            "the product name OpenAmer; keep the UI tone short and direct; "
            "ALWAYS translate even short strings, single words, abbreviations "
            "like 'Version', 'Options', 'Minimal' or 'Terminal' — only the product "
            "name, acronyms like MCP and URLs stay as they are; "
            "output ONLY a JSON array of strings, no commentary, no code fence."
        )
    requirement = script_requirement(locale) if locale else ""
    if requirement:
        system += " " + requirement
    if extra_hint:
        system += " " + extra_hint
    messages = [
        {"role": "system", "content": system},
        {"role": "user", "content": payload},
    ]
    try:
        # A caller with its own deadline gets fewer retries: retrying a model
        # that just streamed a runaway answer for 90s only multiplies the wait.
        reply = (
            call_model(url, model, key, messages, timeout=timeout, attempts=2)
            if timeout
            else call_model(url, model, key, messages)
        )
    except (urllib.error.URLError, urllib.error.HTTPError, OSError, TimeoutError, KeyError, ValueError,
            json.JSONDecodeError) as exc:
        print(f"    [{name}] failed: {type(exc).__name__} {str(exc)[:120]}", file=sys.stderr)
        return None
    parsed = extract_json_array(reply)
    if parsed is None or len(parsed) != len(items):
        print(f"    [{name}] bad reply (got {len(parsed) if parsed else 0}, want {len(items)})",
              file=sys.stderr)
        return None
    out = []
    broken = 0
    for src, text, ph in zip(items, parsed, placeholders):
        if force_translate:
            restored = unmask_variables(text, ph)
        else:
            restored = unmask_placeholders(text, ph)
        if not placeholders_intact(src, restored):
            broken += 1
            restored = src  # keep the English text, the model broke it
        out.append(restored)
    if broken:
        print(f"    [{name}] {broken} string(s) with broken placeholders -> English kept",
              file=sys.stderr)
    if locale:
        ratio = foreign_ratio(out, locale)
        if ratio > 0.15:
            print(f"    [{name}] {ratio*100:.0f}% of this batch came back in a foreign "
                  f"script -> batch rejected, retrying", file=sys.stderr)
            return None
    return out


def translate_labels(items: list[str], language: str, backend: tuple, env: dict) -> list[str] | None:
    """Translate SHORT UI LABELS — single words and short phrases.

    The regular prompt carries a sentence in every language ("Translate
    every element of the JSON array into {language}"). The model reads that
    as "these are sentences" and leaves a bare label alone: "Gateway",
    "Host", "System" come back in English. A label has to be asked for as a
    label, with an explicit instruction that an echo is a failure.

    Only the product name, the acronyms and the brand names stay
    untranslated — those are real exceptions, and they are named.
    """
    name, url, keyenv, model = backend
    if keyenv == "CODEX_OAUTH":
        # OAuth credentials live in OpenAmer's pool, not in .env.
        key = "codex" if codex_credentials() else ""
    elif keyenv == "NO_AUTH":
        key = "NO_AUTH"
    else:
        key = env.get(keyenv, "")
    if not key:
        return None
    system = (
        f"You are a professional software localizer translating the desktop UI "
        f"of an app into {language}. "
        "You receive a JSON array of SHORT UI LABELS (single words and short "
        f"phrases). Translate EVERY element into {language}. "
        "IMPORTANT: even a single English word must be translated — do NOT echo "
        "the English back, not even when the word looks like a technical term, "
        "an acronym, a product name or a loanword that is usually left "
        "untranslated. The only exceptions are the product name 'OpenAmer', "
        "the acronyms 'MCP', 'SSH', 'JSON', 'URL' and the brand names "
        "'Telegram', 'Discord', 'Slack'. A lowercase 'm' used as a unit "
        "(minutes) stays 'm'. A state name such as 'error' must be "
        "translated. "
        "Keep the array length and the order. Output ONLY a JSON array of "
        "strings, no commentary, no code fence."
    )
    payload = json.dumps(items, ensure_ascii=False)
    messages = [
        {"role": "system", "content": system},
        {"role": "user", "content": payload},
    ]
    try:
        reply = call_model(url, model, key, messages)
    except (urllib.error.URLError, urllib.error.HTTPError, OSError, TimeoutError,
            KeyError, ValueError, json.JSONDecodeError) as exc:
        print(f"    [{name}] failed: {type(exc).__name__} {str(exc)[:120]}", file=sys.stderr)
        return None
    parsed = extract_json_array(reply)
    if parsed is None or len(parsed) != len(items):
        print(f"    [{name}] bad reply (got {len(parsed) if parsed else 0}, "
              f"want {len(items)})", file=sys.stderr)
        return None
    return parsed


def load_leaves(locale: str) -> list[dict]:
    """Extract the leaves of a locale via the Node extractor."""
    # Per-process file: six backfill workers extract `en` at the same moment,
    # and a shared path meant one of them read a half-written file and lost the
    # whole batch. Measured 2026-11-17: `[en] extractor wrote an empty file`.
    out_file = REPO / "tmp" / f"i18n_{locale}_{os.getpid()}.json"
    out_file.parent.mkdir(parents=True, exist_ok=True)
    src = I18N / f"{locale}.ts"
    r = subprocess.run(
        ["node", str(REPO / "scripts" / "i18n_extract_locale.mjs"), str(src), str(out_file)],
        capture_output=True, text=True, cwd=str(REPO),
        encoding='utf-8',
        errors='replace',
    )
    if r.returncode != 0:
        raise SystemExit(f"extract failed for {locale}: {r.stderr[-500:]}")
    raw = out_file.read_text(encoding="utf-8", errors="replace").strip()
    if not raw:
        # Measured 2026-11-17: the Node extractor occasionally writes an empty
        # file with rc=0. Crashing here kills the whole worker, so fall back to
        # an empty leaf list and let the caller degrade gracefully instead of
        # taking down 19 pending locales with it.
        print(f"    [{locale}] extractor wrote an empty file, no leaves", file=sys.stderr)
        return []
    return json.loads(raw)["leaves"]


def load_overlay(locale: str) -> dict[str, str]:
    """Hand-written translations that override the model output.

    The translation model leaves interpolation-only strings alone
    (``${count} ${count === 1 ? 'message' : 'messages'}``), because it cannot
    tell that the plural forms inside the ternary are translatable text.
    Those strings are supplied per locale in scripts/i18n_overlays/<locale>.json.
    """
    path = REPO / "scripts" / "i18n_overlays" / f"{locale}.json"
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"  overlay {locale}: invalid JSON ({exc})", file=sys.stderr)
        return {}
    if not isinstance(data, dict):
        print(f"  overlay {locale}: not an object", file=sys.stderr)
        return {}
    return {k: v for k, v in data.items() if isinstance(v, str)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("locale")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--batch-size", type=int, default=25)
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--limit", type=int, default=0, help="max batches (0 = all)")
    ap.add_argument("--model", default="", help="force one backend by name")
    ap.add_argument("--only-prefix", default="",
                    help="translate only paths starting with this prefix (e.g. composer.promptLab)")
    args = ap.parse_args()

    locale = args.locale
    language = LANGUAGE_NAMES.get(locale)
    if not language:
        # Refuse rather than send the code: "Translate into tk" is ambiguous and
        # the model resolved it differently per run (Khmer in Turkmen, Korean in
        # Aragonese, Telugu in Akan). A missing name is a bug in this file, not a
        # fallback to be papered over.
        raise SystemExit(
            f"no English name for locale '{locale}' — refusing to translate. "
            f"A bare ISO code is read as the wrong language by the model; add it "
            f"to LANGUAGE_NAMES (source: apps/desktop/src/i18n/languages.ts).")

    env = load_env()
    backends = BACKENDS
    if args.model:
        backends = [b for b in BACKENDS if b[0] == args.model]
        if not backends:
            raise SystemExit(f"unknown backend {args.model}")

    en_leaves = load_leaves("en")
    tgt_leaves = load_leaves(locale)

    en_text = {l["path"]: l["text"] for l in en_leaves if l["kind"] in ("string", "func")}
    tgt_text = {l["path"]: l["text"] for l in tgt_leaves if l["kind"] in ("string", "func")}

    # A previous run may already have produced translations that were not
    # written back to the locale file yet. They count as done — otherwise
    # every run would redo the same work.
    cache = REPO / "tmp" / f"i18n_{locale}_translations.json"
    if cache.exists():
        try:
            prev = json.loads(cache.read_text(encoding="utf-8"))
            for k, v in prev.items():
                tgt_text.setdefault(k, v)
        except (json.JSONDecodeError, OSError):
            pass

    # A path counts as translated when the target text differs from English
    # AND its placeholders are intact. Identical text is either untranslated
    # or a proper noun — either way there is nothing to translate. A broken
    # interpolation counts as NOT translated: English text is better than a
    # string that would render wrong.
    def is_broken(p: str, tgt: str) -> bool:
        src_ph = [x for _, _, x in find_placeholders(en_text[p])]
        tgt_ph = [x for _, _, x in find_placeholders(tgt)]
        return src_ph != tgt_ph

    missing = []
    for p, t in en_text.items():
        if p not in tgt_text:
            missing.append(p)
            continue
        if tgt_text[p] == t:
            missing.append(p)
            continue
        if is_broken(p, tgt_text[p]):
            print(f"  re-translating {p} (broken placeholders)", file=sys.stderr)
            missing.append(p)
    if args.only_prefix:
        # Focused passes (one section at a time) so a section can be landed
        # in every locale without waiting for the whole catalog gap.
        missing = [p for p in missing if p.startswith(args.only_prefix)]

    print(f"{locale}: {len(en_text)} English strings, {len(missing)} to translate")
    if args.dry_run:
        for p in missing[:30]:
            print(f"  {p}: {en_text[p][:70]}")
        return 0

    if args.only_prefix:
        # Focused passes (one section at a time) so a section can be landed
        # in every locale without waiting for the whole catalog gap.
        missing = [p for p in missing if p.startswith(args.only_prefix)]
        print(f"{locale}: {len(missing)} strings under {args.only_prefix}")

    # keep only translatable kinds
    todo = [p for p in missing if en_text[p].strip()]
    translations: dict[str, str] = {}

    # Translate the batches concurrently. The backends answer 8 parallel
    # requests in 1.5 s, so the wall time is bound by the slowest batch,
    # not by their sum.
    batches = [todo[i:i + args.batch_size] for i in range(0, len(todo), args.batch_size)]
    if args.limit:
        batches = batches[:args.limit]

    lock = threading.Lock()
    done_count = 0

    def run_batch(bi: int, batch: list[str]) -> None:
        nonlocal done_count
        items = [en_text[p] for p in batch]
        result = None
        for backend in backends:
            result = translate_batch(items, language, backend, env, locale=locale)
            if result is not None:
                break
        with lock:
            if result is None:
                print(f"  batch {bi}/{len(batches)}: FAILED (English kept)", file=sys.stderr)
            else:
                n = 0
                for p, t in zip(batch, result):
                    if t and t.strip():
                        translations[p] = t
                        n += 1
                done_count += 1
                print(f"  batch {bi}/{len(batches)}: {n}/{len(batch)} translated "
                      f"({done_count}/{len(batches)} done)", flush=True)

    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = [pool.submit(run_batch, bi, b) for bi, b in enumerate(batches, 1)]
        for f in futures:
            f.result()

    # merge with what the locale already has
    merged = dict(tgt_text)
    merged.update(translations)

    # the hand-written overlay wins over the model output
    overlay = load_overlay(locale)
    if overlay:
        for k, v in overlay.items():
            if k in en_text:
                merged[k] = v
        print(f"overlay: {len(overlay)} hand-written strings applied")

    out = REPO / "tmp" / f"i18n_{locale}_translations.json"
    out.write_text(json.dumps(merged, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {out} ({len(merged)} strings, {len(translations)} new)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
