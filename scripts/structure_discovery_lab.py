#!/usr/bin/env python3
"""Structure discovery: reconstruct a group table from a FRACTION of its pairs.

Why this is a different question
--------------------------------
Every state-tracking result (IBM PD-SSM, Merrill et al., this repo's rotor and
PermState labs) takes the group as GIVEN and learns the map token -> operator.
Here the algebra itself is hidden: the model sees only some products a*b = c and
must recover the rest.

That is a qualitatively harder target, because a lookup table cannot generalise.
Only a model that imposes structure -- associativity, inverses, identity --
can fill in pairs it never observed.

What is measured
----------------
  table  : memorise the observed pairs, ignore structure   (control)
  closure: associativity + inverse + identity propagation   (the claim)

If closure beats table on UNOBSERVED pairs, structure is doing the work.
"""
import argparse
import json
import pathlib
import random
import sys


# ---------------------------------------------------------------- groups ----
def cyclic(n):
    return list(range(n)), lambda a, b: (a + b) % n, 0


def symmetric(n):
    from itertools import permutations
    elems = list(permutations(range(n)))
    idx = {e: i for i, e in enumerate(elems)}

    def mul(a, b):
        pa, pb = elems[a], elems[b]
        return idx[tuple(pa[pb[i]] for i in range(n))]

    return elems, mul, idx[tuple(range(n))]


def dihedral(n):
    """D_n: rotations and reflections of an n-gon, 2n elements."""
    elems = [(r, f) for r in range(n) for f in (0, 1)]
    idx = {e: i for i, e in enumerate(elems)}

    def mul(a, b):
        r1, f1 = elems[a]
        r2, f2 = elems[b]
        if f1:
            return idx[((r1 - r2) % n, (f1 + f2) % 2)]
        return idx[((r1 + r2) % n, (f1 + f2) % 2)]

    return elems, mul, idx[(0, 0)]


GROUPS = {
    "Z7": lambda: cyclic(7),
    "Z12": lambda: cyclic(12),
    "S3": lambda: symmetric(3),
    "S4": lambda: symmetric(4),
    "D4": lambda: dihedral(4),
    "D6": lambda: dihedral(6),
}


def full_table(mul, n):
    return [[mul(a, b) for b in range(n)] for a in range(n)]


def inverse_table(table, n, ident):
    inv = {}
    for a in range(n):
        for b in range(n):
            if table[a][b] == ident:
                inv[a] = b
                break
    return inv


# ------------------------------------------------------------- learners ----
def learn_table(known, n, ident):
    """Pure memorisation: a cell is answered only if it was observed."""
    return known


def learn_closure(known, n, ident):
    """Propagate with associativity + inverses until nothing new is derived.

    Rules applied to the partial table T:
      identity      T[e][x] = x, T[x][e] = x
      inverses      from T[x][y] = e derive T[y][x] = e and vice versa
      associativity T[a][b]=y and T[y][c]=z  =>  T[a][(b*c)] = z  (when b*c known)
    """
    T = {k: v for k, v in known.items()}
    changed = True
    rounds = 0
    while changed and rounds < 20:
        changed = False
        rounds += 1
        for x in range(n):
            for cell, val in ((x, ident), (ident, x)):
                if cell in T:
                    if T[cell] != x:
                        return T  # contradiction: stop, do not "fix" silently
                elif val == x:
                    T[(x, ident)] = x
                    changed = True
        # inverses
        for (a, b), c in list(T.items()):
            if c == ident and a != b:
                if (b, a) not in T:
                    T[(b, a)] = ident
                    changed = True
        # associativity: (a*b)*c = a*(b*c)
        for (a, b), ab in list(T.items()):
            for c in range(n):
                if (ab, c) in T and (b, c) in T:
                    lhs_cell = (a, T[(b, c)])
                    val = T[(ab, c)]
                    if lhs_cell in T:
                        if T[lhs_cell] != val:
                            return T
                    else:
                        T[lhs_cell] = val
                        changed = True
        # latin square: every row and every column is a permutation of the
        # group. With n-1 cells known, the last one is forced. This is what
        # makes small groups recoverable -- associativity alone chains too slowly.
        for a in range(n):
            for fixed in ("row", "col"):
                known_vals = set()
                missing = []
                for b in range(n):
                    cell = (a, b) if fixed == "row" else (b, a)
                    if cell in T:
                        known_vals.add(T[cell])
                    else:
                        missing.append(cell)
                if len(missing) == 1:
                    rest = [v for v in range(n) if v not in known_vals]
                    if len(rest) == 1:
                        T[missing[0]] = rest[0]
                        changed = True
    return T


def score(learned, truth, observed, n):
    seen = un = seen_ok = un_ok = 0
    for a in range(n):
        for b in range(n):
            got = learned.get((a, b))
            want = truth[a][b]
            if (a, b) in observed:
                seen += 1
                seen_ok += (got == want)
            else:
                un += 1
                un_ok += (got == want)
    return {
        "observed_acc": seen_ok / max(seen, 1),
        "unobserved_acc": un_ok / max(un, 1),
        "coverage": len(learned) / (n * n),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--fraction", type=float, default=0.25)
    ap.add_argument("--seeds", type=int, default=3)
    args = ap.parse_args()

    out = {}
    print(f"{'group':6} {'n':>3} {'pairs':>6} {'seen':>6} | "
          f"{'table seen':>10} {'table un':>9} | {'closure seen':>12} {'closure un':>12} | {'cover':>6}")
    for name, maker in GROUPS.items():
        elems, mul, ident = maker()
        n = len(elems)
        truth = full_table(mul, n)
        rows = []
        for seed in range(args.seeds):
            rng = random.Random(100 + seed)
            cells = [(a, b) for a in range(n) for b in range(n)]
            rng.shuffle(cells)
            k = max(1, int(len(cells) * args.fraction))
            observed = {(a, b): truth[a][b] for a, b in cells[:k]}

            t = learn_table(dict(observed), n, ident)
            c = learn_closure(dict(observed), n, ident)
            st = score(t, truth, observed, n)
            sc = score(c, truth, observed, n)
            rows.append((st, sc))
        def agg(idx, key):
            vals = [r[idx][key] for r in rows]
            mu = sum(vals) / len(vals)
            var = sum((v - mu) ** 2 for v in vals) / len(vals)
            return mu, var ** 0.5
        st = {kk: agg(0, kk)[0] for kk in rows[0][0]}
        sc = {kk: agg(1, kk)[0] for kk in rows[0][1]}
        sd = agg(1, "unobserved_acc")[1]
        out[name] = {"n": n, "table": st, "closure": sc, "std_unobserved": sd}
        print(f"{name:6} {n:>3} {n*n:>6} {int(n*n*args.fraction):>6} | "
              f"{st['observed_acc']:>10.3f} {st['unobserved_acc']:>9.3f} | "
              f"{sc['observed_acc']:>12.3f} {sc['unobserved_acc']:>6.3f}+-{sd:>4.2f} | {sc['coverage']:>6.2f}")

    p = pathlib.Path("reports/structure_discovery_results.json")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps({"fraction": args.fraction, "results": out}, indent=1),
                 encoding="utf-8")
    print(f"\nwrote {p}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
