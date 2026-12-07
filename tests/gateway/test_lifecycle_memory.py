"""Memory sampling for the lifecycle heartbeat — platform coverage.

``gateway.lifecycle_ledger.sample_memory`` feeds two consumers:
``openamer_cli.kanban_db_dispatch.derive_default_max_in_progress`` (the derived
concurrency cap) and ``_memory_pressure_level`` (the live dispatch guard).  It used
to read only ``/proc``, so on Windows it returned ``{}`` — the guard saw no memory
at all and the cap silently fell back to "unlimited".

These tests pin the whole contract:

* non-``/proc`` hosts return the existing KiB fields (positive, measured);
* the Linux ``/proc`` path stays byte-identical and never touches ``psutil``;
* a field that cannot be measured is ABSENT, never a fabricated ``0``
  (missing dependency, denied access, absent API, invalid value, partial sample);
* a genuine ``0`` available memory is a measurement and stays ``critical``;
* the consumers (derived cap, pressure guard, explicit-cap precedence) see the
  measured sample.
"""

from __future__ import annotations

import sys
import types
from typing import Any, Optional

import pytest

from gateway import lifecycle_ledger as ll
from openamer_cli import kanban_db_dispatch as kd

# Fixed byte counters → exact KiB expectations, independent of the CI host.
TOTAL_BYTES = 22_900_000_000
AVAILABLE_BYTES = 12_884_901_888
RSS_BYTES = 251_658_240


class _PoisonPsutil(types.ModuleType):
    """A ``psutil`` that fails loudly if the ``/proc`` path ever consults it."""

    def __getattr__(self, name: str) -> Any:
        raise AssertionError(f"psutil must not be consulted when /proc answered (touched .{name})")


def _install_psutil(
    monkeypatch: pytest.MonkeyPatch,
    *,
    vm: Any = None,
    vm_error: Optional[BaseException] = None,
    rss: Any = None,
    proc_error: Optional[BaseException] = None,
) -> None:
    """Install a stub ``psutil`` module — the real code imports it inside the function."""
    mod = types.ModuleType("psutil")

    def virtual_memory() -> Any:
        if vm_error is not None:
            raise vm_error
        return vm

    class _Process:
        def memory_info(self) -> Any:
            if proc_error is not None:
                raise proc_error
            return types.SimpleNamespace(rss=rss)

    mod.virtual_memory = virtual_memory  # type: ignore[attr-defined]
    mod.Process = lambda *a, **k: _Process()  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "psutil", mod)


def _no_proc(monkeypatch: pytest.MonkeyPatch) -> None:
    """Simulate a host without ``/proc`` (Windows): every /proc read comes back empty."""
    monkeypatch.setattr(ll, "_proc_fields", lambda path, wanted: {})


def _vm(total: Any, available: Any) -> Any:
    return types.SimpleNamespace(total=total, available=available)


# --------------------------------------------------------------------------- #
# non-/proc hosts: the fields must exist, be positive and be measured
# --------------------------------------------------------------------------- #


def test_non_proc_host_returns_positive_kib_fields(monkeypatch):
    """The regression: on Windows the heartbeat's memory sample was empty."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(TOTAL_BYTES, AVAILABLE_BYTES), rss=RSS_BYTES)

    sample = ll.sample_memory()

    assert sample["mem_total_kib"] == TOTAL_BYTES // 1024
    assert sample["mem_available_kib"] == AVAILABLE_BYTES // 1024
    assert sample["rss_kib"] == RSS_BYTES // 1024
    for key, value in sample.items():
        assert isinstance(value, int) and not isinstance(value, bool), (key, value)
        assert value > 0, (key, value)
    # Same contract the /proc path publishes: KiB, not bytes.
    assert sample["mem_total_kib"] < TOTAL_BYTES


# --------------------------------------------------------------------------- #
# unmeasurable → absent, never a fabricated zero
# --------------------------------------------------------------------------- #


def test_missing_psutil_leaves_fields_absent(monkeypatch):
    """No dependency: the sample is empty, not a zero-filled one."""
    _no_proc(monkeypatch)
    monkeypatch.setitem(sys.modules, "psutil", None)  # ``import psutil`` raises ImportError

    assert ll.sample_memory() == {}


def test_denied_memory_access_leaves_fields_absent(monkeypatch):
    """Access denied on both the system query and our own process."""
    _no_proc(monkeypatch)
    _install_psutil(
        monkeypatch,
        vm_error=PermissionError("denied"),
        proc_error=PermissionError("denied"),
    )

    assert ll.sample_memory() == {}


def test_absent_virtual_memory_api_is_not_zero_filled(monkeypatch):
    """A stub/exotic psutil without ``total``/``available``: system pair absent, RSS kept."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=types.SimpleNamespace(), rss=RSS_BYTES)

    sample = ll.sample_memory()

    assert "mem_total_kib" not in sample
    assert "mem_available_kib" not in sample
    assert sample == {"rss_kib": RSS_BYTES // 1024}


@pytest.mark.parametrize(
    "total,available",
    [
        (None, None),
        (0, 0),  # a zero total is no measurement
        (-1, -1),
        ("lots", "plenty"),
        (True, True),  # bool is not a counter
    ],
)
def test_invalid_values_are_not_treated_as_measurements(monkeypatch, total, available):
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(total, available), rss=RSS_BYTES)

    sample = ll.sample_memory()

    assert "mem_total_kib" not in sample
    assert "mem_available_kib" not in sample
    assert sample == {"rss_kib": RSS_BYTES // 1024}


def test_partial_sample_keeps_only_the_measured_field(monkeypatch):
    """A usable total with no usable available leaves no available field behind."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(TOTAL_BYTES, None), rss=RSS_BYTES)

    sample = ll.sample_memory()

    assert sample["mem_total_kib"] == TOTAL_BYTES // 1024
    assert "mem_available_kib" not in sample
    assert kd.derive_default_max_in_progress(sample) is not None
    assert kd._memory_pressure_level(sample) == "unknown"


def test_genuine_zero_available_is_a_measurement_and_reads_critical(monkeypatch):
    """Exhausted host: ``0`` available is real data, not a defaulted zero."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(TOTAL_BYTES, 0), rss=RSS_BYTES)

    sample = ll.sample_memory()

    assert sample["mem_available_kib"] == 0
    assert kd._memory_pressure_level(sample) == "critical"


# --------------------------------------------------------------------------- #
# the Linux /proc path must not move
# --------------------------------------------------------------------------- #


def _proc_fixture(path: str, wanted: dict) -> dict:
    if path == "/proc/self/status":
        return {"rss_kib": 24_576} if "VmRSS" in wanted else {}
    if path == "/proc/meminfo":
        return {
            "mem_total_kib": 16_777_216,
            "mem_available_kib": 8_388_608,
            "SwapTotal": 2_097_152,
            "SwapFree": 2_093_056,
        }
    return {}


def test_linux_proc_sample_is_unchanged_and_psutil_untouched(monkeypatch):
    """Byte-identical output on Linux, and the fallback is not even imported."""
    monkeypatch.setattr(ll, "_proc_fields", _proc_fixture)
    monkeypatch.setitem(sys.modules, "psutil", _PoisonPsutil("psutil"))

    assert ll.sample_memory() == {
        "rss_kib": 24_576,
        "mem_total_kib": 16_777_216,
        "mem_available_kib": 8_388_608,
        "swap_used_kib": 4_096,
    }


def test_unknown_platform_degrades_gracefully(monkeypatch):
    """Neither /proc nor psutil: empty sample, no exception, no invented fields."""
    _no_proc(monkeypatch)
    monkeypatch.setitem(sys.modules, "psutil", None)

    assert ll.sample_memory() == {}


# --------------------------------------------------------------------------- #
# consumers: derived cap, pressure guard, explicit-cap precedence
# --------------------------------------------------------------------------- #


@pytest.mark.parametrize("total_mib", [512, 1_024, 4_096, 8_192, 65_536])
def test_derived_cap_is_the_clamped_memory_ratio(total_mib):
    """The cap keeps its documented invariant: clamp(total/512 MiB, floor, ceiling)."""
    sample = {"mem_total_kib": total_mib * 1024, "mem_available_kib": total_mib * 512}

    workers = total_mib // kd.MEMORY_GUARD_MB_PER_WORKER
    expected = max(kd.DERIVED_MAX_IN_PROGRESS_FLOOR, min(workers, kd.DERIVED_MAX_IN_PROGRESS_CEILING))

    assert kd.derive_default_max_in_progress(sample) == expected


def test_measured_non_proc_sample_reaches_both_consumers(monkeypatch):
    """End to end through the module seam the dispatcher actually calls."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(TOTAL_BYTES, AVAILABLE_BYTES), rss=RSS_BYTES)

    sample = kd._system_memory_sample()
    assert sample["mem_total_kib"] == TOTAL_BYTES // 1024

    cap = kd.derive_default_max_in_progress()
    assert cap is not None and kd.DERIVED_MAX_IN_PROGRESS_FLOOR <= cap <= kd.DERIVED_MAX_IN_PROGRESS_CEILING
    assert kd._memory_pressure_level() == "ok"


def test_explicit_cap_still_wins_over_the_derived_default(monkeypatch):
    """An operator-configured ``kanban.max_in_progress`` is never overridden."""
    _no_proc(monkeypatch)
    _install_psutil(monkeypatch, vm=_vm(TOTAL_BYTES, AVAILABLE_BYTES), rss=RSS_BYTES)

    assert kd.resolve_max_in_progress(3) == 3
    assert kd.resolve_max_in_progress(1) == 1


def test_live_host_sample_is_measurable():
    """Whatever host runs the suite, the sample is either empty-by-limitation or real."""
    sample = ll.sample_memory()
    assert isinstance(sample, dict)
    if sample:  # a host that can measure must publish positive KiB counters
        assert sample.get("mem_total_kib", 1) > 0
        assert sample.get("mem_available_kib", 1) >= 0
        assert kd._memory_pressure_level(sample) in {"ok", "elevated", "critical"}
