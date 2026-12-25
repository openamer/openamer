from pathlib import Path
_DARWIN_ARTIFACTS = ('HOME',)
def sandbox_darwin_artifacts(mod, tmp_path, monkeypatch) -> list[str]:
    """Point every darwin artifact still aimed at the live install at tmp_path.

    A fixture that patches nine of the nineteen constants leaves the rest
    writing production state. Measured 2026-12-24: fake_skills covered nine, so
    crossover(apply=True) reached the live darwin/lineage.json and the engine's
    own guard aborted a test that was green when run alone.

    Call it at the end of every darwin fixture. The call-phase guard stays as
    the backstop, not the primary defence.
    """
    live = [Path(p) for p in (getattr(mod, "_LIVE_HOME", None),
                              getattr(mod, "_LIVE_REPORTS_DIR", None),
                              getattr(mod, "_LIVE_DARWIN_DIR", None)) if p]
    root = Path(tmp_path) / "sandbox"
    root.mkdir(parents=True, exist_ok=True)
    moved: list[str] = []
    for name in _DARWIN_ARTIFACTS:
        target = getattr(mod, name, None)
        if target is None:
            continue
        try:
            resolved = Path(target).resolve()
        except (OSError, TypeError):
            continue
        if not any(resolved == lr or lr in resolved.parents for lr in live):
            continue
        monkeypatch.setattr(mod, name, root / name.lower(), raising=False)
        moved.append(name)
    return moved
