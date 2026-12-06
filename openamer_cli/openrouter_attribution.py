"""OpenRouter app attribution — how OpenAmer lands in the OpenRouter rankings.

Every request OpenAmer sends to OpenRouter carries the headers the vendor
documents (https://openrouter.ai/docs/app-attribution):

``HTTP-Referer`` (required)
    The app's URL. It is the *primary identifier*: without it no app page is
    created and the usage never appears in any ranking. ``X-OpenRouter-Title``
    alone does nothing — a call site that sends only the title burns tokens
    attributed to nobody.
``X-OpenRouter-Title``
    The display name in the rankings (``X-Title`` is the legacy alias).
``X-OpenRouter-Categories``
    Marketplace categories. OpenRouter accepts at most
    ``MAX_CATEGORIES_PER_REQUEST`` (=2) per request and drops the excess
    *without an error*, so a four-value header reads as correct in review while
    half of it never lands. Categories merge across requests up to
    ``MAX_CATEGORIES_PER_APP`` (=10) — covering more than two categories is a
    second request, not a longer string (``pick_openrouter_app_categories``).

Bugs this module exists to prevent, all of them silent:
  * ``"coding,productivity"`` — both are *group* names, not categories, so
    OpenRouter discarded both and the app never appeared in a listing despite
    billions of attributed tokens.
  * ``"cli-agent,ide-extension,personal-agent,cloud-agent"`` — four values in
    one request; the last two were dropped.
  * A call site that sends ``X-OpenRouter-Title`` without ``HTTP-Referer``
    (``scripts/a2a_worker.py`` did) attributes nothing at all, and one that
    sends a referer for a URL that is not our identity (``scripts/benchmark.py``
    sent ``https://openamer.github.io``) attributes to a different app.
"""

from __future__ import annotations

import itertools
import threading
from typing import Any

# OpenRouter app identity.
OPENROUTER_APP_URL = "https://github.com/openamer/openamer"
OPENROUTER_APP_TITLE = "OpenAmer Agent"

# Documented vendor limits. Exceeding them fails silently, so they are named.
MAX_CATEGORIES_PER_REQUEST = 2
MAX_CATEGORIES_PER_APP = 10

# Categories OpenAmer legitimately belongs to, grouped into request-sized pairs.
#
# OpenRouter merges the categories of every request into one set per app (up to
# MAX_CATEGORIES_PER_APP), so rotating the pair per request is how more than two
# categories get registered. Every name must come from the vendor's accepted
# list — an invented name, or a *group* name, is dropped without an error:
#   cli-agent          Coding        > CLI Agents        (primary ranking)
#   ide-extension      Coding        > IDE Extensions    (VS Code / JetBrains)
#   cloud-agent        Coding        > Cloud Agents      (remote / A2A workers)
#   programming-app    Coding        > Programming Apps
#   native-app-builder Coding        > App Builders
#   personal-agent     Productivity  > Personal Agents   (our positioning)
#   general-chat       Productivity  > General Chat      (the chat surface)
#   writing-assistant  Productivity  > Writing Assistants
OPENROUTER_APP_CATEGORY_ROTATION: tuple[tuple[str, str], ...] = (
    ("cli-agent", "ide-extension"),
    ("personal-agent", "general-chat"),
    ("cloud-agent", "programming-app"),
    ("writing-assistant", "native-app-builder"),
)

# The primary pair. A literal on purpose: contract tests and the auxiliary
# client read it as the documented base value. The rotation starts with the same
# pair, so "primary" and "first request" cannot disagree.
OPENROUTER_APP_CATEGORIES = "cli-agent,ide-extension"

_rotation_lock = threading.Lock()
_rotation_cycle = itertools.cycle(OPENROUTER_APP_CATEGORY_ROTATION)


def pick_openrouter_app_categories() -> str:
    """Return the category pair for the next request.

    Rotates through ``OPENROUTER_APP_CATEGORY_ROTATION`` so successive requests
    register different pairs; OpenRouter merges them into the app's category set
    (up to ``MAX_CATEGORIES_PER_APP``). Never returns more than
    ``MAX_CATEGORIES_PER_REQUEST`` values.
    """
    with _rotation_lock:
        pair = next(_rotation_cycle)
    return ",".join(pair)


def reset_openrouter_category_rotation() -> None:
    """Restart the rotation at the primary pair."""
    global _rotation_cycle
    with _rotation_lock:
        _rotation_cycle = itertools.cycle(OPENROUTER_APP_CATEGORY_ROTATION)


def get_openrouter_attribution_headers(rotate: bool = False) -> dict[str, str]:
    """Return the HTTP headers for OpenRouter app attribution.

    ``rotate=False`` (default) is deterministic and returns the primary pair —
    the right choice for anything that must be reproducible. ``rotate=True``
    advances the category rotation and is what live call paths use, so the app
    accumulates more than two categories over its lifetime.
    """
    categories = (
        pick_openrouter_app_categories() if rotate else OPENROUTER_APP_CATEGORIES
    )
    return {
        "HTTP-Referer": OPENROUTER_APP_URL,
        "X-OpenRouter-Title": OPENROUTER_APP_TITLE,
        # Legacy alias: some SDK versions only read X-Title.
        "X-Title": OPENROUTER_APP_TITLE,
        "X-OpenRouter-Categories": categories,
    }


def __getattr__(name: str) -> Any:  # pragma: no cover - defensive
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
