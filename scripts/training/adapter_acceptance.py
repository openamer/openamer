"""Adapter acceptance gate for the brain LoRA training pipeline.

Why this exists
---------------
Two separate failures produced the same lie: a kernel reporting success for an
artifact nobody can use.

1. v8 (fp16): 372/372 NaN adapter tensors written as a result.  Fixed by a NaN
   guard.
2. v6 (fp32): the in-kernel domain exam scored base 1/27 and adapter 1/27 --
   ``EVAL_DELTA +0.0`` -- and the kernel logged ``DONE`` anyway.

The second one is subtle, and getting it wrong is expensive in both directions:

* Treating "no improvement" as "the adapter is worthless" throws away good work.
  The v6 adapter was healthy: re-scored locally on CPU with a clean chat
  template it answered ``Mein Name ist OpenAmer Agent - kurz OpenAmer.`` where
  the base answered ``Ich bin Qwen3.5.`` (base 0/1 vs adapter 1/1).
* Treating it as "fine, the loss curve looked healthy" ships an unmeasured
  artifact.

So this gate has THREE verdicts, not two:

    ACCEPT        adapter beats base on the domain exam
    REJECT        adapter does not beat base, and the harness can see the base
    INCONCLUSIVE  both arms degenerate -- the harness cannot tell base from
                  adapter, so it says nothing about the adapter either way

Only ACCEPT may ship.  INCONCLUSIVE is not a soft reject: it means the harness
is broken, and the adapter must be re-scored locally (see the ``model-eval-gate``
skill, ``references/local-cpu-adapter-exam.md``) before any conclusion is drawn.

The degeneracy test is what makes that distinction possible.  A repetition loop
(``"Ich habe, 194354354354354..."``) or an empty answer is the signature of a
prompt the model was never trained on -- not of an untrained adapter.
"""

from __future__ import annotations

import json
import re
import sys

#: A single character repeated this many times in a row is a repetition loop.
DEGENERATE_MIN_RUN = 8

#: A repeating unit of at most this many characters, occurring this many extra
#: times (so 4 occurrences in total), is a repetition loop.  The v6 answers
#: looped with a period-3 unit ("435435435..."), which a single-character test
#: cannot see.
DEGENERATE_REPEAT_UNIT = 12
DEGENERATE_REPEAT_EXTRA = 3

#: Fraction of an arm's answers that must be degenerate for the harness to be
#: declared unable to distinguish the two arms.
DEGENERATE_FRACTION = 0.5


def is_degenerate(text: str, min_run: int = DEGENERATE_MIN_RUN) -> bool:
    """True when an answer is a repetition loop or effectively empty.

    Two loop shapes are covered, because both were observed on real runs:
    a single character repeated (``"///////"``) and a short unit repeated
    (``"194354354354..."``, unit ``"435"``).
    """
    s = (text or "").strip()
    if len(s) < 2:
        return True
    if re.search(r"(.)\1{%d,}" % (min_run - 1), s, re.DOTALL):
        return True
    return bool(
        re.search(
            r"(.{1,%d})\1{%d,}" % (DEGENERATE_REPEAT_UNIT, DEGENERATE_REPEAT_EXTRA),
            s,
            re.DOTALL,
        )
    )


def degenerate_fraction(answers, min_run: int = DEGENERATE_MIN_RUN) -> float:
    """Share of an arm's answers that are degenerate (0.0 for an empty list)."""
    answers = list(answers or [])
    if not answers:
        return 0.0
    return sum(1 for a in answers if is_degenerate(a, min_run)) / len(answers)


def decide_acceptance(
    base_hits: int,
    adapter_hits: int,
    total: int,
    base_degenerate: float = 0.0,
    adapter_degenerate: float = 0.0,
) -> dict:
    """Decide whether a trained adapter may ship.

    ``base_degenerate`` / ``adapter_degenerate`` are the degenerate fractions of
    each arm (0.0 = unknown, which falls back to the strict two-way rule).
    """
    if total <= 0:
        raise ValueError("total must be > 0")

    base_pct = 100.0 * base_hits / total
    adapter_pct = 100.0 * adapter_hits / total
    delta = adapter_pct - base_pct

    both_degenerate = (
        base_degenerate >= DEGENERATE_FRACTION
        and adapter_degenerate >= DEGENERATE_FRACTION
    )

    if both_degenerate:
        verdict, accepted, reason = (
            "INCONCLUSIVE",
            False,
            "both arms degenerate -- the harness cannot distinguish base from "
            "adapter; re-score locally before concluding anything",
        )
    elif adapter_hits > base_hits:
        verdict, accepted, reason = (
            "ACCEPT",
            True,
            "adapter beats base on domain recall",
        )
    else:
        verdict, accepted, reason = (
            "REJECT",
            False,
            "adapter does not beat base on domain recall",
        )

    return {
        "base_hits": base_hits,
        "adapter_hits": adapter_hits,
        "total": total,
        "base_pct": round(base_pct, 1),
        "adapter_pct": round(adapter_pct, 1),
        "delta_points": round(delta, 1),
        "base_degenerate_fraction": round(base_degenerate, 3),
        "adapter_degenerate_fraction": round(adapter_degenerate, 3),
        "accepted": accepted,
        "verdict": verdict,
        "reason": reason,
        "exit_code": 0 if accepted else (2 if verdict == "INCONCLUSIVE" else 1),
    }


def main(argv: list[str] | None = None) -> int:
    argv = list(sys.argv[1:] if argv is None else argv)
    if len(argv) < 3:
        print(
            "usage: adapter_acceptance.py <base_hits> <adapter_hits> <total>"
            " [base_degenerate_fraction] [adapter_degenerate_fraction]",
            file=sys.stderr,
        )
        return 64
    out = decide_acceptance(
        int(argv[0]),
        int(argv[1]),
        int(argv[2]),
        float(argv[3]) if len(argv) > 3 else 0.0,
        float(argv[4]) if len(argv) > 4 else 0.0,
    )
    print(json.dumps(out, indent=2))
    return out["exit_code"]


if __name__ == "__main__":
    raise SystemExit(main())
