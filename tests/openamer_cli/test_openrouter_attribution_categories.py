"""Contract test: OpenRouter attribution headers must be *usable*.

OpenRouter silently drops unrecognised category names — no error, no warning —
so a typo or a group name (``coding``, ``productivity``) results in an app that
accumulates attributed tokens but never appears in any marketplace category.
That is exactly what happened to us: 7.7B attributed tokens and zero listing
until the categories were corrected.

This test asserts the invariant "every category we advertise is one OpenRouter
recognises", not a frozen literal — adding a legitimate new category keeps the
test green; introducing an invented one fails it.
"""

from __future__ import annotations

import re
from pathlib import Path

from openamer_cli.openrouter_attribution import (
    MAX_CATEGORIES_PER_APP,
    MAX_CATEGORIES_PER_REQUEST,
    OPENROUTER_APP_CATEGORIES,
    OPENROUTER_APP_CATEGORY_ROTATION,
    OPENROUTER_APP_URL,
    get_openrouter_attribution_headers,
    pick_openrouter_app_categories,
    reset_openrouter_category_rotation,
)

_AUX_CLIENT_SOURCE = Path(__file__).resolve().parents[2] / "agent" / "auxiliary_client.py"


def _aux_client_category_expression() -> str | None:
    """Read what the auxiliary client binds ``X-OpenRouter-Categories`` to.

    Scraped rather than imported on purpose: ``agent.auxiliary_client`` pulls in
    ``openamer_cli.config`` → ``yaml`` at import time. The canonical
    per-file-isolated runner (``scripts/run_tests.sh``) uses a scrubbed
    environment where that chain is not guaranteed, so importing it here turns a
    contract check into a collection error.
    """
    try:
        source = _AUX_CLIENT_SOURCE.read_text(encoding="utf-8")
    except OSError:  # pragma: no cover - source always present in a checkout
        return None
    match = re.search(
        r'"X-OpenRouter-Categories"\s*:\s*([^,\n}]+)', source
    )
    return match.group(1).strip() if match else None

# Recognised categories, per https://openrouter.ai/docs/app-attribution —
# "Category groups" (Coding / Creative / Productivity / Entertainment hold the
# *group* names; the list below holds the actual accepted category names).
RECOGNISED_CATEGORIES = frozenset(
    {
        # Coding
        "cli-agent",
        "ide-extension",
        "cloud-agent",
        "programming-app",
        "native-app-builder",
        # Creative
        "creative-writing",
        "video-gen",
        "image-gen",
        "audio-gen",
        # Productivity
        "writing-assistant",
        "general-chat",
        "personal-agent",
        "legal",
        # Entertainment
        "roleplay",
        "game",
    }
)

# Group names that are NOT categories. Sending them is a silent no-op.
GROUP_NAMES_NOT_CATEGORIES = frozenset(
    {"coding", "creative", "productivity", "entertainment"}
)


def _categories(raw: str) -> list[str]:
    return [c.strip() for c in raw.split(",") if c.strip()]


def test_module_categories_are_all_recognised() -> None:
    cats = _categories(OPENROUTER_APP_CATEGORIES)
    assert cats, "at least one category is required to appear in a listing"
    unknown = [c for c in cats if c not in RECOGNISED_CATEGORIES]
    assert not unknown, (
        f"OpenRouter drops these silently: {unknown}. "
        f"Recognised names: {sorted(RECOGNISED_CATEGORIES)}"
    )


def test_module_categories_are_lowercase_hyphenated() -> None:
    for cat in _categories(OPENROUTER_APP_CATEGORIES):
        assert cat == cat.lower(), f"{cat!r} must be lowercase"
        assert " " not in cat, f"{cat!r} must be hyphen-separated, not spaced"
        assert len(cat) <= 30, f"{cat!r} exceeds OpenRouter's 30-char limit"


def test_no_group_name_sent_as_category() -> None:
    cats = set(_categories(OPENROUTER_APP_CATEGORIES))
    overlap = cats & GROUP_NAMES_NOT_CATEGORIES
    assert not overlap, (
        f"{overlap} are group names, not categories — OpenRouter discards them"
    )


def test_cli_agent_listed() -> None:
    """cli-agent is our primary ranking; losing it hides us from the category."""
    assert "cli-agent" in _categories(OPENROUTER_APP_CATEGORIES)


def test_headers_carry_referer_and_title() -> None:
    headers = get_openrouter_attribution_headers()
    # HTTP-Referer is the *required* identifier and is what creates the app page.
    assert headers["HTTP-Referer"] == OPENROUTER_APP_URL
    assert OPENROUTER_APP_URL.startswith("https://")
    assert headers["X-OpenRouter-Title"]
    assert headers["X-OpenRouter-Categories"] == OPENROUTER_APP_CATEGORIES


def test_auxiliary_client_agrees_with_module() -> None:
    """Both call paths must advertise the same, valid category set.

    They are wired by different mechanisms (SDK default_headers vs. the auxiliary
    client's own dict), so they drift independently — and they did: the auxiliary
    dict hardcoded four categories while the module documents that OpenRouter keeps
    only two per request and drops the remainder silently, so two of them never
    landed. The auxiliary client now derives the header from the shared constant;
    this asserts the binding (it may not restate a literal) and that the shared
    value is one OpenRouter actually recognises.
    """
    expr = _aux_client_category_expression()
    assert expr, "agent/auxiliary_client.py must declare X-OpenRouter-Categories"
    assert expr == "OPENROUTER_APP_CATEGORIES", (
        "the auxiliary client must derive the header from OPENROUTER_APP_CATEGORIES "
        f"rather than restate it (found {expr!r})"
    )
    aux = _categories(OPENROUTER_APP_CATEGORIES)
    unknown = [c for c in aux if c not in RECOGNISED_CATEGORIES]
    assert not unknown, f"module advertises unrecognised categories: {unknown}"


# ---------------------------------------------------------------------------
# Category rotation
#
# OpenRouter keeps at most MAX_CATEGORIES_PER_REQUEST pair-sized sets per request
# and MERGES them across requests (up to MAX_CATEGORIES_PER_APP per app). A
# fixed pair therefore hides every other category we belong to forever; the
# rotation is what registers them.
# ---------------------------------------------------------------------------

def test_rotation_pairs_respect_the_request_limit() -> None:
    for pair in OPENROUTER_APP_CATEGORY_ROTATION:
        assert len(pair) <= MAX_CATEGORIES_PER_REQUEST, (
            f"{pair} carries {len(pair)} categories; OpenRouter accepts "
            f"{MAX_CATEGORIES_PER_REQUEST} per request and drops the rest "
            "without an error"
        )


def test_rotation_categories_are_all_recognised() -> None:
    for pair in OPENROUTER_APP_CATEGORY_ROTATION:
        for cat in pair:
            assert cat in RECOGNISED_CATEGORIES, (
                f"{cat!r} is not a recognised OpenRouter category — it would be "
                "dropped silently"
            )
            assert cat not in GROUP_NAMES_NOT_CATEGORIES, (
                f"{cat!r} is a group name, not a category"
            )


def test_rotation_stays_within_the_documented_app_limit() -> None:
    union = {cat for pair in OPENROUTER_APP_CATEGORY_ROTATION for cat in pair}
    assert len(union) <= MAX_CATEGORIES_PER_APP, (
        f"{len(union)} categories exceed OpenRouter's per-app ceiling of "
        f"{MAX_CATEGORIES_PER_APP}"
    )


def test_rotation_union_covers_the_listings_we_claim() -> None:
    """IDE Extensions (#9) and Personal Agents (#28) must stay registered."""
    union = {cat for pair in OPENROUTER_APP_CATEGORY_ROTATION for cat in pair}
    assert {"cli-agent", "ide-extension", "personal-agent"} <= union


def test_primary_pair_is_the_first_rotation_step() -> None:
    """``OPENROUTER_APP_CATEGORIES`` is documented as the primary pair."""
    first = ",".join(OPENROUTER_APP_CATEGORY_ROTATION[0])
    assert OPENROUTER_APP_CATEGORIES == first


def test_pick_returns_a_request_sized_pair_and_advances() -> None:
    reset_openrouter_category_rotation()
    seen = [pick_openrouter_app_categories() for _ in range(len(OPENROUTER_APP_CATEGORY_ROTATION))]
    pairs = {",".join(pair) for pair in OPENROUTER_APP_CATEGORY_ROTATION}
    assert all(value in pairs for value in seen), seen
    assert len(set(seen)) == len(OPENROUTER_APP_CATEGORY_ROTATION), (
        f"the rotation must visit every pair before repeating, got {seen}"
    )
    for value in seen:
        assert len(_categories(value)) <= MAX_CATEGORIES_PER_REQUEST


def test_rotate_false_is_deterministic() -> None:
    """Callers that need reproducibility get the primary pair, not a rotating one."""
    for _ in range(3):
        headers = get_openrouter_attribution_headers()
        assert headers["X-OpenRouter-Categories"] == OPENROUTER_APP_CATEGORIES


def test_both_title_spellings_are_sent() -> None:
    """``X-OpenRouter-Title`` is the documented name, ``X-Title`` the alias.

    Call sites disagree about which one they read, and a title without
    ``HTTP-Referer`` attributes nothing — so the whole set travels together.
    """
    headers = get_openrouter_attribution_headers(rotate=True)
    assert headers["X-OpenRouter-Title"] == headers["X-Title"]
    assert headers["HTTP-Referer"] == OPENROUTER_APP_URL
