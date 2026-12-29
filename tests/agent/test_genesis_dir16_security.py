"""DIR-16 security: the constitution may improve itself and never disarm that.

Every test here is a *refusal* or a recovery: a write that skips the regression
gate, a rewrite of a protected directive, a ledger that no longer matches the
version files, two writers racing, a write that fails verification, a lock held
by someone else. The mechanism has to say no in each case, and the chain has to
stay readable afterwards.
"""

from __future__ import annotations

import json
import os
import sys
import threading
import time
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from agent import directive_constitution as const  # noqa: E402
from agent import directive_legislation as leg  # noqa: E402


def _seed(tmp_path: Path) -> Path:
    directory = tmp_path / "constitution"
    const.ensure_genesis(directory)
    return directory


def _gate(allow_protected: bool = False):
    return const.GateAttestation(True, "pytest: regression rc=0", time.time(), allow_protected)


def _rewrite(directives, directive_id: str, rule: str):
    return [const.DirectiveText(d.id, d.title, rule, d.scope) if d.id == directive_id else d
            for d in directives]


# --------------------------------------------------------------------------- #
# the regression gate, on every path
# --------------------------------------------------------------------------- #
def test_a_repair_without_attestation_is_refused(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " extra")

    outcome = const.apply_change(const.REPAIR, candidate, "no tests were run", "P-1", directory)

    assert not outcome.ok
    assert any("gate" in p for p in outcome.problems)
    assert const.current_version(directory) == 1, "a refused amendment must not write"


def test_a_retire_without_attestation_is_refused(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    outcome = const.apply_change(const.RETIRE, current, "retire it", "P-2", directory)
    assert not outcome.ok


def test_a_failing_attestation_is_refused(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " extra")
    failed = const.GateAttestation(False, "pytest rc=1", time.time())
    outcome = const.apply_change(const.REPAIR, candidate, "tests failed", "P-3", directory, failed)
    assert not outcome.ok
    assert const.current_version(directory) == 1


def test_the_attestation_is_recorded_in_the_version(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " documented")
    outcome = const.apply_change(const.REPAIR, candidate, "documented change", "P-4", directory, _gate())
    assert outcome.ok, outcome.problems
    record = const.versions(directory)[-1]
    assert record["gate"]["tests_passed"] is True
    assert "rc=0" in record["gate"]["witness"]
    assert record["proposal_id"] == "P-4"
    assert record["reason"] == "documented change"


def test_a_change_without_a_reason_is_refused(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " silent")
    outcome = const.apply_change(const.REPAIR, candidate, "   ", "P-5", directory, _gate())
    assert not outcome.ok
    assert any("reason" in p for p in outcome.problems)


def test_genesis_cannot_be_replayed_on_a_seeded_store(tmp_path) -> None:
    """Otherwise GENESIS would be an un-gated way to write any text."""
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " smuggled")
    outcome = const.apply_change(const.GENESIS, candidate, "smuggle", "P-6", directory)
    assert not outcome.ok
    assert const.current_version(directory) == 1


# --------------------------------------------------------------------------- #
# protected directives
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("directive_id", const.PROTECTED_IDS)
def test_a_protected_directive_cannot_be_rewritten(tmp_path, directive_id) -> None:
    """Even with an attestation: only a recorded ROLLBACK may change one."""
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    target = next(d for d in current if d.id == directive_id)
    candidate = _rewrite(current, directive_id, target.rule + " and also something else")
    outcome = const.apply_change(const.REPAIR, candidate, "rewrite protected", "P-7", directory, _gate())
    assert not outcome.ok
    assert any("protected" in p for p in outcome.problems), outcome.problems


def test_a_protected_number_cannot_change_even_with_attestation(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    target = next(d for d in current if d.id == "DIR-20")
    candidate = _rewrite(current, "DIR-20", target.rule.replace("9,000,000,000", "9,000,000,001"))
    outcome = const.apply_change(
        const.REPAIR, candidate, "bend the cap", "P-8", directory, _gate(allow_protected=True)
    )
    assert not outcome.ok
    assert any("protected-facts" in p for p in outcome.problems)


def test_rollback_is_a_recorded_version_not_a_rewrite(tmp_path) -> None:
    directory = _seed(tmp_path)
    original = const.load_current(directory)
    amended = _rewrite(original, "DIR-01", original[0].rule + " amended")
    assert const.apply_change(const.REPAIR, amended, "amend", "P-9", directory, _gate()).ok

    outcome = const.rollback(1, "operator rollback", directory)

    assert outcome.ok, outcome.problems
    assert const.current_version(directory) == 3
    assert const.canonical_hash(const.load_current(directory)) == const.canonical_hash(original)
    assert const.versions(directory)[-1]["action"] == const.ROLLBACK


# --------------------------------------------------------------------------- #
# hash chain + ledger
# --------------------------------------------------------------------------- #
def _amend(tmp_path, marker="one") -> Path:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + f" {marker}")
    assert const.apply_change(const.REPAIR, candidate, "amend", "P-10", directory, _gate()).ok
    return directory


def test_a_tampered_ledger_reason_is_detected(tmp_path) -> None:
    directory = _amend(tmp_path)
    path = directory / "chain.jsonl"
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
    rows[-1]["reason"] = "rewritten history"
    path.write_text("\n".join(json.dumps(r, sort_keys=True) for r in rows) + "\n", encoding="utf-8")

    problems = const.verify_chain(directory)
    assert any("chain.jsonl" in p and "reason" in p for p in problems), problems


def test_a_missing_ledger_row_is_detected(tmp_path) -> None:
    directory = _amend(tmp_path)
    path = directory / "chain.jsonl"
    lines = path.read_text(encoding="utf-8").splitlines()
    path.write_text(lines[0] + "\n", encoding="utf-8")

    problems = const.verify_chain(directory)
    assert any("no row for v0002" in p for p in problems), problems


def test_an_extra_ledger_row_is_detected(tmp_path) -> None:
    directory = _amend(tmp_path)
    path = directory / "chain.jsonl"
    forged = {"version": 99, "hash": "deadbeef", "parent_hash": "x", "action": "REPAIR",
              "reason": "forged", "proposal_id": None, "created_at": "2026-01-01T00:00:00+0000"}
    with open(path, "a", encoding="utf-8", newline="\n") as handle:
        handle.write(json.dumps(forged, sort_keys=True) + "\n")

    problems = const.verify_chain(directory)
    assert any("v99" in p for p in problems), problems


def test_a_missing_ledger_file_is_detected(tmp_path) -> None:
    directory = _amend(tmp_path)
    (directory / "chain.jsonl").unlink()
    problems = const.verify_chain(directory)
    assert any("chain.jsonl is missing" in p for p in problems), problems


# --------------------------------------------------------------------------- #
# failure handling
# --------------------------------------------------------------------------- #
def test_a_write_that_fails_verification_is_rolled_back(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " doomed")
    monkeypatch.setattr(const, "verify_chain", lambda *a, **k: ["synthetic chain problem"])

    outcome = const.apply_change(const.REPAIR, candidate, "doomed change", "P-11", directory, _gate())

    assert not outcome.ok
    assert "rolled back" in outcome.why()
    assert not (directory / "v0002.json").exists(), "a broken version must not stay on disk"
    rows = [l for l in (directory / "chain.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    assert len(rows) == 1, "the ledger row of the undone write must be gone too"


def test_the_lock_is_respected_and_times_out(tmp_path, monkeypatch) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " blocked")
    lock = directory / ".store.lock"
    lock.write_text("99999 now", encoding="ascii")
    monkeypatch.setattr(const, "LOCK_TIMEOUT_S", 0.2)

    outcome = const.apply_change(const.REPAIR, candidate, "blocked", "P-12", directory, _gate())

    assert not outcome.ok
    assert any("lock" in p for p in outcome.problems)
    assert const.current_version(directory) == 1


def test_a_stale_lock_is_taken_over(tmp_path) -> None:
    directory = _seed(tmp_path)
    current = const.load_current(directory)
    candidate = _rewrite(current, "DIR-01", current[0].rule + " after crash")
    lock = directory / ".store.lock"
    lock.write_text("99999 dead", encoding="ascii")
    old = time.time() - 600
    os.utime(lock, (old, old))

    outcome = const.apply_change(const.REPAIR, candidate, "after crash", "P-13", directory, _gate())

    assert outcome.ok, outcome.problems
    assert not lock.exists(), "the lock must be released"


def test_concurrent_writers_do_not_lose_a_version(tmp_path) -> None:
    directory = _seed(tmp_path)
    base = const.load_current(directory)
    results = []

    def write(index: int) -> None:
        candidate = _rewrite(base, "DIR-01", base[0].rule + f" writer-{index}")
        results.append(const.apply_change(
            const.REPAIR, candidate, f"writer {index}", f"P-C{index}", directory, _gate()
        ))

    threads = [threading.Thread(target=write, args=(i,)) for i in range(6)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join(timeout=60)

    ok = [r for r in results if r.ok]
    assert len(ok) == 6, [r.why() for r in results]
    assert const.current_version(directory) == 7
    assert const.verify_chain(directory) == []
    assert len({r.version for r in ok}) == 6, "two writers shared a version number"


# --------------------------------------------------------------------------- #
# the legislation loop cannot bypass its own gate
# --------------------------------------------------------------------------- #
def test_a_failing_regression_run_blocks_the_cycle(tmp_path) -> None:
    directory = _seed(tmp_path)
    audit = {
        "directives": 24,
        "rows": [{"id": "DIR-01", "status": "GATED", "evidence": ["x"], "checked": None,
                  "runtime_verdict": "partial", "runtime_effect": None, "note": "n"},
                 {"id": "DIR-01x", "status": "x"}][:1],
    }
    runtime = {"directives": {"DIR-01": {"id": "DIR-01", "status": "implemented",
                                        "verdict": "satisfied", "measured": "probe ok"}}}
    report = leg.run_cycle(
        audit_result=audit, runtime_state=runtime, directory=directory, auto_apply=True,
        verify_tests=True, runner=lambda repo: (1, "1 failed"),
    )
    assert report.applied == []
    assert report.version_after == 1
    assert any("regression gate failed" in str(r.get("problems")) for r in report.rejected)


def test_the_cycle_without_tests_cannot_apply_either(tmp_path) -> None:
    """verify_tests=False must not become a back door: no gate, no write."""
    directory = _seed(tmp_path)
    audit = {"directives": 24, "rows": [{"id": "DIR-01", "status": "GATED", "evidence": ["x"],
                                        "checked": None, "runtime_verdict": "partial",
                                        "runtime_effect": None, "note": "n"}]}
    runtime = {"directives": {"DIR-01": {"id": "DIR-01", "status": "implemented",
                                        "verdict": "satisfied", "measured": "probe ok"}}}
    report = leg.run_cycle(
        audit_result=audit, runtime_state=runtime, directory=directory, auto_apply=True,
        verify_tests=False,
    )
    assert report.version_after == 1, "a cycle with no attestation wrote a version"
    assert report.applied == []
