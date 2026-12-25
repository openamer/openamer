"""Shared fixtures for the openamer-agent test suite.

Hermetic-test invariants enforced here (see AGENTS.md for rationale):

1. **No credential env vars.** All provider/credential-shaped env vars
   (ending in _API_KEY, _TOKEN, _SECRET, _PASSWORD, _CREDENTIALS, etc.)
   are unset before every test. Local developer keys cannot leak in.
2. **Isolated OPENAMER_HOME.** OPENAMER_HOME points to a per-test tempdir so
   code reading ``~/.openamer/*`` via ``get_openamer_home()`` can't see the
   real one. (We do NOT also redirect HOME — that broke subprocesses in
   CI. Code using ``Path.home() / ".openamer"`` instead of the canonical
   ``get_openamer_home()`` is a bug to fix at the callsite.)
3. **Deterministic runtime.** TZ=UTC, LANG=C.UTF-8, PYTHONHASHSEED=0.
4. **No OPENAMER_SESSION_* inheritance** — the agent's current gateway
   session must not leak into tests.

These invariants make the local test run match CI closely. Gaps that
remain (CPU count, xdist worker count) are addressed by the canonical
test runner at ``scripts/run_tests.sh``.
"""

import asyncio
import os
import pathlib as _pathlib
import sqlite3
import tempfile
import warnings
import sys
from pathlib import Path

import pytest

# Ensure project root is importable
PROJECT_ROOT = Path(__file__).parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))


# ── Per-file process isolation ──────────────────────────────────────────────
# Tests run via ``scripts/run_tests_parallel.py``, which spawns a fresh
# ``python -m pytest <file>`` subprocess per test file. Cross-file state
# leakage (module-level dicts, ContextVars, caches) is impossible: each
# file gets a clean Python interpreter. Intra-file ordering is the test
# author's responsibility — if test A in foo.py mutates state that test B
# in foo.py reads, that's a real bug to fix in the file (it would also
# bite anyone running ``pytest tests/foo.py`` directly).
#
# This replaces the historic _reset_module_state autouse fixture (manual
# state clearing) and the brief experiment with subprocess-per-test
# isolation (too slow at ~17k tests).
#
# See ``scripts/run_tests_parallel.py`` for the runner.


# ── Credential env-var filter ──────────────────────────────────────────────
#
# Any env var in the current process matching ONE of these patterns is
# unset for every test. Developers' local keys cannot leak into assertions
# about "auto-detect provider when key present".

_CREDENTIAL_SUFFIXES = (
    "_API_KEY",
    "_TOKEN",
    "_SECRET",
    "_PASSWORD",
    "_CREDENTIALS",
    "_ACCESS_KEY",
    "_SECRET_ACCESS_KEY",
    "_PRIVATE_KEY",
    "_OAUTH_TOKEN",
    "_WEBHOOK_SECRET",
    "_ENCRYPT_KEY",
    "_APP_SECRET",
    "_CLIENT_SECRET",
    "_CORP_SECRET",
    "_AES_KEY",
)

# Explicit names (for ones that don't fit the suffix pattern)
_CREDENTIAL_NAMES = frozenset({
    "AWS_ACCESS_KEY_ID",
    "AWS_SECRET_ACCESS_KEY",
    "AWS_SESSION_TOKEN",
    "ANTHROPIC_TOKEN",
    "FAL_KEY",
    "GH_TOKEN",
    "GITHUB_TOKEN",
    "OPENAI_API_KEY",
    "OPENROUTER_API_KEY",
    "OPENAMER_API_KEY",
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
    "GROQ_API_KEY",
    "XAI_API_KEY",
    "MISTRAL_API_KEY",
    "DEEPSEEK_API_KEY",
    "KIMI_API_KEY",
    "MOONSHOT_API_KEY",
    "GLM_API_KEY",
    "ZAI_API_KEY",
    "MINIMAX_API_KEY",
    "OLLAMA_API_KEY",
    "OPENVIKING_API_KEY",
    "COPILOT_API_KEY",
    "CLAUDE_CODE_OAUTH_TOKEN",
    "BROWSERBASE_API_KEY",
    "FIRECRAWL_API_KEY",
    "PARALLEL_API_KEY",
    "EXA_API_KEY",
    "TAVILY_API_KEY",
    "WANDB_API_KEY",
    "ELEVENLABS_API_KEY",
    "HONCHO_API_KEY",
    "MEM0_API_KEY",
    "SUPERMEMORY_API_KEY",
    "RETAINDB_API_KEY",
    "HINDSIGHT_API_KEY",
    "HINDSIGHT_LLM_API_KEY",
    "DAYTONA_API_KEY",
    "TWILIO_AUTH_TOKEN",
    "TELEGRAM_BOT_TOKEN",
    "DISCORD_BOT_TOKEN",
    "SLACK_BOT_TOKEN",
    "SLACK_APP_TOKEN",
    "MATTERMOST_TOKEN",
    "MATRIX_ACCESS_TOKEN",
    "MATRIX_PASSWORD",
    "MATRIX_RECOVERY_KEY",
    "HASS_TOKEN",
    "EMAIL_PASSWORD",
    "BLUEBUBBLES_PASSWORD",
    "FEISHU_APP_SECRET",
    "FEISHU_ENCRYPT_KEY",
    "FEISHU_VERIFICATION_TOKEN",
    "DINGTALK_CLIENT_SECRET",
    "QQ_CLIENT_SECRET",
    "QQ_STT_API_KEY",
    "WECOM_SECRET",
    "WECOM_CALLBACK_CORP_SECRET",
    "WECOM_CALLBACK_TOKEN",
    "WECOM_CALLBACK_ENCODING_AES_KEY",
    "WEIXIN_TOKEN",
    "MODAL_TOKEN_ID",
    "MODAL_TOKEN_SECRET",
    "TERMINAL_SSH_KEY",
    "SUDO_PASSWORD",
    "GATEWAY_PROXY_KEY",
    "API_SERVER_KEY",
    "TOOL_GATEWAY_USER_TOKEN",
    "TELEGRAM_WEBHOOK_SECRET",
    "WEBHOOK_SECRET",
    "VOICE_TOOLS_OPENAI_KEY",
    "BROWSER_USE_API_KEY",
    "CUSTOM_API_KEY",
    "GATEWAY_PROXY_URL",
    "GEMINI_BASE_URL",
    "OPENAI_BASE_URL",
    "OPENROUTER_BASE_URL",
    "OLLAMA_BASE_URL",
    "GROQ_BASE_URL",
    "XAI_BASE_URL",
    "ANTHROPIC_BASE_URL",
})


def _looks_like_credential(name: str) -> bool:
    """True if env var name matches a credential-shaped pattern."""
    if name in _CREDENTIAL_NAMES:
        return True
    return any(name.endswith(suf) for suf in _CREDENTIAL_SUFFIXES)


# OPENAMER_* vars that change test behavior by being set. Unset all of these
# unconditionally — individual tests that need them set do so explicitly.
_OPENAMER_BEHAVIORAL_VARS = frozenset({
    "OPENAMER_YOLO_MODE",
    "OPENAMER_INTERACTIVE",
    "OPENAMER_QUIET",
    "OPENAMER_TOOL_PROGRESS",
    "OPENAMER_TOOL_PROGRESS_MODE",
    "OPENAMER_MAX_ITERATIONS",
    "OPENAMER_SESSION_PLATFORM",
    "OPENAMER_SESSION_CHAT_ID",
    "OPENAMER_SESSION_CHAT_NAME",
    "OPENAMER_SESSION_THREAD_ID",
    "OPENAMER_SESSION_SOURCE",
    "OPENAMER_SESSION_KEY",
    "OPENAMER_GATEWAY_SESSION",
    "OPENAMER_CRON_SESSION",
    "_OPENAMER_GATEWAY",
    "OPENAMER_PLATFORM",
    "OPENAMER_MODEL",
    "OPENAMER_INFERENCE_MODEL",
    "OPENAMER_INFERENCE_PROVIDER",
    "OPENAMER_TUI_PROVIDER",
    "OPENAMER_MANAGED",
    "OPENAMER_MANAGED_DIR",
    "OPENAMER_DEV",
    "OPENAMER_CONTAINER",
    "OPENAMER_EPHEMERAL_SYSTEM_PROMPT",
    "OPENAMER_TIMEZONE",
    "OPENAMER_REDACT_SECRETS",
    "OPENAMER_BACKGROUND_NOTIFICATIONS",
    "OPENAMER_EXEC_ASK",
    "OPENAMER_HOME_MODE",
    "OPENAMER_AGENT_USE_LEGACY_SESSION_KEYS",
    # Routing switch, not a secret: `mount_spa` takes a different branch when this
    # is "1". Inherited from a gateway/cron parent it silently turns the SPA off and
    # four web-server tests assert against the headless JSON 404 instead of index.html.
    # Measured 2026-10-31: 5 failing -> 1 with only this variable cleared.
    "OPENAMER_SERVE_HEADLESS",
    # Same class: the desktop app spawns its backend with these set, and a suite
    # started from that shell then exercises the DESKTOP branch instead of the one
    # under test (`cmd_dashboard` skips the machine-routing block when
    # OPENAMER_DESKTOP=1, and serves the packaged app.asar dist via WEB_DIST).
    "OPENAMER_DESKTOP",
    "OPENAMER_WEB_DIST",
    # Kanban path/board pins must never leak from a developer shell or
    # dispatched worker into tests; otherwise tests can write fake tasks to
    # the real ~/.openamer/kanban.db instead of the per-test OPENAMER_HOME.
    "OPENAMER_KANBAN_DB",
    "OPENAMER_KANBAN_BOARD",
    "OPENAMER_KANBAN_HOME",
    "OPENAMER_KANBAN_WORKSPACES_ROOT",
    "OPENAMER_KANBAN_LOGS_ROOT",
    "OPENAMER_KANBAN_TASK",
    "OPENAMER_KANBAN_WORKSPACE",
    "OPENAMER_KANBAN_RUN_ID",
    "OPENAMER_KANBAN_CLAIM_LOCK",
    "OPENAMER_KANBAN_DISPATCH_IN_GATEWAY",
    "OPENAMER_TENANT",
    # Honcho host selection changes which nested config block wins. A local
    # shell override leaked "myhost" into the full suite and flipped 20
    # otherwise-unrelated config tests away from the default "openamer" host.
    "OPENAMER_HONCHO_HOST",
    # Dashboard OAuth auth gate (PR #30156). When set, the bundled
    # dashboard-auth `openamer` plugin auto-registers itself on plugin discovery,
    # which is triggered by any `/api/status` call. That leaks a provider
    # into the dashboard_auth registry across tests in the same worker and
    # makes assertions like `auth_providers == []` flaky. CI never sets
    # these, so production tests must not see them either.
    "OPENAMER_DASHBOARD_OAUTH_CLIENT_ID",
    "OPENAMER_DASHBOARD_PORTAL_URL",
    "TERMINAL_CWD",
    "TERMINAL_ENV",
    "TERMINAL_CONTAINER_CPU",
    "TERMINAL_CONTAINER_DISK",
    "TERMINAL_CONTAINER_MEMORY",
    "TERMINAL_CONTAINER_PERSISTENT",
    "TERMINAL_DOCKER_PERSIST_ACROSS_PROCESSES",
    "TERMINAL_DOCKER_ORPHAN_REAPER",
    "TERMINAL_DOCKER_RUN_AS_HOST_USER",
    "BROWSER_CDP_URL",
    "CAMOFOX_URL",
    # Platform allowlists — not credentials, but if set from any source
    # (user shell, earlier leaky test, CI env), they change gateway auth
    # behavior and flake button-authorization tests.
    "TELEGRAM_ALLOWED_USERS",
    "DISCORD_ALLOWED_USERS",
    "WHATSAPP_ALLOWED_USERS",
    "SLACK_ALLOWED_USERS",
    "SIGNAL_ALLOWED_USERS",
    "SIGNAL_GROUP_ALLOWED_USERS",
    "EMAIL_ALLOWED_USERS",
    "SMS_ALLOWED_USERS",
    "MATTERMOST_ALLOWED_USERS",
    "MATRIX_ALLOWED_USERS",
    "DINGTALK_ALLOWED_USERS",
    "FEISHU_ALLOWED_USERS",
    "WECOM_ALLOWED_USERS",
    "GATEWAY_ALLOWED_USERS",
    "GATEWAY_ALLOW_ALL_USERS",
    "TELEGRAM_ALLOW_ALL_USERS",
    "DISCORD_ALLOW_ALL_USERS",
    "WHATSAPP_ALLOW_ALL_USERS",
    "SLACK_ALLOW_ALL_USERS",
    "SIGNAL_ALLOW_ALL_USERS",
    "EMAIL_ALLOW_ALL_USERS",
    "SMS_ALLOW_ALL_USERS",
    # Gateway home channels are set by /sethome in real profiles. Tests that
    # exercise dashboard notification toggles must opt in explicitly or they
    # can accidentally subscribe against a developer's real home channel.
    "TELEGRAM_HOME_CHANNEL",
    "TELEGRAM_HOME_CHANNEL_THREAD_ID",
    "TELEGRAM_HOME_CHANNEL_NAME",
    "TELEGRAM_CRON_THREAD_ID",
    "DISCORD_HOME_CHANNEL",
    "DISCORD_HOME_CHANNEL_THREAD_ID",
    "DISCORD_HOME_CHANNEL_NAME",
    "SLACK_HOME_CHANNEL",
    "SLACK_HOME_CHANNEL_THREAD_ID",
    "SLACK_HOME_CHANNEL_NAME",
    "WHATSAPP_HOME_CHANNEL",
    "WHATSAPP_HOME_CHANNEL_THREAD_ID",
    "WHATSAPP_HOME_CHANNEL_NAME",
    "SIGNAL_HOME_CHANNEL",
    "SIGNAL_HOME_CHANNEL_THREAD_ID",
    "SIGNAL_HOME_CHANNEL_NAME",
    "EMAIL_HOME_CHANNEL",
    "EMAIL_HOME_CHANNEL_THREAD_ID",
    "EMAIL_HOME_CHANNEL_NAME",
    "SMS_HOME_CHANNEL",
    "SMS_HOME_CHANNEL_THREAD_ID",
    "SMS_HOME_CHANNEL_NAME",
    "MATTERMOST_HOME_CHANNEL",
    "MATTERMOST_HOME_CHANNEL_THREAD_ID",
    "MATTERMOST_HOME_CHANNEL_NAME",
    "MATRIX_HOME_CHANNEL",
    "MATRIX_HOME_CHANNEL_THREAD_ID",
    "MATRIX_HOME_CHANNEL_NAME",
    "DINGTALK_HOME_CHANNEL",
    "DINGTALK_HOME_CHANNEL_THREAD_ID",
    "DINGTALK_HOME_CHANNEL_NAME",
    "FEISHU_HOME_CHANNEL",
    "FEISHU_HOME_CHANNEL_THREAD_ID",
    "FEISHU_HOME_CHANNEL_NAME",
    "WECOM_HOME_CHANNEL",
    "WECOM_HOME_CHANNEL_THREAD_ID",
    "WECOM_HOME_CHANNEL_NAME",
    # API server bind/auth settings are common in local gateway profiles and
    # change adapter defaults plus load_gateway_config() enablement. Tests that
    # need them set opt in explicitly with monkeypatch.
    "API_SERVER_ENABLED",
    "API_SERVER_HOST",
    "API_SERVER_PORT",
    "API_SERVER_KEY",
    "API_SERVER_CORS_ORIGINS",
    "API_SERVER_MODEL_NAME",
    # Platform gating — set by load_gateway_config() as a side effect when
    # a config.yaml is present, so individual test bodies that call the
    # loader leak these values into later tests in the same process.
    # Force-clear on every test setup so the leak can't happen.
    "SLACK_REQUIRE_MENTION",
    "SLACK_STRICT_MENTION",
    "SLACK_THREAD_REQUIRE_MENTION",
    "SLACK_IGNORE_OTHER_USER_MENTIONS",
    "SLACK_REQUIRE_MENTION_CHANNELS",
    "SLACK_FREE_RESPONSE_CHANNELS",
    "SLACK_ALLOWED_CHANNELS",
    "SLACK_IGNORED_CHANNELS",
    "SLACK_DISABLE_DMS",
    "SLACK_ALLOW_BOTS",
    "SLACK_REACTIONS",
    "DISCORD_REQUIRE_MENTION",
    "DISCORD_FREE_RESPONSE_CHANNELS",
    "TELEGRAM_REQUIRE_MENTION",
    "WHATSAPP_REQUIRE_MENTION",
    "DINGTALK_REQUIRE_MENTION",
    "MATRIX_REQUIRE_MENTION",
})


@pytest.fixture(autouse=True)
def _hermetic_environment(tmp_path, monkeypatch):
    """Blank out all credential/behavioral env vars so local and CI match.

    Also redirects HOME and OPENAMER_HOME to per-test tempdirs so code that
    reads ``~/.openamer/*`` can't touch the real one, and pins TZ/LANG so
    datetime/locale-sensitive tests are deterministic.
    """
    # 1. Blank every credential-shaped env var that's currently set.
    for name in list(os.environ.keys()):
        if _looks_like_credential(name):
            monkeypatch.delenv(name, raising=False)

    # 2. Blank behavioral OPENAMER_* vars that could change test semantics.
    for name in _OPENAMER_BEHAVIORAL_VARS:
        monkeypatch.delenv(name, raising=False)

    # Honcho's fallback host/config resolution legitimately reads the user's
    # global ~/.honcho/config.json. Keep HOME stable (subprocess tests depend
    # on it), but pin the host so ordinary tests cannot inherit a developer's
    # defaultHost and silently select the wrong nested config block. Tests of
    # custom host resolution override/delete this explicitly.
    monkeypatch.setenv("OPENAMER_HONCHO_HOST", "openamer")

    # 3. Redirect OPENAMER_HOME to a per-test tempdir. Code that reads
    #    ``~/.openamer/*`` via ``get_openamer_home()`` now gets the tempdir.
    #
    #    NOTE: We do NOT also redirect HOME. Doing so broke CI because
    #    some tests (and their transitive deps) spawn subprocesses that
    #    inherit HOME and expect it to be stable. If a test genuinely
    #    needs HOME isolated, it should set it explicitly in its own
    #    fixture. Any code in the codebase reading ``~/.openamer/*`` via
    #    ``Path.home() / ".openamer"`` instead of ``get_openamer_home()``
    #    is a bug to fix at the callsite.
    fake_openamer_home = tmp_path / "openamer_test"
    fake_openamer_home.mkdir()
    (fake_openamer_home / "sessions").mkdir()
    (fake_openamer_home / "cron").mkdir()
    (fake_openamer_home / "memories").mkdir()
    (fake_openamer_home / "skills").mkdir()
    monkeypatch.setenv("OPENAMER_HOME", str(fake_openamer_home))

    # 3b. Make ``HOME`` mean home on Windows too.
    #
    # ``pathlib.Path.home()`` reads USERPROFILE there and ignores HOME, so every
    # test that redirects HOME (101 call sites measured 2026-10-31) silently kept
    # writing to the real user profile: a Honcho save landed in
    # C:\Users\<user>\.honcho\config.json instead of the test's tmp dir, and the
    # assertion then compared two different files. Only active when HOME is set to
    # something other than the platform home, so unredirected tests are unaffected.
    _real_home = _pathlib.Path.home()
    _real_expanduser = os.path.expanduser

    def _home_and_expanduser_guards() -> None:
        def _redirected() -> str | None:
            value = os.environ.get("HOME")
            if value and _pathlib.Path(value) != _real_home:
                return value
            return None

        def _home(cls=_pathlib.Path):            # noqa: ANN001 - classmethod shim
            override = _redirected()
            return _pathlib.Path(override) if override else _real_home

        def _expanduser(path):
            if isinstance(path, bytes):
                return _real_expanduser(path)
            override = _redirected()
            if override and (path == "~" or path.startswith("~/") or path.startswith("~\\")):
                rest = path[2:].lstrip("/\\") if len(path) > 1 else ""
                return str(_pathlib.Path(override) / rest) if rest else override
            return _real_expanduser(path)

        monkeypatch.setattr(_pathlib.Path, "home", classmethod(_home))
        monkeypatch.setattr(os.path, "expanduser", _expanduser)

    _home_and_expanduser_guards()

    # 4. Deterministic locale / timezone / hashseed. CI runs in UTC with
    #    C.UTF-8 locale; local dev often doesn't. Pin everything.
    monkeypatch.setenv("TZ", "UTC")
    monkeypatch.setenv("LANG", "C.UTF-8")
    monkeypatch.setenv("LC_ALL", "C.UTF-8")
    monkeypatch.setenv("PYTHONHASHSEED", "0")

    # 4b. Disable AWS IMDS lookups. Without this, any test that ends up
    #     calling has_aws_credentials() / resolve_aws_auth_env_var()
    #     (e.g. provider auto-detect, status command, cron run_job) burns
    #     ~2s waiting for the metadata service at 169.254.169.254 to time
    #     out. Tests don't run on EC2 — IMDS is always unreachable here.
    monkeypatch.setenv("AWS_EC2_METADATA_DISABLED", "true")
    monkeypatch.setenv("AWS_METADATA_SERVICE_TIMEOUT", "1")
    monkeypatch.setenv("AWS_METADATA_SERVICE_NUM_ATTEMPTS", "1")
    # Tirith auto-installs from GitHub when enabled and missing. Unit tests
    # should never perform that implicit network/bootstrap path; Tirith-specific
    # tests opt back in by patching the security config directly.
    monkeypatch.setenv("TIRITH_ENABLED", "false")

    # 5. Reset plugin singleton so tests don't leak plugins from
    #    ~/.openamer/plugins/ (which, per step 3, is now empty — but the
    #    singleton might still be cached from a previous test).
    try:
        import openamer_cli.plugins as _plugins_mod
        monkeypatch.setattr(_plugins_mod, "_plugin_manager", None)
    except Exception:
        pass
    # Explicitly clear provider-specific base URL overrides that don't match
    # the generic credential-shaped env-var filter above.
    monkeypatch.delenv("GMI_API_KEY", raising=False)
    monkeypatch.delenv("GMI_BASE_URL", raising=False)


# Backward-compat alias — old tests reference this fixture name. Keep it
# as a no-op wrapper so imports don't break.
@pytest.fixture(autouse=True)
def _isolate_openamer_home(_hermetic_environment):
    """Alias preserved for any test that yields this name explicitly."""
    return None


# ── Live-evolution-artifact guard ───────────────────────────────────────────
#
# Darwin test fixtures redirect SKILLS_DIR/HOME to a per-test tmp tree so the
# engine evolves a FAKE population. A fixture that forgets one of the report
# paths left it pointing at the repo's real ``reports/`` dir, so a sandboxed
# run overwrote the production fitness score, appended a 2-skill blob to the
# append-only history ledger and self-tuned the live constants (observed
# 2026-09-17: sandbox snapshots #1478/1479/1527/1528/1533 carrying only
# alpha/dead-skill/lonely-skill). fitness_trend() compares first vs last
# snapshot, so a single leaked snapshot poisons every trend decision.
#
# Any test that redirects the engine's SKILLS_DIR now gets every derived
# artifact path redirected too, regardless of what its own fixture patched.

# Every module-level Path constant the engine derives from HOME/reports.
# Redirecting all of them (not just the report files) is what keeps a
# sandboxed run out of the LIVE population/lineage/arena/tuning state.
_DARWIN_ARTIFACTS = (
    "HOME", "REPORTS_DIR", "DARWIN_DIR", "SKILLS_DIR",
    "POPULATION_FILE", "FITNESS_FILE", "HISTORY_FILE", "REPORT_FILE",
    "PROBE_FILE", "TUNING_FILE", "LINEAGE_FILE", "ARENA_FILE",
    "OP_STATS_FILE", "ROLLBACK_LOG", "SYNTHESIS_LOG", "HARVESTED_FILE",
    "PREDATION_LOG", "TRIAL_STATE_FILE", "CRON_JOBS_FILE",
)


def sandbox_darwin_artifacts(mod, tmp_path, monkeypatch) -> list[str]:
    """Point every darwin artifact still aimed at the live install at tmp_path.

    A fixture that patches nine of the nineteen constants leaves the rest
    writing production state. Measured 2026-12-24: fake_skills covered nine, so
    crossover(apply=True) reached the live darwin/lineage.json and the engine's
    own guard aborted a test that was green when run alone.

    Call it at the end of every darwin fixture. The call-phase guard stays as
    the backstop, not the primary defence.
    """
    live = [Path(p) for p in (getattr(mod, "_LIVE_HOME", None),
                              getattr(mod, "_LIVE_REPORTS_DIR", None),
                              getattr(mod, "_LIVE_DARWIN_DIR", None)) if p]
    root = Path(tmp_path) / "sandbox"
    root.mkdir(parents=True, exist_ok=True)
    moved: list[str] = []
    for name in _DARWIN_ARTIFACTS:
        target = getattr(mod, name, None)
        if target is None:
            continue
        try:
            resolved = Path(target).resolve()
        except (OSError, TypeError):
            continue
        if not any(resolved == lr or lr in resolved.parents for lr in live):
            continue
        monkeypatch.setattr(mod, name, root / name.lower(), raising=False)
        moved.append(name)
    return moved


@pytest.fixture()
def darwin_sandbox():
    """The helper as a fixture, so a test file needs no import."""
    return sandbox_darwin_artifacts


def _darwin_engine_modules():
    """Every darwin_engine module object currently loaded.

    Each ``test_darwin_*.py`` does ``sys.modules["darwin_engine"] = <its own
    module>`` at import time, so in a combined run the LAST file collected owns
    that key while earlier files still hold their own object. Looking the engine
    up by name therefore redirects the wrong object and the real one keeps
    writing into live ``darwin/`` state. Scan by attribute instead.
    """
    found = []
    for mod in list(sys.modules.values()):
        if mod is None:
            continue
        if hasattr(mod, "_IMPORT_SKILLS_DIR") and hasattr(mod, "SKILLS_DIR"):
            found.append(mod)
    return found


def pytest_runtest_call(item):
    """Redirect any live Darwin artifact a sandboxed test forgot.

    Darwin fixtures point SKILLS_DIR at a per-test tmp population. If such a
    fixture leaves a derived path aimed at the real ``reports/`` or the live
    ``darwin/`` tree, the sandboxed run overwrites the production fitness
    score, appends a bogus blob to the append-only history ledger and
    self-tunes live constants (observed 2026-09-17: sandbox snapshots
    #1478/1479/1527/1528/1533 held only alpha/dead-skill/lonely-skill, and a
    phase-14 run left reports/darwin-fitness.json containing a single
    'known-skill'). fitness_trend() compares first vs last snapshot, so one
    leaked snapshot poisons every later trend/tuning decision.

    Runs in the CALL phase -- after every fixture, including the test file's
    own ``fake_world``, has patched SKILLS_DIR -- so fixture ordering cannot
    defeat it. Redirects through the item's own ``monkeypatch`` fixture so
    teardown restores the real paths. The engine's own _guard_live_artifact()
    stays as the hard backstop for non-pytest callers.
    """
    engines = _darwin_engine_modules()
    if not engines:
        return
    mp = item.funcargs.get("monkeypatch")
    sandbox_root = Path(str(item.funcargs.get("tmp_path", Path(tempfile.gettempdir())))) / "darwin-guard"

    for engine in engines:
        if getattr(engine, "SKILLS_DIR", None) == getattr(engine, "_IMPORT_SKILLS_DIR", None):
            continue  # real population, not a sandbox -- nothing to protect
        live_roots = [r for r in (getattr(engine, "_LIVE_HOME", None),
                                  getattr(engine, "_LIVE_REPORTS_DIR", None)) if r]
        if not live_roots:
            continue
        leaks = []
        for name in _DARWIN_ARTIFACTS:
            target = getattr(engine, name, None)
            if target is None or name == "SKILLS_DIR":
                continue
            try:
                resolved = Path(target).resolve()
            except (OSError, TypeError):
                continue
            if any(resolved == r or r in resolved.parents for r in live_roots):
                leaks.append(name)
        if not leaks:
            continue
        if mp is None:
            raise AssertionError(
                "sandboxed darwin_engine would write LIVE evolution state ("
                + ", ".join(leaks) + ") and the test has no monkeypatch fixture "
                "to redirect it."
            )
        for name in leaks:
            if name in ("HOME", "DARWIN_DIR"):
                value = sandbox_root / ("home" if name == "HOME" else "darwin")
            elif name == "REPORTS_DIR":
                value = sandbox_root / "reports"
            elif name == "CRON_JOBS_FILE":
                value = sandbox_root / "cron" / "jobs.json"
            else:
                value = sandbox_root / "state" / f"{name.lower()}.json"
            mp.setattr(engine, name, value, raising=False)
        warnings.warn(
            f"{item.name}: darwin fixture leaked live artifact paths "
            f"({', '.join(leaks)}); auto-redirected to {sandbox_root}. "
            "Add the missing monkeypatch.setattr calls to the fixture.",
            stacklevel=1,
        )


# ── Module-level state reset — replaced by per-file process isolation ──────
#
# Each test FILE runs in a freshly-spawned ``python -m pytest <file>``
# subprocess via ``scripts/run_tests_parallel.py``, so module-level dicts /
# sets / ContextVars from tests in one file cannot leak into tests in
# another file. No manual per-module clearing needed.
#
# Within a single file, ordering is the author's responsibility. If your
# tests in the same file share mutable state, either reset it explicitly
# in a fixture or split them across files.
#
# The skill ``test-suite-cascade-diagnosis`` documents the cascade patterns
# this replaces; the running example was ``test_command_guards`` failing
# 12/15 CI runs because ``tools.approval._session_approved`` carried
# approvals from one test's session into another's.


@pytest.fixture()
def tmp_dir(tmp_path):
    """Provide a temporary directory that is cleaned up automatically."""
    return tmp_path


@pytest.fixture()
def mock_config():
    """Return a minimal openamer config dict suitable for unit tests."""
    return {
        "model": "test/mock-model",
        "toolsets": ["terminal", "file"],
        "max_turns": 10,
        "terminal": {
            "backend": "local",
            "cwd": "/tmp",
            "timeout": 30,
        },
        "compression": {"enabled": False},
        "memory": {"memory_enabled": False, "user_profile_enabled": False},
        "command_allowlist": [],
    }


# ── Per-test timeout — handled by the isolation plugin ─────────────────────
#
# The subprocess-per-test plugin enforces the configured ``isolate_timeout``
# ini key by terminating the child if it overruns. The old SIGALRM-based
# fixture (POSIX-only, didn't work on Windows) is gone.


@pytest.fixture(autouse=True)
def _ensure_current_event_loop(request):
    """Provide a default event loop for sync tests that call get_event_loop().

    Python 3.11+ no longer guarantees a current loop for plain synchronous tests.
    A number of gateway tests still use asyncio.get_event_loop().run_until_complete(...).
    Ensure they always have a usable loop without interfering with pytest-asyncio's
    own loop management for @pytest.mark.asyncio tests.

    On Python 3.12+, ``asyncio.get_event_loop_policy().get_event_loop()`` with no
    *running* loop emits DeprecationWarning; skip that path and install a fresh
    loop via ``new_event_loop()`` instead.
    """
    if request.node.get_closest_marker("asyncio") is not None:
        yield
        return

    loop = None
    try:
        loop = asyncio.get_running_loop()
    except RuntimeError:
        pass

    if loop is None and sys.version_info < (3, 12):
        try:
            loop = asyncio.get_event_loop_policy().get_event_loop()
        except RuntimeError:
            loop = None

    created = loop is None or loop.is_closed()
    if created:
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)

    try:
        yield
    finally:
        if created and loop is not None:
            try:
                loop.close()
            finally:
                asyncio.set_event_loop(None)


# ── Live-system guard ──────────────────────────────────────────────────────
#
# Several test files exercise the gateway-restart / kill code paths
# (``cmd_update``, ``kill_gateway_processes``, ``stop_profile_gateway``).
# When a single test forgets to mock either ``os.kill`` or the global
# ``find_gateway_pids`` helper, the real call leaks out of the hermetic
# environment and finds the developer's live ``openamer-gateway`` process
# via ``psutil`` — sending it SIGTERM mid-test. The shutdown forensics in
# PR #23285 caught this happening 5+ times in 3 days, every time
# correlated with a ``tests/openamer_cli/`` pytest run starting up.
#
# This fixture makes the leak impossible by intercepting the two
# primitives that actually do damage:
#
#  • ``os.kill`` rejects any PID outside the test process subtree with
#    a hard ``RuntimeError`` so the offending test gets a stack trace
#    instead of silently murdering the real gateway.
#  • ``subprocess.run`` / ``subprocess.Popen`` / ``call`` / ``check_call`` /
#    ``check_output`` reject any ``systemctl ... <verb> openamer-gateway``
#    invocation that would mutate the live unit. Read-only systemctl
#    calls (``status``, ``show``, ``list-units``) still pass through.
#
# We intentionally do NOT stub ``find_gateway_pids`` / ``_scan_gateway_pids``
# here — tests of those functions themselves need the real implementation.
# Even if a test gets the live gateway PID back from a real scan, the
# ``os.kill`` guard above catches the actual signal call, and the
# ``systemctl`` guard catches the systemd path. Discovery without
# delivery is harmless.

_LIVE_SYSTEM_GUARD_BYPASS_MARK = "live_system_guard_bypass"
_REQUIRES_WAL_MARK = "requires_wal"


def _wal_is_usable() -> bool:
    """True when OpenAmer will actually put a database into WAL mode here.

    OpenAmer refuses journal_mode=WAL on SQLite builds carrying the upstream
    WAL-reset corruption bug (3.7.0–3.51.2, excluding backports 3.50.7 /
    3.44.6) and falls back to DELETE. On such a build NO ``-wal`` sidecar is
    ever created, so a test asserting on WAL frames, ``-wal`` file size, or
    checkpoint behaviour cannot pass — it is testing a mode the runtime
    declined to enable, not a regression.

    This matters because the interpreter running the tests and the interpreter
    running OpenAmer can link DIFFERENT SQLite versions: a repo ``.venv`` on
    3.50.4 (vulnerable → DELETE) alongside a OpenAmer managed runtime on 3.53.1
    (fixed → WAL). The same test then passes in one and fails in the other.

    IMPORTANT: this must NOT import ``openamer_state``. That module computes
    ``DEFAULT_DB_PATH`` from ``get_openamer_home()`` at import time, so importing
    it during collection — before the per-test ``_isolate_openamer_home`` fixture
    redirects ``OPENAMER_HOME`` — permanently caches the DEVELOPER'S REAL
    ``~/.openamer/state.db`` for the whole session. Tests then read live
    production sessions instead of a tempdir. The version predicate is
    duplicated from ``openamer_state._is_sqlite_wal_reset_vulnerable`` (upstream
    fixed ranges, stable) rather than imported, and
    ``test_conftest_wal_gate.py`` pins the two implementations in agreement.
    """
    info = sqlite3.sqlite_version_info
    if info < (3, 7, 0):
        return True  # pre-WAL library: cannot hit the race
    if info >= (3, 51, 3):
        return True  # fixed upstream
    if (3, 50, 7) <= info < (3, 51, 0):
        return True  # 3.50.x backport
    if (3, 44, 6) <= info < (3, 45, 0):
        return True  # 3.44.x backport
    return False


def pytest_configure(config):  # noqa: D401 — pytest hook
    """Register markers used by hermetic conftest."""
    config.addinivalue_line(
        "markers",
        f"{_LIVE_SYSTEM_GUARD_BYPASS_MARK}: bypass the live-system guard "
        "(only for tests that genuinely need real os.kill / subprocess "
        "behaviour — e.g. PTY tests that signal their own child).",
    )
    config.addinivalue_line(
        "markers",
        f"{_REQUIRES_WAL_MARK}: test needs the runtime to actually enable "
        "SQLite WAL mode; skipped on builds where OpenAmer falls back to "
        "journal_mode=DELETE for the WAL-reset bug.",
    )

    # The pyproject addopts pin ``--timeout-method=signal`` relies on
    # ``signal.SIGALRM``, which does not exist on Windows — pytest-timeout
    # raises AttributeError at timer setup and the whole run aborts before any
    # test executes. Fall back to the thread-based timer on Windows so the
    # suite runs natively there (POSIX keeps the more reliable signal method).
    if sys.platform == "win32" and getattr(config.option, "timeout_method", None) == "signal":
        config.option.timeout_method = "thread"


def pytest_collection_modifyitems(config, items):  # noqa: D401 — pytest hook
    """Skip ``requires_wal`` tests when the linked SQLite can't use WAL.

    Cheaper and more honest than each test hand-rolling a version check: the
    reason string names the actual linked version so the skip is diagnosable
    rather than mysterious.
    """
    if _wal_is_usable():
        return

    reason = (
        f"SQLite {sqlite3.sqlite_version} has the WAL-reset bug — OpenAmer uses "
        "journal_mode=DELETE here, so no -wal sidecar exists to assert on"
    )
    skip_marker = pytest.mark.skip(reason=reason)
    for item in items:
        if item.get_closest_marker(_REQUIRES_WAL_MARK) is not None:
            item.add_marker(skip_marker)


@pytest.fixture(autouse=True)
def _live_system_guard(request, monkeypatch):
    """Block real os.kill / systemctl / gateway-pid scans during tests.

    See block comment above for the why. Tests that genuinely need
    real signal delivery (e.g. PTY tests that SIGINT their own child)
    can opt out with ``@pytest.mark.live_system_guard_bypass``.

    Coverage (every primitive that can deliver a signal to or otherwise
    terminate a foreign process):
      • os.kill, os.killpg (POSIX)
      • subprocess.run / Popen / call / check_call / check_output
      • subprocess.getoutput / getstatusoutput
      • os.system / os.popen
      • pty.spawn
      • asyncio.create_subprocess_exec / create_subprocess_shell
    Subprocess inspection looks at the WHOLE command string (not just
    tokens[0]), so ``bash -c "systemctl restart openamer-gateway"``,
    ``sudo systemctl ...``, ``env systemctl ...``, ``setsid systemctl ...``
    are all caught. ``pkill``/``killall``/``taskkill`` invocations
    targeting openamer/python patterns are also blocked.
    """
    if request.node.get_closest_marker(_LIVE_SYSTEM_GUARD_BYPASS_MARK):
        yield
        return

    import os as _os
    import shlex as _shlex
    import subprocess as _subprocess

    test_pid = _os.getpid()
    # Capture the test process's existing children at fixture start —
    # any *new* children spawned by the test are also allowlisted via
    # the live psutil walk below. Static set keeps the fast path cheap.
    try:
        import psutil as _psutil
        _initial_children = {
            c.pid for c in _psutil.Process(test_pid).children(recursive=True)
        }
    except Exception:
        _psutil = None
        _initial_children = set()

    def _is_own_subtree(pid: int) -> bool:
        # PID 0 means "our own process group"; -1 means "every process we
        # can signal". Both are dangerous when paired with SIGTERM/SIGKILL,
        # but pid 0 is technically scoped to our group so allow it; pid -1
        # is treated as foreign (refuse).
        if pid == 0:
            return True
        if pid < 0:
            return False
        if pid == test_pid or pid in _initial_children:
            return True
        if _psutil is None:
            return False
        try:
            walker = _psutil.Process(pid)
        except Exception:
            # Stale PID. On POSIX killing it is a harmless no-op, so it is
            # allowed. On Windows there is no no-op spelling: os.kill(pid, sig)
            # on a nonexistent PID raises OSError [WinError 87] "wrong
            # parameter", so allowing it turns a *guard* test into a WinError
            # instead of the expected block. Measured 2026-10-25 on
            # test_os_kill_blocks_foreign_pid (pid 1) -- report it as foreign
            # there, which is what the guard exists to say.
            return _os.name != "nt"
        try:
            for parent in walker.parents():
                if parent.pid == test_pid:
                    return True
        except Exception:
            return False
        return False

    real_kill = _os.kill

    def _guarded_kill(pid, sig, *args, **kwargs):
        # Signal 0 is a pure liveness probe — it cannot terminate anything.
        # psutil.pid_exists() uses os.kill(pid, 0) on POSIX, and probing a
        # just-killed grandchild that was reparented to init (zombie with a
        # foreign parent chain) must not trip the guard. Flaked in CI on
        # test_entire_tree_is_sigkilled_not_just_parent.
        if int(sig) == 0:
            # Windows has no signal-0 liveness probe: os.kill(pid, 0) raises
            # OSError [WinError 87] "wrong parameter" instead of reporting
            # liveness. Use the platform-neutral check there so a probe cannot
            # take a test down. Measured 2026-10-25: that OSError was the whole
            # failure of two live-system-guard tests.
            #
            # The check must reproduce the NATIVE semantics, not just avoid the
            # crash: a missing PID raises, a live one returns. Returning a bool
            # instead silently changed the behaviour under test — liveness
            # probes that catch OSError (gateway.delivery_ledger._owner_alive)
            # saw no exception at all, so every dead owner read as ALIVE and
            # sweep_recoverable() claimed nothing (measured 2026-11-01: 14
            # delivery-ledger tests red for exactly this reason).
            if _os.name == "nt":
                try:
                    import psutil

                    exists = bool(psutil.pid_exists(int(pid)))
                except ImportError:
                    exists = False
                if not exists:
                    raise ProcessLookupError(int(pid))
                return None
            return real_kill(pid, sig, *args, **kwargs)
        if _is_own_subtree(int(pid)):
            return real_kill(pid, sig, *args, **kwargs)
        raise RuntimeError(
            f"tests/conftest.py live-system guard: blocked os.kill("
            f"{pid}, {sig}) — PID is outside the test process subtree. "
            "If this fired in CI it means the test reached a real "
            "kill_gateway_processes / stop_profile_gateway / cmd_update "
            "code path without mocking find_gateway_pids and os.kill. "
            "Mock both, or mark the test with "
            "@pytest.mark.live_system_guard_bypass if real signal "
            "delivery is genuinely required."
        )

    monkeypatch.setattr(_os, "kill", _guarded_kill)

    # ``os.killpg`` is the same risk class — sends a signal to every
    # process in a group. The gateway is a session leader (its own
    # PGID == its PID), so killpg(gateway_pid, SIGTERM) is a one-shot
    # kill of the live process. Allow it only when the target PGID is
    # the test process's own group.
    if hasattr(_os, "killpg"):
        real_killpg = _os.killpg
        own_pgid = _os.getpgrp()

        def _guarded_killpg(pgid, sig, *args, **kwargs):
            # Signal 0 is a pure liveness probe — never destructive.
            if int(sig) == 0:
                return real_killpg(pgid, sig, *args, **kwargs)
            if int(pgid) == own_pgid or _is_own_subtree(int(pgid)):
                return real_killpg(pgid, sig, *args, **kwargs)
            raise RuntimeError(
                f"tests/conftest.py live-system guard: blocked "
                f"os.killpg({pgid}, {sig}) — PGID is outside the test "
                "process group. See _live_system_guard for the why."
            )

        monkeypatch.setattr(_os, "killpg", _guarded_killpg)

    # ── Subprocess command-string inspection (whole-line) ──────────
    _OPENAMER_TOKENS = (
        "openamer-gateway",
        "openamer.service",
        "openamer_cli.main gateway",
        "openamer_cli/main.py gateway",
        "gateway/run.py",
        "openamer gateway",
    )
    _MUTATING_VERBS = (
        "restart", "start", "stop", "kill", "reload",
        "reset-failed", "enable", "disable", "mask", "unmask",
        "daemon-reload", "try-restart", "reload-or-restart",
    )
    _PROCESS_KILLERS = ("pkill", "killall", "taskkill", "skill", "fuser")

    def _cmd_to_string(cmd) -> str:
        if cmd is None:
            return ""
        if isinstance(cmd, (bytes, bytearray)):
            try:
                return bytes(cmd).decode(errors="replace")
            except Exception:
                return ""
        if isinstance(cmd, str):
            return cmd
        if isinstance(cmd, (list, tuple)):
            try:
                return " ".join(str(t) for t in cmd)
            except Exception:
                return ""
        return str(cmd)

    def _matches_openamer_gateway(cmd_str: str) -> bool:
        low = cmd_str.lower()
        return any(tok in low for tok in _OPENAMER_TOKENS)

    def _is_blocked_systemctl(cmd) -> bool:
        cmd_str = _cmd_to_string(cmd)
        if "systemctl" not in cmd_str:
            return False
        if not _matches_openamer_gateway(cmd_str):
            return False
        try:
            tokens = _shlex.split(cmd_str)
        except ValueError:
            tokens = cmd_str.split()
        return any(verb in tokens for verb in _MUTATING_VERBS)

    def _is_process_killer(cmd) -> bool:
        cmd_str = _cmd_to_string(cmd)
        try:
            tokens = _shlex.split(cmd_str)
        except ValueError:
            tokens = cmd_str.split()
        if not tokens:
            return False
        for tok in tokens:
            head = tok.rsplit("/", 1)[-1].rsplit("\\", 1)[-1]
            if head in _PROCESS_KILLERS:
                low = cmd_str.lower()
                # pkill -f pattern: catch openamer-themed patterns + a
                # plain "python" -f which would catch the live gateway
                # whose cmdline contains "python -m openamer_cli.main".
                if (
                    "openamer" in low
                    or "gateway" in low
                    or ("python" in low and "-f" in tokens)
                ):
                    return True
        return False

    def _check_subprocess_cmd(name, cmd):
        if _is_blocked_systemctl(cmd):
            raise RuntimeError(
                f"tests/conftest.py live-system guard: blocked "
                f"subprocess.{name}({cmd!r}) — would mutate the "
                "live openamer-gateway systemd unit. Mock "
                "subprocess.run / _run_systemctl in the test, or "
                "mark with @pytest.mark.live_system_guard_bypass."
            )
        if _is_process_killer(cmd):
            raise RuntimeError(
                f"tests/conftest.py live-system guard: blocked "
                f"subprocess.{name}({cmd!r}) — process-killer command "
                "targeting openamer/python could hit the live gateway. "
                "Mark with @pytest.mark.live_system_guard_bypass if "
                "intentional."
            )
        # Block any subprocess that would run `openamer update` (or the
        # equivalent `python -m openamer_cli.main update`).  These commands
        # run `git fetch origin + git pull` against the REAL checkout,
        # overwriting files like pyproject.toml mid-test-run and corrupting
        # every subsequent subprocess that reads them.  The corruption is
        # especially insidious because the spawned process uses setsid/
        # start_new_session=True, making it invisible to pytest's process
        # tree (PPid=1) and nearly impossible to trace without explicit
        # inotify/SHA watchdogs.  Any test that legitimately needs to exercise
        # the update-spawn path must mock subprocess.Popen explicitly.
        cmd_str = _cmd_to_string(cmd)
        low = cmd_str.lower()
        if "update" in low and (
            # openamer update / openamer update --gateway / setsid bash -c ... openamer update
            ("openamer" in low and "update" in low.split())
            or
            # python -m openamer_cli.main update --gateway
            ("openamer_cli" in low and "update" in low.split())
            or
            # venv/bin/openamer update  (absolute path variant used in tests)
            (".venv/bin/openamer" in low and "update" in low)
        ):
            raise RuntimeError(
                f"tests/conftest.py live-system guard: blocked "
                f"subprocess.{name}({cmd!r}) — this command would run "
                "`openamer update` against the real checkout, fetching "
                "from origin and overwriting repo files (e.g. "
                "pyproject.toml) mid-test-run. This corrupts every "
                "subsequent subprocess in the same runner. "
                "Mock subprocess.Popen (and subprocess.run if used) "
                "in the test instead, or mark with "
                "@pytest.mark.live_system_guard_bypass if genuinely "
                "needed (e.g. an integration test testing the update "
                "flow against a dedicated throwaway repo)."
            )

    def _wrap_subprocess(name, real):
        def _guarded(cmd, *args, **kwargs):
            _check_subprocess_cmd(name, cmd)
            return real(cmd, *args, **kwargs)
        _guarded.__name__ = f"_guarded_{name}"
        # Make the wrapper subscriptable like the wrapped callable when
        # the wrapped object is. ``subprocess.Popen[bytes]`` is used as
        # a type annotation in third-party packages (mcp, etc.); replacing
        # ``Popen`` with a plain function breaks ``Popen[bytes]`` at
        # import time. Defer ``__class_getitem__`` to the original.
        if hasattr(real, "__class_getitem__"):
            _guarded.__class_getitem__ = real.__class_getitem__
        return _guarded

    def _wrap_popen():
        """Subclass Popen so isinstance checks AND Popen[bytes] still work."""
        real = _subprocess.Popen

        class _GuardedPopen(real):  # type: ignore[misc, valid-type]
            def __init__(self, cmd, *args, **kwargs):
                _check_subprocess_cmd("Popen", cmd)
                super().__init__(cmd, *args, **kwargs)

        _GuardedPopen.__name__ = "Popen"
        _GuardedPopen.__qualname__ = "Popen"
        return _GuardedPopen

    real_run = _subprocess.run
    real_popen = _subprocess.Popen
    real_call = _subprocess.call
    real_check_call = _subprocess.check_call
    real_check_output = _subprocess.check_output
    real_getoutput = _subprocess.getoutput
    real_getstatusoutput = _subprocess.getstatusoutput

    monkeypatch.setattr(_subprocess, "run", _wrap_subprocess("run", real_run))
    monkeypatch.setattr(_subprocess, "Popen", _wrap_popen())
    monkeypatch.setattr(_subprocess, "call", _wrap_subprocess("call", real_call))
    monkeypatch.setattr(
        _subprocess, "check_call", _wrap_subprocess("check_call", real_check_call)
    )
    monkeypatch.setattr(
        _subprocess,
        "check_output",
        _wrap_subprocess("check_output", real_check_output),
    )
    monkeypatch.setattr(
        _subprocess, "getoutput", _wrap_subprocess("getoutput", real_getoutput)
    )
    monkeypatch.setattr(
        _subprocess,
        "getstatusoutput",
        _wrap_subprocess("getstatusoutput", real_getstatusoutput),
    )

    # os.system / os.popen — same risk class, completely unwrapped before.
    real_os_system = _os.system
    real_os_popen = _os.popen

    def _guarded_os_system(command):
        _check_subprocess_cmd("os.system", command)
        return real_os_system(command)

    def _guarded_os_popen(cmd, *args, **kwargs):
        _check_subprocess_cmd("os.popen", cmd)
        return real_os_popen(cmd, *args, **kwargs)

    monkeypatch.setattr(_os, "system", _guarded_os_system)
    monkeypatch.setattr(_os, "popen", _guarded_os_popen)

    # pty.spawn — POSIX-only.
    try:
        import pty as _pty
        if hasattr(_pty, "spawn"):
            real_pty_spawn = _pty.spawn

            def _guarded_pty_spawn(argv, *args, **kwargs):
                _check_subprocess_cmd("pty.spawn", argv)
                return real_pty_spawn(argv, *args, **kwargs)

            monkeypatch.setattr(_pty, "spawn", _guarded_pty_spawn)
    except Exception:
        pass

    # asyncio.create_subprocess_* — bypasses subprocess module entirely.
    try:
        import asyncio as _asyncio
        real_async_exec = _asyncio.create_subprocess_exec
        real_async_shell = _asyncio.create_subprocess_shell

        async def _guarded_async_exec(program, *args, **kwargs):
            _check_subprocess_cmd(
                "asyncio.create_subprocess_exec", [program, *args]
            )
            return await real_async_exec(program, *args, **kwargs)

        async def _guarded_async_shell(cmd, *args, **kwargs):
            _check_subprocess_cmd("asyncio.create_subprocess_shell", cmd)
            return await real_async_shell(cmd, *args, **kwargs)

        monkeypatch.setattr(_asyncio, "create_subprocess_exec", _guarded_async_exec)
        monkeypatch.setattr(
            _asyncio, "create_subprocess_shell", _guarded_async_shell
        )
    except Exception:
        pass

    yield
