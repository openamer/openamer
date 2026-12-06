#!/usr/bin/env python3
"""Cron entry point: converge the desktop locales toward full translation.

The real work lives in the repository (scripts/i18n_converge.py) because that is
where the catalogs are; this wrapper only forwards to it with a bounded budget so
the cron slot never runs unbounded.

It then PUBLISHES what the pass delivered. That step was missing until
2026-11-18: converge wrote finished translations into the working tree and
stopped, so 9,612 finished strings across 38 locales sat unpublished while users
kept reading English. `scripts/i18n_publish.py` gates each locale through
`i18n_verify_locales.py` and pushes to one rolling PR, so the work becomes
reviewable instead of invisible.

Exit code is the converge child's. Its stdout and stderr are streamed straight
into the cron run log, so a slot that runs long shows progress instead of a bare
traceback at the cap.
"""
import json
import os
import pathlib
import subprocess
import sys

# Console children of a cron script allocate a console. On Windows 11 that
# allocation is handed to the default terminal application, and while that is
# Windows Terminal every one of them opens a new tab and raises the window,
# stealing the user's keyboard focus mid-keystroke. Measured 2026-12-06:
# ~11 focus-stealing terminal tabs per minute from the cron fleet.
# CREATE_NO_WINDOW keeps every child on a hidden console. No-op off Windows.
_NOWIN = {"creationflags": subprocess.CREATE_NO_WINDOW} if os.name == "nt" else {}

REPO_CANDIDATES = [
    # canonical checkout — this is the git repo the catalog PRs are opened from
    pathlib.Path.home() / "AppData" / "Local" / "openamer-laptop" / "openamer-agent",
    # legacy copy: stale tree, no .git. Last resort only so the job never dies,
    # but it must not be the first choice — it does not carry keys added on main
    # (measured 2026-11-23: 192 keys missing there, so 184 locales stayed 192
    # keys short while the job kept "succeeding").
    pathlib.Path.home() / "openamer-repo",
]
REPO = next(
    (p for p in REPO_CANDIDATES if (p / "scripts" / "i18n_converge.py").is_file()),
    REPO_CANDIDATES[0],
)
TARGET = REPO / "scripts" / "i18n_converge.py"
PUBLISH = REPO / "scripts" / "i18n_publish.py"

if not TARGET.is_file():
    print(f"missing {TARGET} - repository not present?", file=sys.stderr)
    raise SystemExit(2)

# 20 min, not 25: the converge child checks its deadline only *between*
# locales (scripts/i18n_converge.py:231), so the last locale can overshoot by a
# full translation pass (measured 2026-11-29: 147-364 s each). With 25 min that
# overshoot landed past the CAP_S cap below and the whole slot was killed; 20
# min leaves 10 min of headroom while still using most of the 30-min slot.
args = sys.argv[1:] or ["--budget-minutes", "20"]

# Wall-clock cap for the converge child, in seconds. A module constant (not a
# hidden magic number in the call below) so the timeout branch can be exercised
# on a real child in seconds instead of waiting half an hour.
CAP_S = 1800

# The converge child records one ledger row per locale it touches, with
# "delivered": true when a locale actually reached the catalogs. That makes
# delivery the only honest progress signal this wrapper can read: the child is
# killed at the cap, so it cannot report how much it did.
LEDGER = pathlib.Path(
    os.environ.get("OPENAMER_HOME")
    or (pathlib.Path.home() / "AppData" / "Local" / "openamer-laptop")
) / "reports" / "i18n-converge-ledger.jsonl"


def _delivered(ledger: pathlib.Path) -> int:
    """Count ledger rows that recorded a real delivery so far."""
    total = 0
    try:
        with ledger.open(encoding="utf-8", errors="replace") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    if json.loads(line).get("delivered"):
                        total += 1
                except ValueError:
                    continue
    except OSError:
        return 0
    return total

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except (AttributeError, OSError):
    pass

# Both children must judge the SAME tree. `i18n_publish.py` resolves its own
# repo from OPENAMER_REPO and defaults to the legacy ~/openamer-repo, so without
# this the converge child writes translations into the canonical checkout while
# the publish gate reads the stale copy — and refuses a batch that was fine
# (measured 2026-11-23: gate answered "dv.broken: 1686 missing", a file that
# only exists in the legacy tree).
env = dict(os.environ, OPENAMER_REPO=str(REPO))

# Snapshot delivery before the pass: the cap branch below cannot trust the
# child's exit code (the child is killed), so progress is measured, not assumed.
delivered_before = _delivered(LEDGER)

# Stream the child instead of buffering it: a 25-minute pass that dies on the
# 1800 s cap used to leave nothing but a TimeoutExpired traceback, so there was
# no way to see how far it got. With inherited streams the cron log *is* the
# child's progress log.
try:
    rc = subprocess.run(
        [sys.executable, str(TARGET), *args], cwd=str(REPO), env=env, timeout=CAP_S,
        check=False, **_NOWIN,
    ).returncode
except subprocess.TimeoutExpired:
    # Do NOT bail out here. Bailing skipped the publish and index steps below,
    # so a capped slot published nothing AND left the language index stale --
    # which is what turned the nightly watchdog red on 2026-11-29. The converge
    # child writes its delivered locales to the cache incrementally (ledger
    # shows "delivered": true per locale), so whatever landed is publishable;
    # the publish gate still refuses anything invalid.
    print(f"converge hit the {CAP_S} s cap in {REPO} - publishing what already landed",
          file=sys.stderr)
    rc = 124

# Publish whatever this pass delivered. The gate decides what may ship, so a
# partial or failed converge is still safe: anything invalid is refused with a
# reason, and a clean batch reaches the rolling PR instead of rotting on disk.
if PUBLISH.is_file():
    p = subprocess.run([sys.executable, str(PUBLISH)], cwd=str(REPO), env=env,
                       capture_output=True, text=True, encoding="utf-8",
                       errors="replace", timeout=1800, **_NOWIN)
    if p.stdout:
        print(p.stdout)
    if p.returncode not in (0, 3):
        print((p.stderr or "")[-800:], file=sys.stderr)
else:
    print(f"publish step not present at {PUBLISH} - translations will stay local",
          file=sys.stderr)

# A slot that stops at the cap is this job's NORMAL operation while a backlog
# exists (31,871 real gaps across 35 locales on 2026-12-01), so "cap reached"
# alone must not be an error: the cron reported exit 124 on every run, which made
# a working job indistinguishable from a broken one and trained every reader to
# ignore it. What separates the two is measured delivery -- the same ledger the
# child writes. Cap + delivery = budgeted progress (0). Cap + nothing delivered =
# a slot that burned 30 minutes for nothing (1), which is the case worth an alert.
if rc == 124:
    gained = _delivered(LEDGER) - delivered_before
    if gained > 0:
        print(f"cap reached after delivering {gained} locale(s) - "
              f"budgeted slot, not a failure", file=sys.stderr)
        rc = 0
    else:
        print("cap reached with no locale delivered - the slot made no progress",
              file=sys.stderr)
        rc = 1

# The catalogs just changed, so the generated language index is stale now.
# Measured 2026-11-29: `test_build_language_index.py::test_artifacts_are_up_to_date`
# went red locally because this cron had filled three locales and nothing
# regenerated `website/docs/reference/languages.md`; the nightly watchdog then
# reported a failing test that no code change had caused. Regenerate in the
# same pass so the tree stays consistent with itself.
INDEX = REPO / "scripts" / "build_language_index.py"
if INDEX.is_file():
    idx = subprocess.run([sys.executable, str(INDEX)], cwd=str(REPO), env=env,
                         capture_output=True, text=True, encoding="utf-8",
                         errors="replace", timeout=600, **_NOWIN)
    if idx.returncode != 0:
        print("language index regeneration failed:", (idx.stderr or "")[-400:], file=sys.stderr)
    elif idx.stdout:
        print(idx.stdout.strip().splitlines()[0])

raise SystemExit(rc)
