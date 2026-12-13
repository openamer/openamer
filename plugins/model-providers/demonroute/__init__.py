"""DemonRoute provider profile."""

from providers import register_provider
from providers.base import ProviderProfile

demonroute = ProviderProfile(
    name="demonroute",
    aliases=("demon-route",),
    display_name="DemonRoute",
    description="DemonRoute — anonymous OpenAI-compatible API for uncensored open-weight models",
    signup_url="https://demonroute.com/",
    env_vars=("DEMONROUTE_API_KEY", "DEMONROUTE_BASE_URL"),
    base_url="https://api.demonroute.com/v1",
    auth_type="api_key",
    default_aux_model="deepseek-v4.1-flash-abliterated-fast",
    # DemonRoute's abliterated FP8 builds list a 128K maximum output
    # (see the DeepSeek V4.1 Flash model detail pages on demonroute.com).
    default_max_tokens=128000,
    # Curated fallback list shown when the live /models fetch fails. The
    # first entry is the default model. Every model here is a 1M-context
    # frontier model verified on demonroute.com model detail pages
    # (2026-12-12) — no sub-64K model may appear in this list, because
    # the agent rejects models below 64,000 tokens of context at startup.
    fallback_models=(
        "deepseek-v4.1-flash-abliterated-fast",
        "qwen4-35b-a3b-abliterated",
        "glm-5.3-flash-abliterated",
        "kimi-k3.1-pro-uncensored",
        "qwen3.8-max-uncensored",
        "deepseek-v4-pro-uncensored",
    ),
)

register_provider(demonroute)
