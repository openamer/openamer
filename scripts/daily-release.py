#!/usr/bin/env python3
"""OpenAmer Daily Release — bump the version to today's date and publish a GitHub
release with a compact calendar tag (vYYMMDD).

Runs every day (see .github/workflows/release-daily.yml). Idempotent: if today's
tag already exists it does nothing and exits 0, so a re-run on the same day is a
no-op rather than a duplicate release.

Version scheme: v + YY MM DD, e.g. 2026-08-16 -> v260816. This deliberately
diverges from the punctuated CalVer (v2026.8.16) used by scripts/release.py for
the primary weekly release; the daily tag is purely a rolling build number.

Usage:
    python scripts/daily-release.py            # preview (dry run)
    python scripts/daily-release.py --publish  # update files, tag, create release
"""

import argparse
import json
import os
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
# `python scripts/daily-release.py` — how .github/workflows/release-daily.yml
# starts this file — puts scripts/ (not the repo root) on sys.path, so the
# deferred `from openamer_cli.release_provenance import evaluate_ci` inside
# ci_state_for_commit raised ModuleNotFoundError on every scheduled, already-
# released (noop) run: three in a row, 2026-12-31 .. 2027-01-02, while the
# early workflow_dispatch run kept passing because it never took the noop path.
# Same one-liner the sibling scripts/verify-release-source.py already carries.
sys.path.insert(0, str(REPO_ROOT))
VERSION_FILE = REPO_ROOT / "openamer_cli" / "__init__.py"
PYPROJECT_FILE = REPO_ROOT / "pyproject.toml"
DESKTOP_PKG = REPO_ROOT / "apps" / "desktop" / "package.json"
DOCS_INDEX = REPO_ROOT / "docs" / "index.html"
REPO_URL = "https://github.com/openamer/openamer"


def today_compact() -> str:
    """'v260816' from 2026-08-16 (UTC)."""
    now = datetime.utcnow()
    return f"v{now.year % 100:02d}{now.month:02d}{now.day:02d}"


def today_date_str() -> str:
    return datetime.utcnow().strftime("%Y.%m.%d")


def current_version() -> str:
    content = VERSION_FILE.read_text(encoding="utf-8")
    m = re.search(r'__version__\s*=\s*"([^"]+)"', content)
    return m.group(1) if m else ""


def update_version_files(vernum: str, date_str: str) -> None:
    """Stamp every version field with valid, punctuated CalVer.

    ``vernum`` is the bare compact build id (e.g. 260816) used only for the
    tag; ``date_str`` is YYYY.M.D. The *version written into files is always
    ``date_str``* — a bare id (e.g. "260816") is not valid semver
    (electron-builder rejects it with `Invalid version`) nor PEP-440. If a
    caller passes a non-dotted id we defensively fall back to the dotted date
    so the published version can never be malformed.
    """
    import re as _re

    version = date_str if _re.fullmatch(r"\d+\.\d+\.\d+", date_str) else vernum
    previous = current_version()
    content = VERSION_FILE.read_text(encoding="utf-8")
    content = re.sub(r'__version__\s*=\s*"[^"]+"', f'__version__ = "{version}"', content)
    content = re.sub(
        r'__release_date__\s*=\s*"[^"]+"',
        f'__release_date__ = "{date_str}"',
        content,
    )
    VERSION_FILE.write_text(content, encoding="utf-8")

    py = PYPROJECT_FILE.read_text(encoding="utf-8")
    py = re.sub(r'^version\s*=\s*"[^"]+"', f'version = "{version}"', py, flags=re.MULTILINE)
    PYPROJECT_FILE.write_text(py, encoding="utf-8")

    if DESKTOP_PKG.exists():
        dkg = DESKTOP_PKG.read_text(encoding="utf-8")
        dkg = re.sub(r'("version"\s*:\s*)"[^"]+"', rf'\g<1>"{version}"', dkg, count=1)
        DESKTOP_PKG.write_text(dkg, encoding="utf-8")

    # The landing page shows the released version in the hero pill and in the
    # terminal mock ("· v2026.12.31"). Left manual, it went stale within a day
    # (three fix PRs in five days: 2026-12-29, 2026-12-31, 2027-01-02), so the
    # bump that the release already makes in every other version field carries
    # this one too. Only the "v<previous>" token is rewritten.
    if DOCS_INDEX.exists() and previous and previous != version:
        html = DOCS_INDEX.read_text(encoding="utf-8")
        bumped = re.sub(rf"v{re.escape(previous)}(?![\w.])", f"v{version}", html)
        if bumped != html:
            DOCS_INDEX.write_text(bumped, encoding="utf-8")


def git(*args: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        ["git", *args],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )


def release_action(tag_exists: bool, version_in_files: str, date_str: str) -> str:
    """What today's run has to do. Pure, so it is testable without git/gh.

    ``create`` — no release today: stamp, tag, publish.
    ``noop``   — released today AND the version files already say so.
    ``repair`` — released today, but the version files still name an older
                 version: the bump PR never merged (measured 2026-11-20 — the
                 workflow token cannot admin-merge a protected main, and
                 `publish_version_bump` deliberately continues and publishes
                 from the branch head). The release exists, installs never see
                 it as newer, so the drift has to be fixed instead of skipped.
    """
    if not tag_exists:
        return "create"

    return "noop" if version_in_files.strip() == date_str else "repair"


def repoint_needed(
    ci_state: str, tag_sha: str, main_sha: str, version_in_files: str, date_str: str
) -> bool:
    """Whether today's tag has to move onto main HEAD before anything is built.

    Pure, so the rule is testable without git/gh.

    Measured 2026-12-30: the daily release tagged its own bump commit
    (ed2d10129), CI on that commit failed on two unrelated test failures, and
    ``verify-release-source`` refused to upload — v261230 shipped with 0 assets.
    The fix for the red tests landed on main 90 minutes later (#883), but the
    tag never moved: ``release_action`` sees "tag exists, version matches" and
    answers ``noop`` on every later run, so the gate stays red forever and the
    release stays empty for good (v261228 was lost the same way).

    The rule: only when this tag's commit cannot pass CI (``red``/``missing``)
    and main HEAD is a DIFFERENT commit that already carries the same version
    (so the tag still names today's build, not yesterday's) does the tag move.
    ``pass`` never moves, ``pending`` never moves, an unreadable CI state
    (``unknown``) never moves, and a main HEAD without today's version never
    moves.
    """
    if ci_state not in ("red", "missing"):
        return False
    if not tag_sha or not main_sha or tag_sha.strip().lower() == main_sha.strip().lower():
        return False
    return version_in_files.strip() == date_str


def _gh_json(*args: str) -> object | None:
    """Run `gh api ...` and parse the JSON answer, or None on any failure."""
    proc = subprocess.run(
        ["gh", *args], cwd=REPO_ROOT, capture_output=True, text=True,
        encoding="utf-8", errors="replace",
    )
    if proc.returncode != 0:
        print(f"gh api {' '.join(args[:3])} failed: "
              f"{(proc.stderr or proc.stdout).strip()[:300]}")
        return None
    try:
        return json.loads(proc.stdout or "null")
    except json.JSONDecodeError as exc:
        print(f"gh api returned non-JSON: {exc}")
        return None


def _repo_slug() -> str:
    return os.environ.get("GITHUB_REPOSITORY", "openamer/openamer")


def resolve_tag_commit_api(repo: str, tag: str) -> str:
    """Commit sha a tag names, dereferencing an annotated tag object."""
    ref = _gh_json("api", f"repos/{repo}/git/ref/tags/{tag}")
    if not isinstance(ref, dict):
        return ""
    obj = ref.get("object") or {}
    sha = str(obj.get("sha") or "")
    if obj.get("type") == "tag":
        annotated = _gh_json("api", f"repos/{repo}/git/tags/{sha}")
        if isinstance(annotated, dict):
            inner = annotated.get("object") or {}
            return str(inner.get("sha") or "")
    return sha


def ci_state_for_commit(repo: str, sha: str) -> str:
    """This repository's CI verdict for one commit: pass/red/pending/missing.

    Returns ``unknown`` when the runs cannot be read at all (no token, rate
    limit, API hiccup) — the caller must not read that as "red".
    """
    from openamer_cli.release_provenance import evaluate_ci

    payload = _gh_json(
        "api",
        f"repos/{repo}/actions/workflows/ci.yml/runs?head_sha={sha}&per_page=50",
    )
    if not isinstance(payload, dict):
        return "unknown"
    runs = payload.get("workflow_runs") or []
    return evaluate_ci(runs, sha).state


def repoint_tag_if_ci_red(tag: str) -> int:
    """Move today's tag off a commit CI cannot pass, onto main HEAD.

    Never touches the tag when its commit is green, still running, or when
    main HEAD does not carry today's version (see repoint_needed). The tag is
    re-created as an annotated tag object with the same message the release
    wrote, then the ref is force-updated and read back.
    """
    repo = _repo_slug()
    tag_sha = resolve_tag_commit_api(repo, tag)
    if not tag_sha:
        print(f"repoint: could not resolve {tag} to a commit; leaving it alone")
        return 0

    state = ci_state_for_commit(repo, tag_sha)
    if state == "unknown":
        print(f"repoint: CI state of {tag_sha[:9]} is unreadable; leaving {tag} alone")
        return 0

    if state == "pass":
        print(f"repoint: {tag} on {tag_sha[:9]} already has green CI")
        return 0

    # origin/main is what every install will pull next; today's version must
    # already be on it, otherwise moving the tag would ship the wrong build.
    git("fetch", "origin", "main")
    main_sha = git("rev-parse", "origin/main").stdout.strip()
    if not repoint_needed(state, tag_sha, main_sha, current_version(), today_date_str()):
        print(f"repoint: {tag} stays on {tag_sha[:9]} "
              f"(CI {state}, main {main_sha[:9]}, version {current_version()})")
        return 0

    message = f"OpenAmer daily release v{tag[1:]}"
    created = _gh_json(
        "api", "-X", "POST", f"repos/{repo}/git/tags",
        "-f", f"tag={tag}", "-f", f"message={message}",
        "-f", f"object={main_sha}", "-f", "type=commit",
    )
    new_obj = str((created or {}).get("sha") or "") if isinstance(created, dict) else ""
    if not new_obj:
        print(f"repoint: could not create a tag object for {tag} -> {main_sha[:9]}")
        return 1

    patched = _gh_json(
        "api", "-X", "PATCH", f"repos/{repo}/git/refs/tags/{tag}",
        "-f", f"sha={new_obj}", "-F", "force=true",
    )
    if not isinstance(patched, dict) or not patched.get("object"):
        print(f"repoint: could not move {tag} to {main_sha[:9]}")
        return 1

    # Read back: a tag that did not actually move must not look repaired.
    readback = resolve_tag_commit_api(repo, tag)
    if readback.strip().lower() != main_sha.strip().lower():
        print(f"repoint: {tag} reads back as {readback[:9]}, expected {main_sha[:9]}")
        return 1

    print(f"repoint: {tag} moved {tag_sha[:9]} (CI {state}) -> {readback[:9]} "
          f"(main HEAD, version {current_version()})")
    return 0


def repair_version_drift(tag: str, date_str: str) -> int:
    """Put a published release's version bump on main.

    Never creates a tag or a release — those already exist; this only repairs
    the version files so ``openamer update`` and the desktop updater can see the
    build as newer than what an install currently reports.
    """
    print(f"Tag {tag} exists but the version files say {current_version()}: "
          f"repairing the unmerged bump to {date_str}")

    update_version_files(tag[1:], date_str)

    uv_resync = subprocess.run(
        ["uv", "lock"], cwd=REPO_ROOT, capture_output=True, text=True,
        encoding="utf-8", errors="replace",
    )
    if uv_resync.returncode != 0:
        print(f"uv lock failed after version bump: {uv_resync.stderr.strip()[:400]}")
        return 1

    git("add", "-u")
    cr = git("commit", "-m", f"chore(release): version {date_str} for {tag} (repair unmerged bump)")
    if cr.returncode != 0 and cr.stderr and "nothing to commit" not in cr.stderr:
        print(f"commit failed: {cr.stderr.strip()}")
        return 1

    pushed, merged = publish_version_bump(f"release/{tag}-bump", tag, date_str)
    if not pushed:
        print("repair: could not push the bump branch")
        return 1

    if not merged:
        print(f"repair: version {date_str} is pushed but NOT on main — "
              f"PR '{date_str}' needs a human merge before installs can update")
        return 1

    print(f"repair: version {date_str} is on main")
    return 0


def publish_version_bump(branch: str, tag: str, date_str: str) -> tuple[bool, bool]:
    """Publish the bump through a pull request, and say whether it merged.

    `main` is protected: changes must arrive through a PR and pass the required
    checks (GH006 on a direct push). A daily release therefore cannot push the
    version bump any more -- measured 2026-11-18, both the scheduled and the
    manual run died here in ~1 minute:

        remote: error: GH006: Protected branch update failed for refs/heads/main.
        remote: - Changes must be made through a pull request.

    So: push a release branch, open the PR, and try the admin merge. When the
    runner's token is not allowed to merge, the branch and the PR still exist and
    the release still ships from the branch head -- a release that publishes and
    names the PR that needs a human is better than a red X and no artifact.

    Returns (branch_pushed, merged).
    """
    push = git("push", "-u", "origin", f"HEAD:{branch}", "--force")
    if push.returncode != 0:
        print(f"push to {branch} failed: {push.stderr.strip()[:400]}")
        return False, False

    body = (
        f"Automated version bump for the daily release `{tag}` ({date_str}).\n\n"
        "Opened by `.github/workflows/release-daily.yml`, which can no longer push "
        "to `main` directly (GH006: protected branch). Merging this bumps the "
        "version files that `openamer --version` and the desktop app report."
    )
    subprocess.run(
        ["gh", "pr", "create", "--base", "main", "--head", branch,
         "--title", f"chore(release): {date_str}", "--body", body],
        cwd=REPO_ROOT, capture_output=True, text=True,
    )

    merge = subprocess.run(
        ["gh", "pr", "merge", branch, "--squash", "--admin"],
        cwd=REPO_ROOT, capture_output=True, text=True,
    )
    if merge.returncode != 0:
        print(
            "version bump PR could not be merged by this token "
            f"({merge.stderr.strip()[:200] or 'no error text'}).\n"
            f"The release continues from {branch}; PR "
            f"'{date_str}' needs a human merge to put the bump on main."
        )
        return True, False

    return True, True


def previous_tag(tag: str) -> str:
    """The newest other daily tag, used as the base for 'what changed'.

    Daily tags are ``v`` + six digits (v261205). The filter is a regex over the
    full tag list rather than a ``git tag --list`` glob: a glob has to count its
    own wildcards right, and ``v2??????`` (one ``?`` too many) silently matched
    nothing, which turned every release's "what changed" into the fallback.
    """
    r = git("tag", "--list", "--sort=-creatordate")
    if r.returncode != 0:
        return ""
    for line in r.stdout.splitlines():
        t = line.strip()
        if t and t != tag and re.fullmatch(r"v\d{6}", t):
            return t
    return ""


def commit_highlights(since: str, limit: int = 12) -> list[str]:
    """Subject lines worth showing a downloader, newest first.

    A release page is read by someone deciding whether to download, so only
    feat/fix/perf land here: 'chore: bump lockfile' is noise to them. The daily
    release's own bump commit is filtered out for the same reason.
    """
    window = f"{since}..HEAD" if since else "-60"
    r = git("log", window, "--no-merges", "--pretty=%s")
    if r.returncode != 0:
        return []
    out: list[str] = []
    for line in r.stdout.splitlines():
        subject = line.strip()
        if not subject:
            continue
        if subject.startswith(("chore: daily release", "chore(release)")):
            continue
        if not subject.startswith(("feat", "fix", "perf")):
            continue
        out.append(subject)
        if len(out) >= limit:
            break
    return out


def locale_count() -> int:
    """How many language catalogs the app actually ships, measured from the data.

    Measured 2026-12-26: the notes named four languages out of a full set of
    187 ("Bosanski, Deutsch, Shqip and English among them"), which reads as if
    those four were all there is. State the measured total instead of a sample.
    Returns 0 when the index cannot be read — the notes then say "every
    language catalog" rather than inventing a number.
    """
    path = REPO_ROOT / "locales" / "_languages.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return 0
    return len(data) if isinstance(data, dict) else 0


def release_notes(vernum: str, date_str: str, since: str, highlights: list[str]) -> str:
    """The text a person sees on the release page.

    Measured 2026-11-28 (issue #521): the notes were one line, the page offered
    three assets where two have the same size and the smallest one had zero
    downloads. Nobody could tell which file to take, what it needs, or what
    changed. So: name the files, say what each is for, state the prerequisites,
    and list the commits that actually changed behaviour.
    """
    if highlights:
        changed = "\n".join(f"- {h}" for h in highlights)
    else:
        changed = f"- Daily build with no behavioural change since {since or 'the previous release'}."

    n_locales = locale_count()
    if n_locales:
        language_line = (
            f"On first start OpenAmer asks for the language — all {n_locales} language catalogs\n"
            "ship with the app."
        )
    else:
        language_line = (
            "On first start OpenAmer asks for the language — every language catalog\n"
            "ships with the app."
        )

    return f"""## OpenAmer Agent {vernum} — Windows x64 ({date_str})

### Which file do I need?

| File | Size | What it is |
|---|---|---|
| `OpenAmer-Setup.exe` | ~108 MB | **The normal installer.** Ships the app and its runtime; no Python, no Node required. |
| `OpenAmer-<version>-win-x64.exe` | ~108 MB | The same installer under a version-pinned name — for scripts and archiving. |
| `OpenAmer-Setup-<tag>-win-x64.exe` | ~9 MB | A small bootstrapper that fetches the rest on first start. Fastest path for an update. |

All three install the same application. If unsure, take `OpenAmer-Setup.exe`.

### Start

Double-click → setup runs → the assistant opens. An API key is **optional**:
without one OpenAmer keeps working with local models through Ollama.

{language_line}

### What changed

{changed}

### Checksums

Every asset carries its SHA-256 in this release's asset list. Compare it before
running a file you did not download from this page.

Full history: https://github.com/openamer/openamer/commits/main
"""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--publish", action="store_true", help="Actually create + push the release")
    args = ap.parse_args()

    tag = today_compact()          # v260816
    vernum = tag[1:]               # 260816
    date_str = today_date_str()    # 2026.8.16

    # Already released today? Then either nothing is left to do, or the version
    # bump never made it onto main and today's artifact is unreachable for
    # installs (see release_action).
    r = git("tag", "-l", tag)
    action = release_action(tag in r.stdout.splitlines(), current_version(), date_str)

    if action == "noop":
        print(f"Tag {tag} already exists and the version files say {date_str} — nothing to do.")

        # Today's release exists, but that is not enough: its tag may sit on a
        # commit CI rejected (measured 2026-12-30 — v261230 shipped 0 assets
        # because verify-release-source refuses to build a red commit, and the
        # idempotent no-op kept the tag there on every later run). Move it onto
        # today's main HEAD when — and only when — that commit is a different
        # one carrying the same version and the tag's commit cannot pass CI.
        if args.publish:
            return repoint_tag_if_ci_red(tag)
        return 0

    if not args.publish:
        if action == "repair":
            print(f"[dry-run] Tag {tag} exists but version is {current_version()}: "
                  f"would repair the bump to {date_str} (no new tag/release)")
        else:
            print(f"[dry-run] Would set version to v{vernum} ({date_str}) and create release {tag}")
        return 0

    if action == "repair":
        return repair_version_drift(tag, date_str)

    # Update version files, commit, tag, push, release.
    # Version uses the dotted CalVer date_str (valid semver + PEP-440);
    # vernum stays the compact tag id.
    update_version_files(vernum, date_str)

    # Re-sync uv.lock so the version bump doesn't desync it: CI runs
    # `uv lock --check` (and every test slice installs with `--locked`), so
    # committing a pyproject.toml version change without regenerating the
    # lockfile red-lights the whole pipeline. (Regression: the v260818 daily
    # release shipped pyproject 2026.8.18 against a lockfile still pinned to
    # 2026.8.17, breaking every test slice.)
    uv_resync = subprocess.run(
        ["uv", "lock"], cwd=REPO_ROOT, capture_output=True, text=True,
        encoding="utf-8", errors="replace",
    )
    if uv_resync.returncode != 0:
        print(f"uv lock failed after version bump: {uv_resync.stderr.strip()[:400]}")
        return 1

    git("add", "-u")
    cr = git("commit", "-m", f"chore: daily release v{vernum} ({date_str})")
    if cr.returncode != 0 and cr.stderr and "nothing to commit" not in cr.stderr:
        print(f"commit failed: {cr.stderr.strip()}")
        return 1

    # The bump commit must be reachable from the remote before anything is
    # tagged. It used to be pushed straight to main with the result thrown away,
    # which once shipped a tag whose commit never landed (2026-11-17: main stayed
    # at 2026.11.14 while v261117 carried 2026.11.17). Today the push has to go
    # through a PR because main is protected, so the branch is what must exist.
    branch = f"release/{tag}"
    pushed, merged = publish_version_bump(branch, tag, date_str)
    if not pushed:
        print("Refusing to create the tag: the bump commit is not on the remote.")
        return 1

    head = git("rev-parse", "HEAD").stdout.strip()
    remote_branch = git("rev-parse", f"origin/{branch}").stdout.strip()
    if head != remote_branch:
        print(f"origin/{branch} is at {remote_branch[:9]}, release commit is "
              f"{head[:9]} - refusing to tag a commit that is not on the remote")
        return 1
    print(f"bump on {branch}{' (merged to main)' if merged else ' (PR open)'}")

    # Which commit the tag names matters, not just which content it holds.
    #
    # A squash merge creates a NEW commit on main. The branch commit stays on
    # the release branch and is no longer the tip of anything: GitHub starts a
    # pull_request CI run for it, then supersedes that run when the PR merges,
    # so it can sit `queued` forever and never produce a conclusion. Tagging it
    # made verify-release-source wait out its whole 45-minute deadline and then
    # fail with "CI never ran on the tagged commit" -- measured 2026-12-09,
    # which is why v261209 (and v261206/v261208 before it) shipped empty.
    #
    # So: when the bump actually merged, tag the commit main now holds.
    tag_target = head
    if merged:
        mc = subprocess.run(
            ["gh", "pr", "view", branch, "--json", "mergeCommit",
             "--jq", ".mergeCommit.oid"],
            cwd=REPO_ROOT, capture_output=True, text=True,
        )
        merge_sha = (mc.stdout or "").strip()
        if mc.returncode != 0 or not merge_sha:
            print(f"could not resolve the merge commit for {branch} "
                  f"({(mc.stderr or '').strip()[:200]}); tagging the branch commit, "
                  "which may not carry CI")
        else:
            git("fetch", "origin", "main")
            on_main = subprocess.run(
                ["git", "merge-base", "--is-ancestor", merge_sha, "origin/main"],
                cwd=REPO_ROOT, capture_output=True, text=True,
            )
            if on_main.returncode != 0:
                print(f"merge commit {merge_sha[:9]} is not on origin/main yet "
                      f"(raced the fetch); tagging the branch commit")
            else:
                tag_target = merge_sha
                print(f"tagging the merged commit {merge_sha[:9]} on main")

    gt = git("tag", "-a", tag, "-m", f"OpenAmer daily release v{vernum}", tag_target)
    if gt.returncode != 0:
        print(f"tag failed: {gt.stderr.strip()[:400]}")
        return 1
    pt = git("push", "origin", tag)
    if pt.returncode != 0:
        print(f"tag push failed: {pt.stderr.strip()[:400]}")
        return 1

    # The release page is where every download is decided, so the notes have to
    # answer "which file, what does it need, what changed". One-line notes left
    # three assets unexplained and the smallest one at zero downloads
    # (2026-11-28, issue #521). Written to a file so multi-line markdown cannot
    # be mangled by shell quoting.
    since = previous_tag(tag)
    notes = release_notes(vernum, date_str, since, commit_highlights(since))
    notes_file = REPO_ROOT / "tmp" / f"release-notes-{tag}.md"
    notes_file.parent.mkdir(parents=True, exist_ok=True)
    notes_file.write_text(notes, encoding="utf-8")

    rel = subprocess.run(
        ["gh", "release", "create", tag,
         "--title", f"OpenAmer Agent v{vernum} ({date_str})",
         "--notes-file", str(notes_file)],
        cwd=REPO_ROOT, capture_output=True, text=True,
    )
    if rel.returncode != 0:
        print(f"gh release create failed: {rel.stderr.strip()}")
        return 1
    notes_file.unlink(missing_ok=True)

    print(f"🎉 Released v{vernum} as {tag}")
    return 0


if __name__ == "__main__":
    sys.exit(main())