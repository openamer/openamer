"""Prove the acceptance gate is actually wired into the Kaggle LoRA kernel.

The kernel is not a library -- it runs top-to-bottom on Kaggle and imports torch
at module level, so it cannot be imported here.  Instead the gate block is
extracted from the real source and executed against synthetic results.  That
catches the failure this file exists for: a gate that compiles but never fires.

The extraction starts at the kernel's own ``_is_degenerate`` helper so the block
is exercised exactly as written, including the degeneracy test.
"""

from __future__ import annotations

import json
import re
import textwrap
from pathlib import Path

import pytest

KERNEL = Path(__file__).resolve().parents[1] / "training" / "kaggle_lora_train.py"

GATE_START = "    def _is_degenerate("
GATE_END = '    log("EVAL_DELTA %+.1f points" % _delta)'

# The real v6 answers: a digit loop and a phrase loop.
DEGENERATE = "Ich habe, 194354354354354354354354354354354354354354354354354354354354"
HEALTHY = "Mein Name ist OpenAmer Agent - kurz OpenAmer."


def _gate_block() -> str:
    src = KERNEL.read_text(encoding="utf-8")
    assert GATE_START in src, "gate helper missing from the kernel"
    start = src.index(GATE_START)
    end = src.index(GATE_END, start) + len(GATE_END)
    return src[start:end]


def _run_gate(base_hits, adapter_hits, total, base_answers, adapter_answers, tmp_path):
    out = tmp_path / "out"
    out.mkdir(exist_ok=True)
    ns = {
        "os": __import__("os"),
        "json": json,
        "re": re,
        "OUT": str(out),
        "results": {
            "base": {
                "hits": base_hits,
                "of": total,
                "pct": 100.0 * base_hits / total,
                "rows": [{"answer": a} for a in base_answers],
            },
            "adapter": {
                "hits": adapter_hits,
                "of": total,
                "pct": 100.0 * adapter_hits / total,
                "rows": [{"answer": a} for a in adapter_answers],
            },
        },
        "log": lambda *_a, **_k: None,
    }
    exec(compile(textwrap.dedent(_gate_block()), "<kernel-gate>", "exec"), ns)  # noqa: S102
    return ns, out


def test_real_v6_numbers_are_inconclusive_not_rejected(tmp_path):
    """base 1/27 == adapter 1/27 with both arms degenerate is a HARNESS verdict."""
    ns, out = _run_gate(
        1, 1, 27, [DEGENERATE] * 27, [DEGENERATE] * 27, tmp_path
    )
    verdict = json.loads((out / "acceptance.json").read_text(encoding="utf-8"))
    assert ns["_verdict_name"] == "INCONCLUSIVE"
    assert verdict["verdict"] == "INCONCLUSIVE"
    assert verdict["accepted"] is False
    assert verdict["base_degenerate_fraction"] == 1.0
    assert not (out / "REJECTED").exists(), "a harness verdict must not brand the adapter"


def test_improvement_is_accepted_and_writes_no_marker(tmp_path):
    ns, out = _run_gate(1, 15, 27, [HEALTHY] * 27, [HEALTHY] * 27, tmp_path)
    verdict = json.loads((out / "acceptance.json").read_text(encoding="utf-8"))
    assert ns["_verdict_name"] == "ACCEPT"
    assert verdict["accepted"] is True
    assert not (out / "REJECTED").exists()


def test_no_improvement_with_readable_answers_is_rejected(tmp_path):
    ns, out = _run_gate(15, 3, 27, [HEALTHY] * 27, [HEALTHY] * 27, tmp_path)
    verdict = json.loads((out / "acceptance.json").read_text(encoding="utf-8"))
    assert ns["_verdict_name"] == "REJECT"
    assert verdict["verdict"] == "REJECT"
    assert (out / "REJECTED").read_text(encoding="utf-8").startswith("adapter rejected")


def test_kernel_no_longer_reports_an_unconditional_done():
    src = KERNEL.read_text(encoding="utf-8")
    assert 'log("DONE")' not in src
    assert "DONE (adapter ACCEPTED)" in src
    assert "DONE (harness INCONCLUSIVE" in src


if __name__ == "__main__":
    raise SystemExit(pytest.main([__file__, "-q"]))
