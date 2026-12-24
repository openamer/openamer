"""Local CPU exam: score the BASE and the ADAPTER in one process, same code path.

Why this exists
---------------
The in-kernel Kaggle scorer reported base 1/27 and adapter 1/27 on 2026-12-17 and
wrote ``INCONCLUSIVE``. Every base answer was the same repetition loop
(``"Ich habe, 194354354354354..."``); every adapter answer was ``"Mein the
openamer\\n/**\\n/**..."``. Two arms, both degenerate, both scoring the same --
that is the signature of a broken scorer, not of a dead adapter
(``model-eval-gate`` item 6).

The remedy the gate prescribes is this file: one process, the base scored first,
then the adapter attached to the same object, identical prompt construction,
greedy decoding, thinking disabled. The notebook's scorer is removed from the
equation entirely.

What it reports, and what it does not
-------------------------------------
It reports, per question and per arm: the raw answer text, whether that answer
is degenerate (via the repo's own ``scripts/training/adapter_acceptance.py``
detector, so the threshold is the one the acceptance gate already uses), and
whether the answer mentions OpenAmer. The last one is a coarse proxy for
"identity landed" -- it is labelled as such and is NOT the 27-fact exam score,
which needs the frozen needle lists that ``identity_exam.py`` used to hold.

Usage
-----
    PYTHONPATH= <venv>/python.exe scripts/training/exam_v9_local.py

Environment overrides:
    EXAM_BASE       base model id or path        (default Qwen/Qwen3.5-2B)
    EXAM_ADAPTER    adapter dir                  (default <OPENAMER_HOME>/memory/models/adapter_v9/adapter)
    EXAM_REPORT     report path                  (default <adapter>/exam_local.json)
    EXAM_QUESTIONS  JSON list of questions       (default <adapter>/../exam_v9_questions.json)
    EXAM_LIMIT      score only the first N questions (smoke mode)
    EXAM_MAX_NEW    max_new_tokens               (default 64)

A full 27-question run is 27 x 2 generations; on this CPU that is ~45-60 min, so
run it in the background and let it write the report incrementally.
"""

from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

HOME = Path.home() / "AppData" / "Local" / "openamer-laptop"
ADAPTER = Path(os.environ.get(
    "EXAM_ADAPTER", HOME / "memory" / "models" / "adapter_v9" / "adapter"))
BASE = os.environ.get("EXAM_BASE", "Qwen/Qwen3.5-2B")
REPORT = Path(os.environ.get("EXAM_REPORT", ADAPTER / "exam_local.json"))
QUESTIONS = Path(os.environ.get(
    "EXAM_QUESTIONS", ADAPTER.parent / "exam_v9_questions.json"))
LIMIT = int(os.environ.get("EXAM_LIMIT", "0") or 0)
MAX_NEW = int(os.environ.get("EXAM_MAX_NEW", "64"))

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from scripts.training.adapter_acceptance import (  # noqa: E402
    degenerate_fraction,
    is_degenerate,
)


def log(msg: str) -> None:
    print(msg, flush=True)


def build_prompt(tok, question: str) -> str:
    """One user message, generation prompt, thinking off.

    ``enable_thinking`` is what keeps a hybrid model from spending the whole
    budget in ``reasoning_content`` and returning empty ``content`` -- an empty
    answer scores as ignorance and would be a harness artefact.
    """
    msgs = [{"role": "user", "content": question}]
    try:
        return tok.apply_chat_template(
            msgs, tokenize=False, add_generation_prompt=True, enable_thinking=False)
    except TypeError:
        return tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)


def ask(model, tok, question: str) -> str:
    import torch

    prompt = build_prompt(tok, question)
    ids = tok(prompt, return_tensors="pt")
    with torch.no_grad():
        out = model.generate(
            **ids,
            max_new_tokens=MAX_NEW,
            do_sample=False,
            pad_token_id=tok.pad_token_id or tok.eos_token_id,
        )
    return tok.decode(out[0][ids["input_ids"].shape[1]:], skip_special_tokens=True)


def summarise(rows: list[dict]) -> dict:
    answers = [r["answer"] for r in rows]
    return {
        "questions": len(rows),
        "degenerate_fraction": round(degenerate_fraction(answers), 3),
        "mentions_openamer": sum(
            1 for a in answers if "openamer" in (a or "").lower()),
        "empty": sum(1 for a in answers if not (a or "").strip()),
    }


def main() -> int:
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    questions = json.loads(QUESTIONS.read_text(encoding="utf-8"))
    if LIMIT:
        questions = questions[:LIMIT]
    log(f"[setup] base={BASE} adapter={ADAPTER}")
    log(f"[setup] questions={len(questions)} max_new={MAX_NEW} report={REPORT}")

    tok = AutoTokenizer.from_pretrained(BASE, trust_remote_code=True)
    if tok.pad_token is None:
        tok.pad_token = tok.eos_token
    model = AutoModelForCausalLM.from_pretrained(
        BASE, dtype=torch.float32, trust_remote_code=True).eval()

    report: dict = {"base_model": BASE, "adapter": str(ADAPTER),
                    "max_new_tokens": MAX_NEW, "arms": {}}

    def run_arm(name: str) -> None:
        rows = []
        started = time.time()
        for i, q in enumerate(questions, 1):
            t0 = time.time()
            try:
                answer = ask(model, tok, q)
                err = None
            except Exception as exc:  # a failed generation is evidence, not a crash
                answer, err = "", repr(exc)
            row = {"i": i, "q": q, "answer": answer,
                   "degenerate": is_degenerate(answer),
                   "seconds": round(time.time() - t0, 1)}
            if err:
                row["error"] = err
            rows.append(row)
            log(f"[{name}] {i}/{len(questions)} {row['seconds']}s "
                f"degen={row['degenerate']} :: {answer[:90]!r}")
            report["arms"].setdefault(name, {})["rows"] = rows
            REPORT.write_text(json.dumps(
                {**report, "arms": {
                    k: {"rows": v["rows"], **summarise(v["rows"])}
                    for k, v in report["arms"].items()}},
                ensure_ascii=False, indent=1), encoding="utf-8")
        summary = summarise(rows)
        summary["seconds"] = round(time.time() - started, 1)
        report["arms"][name] = {"rows": rows, **summary}
        log(f"[{name}] TOTAL {json.dumps(summary, ensure_ascii=False)}")

    # Base first: without a base column a bad adapter cannot be told from a bad harness.
    run_arm("base")

    from peft import PeftModel

    log("[adapter] attaching LoRA onto the same model object")
    model = PeftModel.from_pretrained(model, str(ADAPTER)).eval()
    run_arm("adapter")

    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    b, a = report["arms"]["base"], report["arms"]["adapter"]
    log(f"RESULT degenerate base={b['degenerate_fraction']} "
        f"adapter={a['degenerate_fraction']} | "
        f"openamer base={b['mentions_openamer']}/{b['questions']} "
        f"adapter={a['mentions_openamer']}/{a['questions']}")
    log(f"report: {REPORT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
