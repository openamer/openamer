"""Thin image-generation layer for pet sprites.

Wraps the active :class:`~agent.image_gen_provider.ImageGenProvider` with the
two things sprite generation needs that the agent-facing ``image_generate`` tool
doesn't expose: **N variants** (loop) and **reference-image grounding** (so each
animation row stays the same character as the chosen base).

Reference grounding only works on providers that support it — currently OpenAI
``gpt-image-2`` (image edits) and Krea (style references). We resolve to one of
those and surface a clear, actionable error otherwise rather than silently
producing an ungrounded, drifting pet.

A backend that answers 429 / 5xx / timeout does not end the run: :func:`generate`
benches it for a short cooldown and retries the *same* call on the next healthy
reference-capable backend. One busy vendor can stall a draft, not the pet.
"""

from __future__ import annotations

import logging
import os
import re
import threading
import time
from dataclasses import dataclass
from pathlib import Path

logger = logging.getLogger(__name__)

# Providers that can ground generation on a reference image, in preference order
# (OpenAmer Portal → OpenAI → OpenRouter → …). OpenRouter/OpenAmer run a quality-first
# model chain and may fall back depending on account access and endpoint behavior,
# so fidelity can vary by configured backend + model availability.
_REF_CAPABLE = ("openamer", "openai", "openai-codex", "openrouter", "krea")

# Friendly display label per reference-capable provider, surfaced in the desktop
# pet-gen picker.
_PROVIDER_LABELS: dict[str, str] = {
    "openamer": "OpenAmer Portal",
    "openrouter": "OpenRouter",
    "openai": "OpenAI",
    "openai-codex": "OpenAI (Codex)",
    "krea": "Krea",
}

# ── transient-failure bench ───────────────────────────────────────────────
# A hatch fans out up to 4 drafts and then ~8 row passes, all against whichever
# backend ``resolve_provider`` picked. Without memory of "this one just said 429"
# every single call pays for the same rejection before the failover kicks in. So
# a provider that answers transiently is benched for a short window: resolution
# and the failover chain both step around it until it expires.
_COOLDOWN_S = 90.0
_cooldown: dict[str, float] = {}
_cooldown_lock = threading.Lock()

# Substrings that mean "the backend is busy, not that the request is wrong". A
# moderation refusal or a bad-parameter error must NOT fail over — another vendor
# would refuse the same prompt, and we'd hide the real cause.
_TRANSIENT_MARKERS = (
    "rate limit",
    "rate-limit",
    "ratelimit",
    "429",
    "too many requests",
    "overloaded",
    "capacity",
    "temporarily unavailable",
    "internal server error",
    "502",
    "503",
    "504",
    "server error",
    "timed out",
    "timeout",
    "connection reset",
    "connection aborted",
    "connection error",
    "remote end closed",
)


def _cooling_down(name: str) -> bool:
    """True while *name* is benched after a transient failure."""
    with _cooldown_lock:
        return _cooldown.get(name, 0.0) > time.monotonic()


def _bench(name: str, seconds: float = _COOLDOWN_S) -> None:
    """Take *name* out of rotation for *seconds*."""
    with _cooldown_lock:
        _cooldown[name] = time.monotonic() + max(0.0, seconds)


def reset_cooldowns() -> None:
    """Clear the bench. Test/QA hook — also useful after the user re-keys a
    provider and wants it considered again without restarting the app."""
    with _cooldown_lock:
        _cooldown.clear()


def _is_transient(error: str) -> bool:
    """True when *error* reads as a busy/unreachable backend, not a bad request."""
    lowered = (error or "").lower()
    return any(marker in lowered for marker in _TRANSIENT_MARKERS)


def _allow_metered_fallback() -> bool:
    """Whether the failover chain is allowed to spend money. Default: never."""
    try:
        from openamer_cli.config import load_config_readonly

        cfg = load_config_readonly()
        block = cfg.get("pet_image") if isinstance(cfg, dict) else None
        return bool(block.get("allow_metered_fallback")) if isinstance(block, dict) else False
    except Exception as exc:  # noqa: BLE001 - a config hiccup must not cost money
        logger.debug("pet image: could not read pet_image.allow_metered_fallback: %s", exc)
        return False


def _retry_after_seconds(error: str) -> float | None:
    """Honor a provider's ``Retry-After`` hint when the message carries one."""
    match = re.search(r"retry[-_ ]?after[^0-9]{0,3}(\d+(?:\.\d+)?)", (error or "").lower())
    if not match:
        return None
    try:
        return min(float(match.group(1)), _RETRY_AFTER_CAP)
    except ValueError:
        return None



# ── money guard ────────────────────────────────────────────────────────────
# Pay-per-call vendors: a failed-over frame there costs real cents. They stay
# out of the automatic chain unless the operator opts in explicitly, so a 429
# can never turn into a bill behind the user's back. An explicit ``prefer=``
# pick still reaches them — that is a decision the human made.
_METERED_PROVIDERS = frozenset(
    {"openamer", "openai", "openrouter", "fal", "krea", "xai", "deepinfra"}
)

# Zero-cost retries on the backend we already hold. A 429 is usually a
# per-minute window, so waiting beats dying; bounded to ~14 s total so the
# call stays inside the client's RPC budget.
_RETRY_DELAYS = (2.0, 4.0, 8.0)
_RETRY_AFTER_CAP = 20.0



def _forced_provider_from_env() -> str | None:
    """Optional QA override to force a pet-gen backend.

    `OPENAMER_PET_IMAGE_PROVIDER=<name>` (e.g. `openrouter`) bypasses the normal
    active/default provider resolution for pet generation only. Unknown values are
    ignored so existing users are unaffected.
    """
    forced = os.environ.get("OPENAMER_PET_IMAGE_PROVIDER", "").strip().lower()
    return forced if forced in _REF_CAPABLE else None


class GenerationError(RuntimeError):
    """Raised on any image-generation failure (no provider, API error, IO)."""


@dataclass(frozen=True)
class SpriteProvider:
    """Resolved provider plus whether it can take reference images."""

    name: str
    provider: object
    supports_references: bool


def _discover() -> None:
    try:
        from openamer_cli.plugins import _ensure_plugins_discovered

        _ensure_plugins_discovered()
    except Exception as exc:  # noqa: BLE001 - discovery is best-effort
        logger.debug("image-gen plugin discovery failed: %s", exc)


def resolve_provider(*, require_references: bool = True, prefer: str | None = None) -> SpriteProvider:
    """Pick the image provider to use for sprite work.

    Preference: an explicit *prefer* choice (the desktop pet-gen picker) when it's
    reference-capable and configured, then the configured/active provider when
    it's reference-capable, else the first available reference-capable provider.
    With *require_references* off we fall back to any available provider (used for
    prompt-only base drafts).
    """
    _discover()
    from agent.image_gen_registry import get_active_provider, get_provider

    # QA override: force one provider for pet-gen iteration regardless of the
    # globally active image_gen backend.
    forced = _forced_provider_from_env()
    if forced:
        chosen = get_provider(forced)
        if chosen is not None and chosen.is_available():
            return SpriteProvider(name=forced, provider=chosen, supports_references=True)

    # An explicit user pick wins when it's reference-capable and has credentials;
    # otherwise we ignore it and fall through to the normal resolution.
    if prefer:
        chosen = get_provider(prefer)
        if prefer in _REF_CAPABLE and chosen is not None and chosen.is_available():
            return SpriteProvider(name=prefer, provider=chosen, supports_references=True)

    # Configured / active provider first.
    active = None
    try:
        active = get_active_provider()
    except Exception:  # noqa: BLE001
        active = None
    if active is not None:
        name = getattr(active, "name", "")
        if name in _REF_CAPABLE and active.is_available() and not _cooling_down(name):
            return SpriteProvider(name=name, provider=active, supports_references=True)

    # Any available reference-capable provider.
    for name in _REF_CAPABLE:
        if _cooling_down(name):
            continue
        provider = get_provider(name)
        if provider is not None and provider.is_available():
            return SpriteProvider(name=name, provider=provider, supports_references=True)

    # Everything ref-capable is momentarily benched. A rate-limited backend is
    # still a *configured* backend, so retry it rather than reporting a setup gap
    # the user cannot act on.
    for name in _REF_CAPABLE:
        provider = get_provider(name)
        if provider is not None and provider.is_available():
            return SpriteProvider(name=name, provider=provider, supports_references=True)

    if not require_references and active is not None and active.is_available():
        return SpriteProvider(
            name=getattr(active, "name", "unknown"), provider=active, supports_references=False
        )

    raise GenerationError(
        "Pet generation needs an image backend that supports reference images. "
        "Open `openamer tools` → Image Generation and configure OpenAmer Portal, "
        "OpenRouter, or OpenAI (gpt-image-2) with an API key."
    )


def list_sprite_providers() -> list[dict]:
    """The reference-capable providers available to pick for pet generation.

    Returns ``[{name, label, default}]`` for every ref-capable provider the user
    actually has credentials for, in preference order, marking the one
    :func:`resolve_provider` would choose with no explicit preference. Empty when
    none is configured (the picker hides itself). Best-effort: discovery hiccups
    yield an empty list.
    """
    _discover()
    from agent.image_gen_registry import get_provider

    try:
        default_name = resolve_provider(require_references=True).name
    except GenerationError:
        default_name = ""

    out: list[dict] = []
    for name in _REF_CAPABLE:
        provider = get_provider(name)
        if provider is None or not provider.is_available():
            continue
        out.append(
            {
                "name": name,
                "label": _PROVIDER_LABELS.get(name, name),
                "default": name == default_name,
            }
        )
    return out


def _failover_candidates(sprite: SpriteProvider) -> list[SpriteProvider]:
    """Healthy reference-capable backends that can stand in for *sprite*.

    Every sprite row is grounded on the chosen base, so only providers from
    :data:`_REF_CAPABLE` are eligible — a prompt-only backend would produce a
    drifting second character rather than a stand-in. Providers inside their
    cooldown window are skipped: they already told us to back off.
    """
    from agent.image_gen_registry import get_provider

    allow_metered = _allow_metered_fallback()
    out: list[SpriteProvider] = []
    for name in _REF_CAPABLE:
        if name == sprite.name or _cooling_down(name):
            continue
        if name in _METERED_PROVIDERS and not allow_metered:
            continue
        provider = get_provider(name)
        if provider is None or not provider.is_available():
            continue
        out.append(SpriteProvider(name=name, provider=provider, supports_references=True))
    return out


def _save_local(image_ref: str, *, prefix: str) -> Path:
    """Return a local path for *image_ref*, downloading it if it's a URL."""
    if image_ref.startswith(("http://", "https://")):
        from agent.image_gen_provider import save_url_image

        return Path(save_url_image(image_ref, prefix=prefix))
    return Path(image_ref)


def _rejected_background(error: str) -> bool:
    """True when a provider error is specifically about the ``background`` param.

    Transparent backgrounds are a per-model capability (e.g. some gpt-image tiers
    reject ``background=transparent`` outright). We detect that one rejection so
    we can retry without the flag rather than failing the whole pet — our chroma
    key pass makes the result transparent regardless.
    """
    lowered = (error or "").lower()
    return "background" in lowered and ("not supported" in lowered or "transparent" in lowered)


def generate(
    prompt: str,
    *,
    n: int = 1,
    reference_images: list[Path] | None = None,
    provider: SpriteProvider | None = None,
    prefix: str = "pet_gen",
    aspect_ratio: str = "square",
) -> list[Path]:
    """Generate *n* sprite images and return their local paths.

    *reference_images* grounds the output on a base image (required for rows).
    *aspect_ratio* picks the canvas: ``"square"`` for single-character base
    drafts, ``"landscape"`` for multi-frame row strips (the wider 1536px canvas
    gives every frame real horizontal room so winged poses don't have to be
    shrunk to avoid touching their neighbors).
    We *ask* for a transparent background, but fall back to an opaque generation
    (cleaned up downstream by the chroma-key pass) on models that reject the
    flag. Raises :class:`GenerationError` if nothing usable comes back.
    """
    sprite = provider or resolve_provider(require_references=bool(reference_images))
    if reference_images and not sprite.supports_references:
        raise GenerationError(
            f"image backend '{sprite.name}' cannot use reference images; "
            "configure OpenAI gpt-image-2 or Krea for pet generation"
        )

    refs = [str(p) for p in (reference_images or [])]

    # One busy backend must not sink the call. Keep the resolved provider first,
    # then every other healthy reference-capable backend as a stand-in. If the
    # head is already benched (a previous call in this hatch hit its 429), the
    # healthy ones move ahead of it rather than paying for the rejection again.
    queue = [sprite, *_failover_candidates(sprite)]
    if _cooling_down(sprite.name):
        queue = [c for c in queue if not _cooling_down(c.name)] + [
            c for c in queue if _cooling_down(c.name)
        ]
    active: list[SpriteProvider] = [queue[0]]

    def _run(extra: dict) -> tuple[Path | None, str]:
        kwargs: dict = {"aspect_ratio": aspect_ratio, **extra}
        if refs:
            # Providers disagree on the ref kwarg name: our OpenRouter/OpenAmer
            # backends read ``reference_images``, OpenAI's gpt-image-2 reads
            # ``reference_image_urls``. Send both; each ignores the other.
            kwargs["reference_images"] = refs
            kwargs["reference_image_urls"] = refs
        try:
            result = active[0].provider.generate(prompt, **kwargs)
        except Exception as exc:  # noqa: BLE001 - normalize provider crashes
            logger.debug("provider.generate crashed: %s", exc)
            return None, str(exc)
        if not isinstance(result, dict) or not result.get("success"):
            return None, (result or {}).get("error", "unknown error") if isinstance(result, dict) else "no result"
        image_ref = result.get("image")
        if not image_ref:
            return None, "provider returned no image"
        try:
            return _save_local(str(image_ref), prefix=prefix), ""
        except Exception as exc:  # noqa: BLE001
            return None, f"could not save generated image: {exc}"

    out: list[Path] = []
    last_error = ""
    allow_transparent = True
    exhausted = False
    retries = 0
    for _ in range(max(1, n)):
        if exhausted:
            break
        while True:
            path, err = _run({"background": "transparent"} if allow_transparent else {})
            # Model doesn't support the transparent flag → drop it for this and
            # every remaining variant (no point re-probing a capability we just
            # disproved).
            if path is None and allow_transparent and _rejected_background(err):
                allow_transparent = False
                path, err = _run({})
            # A bad request or a moderation refusal is NOT transient — another
            # vendor would refuse the same prompt, so surface the real cause.
            if path is not None or not _is_transient(err):
                break
            # Busy backend (429 / 5xx / timeout): bench it and retry this exact
            # call on the next one.
            benched = queue.pop(0)
            _bench(benched.name)
            if not queue:
                # Nothing to fail over to -- and we will not buy one. A 429 is
                # usually a per-minute window, so wait and retry the backend we
                # already hold: that costs nothing and heals itself.
                queue.append(benched)
                active[0] = benched
                delay = _retry_after_seconds(err)
                if delay is None and retries < len(_RETRY_DELAYS):
                    delay = _RETRY_DELAYS[retries]
                if delay is None:
                    exhausted = True
                    break
                retries += 1
                logger.info(
                    "pet image: %s busy (attempt %d/%d) -- waiting %.0fs",
                    benched.name,
                    retries,
                    len(_RETRY_DELAYS),
                    delay,
                )
                time.sleep(delay)
                continue
            active[0] = queue[0]
            logger.warning(
                "pet image: %s unavailable (%s) — retrying on %s",
                benched.name,
                (err or "no reason").splitlines()[0][:140],
                queue[0].name,
            )
        if path is not None:
            out.append(path)
        else:
            last_error = err

    if not out:
        raise GenerationError(last_error or "image generation produced no output")
    return out
