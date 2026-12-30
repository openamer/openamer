#!/usr/bin/env python3
"""Publish translated desktop locales — the step the pipeline never had.

Measured 2026-11-18: `scripts/i18n_converge.py` (cron `i18n Converge to 100%`)
delivers finished translations into the **working tree** and stops there. No
git, no PR. The result was 9,612 finished strings across 38 locales sitting
unpublished until someone noticed, while users kept reading English. The same
gap refilled within the hour (gl/ii/nv, 188 strings).

This script closes it: gate, branch, commit, push, PR — idempotent, so every run
adds a commit to the same rolling PR instead of opening a new one.

    python scripts/i18n_publish.py                 # publish every dirty locale
    python scripts/i18n_publish.py --dry-run       # show the plan, change nothing
    python scripts/i18n_publish.py --locales gl,ii # restrict

Exit codes: 0 published or nothing to do, 3 refused by the quality gate,
1 anything else.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

# Every console child this script starts (git, gh, python) allocates a console.
# On Windows 11 that allocation goes to the *default terminal application*, and
# while that is Windows Terminal each one opens a new tab and raises the window,
# stealing the user's focus mid-keystroke. Measured 2026-12-06: this publish path
# alone produced ~11 focus-stealing terminal tabs per minute. CREATE_NO_WINDOW
# keeps every child on a hidden console. No-op off Windows.
_NOWIN = {"creationflags": subprocess.CREATE_NO_WINDOW} if os.name == "nt" else {}

REPO = Path(os.environ.get("OPENAMER_REPO") or Path(__file__).resolve().parent.parent)
I18N_REL = Path("apps") / "desktop" / "src" / "i18n"
BRANCH = "i18n/rolling"
# Title of the single rolling PR, and the search that finds it again. Both live
# here so the create call and the lookup can never drift apart.
ROLLING_TITLE = "feat(i18n): publish translated catalogs (rolling)"
ROLLING_SEARCH = "in:title rolling"
WORKTREE = Path(os.environ.get("OPENAMER_I18N_WT", r"C:\Users\damir\oa_i18n_wt"))
GH = shutil.which("gh") or "gh"

sys.path.insert(0, str(Path(__file__).resolve().parent))
from i18n_verify_locales import repeated_stem  # noqa: E402


def log(msg: str) -> None:
    print(f"[i18n-publish] {msg}", flush=True)


def git(*args: str, timeout: int = 120, cwd: Path | None = None) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=str(cwd or REPO), capture_output=True,
                          text=True, encoding="utf-8", errors="replace", timeout=timeout,
                          **_NOWIN)


def dirty_locales() -> list[str]:
    """Locale files the pipeline has written but nobody published."""
    st = git("status", "--porcelain", "--", str(I18N_REL))
    out = []
    for line in st.stdout.splitlines():
        path = line[3:].strip().strip('"')
        if path.endswith(".ts") and ".test." not in path:
            out.append(Path(path).stem)
    return sorted(set(out))


def problems_of(row: dict) -> list[str]:
    """Every reason this single locale may not ship, as short phrases."""
    if "fatal" in row:
        return [str(row["fatal"])[:80]]
    problems = []
    if row.get("parse_errors"):
        problems.append("parse")
    if row.get("broken_placeholders"):
        problems.append(f"{len(row['broken_placeholders'])} broken placeholders")
    if row.get("brand"):
        problems.append("brand")
    if row.get("dup_stem"):
        problems.append(f"{len(row['dup_stem'])} repeated stem")
    if row.get("doubled_plural"):
        problems.append(f"{len(row['doubled_plural'])} doubled plural noun")
    if row.get("missing_sections"):
        problems.append(f"{len(row['missing_sections'])} missing")
    if row.get("extra"):
        problems.append(f"{len(row['extra'])} extra")
    if row.get("wrong_script"):
        problems.append(f"{len(row['wrong_script'])} in the wrong "
                        "writing system (mistranslation)")
    return problems


def judge(rows: list[dict]) -> tuple[bool, str]:
    """Decide from the verifier's JSON whether a batch may be published.

    Pure on purpose: the decision is the part that must be testable without a
    live git remote, node, or 186 locale files.
    """
    bad = [f"{row.get('locale')}: {', '.join(p)}" for row in rows if (p := problems_of(row))]
    if bad:
        return False, "; ".join(bad[:6])
    return True, f"{len(rows)} locale(s) clean"


def split_verdict(rows: list[dict]) -> tuple[list[str], list[str], list[str]]:
    """Sort the verifier's rows into shippable locales and rejected ones.

    One incomplete catalogue must not hold back the 180 that are done. Measured
    2026-11-23: a single locale missing 226 new keys refused every rolling batch,
    so finished translations sat on disk while users kept reading English.

    Returns ``(clean, rejected_messages, rejected_codes)``. The codes travel with
    the messages because holding a locale back is not enough on its own: one that
    already reached the branch on an earlier run keeps its old bytes there.
    """
    clean, rejected, codes = [], [], []
    for row in rows:
        problems = problems_of(row)
        if problems:
            rejected.append(f"{row['locale']}: {', '.join(problems)}")
            codes.append(row["locale"])
        else:
            clean.append(row["locale"])
    return clean, rejected, codes


def verify_rows(locales: list[str]) -> tuple[list[dict] | None, str]:
    """Run the verifier once and hand back its per-locale rows."""
    r = subprocess.run([sys.executable, str(REPO / "scripts" / "i18n_verify_locales.py"),
                        *locales, "--json"], cwd=str(REPO), capture_output=True,
                       text=True, encoding="utf-8", errors="replace", timeout=1800,
                       **_NOWIN)
    if r.returncode != 0 and not r.stdout.strip():
        return None, f"verifier failed: {(r.stderr or '')[-200:]}"
    try:
        return json.loads(r.stdout), ""
    except json.JSONDecodeError:
        return None, "verifier produced no JSON"


def gate(locales: list[str]) -> tuple[bool, str]:
    """Refuse to publish a locale the verifier rejects.

    The gate is `i18n_verify_locales.py` with the 2026-11-18 fix (variables, not
    translated words). Publishing without it is how wrong-script translations
    reached main before.
    """
    rows, err = verify_rows(locales)
    if rows is None:
        return False, err
    return judge(rows)


def open_pr() -> tuple[str, str]:
    """Return ``(url, headRefName)`` of the open rolling PR, or ``("", "")``.

    Matches on the PR TITLE, not on the branch name. The branch name is
    generated with a timestamp whenever no open PR was found, so a head-based
    lookup can never find the PR it created on the previous run: the first
    miss (e.g. after #437 merged) turned every subsequent pass into a new
    branch and a new PR. Measured 2026-11-21: 17 open rolling PRs, each holding
    a different slice of the same work, none of them accumulating.
    """
    r = subprocess.run([GH, "pr", "list", "--state", "open",
                        "--search", ROLLING_SEARCH, "--limit", "10",
                        "--json", "number,url,headRefName"],
                       cwd=str(REPO), capture_output=True,
                       text=True, encoding="utf-8", errors="replace", timeout=120,
                       **_NOWIN)
    try:
        rows = json.loads(r.stdout or "[]")
    except json.JSONDecodeError:
        return "", ""
    if not rows:
        return "", ""
    row = rows[0]
    return row.get("url", ""), row.get("headRefName", "")


def foreign_script_codes() -> set[str] | None:
    """Locales the language guard rejects as foreign-script contaminated.

    The verifier's ``wrong_script`` only knows the 19 non-Latin locales, so a
    catalog that should be Latin but carries another writing system passes it.
    Measured 2026-12-05: ``ae`` (160 values with Greek letters), ``oj`` (30 with
    Inuktitut syllabics) and ``dv`` (36 mixing Tamil, Ethiopic and Myanmar) went
    through this gate and turned the blocking CI guard red afterwards. The guard
    is the authority — same 1.0% threshold, same baseline — so the publish gate
    asks it directly instead of re-deriving a weaker rule.

    An empty result on a broken guard run is indistinguishable from "no
    violations", so the return code is part of the contract: a non-zero exit
    with no parsable section is reported as a refusal, never as a clean pass.
    """
    r = subprocess.run(
        [sys.executable, str(REPO / "scripts" / "i18n_language_guard.py"),
         "check", "--all"],
        cwd=str(REPO), capture_output=True, text=True,
        encoding="utf-8", errors="replace", timeout=900, **_NOWIN)
    codes: set[str] = set()
    for line in (r.stdout or "").splitlines():
        # The "NEW violations" section: "  ae: 6.39% foreign"
        m = re.match(r"^\s{2}([a-z]{2,3}):\s+[\d.]+%\s+foreign\s*$", line)
        if m:
            codes.add(m.group(1))
            continue
        # A table row: "  ae     6.39%  foreign   160/ 2502  NEW"
        m = re.match(r"^\s{2}([a-z]{2,3})\s+[\d.]+%\s+foreign\s+\d+\s*/\s*\d+\s+NEW\s*$",
                     line)
        if m:
            codes.add(m.group(1))
    if r.returncode != 0 and not codes:
        log("gate: language guard failed without a parsable verdict")
        return None
    return codes


def publish(locales: list[str], dry: bool) -> int:
    rows, err = verify_rows(locales)
    if rows is None:
        log(f"gate: REFUSED — {err}")
        return 3
    clean, rejected, rejected_codes = split_verdict(rows)
    if rejected:
        log(f"gate: holding back {len(rejected)} locale(s) — {'; '.join(rejected[:6])}")
    foreign = foreign_script_codes()
    if foreign is None:
        log("gate: REFUSED — the language guard gave no verdict")
        return 3
    held = [c for c in clean if c in foreign]
    if held:
        log(f"gate: holding back {len(held)} locale(s) the language guard rejects "
            f"(>1% foreign script): {', '.join(sorted(held)[:8])}")
        clean = [c for c in clean if c not in foreign]
    if not clean:
        log("gate: REFUSED — no locale passed verification")
        return 3
    locales = clean
    log(f"gate: pass — {len(locales)} locale(s) clean")
    if dry:
        log(f"dry run — would publish {len(locales)} locale(s): {', '.join(locales)}")
        return 0

    git("fetch", "-q", "origin", "main", timeout=180)
    git("worktree", "unlock", str(WORKTREE))
    git("worktree", "remove", "--force", "--force", str(WORKTREE))
    git("worktree", "prune")
    add = git("worktree", "add", "--detach", "--force", str(WORKTREE), "origin/main")
    if add.returncode != 0:
        log(f"worktree add failed: {(add.stderr or add.stdout)[-300:]}")
        return 1

    try:
        base = git("-C", str(WORKTREE), "rev-parse", "HEAD").stdout.strip()
        # Continue the rolling branch ONLY while its PR is still open. Once that
        # PR merges, the branch tip is already inside main: appending to it would
        # base the next PR on an older main for no reason. Measured 2026-11-18:
        # PR #437 merged, the branch stayed behind, and the next batch needed a
        # fresh branch instead of a commit on the merged one.
        url, open_head = open_pr()
        # Reuse the existing PR's branch. It is normally ``i18n/rolling``, but a
        # run that once missed the PR created a timestamped branch; continuing
        # THAT branch is what turns the next 17 passes into commits instead of
        # 17 separate PRs.
        branch = open_head if url else f"{BRANCH}-{datetime.now(timezone.utc):%Y%m%d-%H%M}"
        existing = git("ls-remote", "--heads", "origin", branch).stdout.split()
        if existing and url:
            git("-C", str(WORKTREE), "fetch", "-q", "origin", branch, timeout=180)
            git("-C", str(WORKTREE), "checkout", "-q", "-B", branch, "FETCH_HEAD")

        copied = 0
        for loc in locales:
            src = REPO / I18N_REL / f"{loc}.ts"
            dst = WORKTREE / I18N_REL / f"{loc}.ts"
            if not src.exists():
                continue
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            copied += 1

        # A locale held back on THIS run may already sit on the branch from an
        # earlier run of the same PR. Leaving that copy in place is right while it
        # is clean — it is the last known-good state — but a copy that repeats a
        # stem word must not survive there. Measured 2026-12-04: `lu` reached the
        # branch as `mpindupindupu`, `check:test:ui` went red, and every re-push
        # kept the bad bytes because "holding back" only meant "do not copy".
        reverted = 0
        for loc in [*rejected_codes, *held]:
            rel = I18N_REL / f"{loc}.ts"
            path = WORKTREE / rel
            if path.is_file() and repeated_stem(path):
                git("-C", str(WORKTREE), "checkout", base, "--", str(rel))
                reverted += 1
        if reverted:
            log(f"reset {reverted} held-back locale(s) to the base commit")

        if not git("-C", str(WORKTREE), "status", "--porcelain").stdout.strip():
            log("nothing to publish — origin already carries these bytes")
            return 0

        stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        # The dashboard index is generated FROM the catalogs, so it goes stale
        # the moment this commit lands. Rebuild it in the same worktree and ship
        # it in the same batch: measured 2026-11-29, the nightly watchdog went
        # red on test_build_language_index.py because a rolling PR carried the
        # catalogs but never their index -- a gate that can never go green.
        idx_paths: list[str] = []
        idx_script = WORKTREE / "scripts" / "build_language_index.py"
        if idx_script.is_file():
            built = subprocess.run([sys.executable, str(idx_script)],
                                   cwd=str(WORKTREE), capture_output=True, text=True,
                                   timeout=600, **_NOWIN)
            if built.returncode == 0:
                idx_paths = [p for p in ("website/static/api/languages.json",
                                         "website/docs/reference/languages.md")
                             if (WORKTREE / p).is_file()]
            else:
                log(f"index rebuild failed: {(built.stderr or '')[-300:]}")
        msg = (f"feat(i18n): publish translated catalogs ({stamp})\n\n"
               f"{copied} locale file(s) produced by the converge pipeline and\n"
               f"verified by scripts/i18n_verify_locales.py before publishing.\n"
               f"Locales: {', '.join(locales)}\n")
        git("-C", str(WORKTREE), "add", "--",
            *[str(I18N_REL / f"{l}.ts") for l in locales], *idx_paths)
        commit = git("-C", str(WORKTREE), "commit", "-q", "-m", msg)
        if commit.returncode != 0:
            log(f"commit failed: {(commit.stderr or commit.stdout)[-300:]}")
            return 1

        sha = git("-C", str(WORKTREE), "rev-parse", "HEAD").stdout.strip()
        push = git("-C", str(WORKTREE), "push", "-q", "origin",
                   f"HEAD:refs/heads/{branch}", timeout=300)
        if push.returncode != 0:
            log(f"push failed: {(push.stderr or push.stdout)[-300:]}")
            return 1
        log(f"pushed {sha[:10]} ({copied} file(s), base {base[:10]}) to {branch}")

        if not url:
            created = subprocess.run(
                [GH, "pr", "create", "--base", "main", "--head", branch,
                 "--title", ROLLING_TITLE,
                 "--body", "Rolling PR written by `scripts/i18n_publish.py`.\n\n"
                           "Each commit is one converge batch that already passed\n"
                           "`scripts/i18n_verify_locales.py` (placeholder variables,\n"
                           "leaf set, brand names, parse). Nothing here is hand-edited."],
                cwd=str(REPO), capture_output=True, text=True, encoding="utf-8",
                errors="replace", timeout=300, **_NOWIN)
            url = (created.stdout or "").strip().splitlines()[-1] if created.stdout else ""
            log(f"opened PR {url or '? ' + (created.stderr or '')[-200:]}")
        else:
            log(f"updated PR {url}")
        return 0
    finally:
        git("worktree", "remove", "--force", str(WORKTREE))


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Publish verified locale translations.")
    ap.add_argument("--locales", default="", help="comma list; default = every dirty locale")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args(argv)

    locales = [x for x in args.locales.split(",") if x.strip()] or dirty_locales()
    if not locales:
        log("no dirty locale files — nothing to publish")
        return 0
    return publish([l.strip() for l in locales], args.dry_run)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
