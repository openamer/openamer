"""recall_index on a mixed-dimension store (#855).

Measured 2026-12-28 on the live store: 7309 episodes = 852 x 384 + 6457 x 768
(oldest rows carry 768-dim nomic vectors, the current writer stores 384-dim).
`build()` took the first row's dim (768) and `_append()` raised on the first
384-dim row, leaving state.json at {"dim": 768, "n": 0, "store_size": 0} —
`ensure()` then rebuilt, crashed again, and `_native_rank` returned None.
"""
import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

import recall_index as ri  # noqa: E402


def _row(i: int, dim: int) -> dict:
    return {"ts": f"2026-12-28T00:00:{i:02d}", "kind": "test",
            "text": f"episode number {i}", "embedding": [0.01 * (i + 1)] * dim}


def _write(path: Path, rows: list[dict]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")


@pytest.fixture
def store(tmp_path, monkeypatch):
    episodes = tmp_path / "memory" / "longterm_episodes.jsonl"
    idx = tmp_path / "memory" / "recall_index"
    for name, p in {"EPISODES": episodes, "IDX": idx, "VEC": idx / "vec.f64",
                    "META": idx / "meta.bin", "BLOB": idx / "blob.bin",
                    "STATE": idx / "state.json"}.items():
        monkeypatch.setattr(ri, name, p)
    return episodes


def _state() -> dict:
    return json.loads(ri.STATE.read_text(encoding="utf-8"))


def test_build_indexes_query_dim_and_skips_foreign_rows(store):
    _write(store, [_row(1, 768), _row(2, 384), _row(3, 768), _row(4, 384)])
    n, dim = ri.build()
    assert dim == 384
    assert n == 2
    st = _state()
    assert (st["n"], st["dim"], st["skipped"]) == (2, 384, 2)


def test_first_row_384_still_builds_the_same(store):
    _write(store, [_row(1, 384), _row(2, 768), _row(3, 384)])
    n, dim = ri.build()
    assert (n, dim) == (2, 384)


def test_ensure_is_idempotent_on_a_mixed_store(store):
    _write(store, [_row(1, 768), _row(2, 384)])
    assert ri.ensure() == (1, 384)
    assert ri.ensure() == (1, 384)  # was the rebuild-crash loop


def test_incremental_append_skips_a_foreign_row_and_keeps_the_index(store):
    _write(store, [_row(1, 768), _row(2, 384)])
    ri.ensure()
    with store.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(_row(3, 384)) + "\n")
    assert ri.ensure() == (2, 384)
    with store.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(_row(4, 768)) + "\n")
    assert ri.ensure() == (2, 384)
    assert _state()["skipped"] == 2
    n, dim, vec, meta, blob = ri.load()
    assert (n, dim) == (2, 384)
    assert len(vec) == n * dim
    assert len(meta) == n * 16
    assert blob


def test_index_built_before_the_query_dim_arrived_is_rebuilt(store):
    """Sibling path: a 768-only index must re-pick the dim once 384 rows exist."""
    _write(store, [_row(1, 768), _row(2, 768)])
    assert ri.build() == (2, 768)
    with store.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(_row(3, 384)) + "\n")
    assert ri.ensure() == (1, 384)


def test_store_without_the_query_dim_still_builds(store):
    _write(store, [_row(1, 768), _row(2, 768)])
    assert ri.build() == (2, 768)
