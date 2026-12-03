#!/usr/bin/env python3
"""Exact state tracking on REAL code instead of synthetic groups.

Why this exists
---------------
state_tracking_lab.py proved a unit-modulus rotor holds cyclic state exactly on
synthetic tasks (mod-7: 1.000 vs LSTM 0.141). Its honest limit was stated there
and never closed: "not integrated into a language model, never trained on real
data". IBM's PD-SSM (NeurIPS 2025) argues the same from the other side --
diagonal SSMs fail at state tracking, structured transition matrices restore it
-- and names code generation as where it matters.

This lab closes the data half of that gap: the state is the net bracket balance
of a real Python code prefix. That is a genuine counter over real text, not a
synthetic cycle.

Crucial design point (measured 2026-12-02): the target must be derivable from
the prefix alone. Taking the depth at the cut point of the whole file makes the
task unsolvable even for an exact counter (it cannot see the brackets before the
window), and a counting baseline then scores 0.000 -- which says nothing about
the models. Net balance inside the window is the honest formulation, and the
counter is then 100% by construction: it is the ceiling.

The question
------------
Train on balances 0-3, test on 4-8 that never appear in training. A rotor
accumulates phase, so balance 5 is simply 5*delta -- it should generalise by
construction. An LSTM must interpolate a class it never saw.

Usage
-----
    python struct_state_lab.py --quick
    python struct_state_lab.py --per-depth 60 --epochs 12
"""
from __future__ import annotations

import argparse
import collections
import pathlib
import random
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import state_tracking_lab as lab  # noqa: E402  (P, Rotor, LSTM, adam, ...)

OPEN = "([{"
CLOSE = ")]}"
OFFSET = 8             # class = sum + OFFSET, so negative sums are real classes
MAX_DEPTH = 16         # class range 0..2*OFFSET
def encode(ch: str) -> float:
    """Bracket polarity: what a tokenizer would hand the model.

    Measured 2026-12-02: ord(c)/128 puts "(" at 0.3125 and ")" at 0.3203,
    so no model could separate them and even TRAIN accuracy sat at chance.
    """
    if ch in OPEN:
        return 1.0
    if ch in CLOSE:
        return -1.0
    return 0.0


def net_balance(chars: str) -> int:
    """Net bracket sum of a window, as a non-negative class index.

    Measured 2026-12-02: the clamped balance d=max(0,d-1) is NOT linear -- "())"
    has sum -1 but balance 0 -- so a phase accumulator cannot hold it and the
    rotor scored 0.287 while a bag-of-chars MLP scored 0.673. The clamp made the
    task unsolvable for the very mechanism under test. The plain sum is the
    honest linear formulation; for well-formed code it equals the balance.
    """
    d = 0
    for ch in chars:
        if ch in OPEN:
            d += 1
        elif ch in CLOSE:
            d -= 1
    return max(0, min(d + OFFSET, MAX_DEPTH))


def net_balance_encoded(xs) -> int:
    """Net balance straight from the encoded polarity sequence."""
    d = 0
    for v in xs:
        if v > 0.5:
            d += 1
        elif v < -0.5:
            d -= 1
    return max(0, min(d + OFFSET, MAX_DEPTH))


def count_baseline(xs) -> int:
    """The trivial exact counter. This is the ceiling, not a competitor."""
    return net_balance_encoded(xs)


def collect_balanced(files, rng, per_depth: int, lengths: tuple[int, ...]):
    """Collect an equal number of prefixes for every balance class.

    Unbalanced collection gives 10 examples at balance 4+ out of 550 and no
    honest statement is possible from that. Equal counts make the unseen band
    a real measurement.
    """
    buckets = {d: [] for d in range(MAX_DEPTH + 1)}
    need = {d: per_depth for d in range(MAX_DEPTH + 1)}
    sources = []
    for path in files:
        try:
            src = path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        if len(src) > max(lengths):
            sources.append(src)
    if not sources:
        return []

    # rejection sampling: draw windows, keep the ones whose balance is still needed
    # Windows must START at running sum 0, otherwise a window that begins deep
    # inside a nesting has a small net sum even though the code is deep -- that
    # is why no 48-char window reached sum 4+ and the unseen band stayed empty.
    # Starting at 0 makes the window sum equal the nesting depth it reaches.
    zero_points = []
    for src in sources:
        run = 0
        pts = []
        for i, ch in enumerate(src):
            if ch in OPEN:
                run += 1
            elif ch in CLOSE:
                run -= 1
            if run == 0:
                pts.append(i + 1)
        if pts:
            zero_points.append((src, pts))
    if not zero_points:
        return buckets

    attempts = 0
    limit = per_depth * (MAX_DEPTH + 1) * 400
    while any(need.values()) and attempts < limit:
        attempts += 1
        src, pts = rng.choice(zero_points)
        n = rng.choice(lengths)
        start = rng.choice(pts)
        if start + n > len(src):
            continue
        window = src[start:start + n]
        bal = net_balance(window)
        if need[bal] > 0:
            xs = [encode(c) for c in window]
            buckets[bal].append((xs, bal))
            need[bal] -= 1
    return buckets


def accuracy_by_depth(model, examples, lo, hi):
    hits = collections.Counter()
    total = collections.Counter()
    for xs, t in examples:
        if not (lo <= t <= hi):
            continue
        logits = model.forward(xs)
        pred = max(range(len(logits)), key=lambda i: logits[i])
        total[t] += 1
        if pred == t:
            hits[t] += 1
    return {d: hits[d] / total[d] for d in sorted(total) if total[d]}


def overall(model, examples, lo, hi):
    accs = accuracy_by_depth(model, examples, lo, hi)
    if not accs:
        return 0.0, {}
    return sum(accs.values()) / len(accs), accs


def counter_accuracy(examples, lo, hi):
    hits = total = 0
    for xs, t in examples:
        if not (lo <= t <= hi):
            continue
        total += 1
        if count_baseline(xs) == t:
            hits += 1
    return hits / max(1, total)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--files", type=int, default=400)
    ap.add_argument("--per-depth", type=int, default=60)
    ap.add_argument("--epochs", type=int, default=10)
    ap.add_argument("--seeds", type=int, default=1)
    ap.add_argument("--hidden", type=int, default=16)
    ap.add_argument("--lr", type=float, default=0.02)
    ap.add_argument("--max-len", type=int, default=96)
    ap.add_argument("--quick", action="store_true")
    args = ap.parse_args()

    if args.quick:
        args.files, args.per_depth, args.epochs, args.seeds = 120, 15, 4, 1

    repo = pathlib.Path(__file__).resolve().parent.parent
    files = [p for p in repo.rglob("*.py")
             if ".venv" not in p.parts and "node_modules" not in p.parts]
    rng0 = random.Random(11)
    rng0.shuffle(files)
    files = files[: args.files]
    print(f"Quelldateien: {len(files)}  (echter Python-Code, keine Synthetik)")

    # Fixed length on purpose. Measured 2026-12-02: the rotor phase is
    # sum(W*x_t + b) = W*sum(x_t) + n*b, so a mix of lengths makes the same
    # balance map to different phases and the readout cannot separate classes.
    # A single length removes that confound; length generalisation is a separate
    # experiment, not a free variable in this one.
    lengths = (args.max_len,)
    buckets = collect_balanced(files, random.Random(23), args.per_depth, lengths)
    if not buckets:
        print("keine Daten -- Abbruch statt Behauptung")
        return 1

    seen_depths = tuple(range(OFFSET, OFFSET + 4))
    unseen_depths = tuple(range(OFFSET + 4, OFFSET + 9))
    train = [ex for d in seen_depths for ex in buckets[d]]
    test_lo = [ex for d in seen_depths for ex in buckets[d]]
    test_hi = [ex for d in unseen_depths for ex in buckets[d]]
    print(f"Beispiele: Training(0-3) {len(train)}  Test(0-3) {len(test_lo)}  Test(4-8) {len(test_hi)}")
    print("pro Tiefe:", {d: len(buckets[d]) for d in sorted(buckets)})

    if not train or not test_hi:
        print("zu wenig Daten fuer eine Aussage -- Abbruch statt Behauptung")
        return 1

    ceiling = counter_accuracy(test_hi, OFFSET + 4, OFFSET + 8)
    print(f"\nZaehler-Baseline auf 4-8 (Obergrenze, per Definition exakt): {ceiling:.3f}")

    out_dim = MAX_DEPTH + 1
    in_dim = 1
    rows = []
    for name, factory in (
        ("WindowMLP(bag)", lambda r: lab.WindowMLP(in_dim, args.hidden, out_dim, r)),
        ("SimpleRNN(tanh)", lambda r: lab.SimpleRNN(in_dim, args.hidden, out_dim, r)),
        ("LSTM", lambda r: lab.LSTM(in_dim, args.hidden, out_dim, r)),
        ("Rotor(phase)", lambda r: lab.Rotor(in_dim, args.hidden, out_dim, r)),
    ):
        acc_lo, acc_hi, secs = [], [], []
        per_unseen = {}
        acc_train = []
        for seed in range(args.seeds):
            rng = random.Random(1000 + seed)
            model = factory(rng)
            t0 = time.time()
            lab.adam(model, list(train), args.epochs, args.lr, "ce")
            secs.append(time.time() - t0)
            a_tr, _ = overall(model, train, OFFSET, OFFSET + 3)
            acc_train.append(a_tr)
            a_lo, _ = overall(model, test_lo, OFFSET, OFFSET + 3)
            a_hi, per = overall(model, test_hi, OFFSET + 4, OFFSET + 8)
            acc_lo.append(a_lo)
            acc_hi.append(a_hi)
            per_unseen = per
        rows.append((name, sum(acc_lo) / len(acc_lo), sum(acc_hi) / len(acc_hi),
                     sum(secs) / len(secs), per_unseen,
                     sum(acc_train) / len(acc_train)))
        print(f"  {name:16s} TRAIN {rows[-1][5]:.3f}  gesehen(0-3) {rows[-1][1]:.3f}   "
              f"UNGESEHEN(4-8) {rows[-1][2]:.3f}   {rows[-1][3]:.1f}s"
              f"   pro Tiefe: " + " ".join(f"{d}:{v:.2f}" for d, v in per_unseen.items()))

    print("\n" + "=" * 78)
    print("TASK: net bracket balance of real Python code prefixes, trained on 0-3")
    print("=" * 78)
    print(f"  {'mechanism':16s} {'seen 0-3':>10s} {'UNSEEN 4-8':>12s} {'ceiling':>9s}")
    for name, lo, hi, _, _, tr in rows:
        print(f"  {name:16s} {lo:10.3f} {hi:12.3f} {ceiling:9.3f}   train {tr:.3f}")
    print(f"\n  Counter is exact by construction -> ceiling {ceiling:.3f}.")
    print("  Below it = the model cannot HOLD a state it never saw.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
