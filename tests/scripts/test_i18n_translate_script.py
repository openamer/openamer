"""The translator must be told which writing system to use.

Measured 2026-11-17: a batch for `ps` (Pashto, Perso-Arabic) came back in
**Cyrillic**, and `ve` (Venda, Latin) came back in **CJK**. The delivery gate
rejected both, so those locales made zero progress while burning API calls. The
prompt only said "translate into Pashto"; naming the script removes the freedom
to answer in a neighbouring language's alphabet.
"""
from __future__ import annotations

import importlib.util
import pathlib
import sys
import urllib.error

import pytest

REPO = pathlib.Path(__file__).resolve().parents[2]
SCRIPT = REPO / "scripts" / "i18n_translate_locale.py"


@pytest.fixture(scope="module")
def mod():
    sys.path.insert(0, str(REPO / "scripts"))
    spec = importlib.util.spec_from_file_location("i18n_translate_locale", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    sys.modules["i18n_translate_locale"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def test_arabic_script_locale_names_the_script(mod):
    req = mod.script_requirement("ps")
    assert "Perso-Arabic" in req
    assert "other writing system" in req


def test_latin_locale_pins_the_latin_alphabet(mod):
    req = mod.script_requirement("ve")
    assert "Latin alphabet" in req


def test_bilingual_locale_names_both_scripts(mod):
    req = mod.script_requirement("ks")
    assert "Perso-Arabic" in req and "Devanagari" in req


def test_unknown_locale_gets_no_requirement(mod):
    assert mod.script_requirement("zz-not-a-locale") == ""


def test_foreign_ratio_flags_a_cyrillic_batch_for_pashto(mod):
    good = ["تنظیمات", "بندول"]
    bad = ["Настройки", "Закрыть"]
    assert mod.foreign_ratio(good, "ps") == 0.0
    assert mod.foreign_ratio(bad, "ps") == 1.0


def test_foreign_ratio_ignores_english_and_empty(mod):
    assert mod.foreign_ratio(["", "OpenAmer Desktop v1"], "ps") == 0.0


def test_daily_cap_is_not_retried(mod, monkeypatch):
    """A daily cap will not clear in 30 s — retrying only burns the budget.

    Measured 2026-11-17: OpenRouter answered every free-model request with
    `free-models-per-day-high-balance`.
    """
    import io

    calls = {"n": 0}

    def fake_urlopen(req, timeout=0):
        calls["n"] += 1
        body = io.BytesIO(b'{"error":{"message":"Rate limit exceeded: free-models-per-day-high-balance"}}')
        raise urllib.error.HTTPError(req.full_url, 429, "Too Many Requests", {}, body)

    monkeypatch.setattr(mod.urllib.request, "urlopen", fake_urlopen)
    monkeypatch.setattr(mod.time, "sleep", lambda s: None)
    with pytest.raises(urllib.error.HTTPError):
        mod.call_model("https://openrouter.ai/api/v1/chat/completions", "m", "k",
                       [{"role": "user", "content": "hi"}])
    assert calls["n"] == 1


def test_keyless_backend_sends_no_authorization(mod, monkeypatch):
    """Pollinations needs no key; a dummy bearer would be wrong, absence is right."""
    seen = {}

    class FakeResp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def read(self):
            return b'{"choices":[{"message":{"content":"[\\"ok\\"]"}}]}'

    def fake_urlopen(req, timeout=0):
        seen["headers"] = {k.lower(): v for k, v in req.header_items()}
        return FakeResp()

    monkeypatch.setattr(mod.urllib.request, "urlopen", fake_urlopen)
    out = mod.call_model("https://text.pollinations.ai/openai", "openai-fast", "NO_AUTH",
                         [{"role": "user", "content": "hi"}])
    assert out == '["ok"]'
    assert "authorization" not in seen["headers"]


def test_codex_credentials_reads_the_oauth_pool(mod, tmp_path, monkeypatch):
    """Codex runs on the ChatGPT subscription, so the token comes from auth.json.

    Measured 2026-11-17: the plain OPENAI_API_KEY answered
    `credit_balance_exhausted`, while the pooled OAuth token answered HTTP 200.
    """
    import base64
    import json

    payload = base64.urlsafe_b64encode(json.dumps(
        {"https://api.openai.com/auth": {"chatgpt_account_id": "acct-1"}}).encode()
    ).decode().rstrip("=")
    token = f"h.{payload}.s"
    (tmp_path / "auth.json").write_text(json.dumps(
        {"credential_pool": {"openai-codex": [{"access_token": token}]}}), encoding="utf-8")
    monkeypatch.setattr(mod, "HOME", tmp_path)
    assert mod.codex_credentials() == (token, "acct-1")


def test_codex_credentials_missing_pool_gives_none(mod, tmp_path, monkeypatch):
    monkeypatch.setattr(mod, "HOME", tmp_path)
    assert mod.codex_credentials() is None


def test_install_home_honours_openamer_home(mod, tmp_path, monkeypatch):
    """An explicit OPENAMER_HOME wins — it was set and ignored before."""
    monkeypatch.setenv("OPENAMER_HOME", str(tmp_path / "explicit"))
    assert mod._install_home() == tmp_path / "explicit"


def test_install_home_reads_the_home_around_the_repo(mod, tmp_path, monkeypatch):
    """A repo living inside the home (<home>/openamer-agent) resolves to <home>.

    This is the measured regression: the old hardcoded
    ``REPO.parent/"AppData"/"Local"/"openamer-laptop"`` produced
    ``<home>/AppData/Local/openamer-laptop``, so `auth.json` was never found and
    the Codex backend was skipped in silence.
    """
    monkeypatch.delenv("OPENAMER_HOME", raising=False)
    home = tmp_path / "install-home"
    repo = home / "openamer-agent"
    repo.mkdir(parents=True)
    (home / "auth.json").write_text("{}", encoding="utf-8")
    monkeypatch.setattr(mod, "REPO", repo)
    assert mod._install_home() == home


def test_install_home_never_returns_a_path_built_from_a_bare_repo_parent(
        mod, tmp_path, monkeypatch):
    """With no markers anywhere, fall back to ~/.openamer — not a doubled path."""
    monkeypatch.delenv("OPENAMER_HOME", raising=False)
    repo = tmp_path / "openamer-agent"
    repo.mkdir()
    monkeypatch.setattr(mod, "REPO", repo)
    resolved = mod._install_home()
    assert resolved == pathlib.Path.home() / ".openamer"
    assert resolved != repo.parent / "AppData" / "Local" / "openamer-laptop"


def test_call_codex_parses_the_sse_stream(mod, monkeypatch):
    """The Codex endpoint streams `response.output_text.delta` events."""
    import json

    class Line(bytes):
        pass

    events = [
        b'data: {"type":"response.output_text.delta","delta":"[\\"Hallo\\""}\n',
        b'data: {"type":"response.output_text.delta","delta":", \\"Welt\\"]"}\n',
        b'data: {"type":"response.completed"}\n',
    ]

    class FakeResp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def __iter__(self):
            return iter(events)

    monkeypatch.setattr(mod, "codex_credentials", lambda: ("tok", "acct"))
    monkeypatch.setattr(mod.urllib.request, "urlopen", lambda req, timeout=0: FakeResp())
    out = mod.call_codex("https://chatgpt.com/backend-api/codex/responses", "gpt-6.1-sol",
                        [{"role": "system", "content": "sys"}, {"role": "user", "content": "hi"}])
    assert out == '["Hallo", "Welt"]'


def test_call_model_routes_codex_urls_and_still_retries(mod, monkeypatch):
    calls = {"n": 0}

    def fake_codex(url, model, messages, timeout=180):
        calls["n"] += 1
        if calls["n"] == 1:
            raise urllib.error.HTTPError(url, 429, "Too Many Requests", {}, None)
        return '["ok"]'

    monkeypatch.setattr(mod, "call_codex", fake_codex)
    monkeypatch.setattr(mod.time, "sleep", lambda s: None)
    out = mod.call_model("https://chatgpt.com/backend-api/codex/responses", "gpt-6.1-sol", "",
                         [{"role": "user", "content": "hi"}])
    assert calls["n"] == 2
    assert out == '["ok"]'


def test_retry_after_header_is_honoured(mod):
    class Err(Exception):
        headers = {"Retry-After": "7"}

    assert mod._retry_after_seconds(Err()) == 7.0


def test_retry_after_absent_or_garbage_gives_none(mod):
    class Err(Exception):
        headers = {"Retry-After": "soon"}

    class NoHeaders(Exception):
        pass

    assert mod._retry_after_seconds(Err()) is None
    assert mod._retry_after_seconds(NoHeaders()) is None


def test_call_model_retries_a_429_then_succeeds(mod, monkeypatch):
    """A 429 is "come back later", not a failure.

    Measured 2026-11-17: with >2 parallel chains the free backends answer 429 and
    the batch was dropped, because `call_model` had no retry at all.
    """
    calls = {"n": 0}

    class FakeResp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def read(self):
            return b'{"choices":[{"message":{"content":"[\'Hallo\']"}}]}'

    def fake_urlopen(req, timeout=0):
        calls["n"] += 1
        if calls["n"] == 1:
            raise urllib.error.HTTPError(req.full_url, 429, "Too Many Requests", {}, None)
        return FakeResp()

    monkeypatch.setattr(mod.urllib.request, "urlopen", fake_urlopen)
    monkeypatch.setattr(mod.time, "sleep", lambda s: None)
    out = mod.call_model("http://x/v1", "m", "k", [{"role": "user", "content": "hi"}])
    assert calls["n"] == 2
    assert "Hallo" in out


def test_call_model_does_not_retry_a_400(mod, monkeypatch):
    calls = {"n": 0}

    def fake_urlopen(req, timeout=0):
        calls["n"] += 1
        raise urllib.error.HTTPError(req.full_url, 400, "Bad Request", {}, None)

    monkeypatch.setattr(mod.urllib.request, "urlopen", fake_urlopen)
    monkeypatch.setattr(mod.time, "sleep", lambda s: None)
    with pytest.raises(urllib.error.HTTPError):
        mod.call_model("http://x/v1", "m", "k", [{"role": "user", "content": "hi"}])
    assert calls["n"] == 1


def test_delivery_drops_bad_cache_entries_instead_of_the_whole_locale(tmp_path):
    """13 transliterated words must not block 2 500 correct ones.

    Measured 2026-11-17: the `ps` cache held 2 521 Pashto values plus 13 that
    spelled "agent" with Cyrillic letters. The delivery gate rejected the whole
    catalog, so the locale stayed at 41.2% while burning translation calls.
    """
    import json

    sys.path.insert(0, str(REPO / "scripts"))
    spec = importlib.util.spec_from_file_location(
        "i18n_deliver_locales", REPO / "scripts" / "i18n_deliver_locales.py")
    deliver_mod = importlib.util.module_from_spec(spec)
    sys.modules["i18n_deliver_locales"] = deliver_mod
    assert spec.loader is not None
    spec.loader.exec_module(deliver_mod)

    deliver_mod.TMP = tmp_path
    cache = tmp_path / "i18n_ps_translations.json"
    cache.write_text(json.dumps({
        "a": "تنظیمات",                                    # good Pashto
        "b": "ستاسو حساب په агенټونو کشف کړئ،",            # Cyrillic contamination
        "c": "بندول",                                       # good Pashto
    }, ensure_ascii=False), encoding="utf-8")

    dropped = deliver_mod.drop_foreign_values("ps")
    assert dropped == 1
    kept = json.loads(cache.read_text(encoding="utf-8"))
    assert set(kept) == {"a", "c"}
    assert all("аген" not in v for v in kept.values())


# --- placeholder masking must not leak digits -------------------------------
#
# Measured 2026-12-05 (issue #586): one `i18n_close_gaps.py --max-rounds 3` run
# doubled a word in 443 strings across 34 catalogs. `mask_placeholders` encoded
# `${count}` as MASK+"0"+MASK and the plural ternary as MASK+"1"+MASK; the
# sentinels are invisible, so the model saw "0 1" -- precisely the ternary's
# decision point -- and "explained" it by emitting "0 Werkzeug1", which unmask
# faithfully restored as a doubled word. Letters cannot be read that way.


def test_mask_markers_carry_no_digits(mod):
    """The masked payload a model sees must contain no ASCII digit at all."""
    text = "${count} ${count === 1 ? 'Werkzeug' : 'Werkzeuge'} verfügbar"
    masked, found = mod.mask_placeholders(text)
    assert found == ["${count}", "${count === 1 ? 'Werkzeug' : 'Werkzeuge'}"]
    assert [ch for ch in masked if ch.isdigit()] == [], masked
    assert masked.replace(mod.MASK, "") == "A B verfügbar"


def test_plural_ternary_round_trips_through_mask(mod):
    """A plural ternary that comes back untouched must survive unmask untouched."""
    text = "${count} ${count === 1 ? 'Werkzeug' : 'Werkzeuge'} verfügbar"
    masked, found = mod.mask_placeholders(text)
    assert mod.unmask_placeholders(masked, found) == text


def test_mask_indices_stay_unique_past_the_alphabet(mod):
    """Bijective base-26 keeps every index distinct, so 30 placeholders round-trip."""
    tokens = [mod.mask_token(i) for i in range(30)]
    assert len(set(tokens)) == 30
    assert tokens[0] == mod.MASK + "A" + mod.MASK
    assert tokens[25] == mod.MASK + "Z" + mod.MASK
    assert tokens[26] == mod.MASK + "AA" + mod.MASK
    found = [f"${{p{i}}}" for i in range(30)]
    text = " ".join(found)
    masked, seen = mod.mask_placeholders(text)
    assert mod.unmask_placeholders(masked, seen) == text


def test_an_invented_or_mangled_marker_is_dropped(mod):
    """A token the model invents must not survive into a catalog string."""
    assert mod.unmask_placeholders(f"{mod.MASK}Z{mod.MASK}fertig", []) == "fertig"


def test_cli_locale_masker_uses_the_same_letter_scheme():
    """The second masker under scripts/ carried the same defect class."""
    sys.path.insert(0, str(REPO / "scripts"))
    spec = importlib.util.spec_from_file_location(
        "i18n_fill_cli_locales", REPO / "scripts" / "i18n_fill_cli_locales.py")
    fill_mod = importlib.util.module_from_spec(spec)
    sys.modules["i18n_fill_cli_locales"] = fill_mod
    assert spec.loader is not None
    spec.loader.exec_module(fill_mod)

    text = "{count} von {total} Dateien"
    masked, found = fill_mod.mask(text)
    assert not any(ch.isdigit() for ch in masked), masked
    assert fill_mod.unmask(masked, found) == text
    assert fill_mod.mask_token(1) == fill_mod.MASK + "B" + fill_mod.MASK
