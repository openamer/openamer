"""The publish gate must refuse a locale whose plural noun is emitted twice.

Background: `tests/ci/test_desktop_i18n_catalog_files.py` asserts that no catalog
emits a noun as prose and then again inside its own `=== 1 ?` ternary
(`Konektita — 3 iloilo` for count 1, `3 iloilo`-style). On 2026-12-30 the rolling
i18n publish wrote 10 such strings into eo, hi (7), zh-hant and zh; CI went red
on the daily-release commit, the release gate refused to upload installers, and
v261230 shipped with 0 assets.

`doubled_plural` closes that hole at the gate: the same regex the CI test uses,
applied per catalog file before the locale can reach a branch. The publisher's
`problems_of` reads the key, so a row carrying it is not shippable.
"""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))


def _load(name: str, filename: str):
    spec = importlib.util.spec_from_file_location(name, REPO / "scripts" / filename)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


@pytest.fixture(scope="module")
def verifier():
    return _load("i18n_verify_locales", "i18n_verify_locales.py")


@pytest.fixture(scope="module")
def publisher():
    return _load("i18n_publish", "i18n_publish.py")


# The exact lines the 2026-12-30 publish wrote (eo.ts:790, hi.ts:509, zh.ts:502).
BROKEN = [
    "      testOk: count => `Konektita — ${count} ilo${count === 1 ? 'ilo' : 'iloj'} disponeblas`,",
    "        count: n => `${n} पालतू${n === 1 ? 'पालतू' : 'पालतू'}।`,",
    "        count: n => `${n} 宠物${n === 1 ? '宠物' : '宠物'}。`,",
]

# The German shape: the noun lives in the branch only.
CORRECT = [
    "      modelCount: count => `${count} ${count === 1 ? 'Modell' : 'Modelle'}`,",
    "      testOk: count => `Verbunden — ${count} ${count === 1 ? 'Werkzeug' : 'Werkzeuge'} verfügbar`,",
]


def _write(tmp_path: Path, line: str) -> Path:
    path = tmp_path / "xx.ts"
    path.write_text(line + "\n", encoding="utf-8")
    return path


def test_doubled_plural_is_flagged(verifier, tmp_path):
    for line in BROKEN:
        assert verifier.doubled_plural(_write(tmp_path, line)), line


def test_correct_plural_is_not_flagged(verifier, tmp_path):
    for line in CORRECT:
        assert not verifier.doubled_plural(_write(tmp_path, line)), line


def test_shipped_catalogs_have_no_doubled_plural(verifier):
    i18n = REPO / "apps" / "desktop" / "src" / "i18n"
    offenders = {p.stem: verifier.doubled_plural(p) for p in sorted(i18n.glob("*.ts"))}
    assert {k: v for k, v in offenders.items() if v} == {}


def test_gate_refuses_a_locale_with_a_doubled_plural(publisher):
    ok, why = publisher.judge([{"locale": "hi", "doubled_plural": ["509: count: n => …"]}])
    assert ok is False
    assert "doubled plural noun" in why


def test_gate_passes_a_clean_batch(publisher):
    ok, why = publisher.judge([{"locale": "de", "doubled_plural": []}])
    assert ok is True
