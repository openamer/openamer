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

PLATFORMS = ("linux-installer", "mac-installer")


def load(path: pathlib.Path) -> dict[str, Any]:
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def job(name: str) -> dict[str, Any]:
    return load(WORKFLOW)["jobs"][name]


def runs(name: str) -> str:
    """Every shell step of a job, concatenated."""
    return "\n".join(step["run"] for step in job(name)["steps"] if step.get("run"))


def checkout_step(name: str) -> dict[str, Any]:
    return next(s for s in job(name)["steps"] if "actions/checkout" in s.get("uses", ""))


def test_jobs_are_the_two_platforms() -> None:
    jobs = load(WORKFLOW)["jobs"]
    assert set(jobs) == set(PLATFORMS)
    assert jobs["linux-installer"]["runs-on"].startswith("ubuntu")
    assert jobs["mac-installer"]["runs-on"].startswith("macos")


def test_both_jobs_check_out_the_tag_they_were_given() -> None:
    for name in PLATFORMS:
        assert checkout_step(name)["with"]["ref"] == "${{ inputs.tag }}", name


def test_linux_packaging_gets_the_homepage_electron_builder_demands() -> None:
    for name in PLATFORMS:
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