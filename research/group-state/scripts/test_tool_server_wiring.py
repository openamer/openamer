#!/usr/bin/env python3
"""Verify the tool-server WIRING for group_state, without starting the server.

WHY THIS EXISTS
---------------
Importing scripts/training/tool_server.py starts the 2B model and binds :8081,
so the normal import can never be used in a test. That left the integration
uncovered by every gate — and a real defect slipped through as a result:

    the model called group_state with {"group": "moves", ...} because the tool
    had NO example in TOOLS_PROMPT, while the prompt teaches the parameter
    format through EXAMPLES. Four of ten tools had an example; group_state did
    not, so the 2B model guessed.

The fix was one example line. This test makes sure the wiring cannot silently
break again: the tool must be registered AND illustrated, because registration
alone is what the earlier (passing) checks covered.

Run:  python scripts/test_tool_server_wiring.py
"""
import ast
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))


def _resolve_server() -> str:
    """Find scripts/training/tool_server.py regardless of where this file sits.

    This test was written when it lived next to the server in ``scripts/``, so
    ``HERE/training/`` was right. It now lives in ``research/group-state/
    scripts/`` and that path never exists there -- the run died with
    FileNotFoundError instead of checking anything. Walk up from HERE to the
    first directory that owns ``scripts/training/tool_server.py``, then fall
    back to OPENAMER_HOME (the installed copy), and only then to the old
    sibling path so the failure message still names a sensible file.
    """
    rel = os.path.join("scripts", "training", "tool_server.py")
    base = HERE
    while True:
        cand = os.path.join(base, rel)
        if os.path.isfile(cand):
            return cand
        parent = os.path.dirname(base)
        if parent == base:
            break
        base = parent
    home = os.environ.get("OPENAMER_HOME")
    if home:
        cand = os.path.join(home, "scripts", "training", "tool_server.py")
        if os.path.isfile(cand):
            return cand
    return os.path.join(HERE, "training", "tool_server.py")


SERVER = _resolve_server()

FAIL = []


def _load_tool_head():
    """Execute everything above the model-loading section.

    The server cannot be imported (it loads a model and binds :8081), but the
    tool functions themselves live above that line, so their real code can be
    executed and called here - no model, no port, no mocks of the code under
    test.
    """
    src = open(SERVER, encoding="utf-8").read()
    head = src.split("# ---- 2B model (loaded once)")[0]
    ns = {"__name__": "tool_server_head", "__file__": SERVER}
    exec(compile(head, SERVER, "exec"), ns)
    return ns


def check(name, cond, detail=""):
    print(f"  {'OK  ' if cond else 'FAIL'} {name}{(' — ' + detail) if detail else ''}")
    if not cond:
        FAIL.append(name)


def main():
    src = open(SERVER, encoding="utf-8").read()

    print("=" * 78)
    print("tool_server wiring for the group_state tool (static, no import)")
    print("=" * 78)

    # --- the file parses and the tool is in the TOOLS registry ------------
    try:
        ast.parse(src)
        check("tool_server.py parses", True)
    except SyntaxError as e:
        check("tool_server.py parses", False, str(e))
        sys.exit(1)

    tools_block = re.search(r"TOOLS = \[(.*?)\n\]", src, re.S)
    check("TOOLS registry found", tools_block is not None)
    tools_src = tools_block.group(1) if tools_block else ""
    check("group_state declared in TOOLS", '"group_state"' in tools_src)

    # --- every declared tool must be executable ---------------------------
    # Registration without an executor is a tool the model can name and the
    # server cannot run: measured 2026-12-25, the repo copy declared 10 tools
    # while the running server served 12 (remember, find_skill were missing),
    # so a caller reading /tools got promises the server would refuse.
    declared = re.findall(r'"name":\s*"([a-z_0-9]+)"', tools_src)
    exec_block = re.search(r"EXECUTORS = \{(.*?)\n\}", src, re.S)
    wired = set(re.findall(r'"([a-z_0-9]+)":\s*t_', exec_block.group(1))) if exec_block else set()
    check("EXECUTORS registry found", exec_block is not None)
    check("every declared tool has an executor",
          all(d in wired for d in declared),
          "missing: " + ", ".join(d for d in declared if d not in wired))
    # Every tool needs an example, not just group_state: the model learns the
    # parameter shape from EXAMPLES, and group_state proved what a missing one
    # costs - it answered with {"group": "moves"} because the prompt never
    # showed {group, moves}. Measured 2026-12-25: 5 of 12 repo tools had none.
    examples = re.search(r"EXAMPLES:(.*?)\"\"\"", src, re.S)
    illustrated = set(re.findall(r'"tool":\s*"([a-z_0-9]+)"',
                                 examples.group(1))) if examples else set()
    check("EXAMPLES block lists tool calls", bool(illustrated))
    missing_examples = [d for d in declared if d not in illustrated]
    check("every declared tool has an example", not missing_examples,
          "missing: " + ", ".join(missing_examples))

    check("every executor is declared",
          all(w in declared for w in wired),
          "undeclared: " + ", ".join(w for w in wired if w not in declared))
    check("group_state declares both params",
          '"group"' in tools_src and '"moves"' in tools_src)

    # --- the ported tools actually run (head exec, no model load) ---------
    prev_home = os.environ.get("OPENAMER_HOME")
    try:
        with tempfile.TemporaryDirectory() as td:
            os.environ["OPENAMER_HOME"] = td
            ns = _load_tool_head()
            ns["NOTES"] = os.path.join(td, "memory", "core_notes.jsonl")
            os.makedirs(os.path.dirname(ns["NOTES"]), exist_ok=True)
            r1 = ns["t_remember"]({"text": "twelve tools are served by the core"})
            r2 = ns["t_remember"]({"text": "twelve tools are served by the core"})
            check("remember writes a note", bool(r1.get("ok")) and r1.get("dedup") is False)
            check("remember dedupes the same fact twice", r2.get("dedup") is True)
            sk = os.path.join(td, "skills", "alpha")
            os.makedirs(sk, exist_ok=True)
            with open(os.path.join(sk, "SKILL.md"), "w", encoding="utf-8") as fh:
                fh.write("---\nname: alpha-widgets\ndescription: ranks widgets\n---\n")
            found = ns["t_find_skill"]({"query": "widgets", "k": 3})
            check("find_skill ranks an installed skill",
                  [s["name"] for s in found.get("skills", [])] == ["alpha-widgets"],
                  str(found)[:120])
    except Exception as e:  # noqa: BLE001 - any failure here is the finding
        check("ported tools execute", False, f"{type(e).__name__}: {e}")
    finally:
        if prev_home is None:
            os.environ.pop("OPENAMER_HOME", None)
        else:
            os.environ["OPENAMER_HOME"] = prev_home

    # --- the executor is wired --------------------------------------------
    check("t_group_state defined", "def t_group_state(params)" in src)
    check("group_state in EXECUTORS", re.search(
        r'EXECUTORS\s*=\s*\{[^}]*"group_state"\s*:\s*t_group_state', src, re.S)
        is not None)

    # --- THE REGRESSION THIS FILE EXISTS FOR ------------------------------
    # The prompt teaches parameters via EXAMPLES, so a tool without one gets
    # called with guessed parameters. Registration alone is not enough.
    ex = re.search(r"EXAMPLES:(.*?)\"\"\"", src, re.S)
    check("EXAMPLES block found", ex is not None)
    examples = ex.group(1) if ex else ""
    check("group_state has a TOOLS_PROMPT example",
          '"tool": "group_state"' in examples,
          "without this the 2B model guesses params, e.g. "
          '{"group": "moves"}')

    # the example must show the real parameter names, not placeholders
    m = re.search(r'\{"tool": "group_state", "params": \{(.*?)\}\}', examples)
    if m:
        body = m.group(1)
        check("example shows both param names",
              '"group"' in body and '"moves"' in body, body[:60])
        # moves must be a LIST in the example: the tool accepts a list, and a
        # string example is what leads the model to emit the wrong shape
        check("example shows moves as a list", "[" in body and "]" in body)
    else:
        check("group_state example parses", False)

    # --- the executor refuses rather than trains --------------------------
    # a request must never trigger training (S6 takes ~161 s). Check the AST,
    # not the text: prose in the docstring mentioning "train(" must not trip a
    # check about code CALLING it, and a text search cannot tell them apart.
    fn = next((n for n in ast.walk(ast.parse(src))
               if isinstance(n, ast.FunctionDef) and n.name == "t_group_state"),
              None)
    check("t_group_state is a function", fn is not None)
    if fn is not None:
        body = fn.body
        called = {c.func.id for c in ast.walk(ast.Module(body=body, type_ignores=[]))
                  if isinstance(c, ast.Call) and isinstance(c.func, ast.Name)}
        check("a request never calls train()", "train" not in called,
              "requests must only LOAD a persisted model")
        src_of_body = ast.get_source_segment(src, fn) or ""
        check("request refuses when the artifact is missing",
              "no trained model" in src_of_body)
        check("out-of-range indices are validated",
              "out of range" in src_of_body and "0 <= k <" in src_of_body)

    print()
    print("=" * 78)
    if FAIL:
        print(f"WIRING TEST: FAILURES PRESENT ({len(FAIL)}): {FAIL}")
        sys.exit(1)
    print("WIRING TEST: ALL OK")
    print("=" * 78)


if __name__ == "__main__":
    main()
