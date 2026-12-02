#!/usr/bin/env python3
"""Phase Accumulator: exact counting with NO learned output head.

The architecture
----------------
A language model predicts the next token with a softmax over a fixed class set,
so a class it never saw during training is unreachable by construction --
measured 2026-12-02: the rotor hit 1.000 on sums 0..3 and 0.000 on 4..8, and no
amount of extra data could fix that, because the head had no slot for it.

This replaces the head with geometry:

    token t          ->  rotation angle theta_t              (one learned scalar
                                                              per token type)
    state  z_t       =   z_{t-1} * exp(i * theta_t)          (exact product)
    output s_t       =   atan2(Im z_t, Re z_t) / delta       (read, not learned)

Three consequences that a softmax model does not have:

1. The output is a NUMBER. It can leave the training range, so generalisation
   is testable at all.
2. Composition is exact: summing angles is associative, so the state after n
   tokens does not depend on the order of accumulation. No drift.
3. The model has ONE parameter per token type. Counting brackets needs two.

The honest limit, stated up front: atan2 wraps at +-pi, so the representation
only resolves |sum| < span/2. span is a design choice, not something the model
learns -- that is the price of exactness.
"""
from __future__ import annotations

import argparse
import collections
import math
import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import struct_state_lab as ssl  # noqa: E402


class PhaseAccumulator:
    """Exact integer counter implemented as accumulated rotation."""

    def __init__(self, tokens: list[str], span: int = 64, delta: float | None = None):
        self.tokens = tokens
        self.index = {t: i for i, t in enumerate(tokens)}
        # one angle per token type; starts at 0 so the initial state is neutral
        self.theta = [0.0] * len(tokens)
        self.delta = delta if delta is not None else (2.0 * math.pi / span)
        self.span = span

    # -- state -------------------------------------------------------------
    def rotate(self, text: str) -> float:
        """Total rotation angle for a text (exact sum, no approximation)."""
        total = 0.0
        for ch in text:
            i = self.index.get(ch)
            if i is not None:
                total += self.theta[i]
        return total

    def predict(self, text: str) -> float:
        """Read the state off the unit circle: atan2 then unwrap by delta."""
        a = self.rotate(text)
        z = complex(math.cos(a), math.sin(a))
        return math.atan2(z.imag, z.real) / self.delta

    # -- learning ----------------------------------------------------------
    def fit(self, examples, epochs: int = 200, lr: float = 0.5):
        """Learn one angle per token from (text, integer sum) pairs.

        Gradient: d(loss)/d(theta_t) = d(loss)/d(pred) * count of t in the text.
        d(loss)/d(pred) = 2*(pred - target) with the target already in delta
        units, so the update is a plain least-squares step on the angles.
        """
        for _ in range(epochs):
            for text, target in examples:
                pred = self.predict(text)
                err = pred - target
                counts = collections.Counter(ch for ch in text if ch in self.index)
                for ch, n in counts.items():
                    self.theta[self.index[ch]] -= lr * err * n * self.delta / max(1, len(text))
        return self


def true_sum(text: str) -> int:
    return sum(1 if c in ssl.OPEN else -1 if c in ssl.CLOSE else 0 for c in text)


def build(files, rng, n_per_class: int, length: int, sums):
    """Balanced real-code prefixes starting at running sum 0."""
    zero_pts = []
    for p in files:
        try:
            src = p.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        run, pts = 0, []
        for i, ch in enumerate(src):
            if ch in ssl.OPEN:
                run += 1
            elif ch in ssl.CLOSE:
                run -= 1
            if run == 0:
                pts.append(i + 1)
        if pts and len(src) > length:
            zero_pts.append((src, pts))
    buckets = {s: [] for s in sums}
    need = {s: n_per_class for s in sums}
    attempts, limit = 0, n_per_class * len(sums) * 800
    while any(need.values()) and attempts < limit and zero_pts:
        attempts += 1
        src, pts = rng.choice(zero_pts)
        start = rng.choice(pts)
        if start + length > len(src):
            continue
        window = src[start:start + length]
        s = true_sum(window)
        if s in need and need[s] > 0:
            buckets[s].append((window, s))
            need[s] -= 1
    return buckets


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--length", type=int, default=48)
    ap.add_argument("--per-class", type=int, default=40)
    ap.add_argument("--files", type=int, default=600)
    ap.add_argument("--span", type=int, default=64)
    ap.add_argument("--epochs", type=int, default=200)
    args = ap.parse_args()

    repo = pathlib.Path(__file__).resolve().parent.parent
    files = [p for p in repo.rglob("*.py")
             if ".venv" not in p.parts and "node_modules" not in p.parts]
    rng0 = random.Random(11)
    rng0.shuffle(files)
    files = files[: args.files]

    seen_sums = list(range(0, 4))
    unseen_sums = list(range(4, 9))
    buckets = build(files, random.Random(23), args.per_class, args.length,
                    seen_sums + unseen_sums)
    train = [ex for s in seen_sums for ex in buckets[s]]
    test_seen = [ex for s in seen_sums for ex in buckets[s]]
    test_unseen = [ex for s in unseen_sums for ex in buckets[s]]
    print(f"Quelldateien: {len(files)}   Fenster: {args.length}   span={args.span}")
    print("pro Summe:", {s: len(buckets[s]) for s in sorted(buckets)})
    print(f"Training 0-3: {len(train)}   Test 0-3: {len(test_seen)}   Test 4-8: {len(test_unseen)}")
    if not train or not test_unseen:
        print("keine Daten fuer die Generalisierungsfrage -- Abbruch statt Behauptung")
        return 1

    model = PhaseAccumulator(list(ssl.OPEN + ssl.CLOSE), span=args.span)
    model.fit(train, epochs=args.epochs)

    def report(name, examples, lo, hi):
        hit = tot = 0
        per = collections.Counter()
        per_n = collections.Counter()
        for text, s in examples:
            if not (lo <= s <= hi):
                continue
            pred = round(model.predict(text))
            tot += 1
            per_n[s] += 1
            if pred == s:
                hit += 1
                per[s] += 1
        accs = {d: per[d] / per_n[d] for d in sorted(per_n)}
        print(f"  {name:18s} exakt {hit/max(1,tot):.3f}  ({hit}/{tot})   "
              + " ".join(f"{d}:{v:.2f}" for d, v in accs.items()))
        return hit / max(1, tot)

    print(f"\nGelernte Winkel (delta={model.delta:.4f} rad pro Summeneinheit):")
    for t in model.tokens:
        print(f"  '{t}': {model.theta[model.index[t]]:+.4f}  "
              f"= {model.theta[model.index[t]]/model.delta:+.3f} Summeneinheiten")

    print("\nExakte Genauigkeit (round auf ganze Zahl):")
    a = report("gesehen 0-3", test_seen, 0, 3)
    b = report("UNGESEHEN 4-8", test_unseen, 4, 8)
    print(f"\n  Parameter: {len(model.theta)}   "
          f"Generalisierung: {'JA' if b > 0.9 else 'NEIN'}  (ungesehen {b:.3f})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
