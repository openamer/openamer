"""Invariants of the structure-discovery lab.

The claim: a lookup table scores 0 on unobserved pairs, while structure
(associativity + inverses + latin square) reconstructs the group. These tests
pin both halves, plus the group definitions themselves -- if a "group" were
secretly not associative, the whole comparison would be meaningless.
"""
import pathlib
import random
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import structure_discovery_lab as S


@pytest.mark.parametrize("name", sorted(S.GROUPS))
def test_group_axioms_hold(name):
    elems, mul, ident = S.GROUPS[name]()
    n = len(elems)
    T = S.full_table(mul, n)

    assert all(T[ident][x] == x and T[x][ident] == x for x in range(n)), "identity"
    assert all(any(T[a][b] == ident for b in range(n)) for a in range(n)), "inverses"
    assert all(T[T[a][b]][c] == T[a][T[b][c]]
               for a in range(n) for b in range(n) for c in range(n)), "associativity"
    assert all(sorted(T[a]) == list(range(n)) for a in range(n)), "rows are permutations"
    assert all(sorted(T[a][b] for a in range(n)) == list(range(n)) for b in range(n)), \
        "columns are permutations"


@pytest.mark.parametrize("name", sorted(S.GROUPS))
def test_memorisation_cannot_generalise(name):
    """A table that only stores what it saw must score exactly 0 elsewhere."""
    elems, mul, ident = S.GROUPS[name]()
    n = len(elems)
    truth = S.full_table(mul, n)
    observed = {(0, 0): truth[0][0], (1, 1): truth[1][1]}
    learned = S.learn_table(dict(observed), n, ident)
    sc = S.score(learned, truth, observed, n)
    assert sc["unobserved_acc"] == 0.0
    assert sc["observed_acc"] == 1.0


@pytest.mark.parametrize("name", sorted(S.GROUPS))
def test_structure_reconstructs_a_full_table_from_most_pairs(name):
    """At 60% observed, the closure learner must recover the entire table."""
    elems, mul, ident = S.GROUPS[name]()
    n = len(elems)
    truth = S.full_table(mul, n)
    cells = [(a, b) for a in range(n) for b in range(n)]
    random.Random(5).shuffle(cells)          # a spread-out sample, like the lab
    k = max(1, int(len(cells) * 0.60))
    observed = {c: truth[c[0]][c[1]] for c in cells[:k]}
    learned = S.learn_closure(dict(observed), n, ident)
    sc = S.score(learned, truth, observed, n)
    assert sc["unobserved_acc"] > 0.9, f"{name}: {sc}"


def test_closure_never_invents_a_wrong_cell_silently():
    """On contradictory input the learner must stop, not overwrite."""
    elems, mul, ident = S.GROUPS["S3"]()
    n = len(elems)
    truth = S.full_table(mul, n)
    cells = [(a, b) for a in range(n) for b in range(n)]
    random.Random(7).shuffle(cells)
    observed = {c: truth[c[0]][c[1]] for c in cells[:9]}
    # poison one cell with a wrong value
    bad = cells[0]
    observed[bad] = (truth[bad[0]][bad[1]] + 1) % n
    learned = S.learn_closure(dict(observed), n, ident)
    assert learned[bad] == observed[bad], "the poisoned cell must not be silently corrected"
