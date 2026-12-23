"""Failover behaviour of the pet sprite image layer.

The screenshot bug: one 429 from the resolved backend surfaced straight into the
desktop as "The image provider is rate-limiting". These tests pin the contract
that a *transient* failure hands the same call to the next healthy backend, while
a bad request or a moderation refusal still surfaces unchanged.

No network, no registry, no PIL — the provider and the candidate list are faked.
"""

from __future__ import annotations

import pytest

from agent.pet.generate import imagegen
from agent.pet.generate.imagegen import GenerationError, SpriteProvider

RATE_LIMITED = {
    "success": False,
    "error": "429 Too Many Requests: rate limit exceeded, please retry later",
}
MODERATION = {"success": False, "error": "content policy violation: prompt rejected"}


class _FakeProvider:
    """Scripted stand-in for an :class:`~agent.image_gen_provider.ImageGenProvider`."""

    def __init__(self, name: str, results: list[dict]):
        self.name = name
        self._results = list(results)
        self.calls = 0

    def is_available(self) -> bool:
        return True

    def generate(self, prompt: str, **kwargs) -> dict:
        self.calls += 1
        if not self._results:
            return {"success": False, "error": "no scripted result left"}
        # A single scripted result repeats, so a retry sees the same failure.
        return self._results[0] if len(self._results) == 1 else self._results.pop(0)


@pytest.fixture(autouse=True)
def _clear_bench(monkeypatch):
    imagegen.reset_cooldowns()
    # Never sleep in tests; the retry test sets its own zero delay.
    monkeypatch.setattr(imagegen, "_RETRY_DELAYS", ())
    yield
    imagegen.reset_cooldowns()


def _sprite(provider: _FakeProvider) -> SpriteProvider:
    return SpriteProvider(name=provider.name, provider=provider, supports_references=True)


def _ok(tmp_path, name: str) -> dict:
    path = tmp_path / name
    path.write_bytes(b"\x89PNG\r\n\x1a\n")
    return {"success": True, "image": str(path)}


def test_rate_limited_backend_fails_over_and_still_produces_a_sprite(tmp_path, monkeypatch):
    primary = _FakeProvider("primary", [RATE_LIMITED])
    backup = _FakeProvider("backup", [_ok(tmp_path, "a.png")])
    monkeypatch.setattr(imagegen, "_failover_candidates", lambda sprite: [_sprite(backup)])

    out = imagegen.generate("a fox", n=1, provider=_sprite(primary))

    assert len(out) == 1
    assert primary.calls == 1  # tried, refused, benched
    assert backup.calls == 1  # produced the sprite
    assert imagegen._cooling_down("primary") is True


def test_bad_request_does_not_fail_over(tmp_path, monkeypatch):
    primary = _FakeProvider("primary", [MODERATION])
    backup = _FakeProvider("backup", [_ok(tmp_path, "a.png")])
    monkeypatch.setattr(imagegen, "_failover_candidates", lambda sprite: [_sprite(backup)])

    with pytest.raises(GenerationError) as excinfo:
        imagegen.generate("a fox", n=1, provider=_sprite(primary))

    assert "content policy" in str(excinfo.value)
    assert backup.calls == 0  # another vendor would refuse the same prompt
    assert imagegen._cooling_down("primary") is False


def test_benched_backend_is_not_retried_on_the_next_call(tmp_path, monkeypatch):
    """A hatch makes ~8 calls; each must not re-pay the 429 of the previous one."""
    primary = _FakeProvider("primary", [RATE_LIMITED])
    backup = _FakeProvider("backup", [_ok(tmp_path, "a.png"), _ok(tmp_path, "b.png")])
    monkeypatch.setattr(imagegen, "_failover_candidates", lambda sprite: [_sprite(backup)])
    sprite = _sprite(primary)

    imagegen.generate("a fox", n=1, provider=sprite)
    assert primary.calls == 1

    imagegen.generate("a fox", n=1, provider=sprite)

    assert primary.calls == 1  # still benched → went straight to the backup
    assert backup.calls == 2


def test_all_backends_busy_surfaces_the_last_real_error(monkeypatch):
    primary = _FakeProvider("primary", [RATE_LIMITED])
    backup = _FakeProvider("backup", [{"success": False, "error": "503 backend overloaded"}])
    monkeypatch.setattr(imagegen, "_failover_candidates", lambda sprite: [_sprite(backup)])

    with pytest.raises(GenerationError) as excinfo:
        imagegen.generate("a fox", n=1, provider=_sprite(primary))

    assert "503" in str(excinfo.value)
    assert imagegen._cooling_down("primary") is True
    assert imagegen._cooling_down("backup") is True


def test_busy_backend_is_retried_for_free_before_failing(tmp_path, monkeypatch):
    """No free alternative? Wait and retry the backend we hold -- never buy one."""
    primary = _FakeProvider("primary", [RATE_LIMITED, _ok(tmp_path, "a.png")])
    monkeypatch.setattr(imagegen, "_failover_candidates", lambda sprite: [])
    monkeypatch.setattr(imagegen, "_RETRY_DELAYS", (0.0,))

    out = imagegen.generate("a fox", n=1, provider=_sprite(primary))

    assert len(out) == 1
    assert primary.calls == 2


def test_metered_backend_is_never_an_automatic_failover_target(monkeypatch):
    """The money guard: a 429 must not silently turn into a paid call elsewhere."""
    from agent import image_gen_registry

    fake = _FakeProvider("openrouter", [])
    monkeypatch.setattr(image_gen_registry, "get_provider", lambda name: fake)
    sprite = SpriteProvider(name="openai-codex", provider=fake, supports_references=True)

    monkeypatch.setattr(imagegen, "_allow_metered_fallback", lambda: False)
    assert imagegen._failover_candidates(sprite) == []

    monkeypatch.setattr(imagegen, "_allow_metered_fallback", lambda: True)
    assert "openrouter" in [c.name for c in imagegen._failover_candidates(sprite)]


def test_retry_after_hint_is_honoured_and_capped():
    assert imagegen._retry_after_seconds("429 busy, Retry-After: 7") == 7.0
    assert imagegen._retry_after_seconds("retry_after=1000") == imagegen._RETRY_AFTER_CAP
    assert imagegen._retry_after_seconds("429 Too Many Requests") is None


@pytest.mark.parametrize(
    "message",
    [
        "429 Too Many Requests",
        "rate-limit reached",
        "upstream timed out after 60s",
        "503 Service Unavailable",
        "connection reset by peer",
    ],
)
def test_transient_markers(message):
    assert imagegen._is_transient(message) is True


@pytest.mark.parametrize(
    "message",
    [
        "content policy violation: prompt rejected",
        "background=transparent not supported",
        "invalid api key",
        "",
    ],
)
def test_non_transient_messages(message):
    assert imagegen._is_transient(message) is False
