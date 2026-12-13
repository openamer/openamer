"""Unit tests for the DemonRoute provider profile.

Pins the profile's contract without going live: identity, alias
registration, and the context floor the agent enforces at startup.

The agent rejects models below 64,000 tokens of context at startup, so
the invariant that matters here is relational, not a frozen model list:
the default model — and every curated fallback model — must resolve to
at least ``MINIMUM_CONTEXT_LENGTH`` through the real context resolver.
A sub-64K default would be a worse first impression than no listing.
"""

from __future__ import annotations

import pytest

BASE_URL = "https://api.demonroute.com/v1"


@pytest.fixture
def demonroute_profile():
    """Resolve the registered DemonRoute profile through the real discovery path."""
    # Importing model_tools triggers plugin discovery, registering the profile.
    import model_tools  # noqa: F401
    import providers

    profile = providers.get_provider_profile("demonroute")
    assert profile is not None, "demonroute provider profile must be registered"
    return profile


def _context_length(model: str) -> int:
    """Resolve a model's context through the real (offline-safe) chain."""
    from agent.model_metadata import get_model_context_length

    return get_model_context_length(model, base_url=BASE_URL, provider="demonroute")


class TestDemonRouteIdentity:
    def test_core_fields(self, demonroute_profile):
        p = demonroute_profile
        assert p.name == "demonroute"
        assert p.auth_type == "api_key"
        assert p.api_mode == "chat_completions"
        assert p.base_url == BASE_URL
        assert "DEMONROUTE_API_KEY" in p.env_vars
        assert "DEMONROUTE_BASE_URL" in p.env_vars

    def test_display_metadata_present(self, demonroute_profile):
        # Prominence copy is surfaced in the picker; keep it non-empty rather
        # than pinning exact marketing wording (that's expected to change).
        assert demonroute_profile.display_name
        assert demonroute_profile.description
        assert demonroute_profile.signup_url.startswith("https://")


class TestDemonRouteAliases:
    def test_alias_resolves_via_registry(self, demonroute_profile):
        import providers

        resolved = providers.get_provider_profile("demon-route")
        assert resolved is not None
        assert resolved.name == "demonroute"

    def test_alias_declared_on_profile(self, demonroute_profile):
        assert "demon-route" in demonroute_profile.aliases


class TestDemonRouteModelDefaults:
    """Default and fallback models must clear the 64K startup minimum."""

    def test_default_is_first_fallback(self, demonroute_profile):
        from openamer_cli.models import get_default_model_for_provider

        assert demonroute_profile.fallback_models, "expected curated fallbacks"
        assert (
            get_default_model_for_provider("demonroute")
            == demonroute_profile.fallback_models[0]
        )

    def test_default_model_clears_startup_minimum(self, demonroute_profile):
        from agent.model_metadata import MINIMUM_CONTEXT_LENGTH

        default = demonroute_profile.fallback_models[0]
        assert _context_length(default) >= MINIMUM_CONTEXT_LENGTH

    def test_every_fallback_model_clears_startup_minimum(self, demonroute_profile):
        from agent.model_metadata import MINIMUM_CONTEXT_LENGTH

        for model in demonroute_profile.fallback_models:
            assert _context_length(model) >= MINIMUM_CONTEXT_LENGTH, model


class TestDemonRouteAuxModel:
    """Aux model is set on the profile so side tasks don't fall back badly."""

    def test_profile_advertises_aux_model(self, demonroute_profile):
        assert demonroute_profile.default_aux_model

    def test_consumer_api_returns_profile_aux_model(self, demonroute_profile):
        from agent.auxiliary_client import _get_aux_model_for_provider

        assert (
            _get_aux_model_for_provider("demonroute")
            == demonroute_profile.default_aux_model
        )

    def test_aux_model_clears_startup_minimum(self, demonroute_profile):
        from agent.model_metadata import MINIMUM_CONTEXT_LENGTH

        assert (
            _context_length(demonroute_profile.default_aux_model)
            >= MINIMUM_CONTEXT_LENGTH
        )
