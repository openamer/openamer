"""Guard the Kaggle push metadata.

A wrong id, a missing ``enable_gpu`` or an absent ``dataset_sources`` entry does
not fail loudly: the kernel still starts, then trains on CPU or finds no
``sft.jsonl`` and burns a GPU slot for nothing. These files are the only place
that intent is written down, so they are asserted here rather than trusted.
"""
import json
from pathlib import Path

import pytest

KAGGLE = Path(__file__).resolve().parents[2] / "scripts" / "training" / "kaggle"
DATASET = "damirsacirovic/openamer-sft"


def _load(name: str) -> dict:
    return json.loads((KAGGLE / name).read_text(encoding="utf-8"))


@pytest.mark.parametrize("name", ["dataset-metadata.json", "kernel-metadata.json"])
def test_metadata_carries_a_namespaced_id_and_a_title(name):
    data = _load(name)
    assert data["id"].startswith("damirsacirovic/"), data["id"]
    assert data["title"].strip()


def test_kernel_asks_for_the_gpu_and_mounts_the_sft_dataset():
    data = _load("kernel-metadata.json")
    assert data["enable_gpu"] is True, "a CPU run costs the same slot and teaches nothing"
    assert DATASET in data["dataset_sources"], data["dataset_sources"]
    assert data["kernel_type"] == "script"
    assert data["code_file"].endswith(".py")


def test_dataset_metadata_matches_the_kernel_mount():
    """Both files must name the same dataset, or the kernel mounts nothing."""
    assert _load("dataset-metadata.json")["id"] == DATASET
