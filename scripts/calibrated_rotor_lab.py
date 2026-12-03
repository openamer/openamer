#!/usr/bin/env python3
"""Does a CALIBRATED rotor extrapolate where a learned one does not?

Measured 2026-12-02: a trained rotor reaches 1.000 on sums 0..3 and 0.000 on
4..8. Inspecting the weights showed why -- the learned phase increment is huge
(|delta| up to 5.18, period down to 1.21 sums), so the phase wraps after barely
one unit of state. Nothing in training on 0..3 forces a larger period.

This lab fixes the phase instead of learning it: delta = 2*pi/(K+1) per unit of
sum, plus K spread offsets so the readout sees the phase from several angles
(an interferometer over one counter). Only the readout is trained.

If THIS extrapolates, the conclusion is precise: exact state needs a calibrated
representation, not merely a rotational one. If it does not, the rotor story is
wrong for counting and that is worth knowing too.
"""
from __future__ import annotations

import argparse
import collections
import math
import pathlib
import random
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import state_tracking_lab as lab  # noqa: E402
import struct_state_lab as ssl    # noqa: E402


class RotorCalibrated(lab.Rotor):
    """Unit-modulus accumulator with a FIXED, calibrated phase increment."""

    name = "Rotor(calibrated)"

    def __init__(self, xs_dim, hidden, out_dim, rng, hidden_dim=16, span=9):
        super().__init__(xs_dim, hidden, out_dim, rng, hidden_dim)
        # theta = W*x + b  ->  a +1 in the sum must rotate by 2*pi/span.
        # With x = +1 giving theta = W and x = -1 giving -W, delta = 2W.
        w = math.pi / span
        for i in range(self.d):
            self.Wt.data[i] = w
            # spread the start phase so the readout sees several angles at once
            self.bt.data[i] = 2.0 * math.pi * i / self.d
    def params(self):
        """Only the readout learns: the phase is the calibration, not a weight.

        Returning just the readout means adam never touches Wt/bt, so the phase
        stays exactly calibrated for the whole run. backward() still writes
        gradients into them, which is harmless -- nothing applies them.
        """
        return self.readout.params()


def acc(model, examples, lo, hi):
    hits = tot = 0
    per = collections.Counter()
    per_n = collections.Counter()
    for xs, t in examples:
        if not (lo <= t <= hi):
            continue
        logits = model.forward(xs)
        pred = max(range(len(logits)), key=lambda i: logits[i])
        tot += 1
        per_n[t] += 1
        if pred == t:
            hits += 1
            per[t] += 1
    return hits / max(1, tot), {d: per[d] / per_n[d] for d in sorted(per_n)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--length", type=int, default=48)
    ap.add_argument("--per-class", type=int, default=50)
    ap.add_argument("--epochs", type=int, default=40)
    ap.add_argument("--lr", type=float, default=0.05)
    ap.add_argument("--files", type=int, default=600)
    args = ap.parse_args()

    repo = pathlib.Path(__file__).resolve().parent.parent
    files = [p for p in repo.rglob("*.py")
             if ".venv" not in p.parts and "node_modules" not in p.parts]
    rng0 = random.Random(11)
    rng0.shuffle(files)
    files = files[: args.files]
    print(f"Quelldateien: {len(files)}   Fenster: {args.length} (fix)")

    seen = list(range(ssl.OFFSET, ssl.OFFSET + 4))
    unseen = list(range(ssl.OFFSET + 4, ssl.OFFSET + 9))
    buckets = ssl.collect_balanced(files, random.Random(23), args.per_class,
                                   (args.length,))
    train = [ex for c in seen for ex in buckets[c]]
    test_seen = [ex for c in seen for ex in buckets[c]]
    test_unseen = [ex for c in unseen for ex in buckets[c]]
    print("pro Klasse:", {c: len(buckets[c]) for c in sorted(buckets)})
    print(f"Training(0-3): {len(train)}  Test(0-3): {len(test_seen)}  Test(4-8): {len(test_unseen)}")

    out_dim = ssl.MAX_DEPTH + 1
    print("\n  mechanism          TRAIN   seen 0-3   UNSEEN 4-8     secs")
    for name, make, freeze in (
        ("Rotor(learned)", lambda r: lab.Rotor(1, 16, out_dim, r), False),
        ("Rotor(calibrated)", lambda r: RotorCalibrated(1, 16, out_dim, r), True),
    ):
        model = make(random.Random(1000))
        t0 = time.time()
        lab.adam(model, list(train), args.epochs, args.lr, "ce")
        secs = time.time() - t0
        a, _ = acc(model, train, ssl.OFFSET, ssl.OFFSET + 3)
        b, _ = acc(model, test_seen, ssl.OFFSET, ssl.OFFSET + 3)
        c, per = acc(model, test_unseen, ssl.OFFSET + 4, ssl.OFFSET + 8)
        print(f"  {name:18s} {a:7.3f} {b:10.3f} {c:12.3f} {secs:8.1f}"
              f"   pro Klasse: " + " ".join(f"{d}:{v:.2f}" for d, v in sorted(per.items())))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
