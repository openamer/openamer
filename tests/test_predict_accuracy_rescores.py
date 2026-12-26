"""Contract test: `predict-accuracy` must re-score `risk`, not echo the stored label.

Why this exists (2026-12-25): the world-state bands were recalibrated from
0.35/0.60 to 0.28/0.18 because the model's risk never exceeded 0.315. The report
kept printing `TRUST 277 / 38.3%` anyway, because it grouped by the verdict
string written at prediction time -- so a calibration fix was invisible in the
very tool meant to show it, and the retired dead band stayed on display.

The contract: a row whose stored verdict disagrees with the band implied by its
own `risk` is scored by the band, not by the label.
"""
from __future__ import annotations

import importlib.util
import json
from pathlib import Path

import pytest

_REPO_ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location(
    "workflow_immune_under_test", _REPO_ROOT / "scripts" / "workflow_immune.py")
wi = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(wi)


def _write_log(tmp_path, rows):
    p = tmp_path / "prediction_log.jsonl"
    p.write_text("\n".join(json.dumps(r) for r in rows) + "\n", encoding="utf-8")
    return p


def test_report_rescores_risk_instead_of_trusting_the_stored_label(
        tmp_path, monkeypatch, capsys):
    # Every row carries a STALE "TRUST" label, but the risk values put nine of
    # them into HEAL_FIRST under the current bands.
    rows = [{"risk": 0.30, "ok": False, "verdict": "TRUST"} for _ in range(9)]
    rows += [{"risk": 0.05, "ok": True, "verdict": "TRUST"} for _ in range(3)]
    monkeypatch.setattr(wi, "PRED_LOG", _write_log(tmp_path, rows))

    assert wi.cmd_predict_accuracy() == 0
    out = capsys.readouterr().out

    assert "HEAL_FIRST" in out, f"stored labels were trusted instead of risk:\n{out}"
    assert "re-scored 12/12" in out, out
    # 9 HEAL_FIRST, 0 WATCH, 3 TRUST
    heal = [l for l in out.splitlines() if l.startswith("HEAL_FIRST")][0]
    trust = [l for l in out.splitlines() if l.startswith("TRUST")][0]
    assert heal.split()[1] == "9", heal
    assert trust.split()[1] == "3", trust


def test_a_stale_heal_label_on_low_risk_is_downgraded(tmp_path, monkeypatch, capsys):
    # The reverse direction: a label that over-warns must not survive either.
    rows = [{"risk": 0.02, "ok": True, "verdict": "HEAL_FIRST"} for _ in range(4)]
    rows += [{"risk": 0.30, "ok": False, "verdict": "TRUST"} for _ in range(4)]
    monkeypatch.setattr(wi, "PRED_LOG", _write_log(tmp_path, rows))

    wi.cmd_predict_accuracy()
    out = capsys.readouterr().out
    heal = [l for l in out.splitlines() if l.startswith("HEAL_FIRST")][0]
    trust = [l for l in out.splitlines() if l.startswith("TRUST")][0]
    assert heal.split()[1] == "4", heal
    assert trust.split()[1] == "4", trust


def test_rows_without_risk_fall_back_to_their_stored_verdict(
        tmp_path, monkeypatch, capsys):
    rows = [{"ok": True, "verdict": "WATCH"}, {"ok": False, "verdict": "UNSCORED"}]
    monkeypatch.setattr(wi, "PRED_LOG", _write_log(tmp_path, rows))

    wi.cmd_predict_accuracy()
    out = capsys.readouterr().out
    assert "WATCH" in out and "UNSCORED" in out, out
    assert "re-scored 0/2" in out, out
