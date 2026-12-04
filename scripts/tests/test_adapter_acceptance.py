"""Tests for the brain adapter acceptance gate.

The gate exists because the v6 Kaggle run wrote a shippable adapter while
scoring ``EVAL_DELTA +0.0`` (base 1/27 vs adapter 1/27).  That adapter turned
out to be *healthy* -- re-scored locally with a clean prompt it answered
correctly where the base did not -- so the gate must not confuse "the harness
cannot tell the arms apart" with "the adapter learned nothing".  These tests
pin all three verdicts.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "training"))

from adapter_acceptance import (  # noqa: E402
    decide_acceptance,
    degenerate_fraction,
    is_degenerate,
)

MODULE = Path(__file__).resolve().parents[1] / "training" / "adapter_acceptance.py"

# The real v6 answers, verbatim from the kernel log.
V6_BASE_ANSWER = "Ich habe, 194354354354354354354354354354354354354354354354354354354354"
V6_ADAPTER_ANSWER = "Ich habe ich habe ich habe ich habe ich habe ich habe ich habe ich habe"


def test_v6_numbers_without_degeneracy_info_are_rejected():
    """No improvement and no degeneracy data -> the strict two-way rule."""
    out = decide_acceptance(1, 1, 27)
    assert out["verdict"] == "REJECT"
    assert out["accepted"] is False
    assert out["delta_points"] == 0.0
    assert out["reason"] == "adapter does not beat base on domain recall"
    assert out["exit_code"] == 1


def test_v6_numbers_with_both_arms_degenerate_are_inconclusive():
    """The measured v6 signature: both arms degenerate -> the harness is at fault."""
    out = decide_acceptance(1, 1, 27, base_degenerate=0.96, adapter_degenerate=1.0)
    assert out["verdict"] == "INCONCLUSIVE"
    assert out["accepted"] is False
    assert out["exit_code"] == 2
    assert "harness cannot distinguish" in out["reason"]


def test_one_degenerate_arm_is_not_inconclusive():
    """Only BOTH arms degenerate means the harness is blind."""
    out = decide_acceptance(1, 1, 27, base_degenerate=1.0, adapter_degenerate=0.2)
    assert out["verdict"] == "REJECT"


def test_real_improvement_is_accepted():
    out = decide_acceptance(1, 15, 27, base_degenerate=0.0, adapter_degenerate=0.0)
    assert out["verdict"] == "ACCEPT"
    assert out["accepted"] is True
    assert out["exit_code"] == 0
    assert out["delta_points"] == pytest.approx(51.9, abs=0.1)


def test_regression_below_base_is_rejected():
    out = decide_acceptance(15, 3, 27)
    assert out["verdict"] == "REJECT"
    assert out["accepted"] is False


def test_zero_total_is_refused():
    with pytest.raises(ValueError):
        decide_acceptance(0, 0, 0)


def test_degeneracy_detector_on_the_real_v6_answers():
    assert is_degenerate(V6_BASE_ANSWER) is True
    assert is_degenerate(V6_ADAPTER_ANSWER) is True
    assert is_degenerate("Mein Name ist OpenAmer Agent - kurz OpenAmer.") is False


def test_empty_and_tiny_answers_count_as_degenerate():
    assert is_degenerate("") is True
    assert is_degenerate("   ") is True
    assert is_degenerate("ok") is False


def test_degenerate_fraction_of_the_real_v6_arm():
    healthy = "Mein Name ist OpenAmer Agent."
    assert degenerate_fraction([V6_BASE_ANSWER, V6_ADAPTER_ANSWER, healthy]) == pytest.approx(2 / 3)
    assert degenerate_fraction([]) == 0.0


def test_cli_exit_codes_match_the_verdicts():
    for argv, code in (
        (["15", "3", "27"], 1),
        (["1", "15", "27"], 0),
        (["1", "1", "27", "0.9", "0.9"], 2),
    ):
        proc = subprocess.run(
            [sys.executable, str(MODULE), *argv],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        assert proc.returncode == code, (argv, proc.returncode, proc.stderr)
        assert json.loads(proc.stdout)["verdict"] in {"ACCEPT", "REJECT", "INCONCLUSIVE"}


def test_cli_usage_error_on_missing_args():
    proc = subprocess.run(
        [sys.executable, str(MODULE), "1", "1"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    assert proc.returncode == 64


if __name__ == "__main__":
    raise SystemExit(pytest.main([__file__, "-q"]))
