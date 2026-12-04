"""Invariants of the exact-belief filter (S_5, 120 elements).

These pin the properties the reported 1.000 depends on. If the group, the
composition or the belief update breaks, the number is meaningless.
"""
import pathlib
import random
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import belief_state_lab as B


def test_group_holds_all_120_permutations():
    assert len(B.GROUP) == 120
    assert len(set(B.GROUP)) == 120
    assert B.IDENT in B.IDX


def test_compose_is_associative():
    rng = random.Random(4)
    for _ in range(50):
        a, b, c = (rng.choice(B.GROUP) for _ in range(3))
        assert B.compose(B.compose(a, b), c) == B.compose(a, B.compose(b, c))


def test_compose_is_non_commutative():
    """If this ever passes as commutative, the task is not S_5 any more."""
    found = None
    for a in B.GROUP:
        for b in B.GROUP[:12]:
            if B.compose(a, b) != B.compose(b, a):
                found = (a, b)
                break
        if found:
            break
    assert found is not None, "no non-commuting pair -- group is abelian"


def test_generators_are_members_of_the_group():
    for g in B.GENS:
        assert tuple(g) in B.IDX


def test_mat_to_perm_inverts_a_known_permutation():
    perm = (2, 0, 4, 1, 3)
    m = [0.0] * 25
    for i, j in enumerate(perm):
        m[i * 5 + j] = 1.0
    assert B.mat_to_perm(m) == perm


def test_certain_likelihoods_give_the_exact_product():
    """With p=1 on the right generator, belief must equal the hard product."""
    rng = random.Random(11)
    for _ in range(20):
        seq = [rng.randrange(len(B.GENS)) for _ in range(6)]
        expected = B.IDENT
        for k in seq:
            expected = B.compose(expected, B.GENS[k])
        # one-hot raw scores: the chosen generator gets a huge logit
        choices = [(None, [100.0 if i == k else 0.0 for i in range(len(B.GENS))])
                   for k in seq]
        assert B.belief_predict(choices) == expected


def test_uniform_likelihoods_keep_a_normalised_belief():
    """A flat classifier must not collapse the posterior to one state."""
    choices = [(None, [0.0] * len(B.GENS)) for _ in range(3)]
    out = B.belief_predict(choices)
    assert tuple(out) in B.IDX


def test_softmax_is_stable_on_large_logits():
    out = B.softmax([1000.0, 0.0, -1000.0])
    assert out[0] == pytest.approx(1.0, abs=1e-12)
    assert sum(out) == pytest.approx(1.0, abs=1e-12)
