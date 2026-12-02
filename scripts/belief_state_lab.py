#!/usr/bin/env python3
"""Exact belief over the whole group (S_5, 120 elements).

Motivation, measured in perm_state_lab.py:
    soft state  L=4 0.812  L=6 0.500
    exact state L=4 0.594  L=6 0.250
Exact loses because it commits to one generator choice and compounds the error
(~p**L). The group is tiny, so keep the FULL posterior instead of choosing:

    belief[g] in [0,1], sum = 1
    update:  new[g @ gen_k] += belief[g] * p(k | token)
    output:  argmax_g belief[g]

Exact composition, explicit uncertainty. 120*5 ops per token.
"""
import argparse
import json
import math
import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import perm_state_lab as P

GENS = [tuple(g) for g in P.GENERATORS]


def all_perms():
    out = []

    def rec(pre, rest):
        if not rest:
            out.append(tuple(pre))
            return
        for i, v in enumerate(rest):
            rec(pre + [v], rest[:i] + rest[i + 1:])

    rec([], list(range(5)))
    return out


GROUP = all_perms()
IDX = {g: i for i, g in enumerate(GROUP)}
IDENT = tuple(range(5))


def compose(a, b):
    return tuple(a[b[i]] for i in range(5))


def mat_to_perm(m25):
    """5x5 permutation matrix (flattened) -> permutation tuple."""
    return tuple(max(range(5), key=lambda j: m25[i * 5 + j]) for i in range(5))


def softmax(v):
    m = max(v)
    e = [math.exp(x - m) for x in v]
    z = sum(e)
    return [x / z for x in e]


def belief_predict(choices):
    """Posterior over the group after the token sequence; returns a perm."""
    bel = [0.0] * len(GROUP)
    bel[IDX[IDENT]] = 1.0
    for (_xv, raw) in choices:
        probs = softmax(raw)
        nxt = [0.0] * len(GROUP)
        for gi, g in enumerate(GROUP):
            w = bel[gi]
            if w <= 0.0:
                continue
            for k, gk in enumerate(GENS):
                p = probs[k]
                if p > 0.0:
                    nxt[IDX[compose(g, gk)]] += w * p
        s = sum(nxt)
        bel = [v / s for v in nxt] if s > 0 else nxt
    return GROUP[max(range(len(GROUP)), key=lambda i: bel[i])]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--epochs", type=int, default=150)
    ap.add_argument("--seeds", type=int, default=1)
    ap.add_argument("--train", type=str, default="1,2,3,4,5,6")
    ap.add_argument("--test", type=str, default="4,6,12")
    ap.add_argument("--trials", type=int, default=40)
    args = ap.parse_args()

    train_l = [int(x) for x in args.train.split(",")]
    test_l = [int(x) for x in args.test.split(",")]
    print(f"S_5: {len(GROUP)} elements, {len(GENS)} generators, chance={1/len(GROUP):.4f}")

    res = {}
    for seed in range(args.seeds):
        rng = random.Random(7000 + seed)
        model = P.build("perm", rng, tau=1.0)
        data = [P._task_gen(rng, rng.choice(train_l)) for _ in range(250)]
        P.train_phase(model, data, args.epochs, 0.05, shuffle_seed=seed)
        for L in test_l:
            b = e = 0
            for _ in range(args.trials):
                xs, target = P._task_gen(rng, L)
                t = GROUP[target]
                ch = model._choices(xs)
                b += (belief_predict(ch) == t)
                e += (mat_to_perm(model._hard_state(ch)) == t)
            res.setdefault(L, {"belief": 0.0, "exact": 0.0})
            res[L]["belief"] = b / args.trials
            res[L]["exact"] = e / args.trials
        print(f"  seed {seed} done")

    print(f"\n{'L':>4} {'belief':>8} {'exact':>8}  {'':>3}")
    for L in test_l:
        star = "*" if L not in train_l else " "
        print(f"{L:>3}{star} {res[L]['belief']:8.3f} {res[L]['exact']:8.3f}")

    out = pathlib.Path("reports/belief_state_results.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"group": "S_5", "train": train_l, "test": test_l,
                               "results": {str(k): v for k, v in res.items()}},
                              indent=1), encoding="utf-8")
    print(f"\nwrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
