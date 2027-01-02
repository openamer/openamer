"""Unit tests for the AI API (aiapi.network) provider profile."""

from __future__ import annotations

from unittest.mock import patch

import pytest

BASE_URL = "https://api.aiapi.network/v1"


@pytest.fixture
def aiapi_profile():
    """Resolve the registered profile through the real discovery path."""
    import model_tools  # noqa: F401
    import providers

    profile = providers.get_provider_profile("aiapi-network")
    assert profile is not None, "aiapi-network provider profile must be registered"
    return profile


def test_identity(aiapi_profile):
    assert aiapi_profile.auth_type == "api_key"
    assert aiapi_profile.api_mode == "chat_completions"
    assert aiapi_profile.base_url == BASE_URL
    assert aiapi_profile.env_vars == (
        "AIAPI_NETWORK_API_KEY",
        "AIAPI_NETWORK_BASE_URL",
    )


def test_alias_resolves(aiapi_profile):
    import providers

    assert providers.get_provider_profile("aiapi") is aiapi_profile


def test_registry_keeps_key_and_base_url_apart(aiapi_profile):
    from openamer_cli.auth import PROVIDER_REGISTRY

    config = PROVIDER_REGISTRY["aiapi-network"]
    assert config.api_key_env_vars == ("AIAPI_NETWORK_API_KEY",)
    assert config.base_url_env_var == "AIAPI_NETWORK_BASE_URL"
    assert config.inference_base_url == BASE_URL


def test_default_and_static_list_follow_profile(aiapi_profile):
    from openamer_cli.models import _PROVIDER_MODELS, get_default_model_for_provider

    assert tuple(_PROVIDER_MODELS["aiapi-network"]) == aiapi_profile.fallback_models
    assert (
        get_default_model_for_provider("aiapi-network")
        == aiapi_profile.fallback_models[0]
    )


def test_context_length_comes_from_live_models_route(aiapi_profile):
    from agent import model_metadata

    live = {"glm-5.3-flash": {"context_length": 1_048_576}}
    with (
        patch.object(model_metadata, "get_cached_context_length", return_value=None),
        patch.object(
            model_metadata, "fetch_endpoint_model_metadata", return_value=live
        ),
    ):
        length = model_metadata.get_model_context_length(
            "glm-5.3-flash", base_url=BASE_URL, provider="aiapi-network"
        )
    assert length == 1_048_576
