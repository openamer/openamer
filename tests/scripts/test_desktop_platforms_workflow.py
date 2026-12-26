"""Contract tests for the Linux/macOS desktop release workflow.

Two defects shipped before these existed (v261226 backfill, run 51944804827
and 51946279539):

  * ``linux-installer`` died in the build step with
    "Please specify project homepage" — electron-builder hard-fails on deb/rpm
    when the manifest has no homepage, and the tag manifests have none.
  * the ``--x64`` macOS artifact carried arm64 Electron binaries:
    run-electron-builder.mjs passes -c.electronDist=<root>/node_modules/electron/dist,
    which on the Apple Silicon runner is the arm64 dist, and electron-builder
    reuses it for every architecture unless the build is told otherwise.

These tests pin the properties that keep both fixed, plus the contract the
workflow shares with the Windows jobs: build the tag you were handed, retry the
upload, attach to the same release.
"""
from __future__ import annotations

import pathlib
from typing import Any

import yaml

REPO = pathlib.Path(__file__).resolve().parents[2]
WORKFLOW = REPO / ".github" / "workflows" / "desktop-platforms.yml"
DAILY = REPO / ".github" / "workflows" / "release-daily.yml"

PLATFORMS = ("linux-installer", "mac-installer", "android-apk")
DESKTOP_JOBS = ("linux-installer", "mac-installer")
ANDROID = REPO / "apps" / "android"


def load(path: pathlib.Path) -> dict[str, Any]:
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def job(name: str) -> dict[str, Any]:
    return load(WORKFLOW)["jobs"][name]


def runs(name: str) -> str:
    """Every shell step of a job, concatenated."""
    return "\n".join(step["run"] for step in job(name)["steps"] if step.get("run"))


def checkout_step(name: str) -> dict[str, Any]:
    return next(s for s in job(name)["steps"] if "actions/checkout" in s.get("uses", ""))


def test_jobs_are_the_platforms() -> None:
    jobs = load(WORKFLOW)["jobs"]
    assert set(jobs) == set(PLATFORMS)
    assert jobs["linux-installer"]["runs-on"].startswith("ubuntu")
    assert jobs["mac-installer"]["runs-on"].startswith("macos")
    assert jobs["android-apk"]["runs-on"].startswith("ubuntu")


def test_every_job_checks_out_the_tag_it_was_given() -> None:
    for name in PLATFORMS:
        assert checkout_step(name)["with"]["ref"] == "${{ inputs.tag }}", name


def test_linux_packaging_gets_the_homepage_electron_builder_demands() -> None:
    for name in DESKTOP_JOBS:
        assert "npm pkg set homepage=" in runs(name), name


def test_macos_x64_does_not_reuse_the_hosts_electron_dist() -> None:
    text = runs("mac-installer")
    # arm64 is the runner's own arch: the wrapper's electronDist is correct there.
    assert "npm run dist:mac -- --arm64" in text
    # x64 must go through electron-builder directly, so it fetches a darwin-x64
    # Electron instead of reusing the arm64 dist.
    assert "electron-builder --mac dmg zip --x64" in text
    # the single cross-arch invocation is exactly the regression: it reused the
    # host dist for both architectures.
    assert "--x64 --arm64" not in text, (
        "dist:mac -- --x64 --arm64 pins the arm64 host electronDist for the x64 "
        "build too; x64 must be built without that electronDist"
    )


def test_uploads_clobber_and_retry() -> None:
    for name in PLATFORMS:
        text = runs(name)
        assert "gh release upload" in text, name
        assert "--clobber" in text, name
        assert "for i in 1 2 3" in text, name


def test_daily_release_calls_it_after_the_gate() -> None:
    jobs = load(DAILY)["jobs"]
    caller = jobs["desktop-platforms"]
    assert caller["uses"] == "./.github/workflows/desktop-platforms.yml"
    assert {"daily-release", "verify-release-source"} <= set(caller["needs"])
    assert caller["with"]["tag"] == "${{ needs.daily-release.outputs.tag }}"

def test_android_job_builds_the_apk_and_publishes_checksums() -> None:
    text = runs("android-apk")
    assert "bash apps/android/scripts/build-apk.sh" in text
    assert "SHA256SUMS-android.txt" in text
    assert "sha256sum" in text


def test_android_manifest_declares_the_termux_bridge() -> None:
    xml = (ANDROID / "AndroidManifest.xml").read_text(encoding="utf-8")
    assert 'package="com.openamer.openamer"' in xml
    assert "com.termux.permission.RUN_COMMAND" in xml
    assert "android.permission.INTERNET" in xml
    # the dashboard is plain http on 127.0.0.1:9119
    assert 'android:usesCleartextTraffic="true"' in xml


def test_android_build_uses_the_sdk_tools_not_gradle() -> None:
    script = (ANDROID / "scripts" / "build-apk.sh").read_text(encoding="utf-8")
    for tool in ("aapt2", "d8.jar", "apksigner.jar", "zipalign", "javac", "keytool"):
        assert tool in script, tool
    assert "gradlew" not in script
    # the version comes from the desktop manifest, so the APK tracks the daily release
    assert "../desktop/package.json" in script


def test_android_activity_is_a_termux_bridge_and_dashboard_view() -> None:
    java = (ANDROID / "src" / "com" / "openamer" / "openamer" / "MainActivity.java").read_text(
        encoding="utf-8"
    )
    assert "com.termux.RUN_COMMAND" in java
    assert "com.termux.app.RunCommandService" in java
    assert "http://127.0.0.1:9119" in java
    assert "scripts/install.sh" in java


def test_android_job_skips_tags_that_predate_the_app() -> None:
    steps = job("android-apk")["steps"]
    guard = next(s for s in steps if s.get("id") == "guard")
    assert "apps/android/scripts/build-apk.sh" in guard["run"]
    build = next(s for s in steps if s.get("name") == "Build the Android APK")
    assert build["if"] == "steps.guard.outputs.available == 'true'"
    upload = next(s for s in steps if s.get("name") == "Upload Android asset to the release")
    assert upload["if"] == "steps.guard.outputs.available == 'true'"


def test_android_signing_key_is_stable_across_builds() -> None:
    # a fresh debug key per build would give every APK a different signature, so
    # an update could not install over the previous version.
    assert (ANDROID / "debug.keystore").exists(), "shared keystore must be checked in"
    script = (ANDROID / "scripts" / "build-apk.sh").read_text(encoding="utf-8")
    assert '$HERE/debug.keystore' in script


def test_build_stamp_is_pinned_to_the_tag_commit_not_the_dispatch_ref() -> None:
    """write-build-stamp.mjs prefers GITHUB_SHA / GITHUB_REF_NAME, which on a
    workflow_dispatch name the dispatch ref (main) — the Ubuntu launch of the
    v261226 AppImage logged an install stamp of main instead of the tag commit.
    GITHUB_SHA cannot be overridden (runner re-applies it), so both desktop
    builds pin OPENAMER_BUILD_STAMP_COMMIT / _BRANCH instead."""
    for name in DESKTOP_JOBS:
        steps = job(name)["steps"]
        assert any(step.get("id") == "sha" for step in steps), name
        build = next(step for step in steps if step.get("name", "").startswith("Build the"))
        env = build.get("env") or {}
        assert env.get("OPENAMER_BUILD_STAMP_COMMIT") == "${{ steps.sha.outputs.sha }}", name
        assert env.get("OPENAMER_BUILD_STAMP_BRANCH") == "${{ inputs.tag }}", name
