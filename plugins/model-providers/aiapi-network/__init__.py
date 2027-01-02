"""AI API (aiapi.network) provider profile."""

from providers import register_provider
from providers.base import ProviderProfile

aiapi_network = ProviderProfile(
    name="aiapi-network",
    aliases=("aiapi",),
    display_name="AI API (aiapi.network)",
    description="AI API (aiapi.network) — models from several labs, OpenAI-compatible, prepaid",
    signup_url="https://aiapi.network/keys",
    env_vars=("AIAPI_NETWORK_API_KEY", "AIAPI_NETWORK_BASE_URL"),
    base_url="https://api.aiapi.network/v1",
    auth_type="api_key",
    default_aux_model="glm-5.3-flash",
    # The endpoint reserves the cost of the longest possible answer before a
    # request starts, so an explicit cap keeps small balances usable.
    default_max_tokens=32768,
    # Leads the /model picker; ids from the live /models route follow it.
    # The first entry is the default model.
    fallback_models=(
        "glm-5.3-flash",
        "glm-5.4",
        "gpt-6.1-terra",
    ),
)

register_provider(aiapi_network)
