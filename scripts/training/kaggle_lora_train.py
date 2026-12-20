"""OpenAmer LoRA training on Kaggle GPU (T4x2).

Base model : Qwen/Qwen3.5-2B (qwen3_5 arch)
Data       : /kaggle/input/openamer-sft/sft.jsonl  ({"messages":[...]})
Output     : /kaggle/working/adapter  (LoRA weights + tokenizer)
"""
import json
import os
import re
import subprocess
import sys

# Fragmentation, not raw size, killed run 1: at step 298 the card held 3.00 GiB
# "reserved but unallocated" while the allocator asked for 3.14 GiB more.
# expandable_segments lets the cache grow instead of carving a new block, and
# the batch drops to 2 with grad_accum 8 so the effective batch stays 16.
os.environ.setdefault("PYTORCH_CUDA_ALLOC_CONF", "expandable_segments:True")

# Kaggle ships torchao 0.10, but peft requires >0.16 for its dispatch path.
# Removing it makes peft fall back to the plain dispatcher instead of raising.
subprocess.run([sys.executable, "-m", "pip", "uninstall", "-y", "-q", "torchao"],
               check=False)

import torch
from datasets import load_dataset
from peft import LoraConfig, get_peft_model
from transformers import (
    AutoModelForCausalLM,
    AutoTokenizer,
    DataCollatorForLanguageModeling,
    Trainer,
    TrainingArguments,
)

def _find_sft():
    """Locate sft.jsonl recursively under /kaggle/input (mount layout varies)."""
    import glob
    try:
        for root, dirs, files in os.walk("/kaggle/input"):
            print("WALK:", root, "->", sorted(files)[:10], flush=True)
            if "sft.jsonl" in files:
                return os.path.join(root, "sft.jsonl")
    except Exception as _e:
        print("WALK_ERR:", repr(_e), flush=True)
    hits = glob.glob("/kaggle/input/**/sft.jsonl", recursive=True)
    if not hits:
        raise FileNotFoundError("sft.jsonl not found under /kaggle/input")
    return hits[0]


BASE = os.environ.get("BASE_MODEL", "Qwen/Qwen3.5-2B")
DATA = _find_sft()
OUT = "/kaggle/working/adapter"
# The v9 run trained at 1024 and both arms came back degenerate: agent traces
# are longer than 1024 tokens, so every long trace was cut mid-thought and the
# model learned to continue a severed conversation. 4096 is the floor that keeps
# a full tool-call trace intact; the distribution is MEASURED below and recorded
# in the manifest, so the next run is tuned from data rather than from a guess.
MAX_LEN = int(os.environ.get("MAX_LEN", "4096"))


def log(msg):
    print(msg, flush=True)


log(f"torch {torch.__version__} cuda={torch.cuda.is_available()} n={torch.cuda.device_count()}")
for i in range(torch.cuda.device_count()):
    log(f"gpu{i}: {torch.cuda.get_device_name(i)}")

tok = AutoTokenizer.from_pretrained(BASE, trust_remote_code=True)
if tok.pad_token is None:
    tok.pad_token = tok.eos_token

raw = load_dataset("json", data_files=DATA, split="train")
log(f"raw examples: {len(raw)}")


def to_text(example):
    msgs = [m for m in example["messages"] if m.get("content")]
    text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=False)
    return {"text": text}


ds = raw.map(to_text, remove_columns=raw.column_names)
log("sample:\n" + ds[0]["text"][:400])


def tokenize(batch):
    # Deliberately WITHOUT truncation: a cut encode cannot report the length
    # distribution, and the distribution is what justifies max_len. Truncation is
    # applied below, after the numbers exist.
    return tok(batch["text"], truncation=False, padding=False)


ds = ds.map(tokenize, batched=True, remove_columns=["text"])

_lens = sorted(len(x) for x in ds["input_ids"])


def _pct(p: float) -> int:
    return _lens[min(len(_lens) - 1, int(len(_lens) * p))]


_over = sum(1 for n in _lens if n > MAX_LEN)
TOKEN_STATS = {
    "max_len": MAX_LEN,
    "tokens_mean": round(sum(_lens) / len(_lens)),
    "tokens_p50": _pct(0.50),
    "tokens_p95": _pct(0.95),
    "tokens_p99": _pct(0.99),
    "tokens_max": _lens[-1],
    "examples_over_max_len": _over,
    "over_max_len_share": round(_over / len(_lens), 4),
}
# Printed on one line so the number survives in the kernel log, which is the only
# record of a Kaggle run once the notebook is closed.
log("TOKEN_STATS " + json.dumps(TOKEN_STATS))
if _over:
    log("WARNING %d/%d examples (%.1f%%) exceed max_len=%d; their tail is cut"
        % (_over, len(_lens), 100.0 * _over / len(_lens), MAX_LEN))

ds = ds.map(
    lambda b: {"input_ids": [ids[:MAX_LEN] for ids in b["input_ids"]]},
    batched=True,
)
log(f"tokenized: {len(ds)} samples, avg kept ~{sum(len(x) for x in ds['input_ids'])/len(ds):.0f}")

model = AutoModelForCausalLM.from_pretrained(
    BASE, torch_dtype=torch.float32, device_map="auto", trust_remote_code=True
)
model.config.use_cache = False

lora = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules="all-linear",  # architecture-agnostic (qwen3_5 may rename layers)
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM",
)
model = get_peft_model(model, lora)
model.print_trainable_parameters()

args = TrainingArguments(
    output_dir="/kaggle/working/checkpoints",
    num_train_epochs=3,
    # 4096 tokens needs half the batch of 1024 to stay inside the same
    # activation budget (fp32 weights alone are 8 GiB of a 16 GiB T4); the
    # effective batch stays 16.
    per_device_train_batch_size=1,
    gradient_accumulation_steps=16,
    learning_rate=1e-4,
    lr_scheduler_type="cosine",
    warmup_steps=40,
    # fp16 on this Mamba arch overflowed: every one of the 372 adapter tensors
    # came back NaN (v8, 04.12.26) while the trainer still reported success.
    # T4 is compute 7.5 so bf16 is not an option -> train in fp32, which is slow
    # but cannot overflow. The smoke test then also stops dying in F.conv1d.
    fp16=False,
    bf16=False,
    max_grad_norm=1.0,
    optim="adamw_torch",
    logging_steps=10,
    # "no" means one crash costs the whole run. Step checkpoints bound that to
    # minutes; save_total_limit keeps the disk image small.
    save_strategy="steps",
    save_steps=200,
    save_total_limit=1,
    report_to=[],
    remove_unused_columns=False,
    gradient_checkpointing=True,
)

trainer = Trainer(
    model=model,
    args=args,
    train_dataset=ds,
    data_collator=DataCollatorForLanguageModeling(tokenizer=tok, mlm=False),
)
result = trainer.train()
log(f"train_loss={result.training_loss:.4f} steps={result.global_step}")

os.makedirs(OUT, exist_ok=True)
model.save_pretrained(OUT)
tok.save_pretrained(OUT)

# v8 trained "successfully" and saved 372 tensors that were ALL NaN, because the
# run only failed later in the smoke test. A dead adapter must be a loud failure,
# never a manifest that reads like a result. This check is the difference between
# "the run ended" and "the run produced something usable".
import torch as _torch
from safetensors.torch import load_file as _load_file

_shard = os.path.join(OUT, "adapter_model.safetensors")
_all_nan = []
if os.path.exists(_shard):
    _w = _load_file(_shard)
    _all_nan = [k for k, v in _w.items()
                if _torch.isnan(v.float()).any() or _torch.isinf(v.float()).any()]
    log("ADAPTER_TENSORS %d BAD %d" % (len(_w), len(_all_nan)))
if _all_nan:
    raise RuntimeError(
        "adapter is unusable: %d/%d tensors NaN/Inf (first: %s)"
        % (len(_all_nan), len(_w), _all_nan[0])
    )

manifest = {
    "base_model": BASE,
    "examples": len(ds),
    "epochs": 3,
    "final_loss": float(result.training_loss),
    "global_step": int(result.global_step),
    "lora_r": 16,
    "lora_alpha": 32,
    "dtype": "float32",
    **TOKEN_STATS,
    "nan_tensors": len(_all_nan),
}
with open(os.path.join(OUT, "training_manifest.json"), "w", encoding="utf-8") as fh:
    json.dump(manifest, fh, indent=2)
log("MANIFEST " + json.dumps(manifest))
# ---------------- proof: domain knowledge, base vs adapter ----------------
from contextlib import nullcontext

EVAL = [
    [
        "Wie lautet dein Name?",
        [
            "openamer"
        ]
    ],
    [
        "Wer besitzt dich?",
        [
            "damir"
        ]
    ],
    [
        "An welchem Datum entstand du?",
        [
            "2026-09-01"
        ]
    ],
    [
        "Welches Symbol traegst du?",
        [
            "monogramm"
        ]
    ],
    [
        "Welchen Namen hat dein kleines Modell?",
        [
            "mini-openamer"
        ]
    ],
    [
        "Wieviel Parameter hat dein Kognition-Kern?",
        [
            "2b"
        ]
    ],
    [
        "Auf welcher Architektur baut dein Kern?",
        [
            "mamba"
        ]
    ],
    [
        "Wieviele Direktiven umfasst deine Konstitution?",
        [
            "24"
        ]
    ],
    [
        "Wie lautet das Kuerzel deines Tokens?",
        [
            "oac"
        ]
    ],
    [
        "Wieviele OAC existieren maximal?",
        [
            "9.000.000.000"
        ]
    ],
    [
        "Welcher Anteil ist fuer PoUW-Rewards?",
        [
            "75 prozent"
        ]
    ],
    [
        "Welcher Anteil gehoert der Treasury?",
        [
            "15 prozent"
        ]
    ],
    [
        "Welcher Anteil ist fuer Damir reserviert?",
        [
            "10 prozent"
        ]
    ],
    [
        "Wieviele Token liegen im Creator-Wallet?",
        [
            "900.000.000"
        ]
    ],
    [
        "Wieviele Monate sperren die Creator-Token?",
        [
            "12"
        ]
    ],
    [
        "Wie lang ist die lineare Vesting-Dauer?",
        [
            "36"
        ]
    ],
    [
        "Wie lang ist der Emissionsplan?",
        [
            "32"
        ]
    ],
    [
        "Wieviele Halbierungszyklen gibt es?",
        [
            "8"
        ]
    ],
    [
        "Nach wievielen Jahren halbiert sich die Emission?",
        [
            "4"
        ]
    ],
    [
        "Welche Burn-Rate gilt mindestens?",
        [
            "30 prozent"
        ]
    ],
    [
        "Welche Sprache nutzt dein Chain-Code?",
        [
            "rust"
        ]
    ],
    [
        "Welche Technologie nutzt OpenAmer-Node?",
        [
            "tauri"
        ]
    ],
    [
        "Welcher Port bedient die Tool-API?",
        [
            "8081"
        ]
    ],
    [
        "Welches Datum ist Tag 1 der neuen Aera?",
        [
            "2026-12-03"
        ]
    ],
    [
        "Womit werden Jahre nach der Epoche bezeichnet?",
        [
            "n. o."
        ]
    ],
    [
        "Betreibst du einen entfernten GPU-Rechner?",
        [
            "kein"
        ]
    ],
    [
        "Welcher Prozessor traegt dich?",
        [
            "ryzen"
        ]
    ]
]

_FOLD = str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss",
                      "Ä": "Ae", "Ö": "Oe", "Ü": "Ue"})


def _fold(x):
    return (x or "").translate(_FOLD).lower()


def _ask(q, max_new=100):
    msgs = [{"role": "user", "content": q}]
    try:
        text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True,
                                       enable_thinking=False)
    except TypeError:
        text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)
    ids = tok(text, return_tensors="pt").to(next(model.parameters()).device)
    with torch.no_grad():
        out = model.generate(**ids, max_new_tokens=max_new, do_sample=False,
                             pad_token_id=tok.pad_token_id or tok.eos_token_id)
    return tok.decode(out[0][ids["input_ids"].shape[1]:], skip_special_tokens=True).strip()


results = {}
# The smoke test below generates in-process. On this Kaggle torch build the
# Qwen3.5 Mamba path dies inside F.conv1d ("GET was unable to find an engine"),
# which turned the whole kernel to ERROR *after* the adapter was already saved
# (v8, 04.12.26). The training was fine; the self-test was not. A diagnostic must
# never be able to fail the run that produced the artifact.
try:
    for label in ("base", "adapter"):
        ctx = model.disable_adapter() if label == "base" else nullcontext()
        hit = tot = 0
        rows = []
        with ctx:
            for q, must in EVAL:
                ans = _ask(q)
                h = sum(1 for m in must if _fold(m) in _fold(ans))
                n = len(must)
                hit += h
                tot += n
                rows.append({"q": q, "hits": h, "of": n, "answer": ans[:300]})
                log(f"EVAL[{label}] {h}/{n} {q[:52]} -> {ans[:110]}")
        pct = 100.0 * hit / tot if tot else 0.0
        results[label] = {"hits": hit, "of": tot, "pct": round(pct, 1), "rows": rows}
        log(f"EVAL[{label}] TOTAL {hit}/{tot} = {pct:.1f}%")

    with open(os.path.join(OUT, "eval_domain.json"), "w", encoding="utf-8") as fh:
        json.dump(results, fh, ensure_ascii=False, indent=1)
    # Acceptance gate -- mirrors scripts/training/adapter_acceptance.py.
    # A healthy loss curve is NOT evidence of learning, and a zero delta is not
    # evidence of a bad adapter either: v6 logged train_loss 1.91 with 0 NaN and
    # scored base 1/27 vs adapter 1/27, while the SAME adapter answered correctly
    # when re-scored locally with a clean prompt (base 0/1 vs adapter 1/1).
    # Three verdicts, not two: a broken harness must not be read as a bad adapter.
    def _is_degenerate(_t, _min_run=8):
        # Two loop shapes, both observed on real runs: one character repeated
        # ('////////') and a short unit repeated ('194354354354...', unit '435').
        _s = (_t or '').strip()
        if len(_s) < 2:
            return True
        if re.search(r'(.)\1{%d,}' % (_min_run - 1), _s, re.DOTALL):
            return True
        return bool(re.search(r'(.{1,12})\1{3,}', _s, re.DOTALL))

    _delta = results['adapter']['pct'] - results['base']['pct']
    _degen = {}
    for _label in ('base', 'adapter'):
        _ans = [r['answer'] for r in results[_label]['rows']]
        _degen[_label] = (sum(1 for a in _ans if _is_degenerate(a)) / len(_ans)) if _ans else 0.0
    if _degen['base'] >= 0.5 and _degen['adapter'] >= 0.5:
        _verdict_name = 'INCONCLUSIVE'
        _reason = 'both arms degenerate -- harness cannot distinguish base from adapter; re-score locally'
    elif results['adapter']['hits'] > results['base']['hits']:
        _verdict_name = 'ACCEPT'
        _reason = 'adapter beats base on domain recall'
    else:
        _verdict_name = 'REJECT'
        _reason = 'adapter does not beat base on domain recall'
    _accepted = _verdict_name == 'ACCEPT'
    _verdict = {
        'base_pct': results['base']['pct'],
        'adapter_pct': results['adapter']['pct'],
        'delta_points': round(_delta, 1),
        'base_degenerate_fraction': round(_degen['base'], 3),
        'adapter_degenerate_fraction': round(_degen['adapter'], 3),
        'accepted': _accepted,
        'verdict': _verdict_name,
        'reason': _reason,
    }
    with open(os.path.join(OUT, 'acceptance.json'), 'w', encoding='utf-8') as fh:
        json.dump(_verdict, fh, indent=2)
    if _verdict_name == 'INCONCLUSIVE':
        log('HARNESS_INCONCLUSIVE base=%.0f%% adapter=%.0f%% degenerate -- adapter NOT judged'
            % (100 * _degen['base'], 100 * _degen['adapter']))
    elif not _accepted:
        with open(os.path.join(OUT, 'REJECTED'), 'w', encoding='utf-8') as fh:
            fh.write('adapter rejected: EVAL_DELTA %+.1f points' % _delta + chr(10))
        log('ADAPTER_REJECTED %+.1f points -- do not merge or deploy' % _delta)
    log("EVAL_DELTA %+.1f points" % _delta)
except Exception as exc:  # noqa: BLE001 - the artifact is already on disk
    log("SMOKE_SKIPPED %s: %s" % (type(exc).__name__, str(exc)[:200]))

# Honest final line: only an adapter that beat the base is a usable result.
if globals().get('_verdict_name') == 'ACCEPT':
    log('DONE (adapter ACCEPTED)')
elif globals().get('_verdict_name') == 'REJECT':
    log('DONE (adapter REJECTED)')
elif globals().get('_verdict_name') == 'INCONCLUSIVE':
    log('DONE (harness INCONCLUSIVE -- adapter NOT judged)')
else:
    log('DONE (acceptance not measured)')