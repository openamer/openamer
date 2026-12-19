"""Explicit stop requests against both agent ABIs.

An OpenAmer agent exposes ``hard_interrupt(message=None)``; an older or a third-party
agent exposes ``interrupt(message=None)``. The caller cannot guess which one it holds:
a keyword handed to a callable that does not declare it raises TypeError, and a stop
that raises is a stop that never happens.

So the ABI is resolved once, statically, and the arguments are shaped to fit it.
"""

from __future__ import annotations

import inspect
from typing import Any

_HARD = "hard_interrupt"
_SOFT = "interrupt"


def _declares(callable_obj: Any, name: str) -> bool:
    """True when the callable declares ``name``, or swallows ``**kwargs``."""
    try:
        parameters = inspect.signature(callable_obj).parameters.values()
    except (TypeError, ValueError):
        return False

    for parameter in parameters:
        if parameter.kind is inspect.Parameter.VAR_KEYWORD:
            return True
        if parameter.name == name and parameter.kind is not inspect.Parameter.POSITIONAL_ONLY:
            return True

    return False


def _stop_callable(agent: Any) -> Any:
    """Return the callable to invoke to stop this agent, or None.

    ``getattr_static`` decides, never ``getattr`` alone: a dynamic proxy (an unspecced
    ``MagicMock``, an RPC facade) answers every attribute name, and taking that answer
    would pick the new ABI for an object that never implemented it.
    """
    try:
        inspect.getattr_static(agent, _HARD)
    except AttributeError:
        pass
    else:
        declared = getattr(agent, _HARD, None)
        if callable(declared):
            return declared

    legacy = getattr(agent, _SOFT, None)

    return legacy if callable(legacy) else None


def request_hard_interrupt(
    agent: Any,
    message: str | None = None,
    *,
    tool_reason: str | None = None,
) -> bool:
    """Ask ``agent`` to stop; False only when it exposes neither ABI.

    ``tool_reason`` is a trusted, fixed category, not free text -- it can reach
    model-visible tool-cancellation output, so it is forwarded only to a callable that
    declares it.
    """
    stop = _stop_callable(agent)

    if stop is None:
        return False

    extra: dict[str, Any] = {}
    if tool_reason is not None and _declares(stop, "tool_reason"):
        extra["tool_reason"] = tool_reason

    if message is None:
        stop(**extra)
    else:
        stop(message, **extra)

    return True
