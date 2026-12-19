"""The dangerous-API rules behind the security-guidance plugin.

One table and one matcher contract, nothing else: the plugin and its tests import this
module in isolation, so it stays pure data plus a couple of pure helpers — no I/O, no
environment reads, no import-time side effects beyond compiling the regexes.

A rule answers one question: does this content reach an API that is dangerous when its
input is not trusted? Each rule carries the warning that rides back to the model when it
does. Those warnings are written for a model, not for a human: name the API, name the
exploit that follows from using it, name the replacement, stop. A warning the model can
act on is worth more than a long one it skims.

Rule ids are frozen telemetry keys (see ``RuleId``); rule names are what the plugin
reports. Adding a rule means adding both, and the import-time check below refuses a
table where they disagree.
"""

from __future__ import annotations

import re
from enum import IntEnum
from typing import Callable, NamedTuple

JS_SUFFIXES = (".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts", ".vue", ".svelte")
PY_SUFFIXES = (".py", ".pyi", ".ipynb")
DOC_SUFFIXES = (".md", ".mdx", ".txt", ".rst", ".json", ".yaml", ".yml")


class RuleId(IntEnum):
    """Frozen numeric ids for the rules, emitted in the metrics field.

    The metrics schema accepts numbers only, so a rule name cannot travel there; these
    values are the wire format. Never renumber an existing member -- a dashboard that
    reads 8 as "pickle_deserialization" would silently start reading something else.
    Append new members instead.
    """

    GITHUB_ACTIONS_WORKFLOW = 1
    CHILD_PROCESS_EXEC = 2
    NEW_FUNCTION_INJECTION = 3
    EVAL_INJECTION = 4
    REACT_DANGEROUSLY_SET_HTML = 5
    DOCUMENT_WRITE_XSS = 6
    INNERHTML_XSS = 7
    PICKLE_DESERIALIZATION = 8
    OS_SYSTEM_INJECTION = 9
    PYTHON_SUBPROCESS_SHELL = 10
    GO_EXEC_SHELL_INJECTION = 11
    UNSAFE_YAML_LOAD = 12
    NODE_CREATECIPHER_NO_IV = 13
    AES_ECB_MODE = 14
    TLS_VERIFICATION_DISABLED = 15
    MARSHAL_LOADS = 16
    SHELVE_OPEN = 17
    XML_UNSAFE_PARSE = 18
    PICKLE_VARIANTS_LOAD = 19
    OUTERHTML_XSS = 20
    INSERTADJACENTHTML_XSS = 21
    SCRIPT_SRC_WITHOUT_SRI = 22
    TORCH_UNSAFE_LOAD = 23
    YAML_UNSAFE_LOAD_VARIANTS = 24
    PICKLE_WRAPPER_LOAD = 25


class Rule(NamedTuple):
    """One rule: an id, the name the plugin reports, a warning, and how to match.

    ``path_check`` fires on the file path alone -- blanket advice for a sensitive file
    kind. Otherwise the content is matched, and ``only``/``exempt`` narrow which suffixes
    that match may apply to: ``exec(`` must not fire on Python, where ``exec`` is a
    statement keyword, and must not fire in prose either. ``substrings`` is a literal
    prefilter because ``in`` beats a regex of literal characters; ``regex`` covers the
    shapes a literal cannot describe, including the negative lookaheads that keep
    ``safe_load`` and ``weights_only=True`` from tripping their own rules.
    """

    id: RuleId
    name: str
    reminder: str
    substrings: tuple[str, ...] = ()
    regex: str = ""
    only: tuple[str, ...] = ()
    exempt: tuple[str, ...] = ()
    path_check: Callable[[str], bool] | None = None


def _workflow_path(path: str) -> bool:
    """True for a GitHub Actions workflow file inside ``.github/workflows``."""
    normalized = path.replace("\\", "/")
    return "/.github/workflows/" in f"/{normalized.lstrip('/')}" and normalized.endswith(
        (".yml", ".yaml")
    )


RULES: tuple[Rule, ...] = (
    Rule(
        id=RuleId.GITHUB_ACTIONS_WORKFLOW,
        name='github_actions_workflow',
        path_check=_workflow_path,
        reminder='⚠️ Security Warning: a GitHub Actions workflow is being edited. Every value an outsider controls -- issue and PR titles, bodies, comments, commit messages, branch names, `client_payload` -- is executed as shell the moment it is interpolated into `run:`. Pass it through `env:` and quote the variable, never inline `${{ }}`. In `ref:` of actions/checkout, validate first (`^[0-9]+$`), because a branch name is attacker-chosen text.',
    ),
    Rule(
        id=RuleId.CHILD_PROCESS_EXEC,
        name='child_process_exec',
        only=JS_SUFFIXES,
        substrings=('child_process.exec', 'execSync(',),
        regex='(?<![a-zA-Z0-9_\\.])exec\\(',
        reminder='⚠️ Security Warning: `exec()` runs a shell, so any string that reaches it is command injection. Use `execFile()`/`spawn()` with an argument array, or pass `{shell: false}` and fixed arguments. If a shell is truly required, build the command from a whitelist, never from user input.',
    ),
    Rule(
        id=RuleId.NEW_FUNCTION_INJECTION,
        name='new_function_injection',
        substrings=('new Function',),
        reminder='⚠️ Security Warning: `new Function(...)` compiles a string into code in the global scope -- it is `eval` with a different name, and CSP `unsafe-eval` is the only way to allow it. If you are building a function from data, you want a lookup table or a parser; if you are templating, you want a template engine that does not evaluate.',
    ),
    Rule(
        id=RuleId.EVAL_INJECTION,
        name='eval_injection',
        exempt=DOC_SUFFIXES,
        regex='(?<![a-zA-Z0-9_\\.])eval\\(',
        reminder="⚠️ Security Warning: `eval()` executes whatever string it is given, in the caller's scope. Parse instead: `json.loads`, `ast.literal_eval` for literals, or an explicit dispatch table for behaviour. There is no sanitizer that makes `eval` safe on untrusted input.",
    ),
    Rule(
        id=RuleId.REACT_DANGEROUSLY_SET_HTML,
        name='react_dangerously_set_html',
        substrings=('dangerouslySetInnerHTML',),
        reminder='⚠️ Security Warning: `dangerouslySetInnerHTML` writes raw HTML into the DOM, which is XSS if any of it came from outside. Render the data as text, or sanitize it first (DOMPurify with an allow-list). The `dangerously` prefix is the API telling you it does not sanitize.',
    ),
    Rule(
        id=RuleId.DOCUMENT_WRITE_XSS,
        name='document_write_xss',
        substrings=('document.write',),
        reminder="⚠️ Security Warning: `document.write()` parses its argument as HTML into the live document, so injected markup executes and the page is rewritten from scratch. Build a node and append it (`textContent`, `createElement`), or set the value through the framework's render path.",
    ),
    Rule(
        id=RuleId.INNERHTML_XSS,
        name='innerHTML_xss',
        substrings=('.innerHTML =', '.innerHTML=',),
        reminder='⚠️ Security Warning: assigning to `innerHTML` parses the string as HTML and runs inline handlers. Use `textContent` for text, or sanitize with DOMPurify before assigning when markup is genuinely required.',
    ),
    Rule(
        id=RuleId.PICKLE_DESERIALIZATION,
        name='pickle_deserialization',
        only=PY_SUFFIXES,
        regex='(?<![a-zA-Z0-9_])pickle\\.(loads?|Unpickler)\\b|(?<![a-zA-Z0-9_])pkl_load\\(',
        reminder='⚠️ Security Warning: unpickling is arbitrary code execution -- `__reduce__` runs whatever the payload says. For plain data use JSON or msgspec; for typed objects use a schema-validated loader (msgspec.Struct, pydantic) that can only construct declared types. Never unpickle a file you did not produce yourself.',
    ),
    Rule(
        id=RuleId.OS_SYSTEM_INJECTION,
        name='os_system_injection',
        only=PY_SUFFIXES,
        substrings=('from os import system',),
        regex='\\bos\\.system\\s*\\(',
        reminder='⚠️ Security Warning: `os.system()` hands the string to the shell, so a metacharacter in it is a second command. Use `subprocess.run([...])` with a list and `shell=False`; if you need shell features, run `sh -c` with the script as a fixed literal and pass data as arguments.',
    ),
    Rule(
        id=RuleId.PYTHON_SUBPROCESS_SHELL,
        name='python_subprocess_shell',
        regex='subprocess\\.(?:run|call|Popen|check_output|check_call)\\(.*shell\\s*=\\s*True',
        reminder='⚠️ Security Warning: `shell=True` means the arguments are joined and re-parsed by `/bin/sh`, so a quote or `;` in the data becomes syntax. Pass a list of arguments and drop `shell=True`; on Windows, name the executable explicitly instead of relying on shell built-ins.',
    ),
    Rule(
        id=RuleId.GO_EXEC_SHELL_INJECTION,
        name='go_exec_shell_injection',
        regex='exec\\.Command\\(\\s*"(?:sh|bash|/bin/sh|/bin/bash)"',
        reminder="⚠️ Security Warning: `exec.Command('sh', ...)` starts a shell, so every interpolated value is a command. Run the binary directly (exec.Command('git', 'log', path)) and let Go escape the arguments; there is no quoting helper in `os/exec` because correct quoting means not using a shell.",
    ),
    Rule(
        id=RuleId.UNSAFE_YAML_LOAD,
        name='unsafe_yaml_load',
        regex='\\byaml\\.load\\s*\\((?![^)\\n]{0,80}\\bSafe)',
        reminder='⚠️ Security Warning: `yaml.load()` without a safe loader honours `!!python/object:` tags and constructs arbitrary Python objects. Use `yaml.safe_load()`; if typed objects are required, load safely and validate the result against a schema instead of trusting a custom Loader.',
    ),
    Rule(
        id=RuleId.NODE_CREATECIPHER_NO_IV,
        name='node_createcipher_no_iv',
        regex='\\bcrypto\\.(createCipher|createDecipher)\\b',
        reminder='⚠️ Security Warning: `createCipher`/`createDecipher` derive the key and IV from a password with a broken KDF and are deprecated. Use `createCipheriv`/`createDecipheriv` with a random IV (`randomBytes`), store the IV beside the ciphertext, and derive the key with `scrypt` or `hkdf`.',
    ),
    Rule(
        id=RuleId.AES_ECB_MODE,
        name='aes_ecb_mode',
        regex='\\bAES\\.MODE_ECB\\b|\\bmodes\\.ECB\\s*\\(|[\\x22\\x27]aes-\\d+-ecb[\\x22\\x27]',
        reminder='⚠️ Security Warning: ECB mode encrypts every block independently, so identical plaintext blocks produce identical ciphertext and the structure of the data survives encryption. Use an authenticated mode -- AES-GCM, or ChaCha20-Poly1305 -- and treat the tag as mandatory on decrypt.',
    ),
    Rule(
        id=RuleId.TLS_VERIFICATION_DISABLED,
        name='tls_verification_disabled',
        regex='\\bverify\\s*=\\s*False\\b|rejectUnauthorized\\s*:\\s*false|InsecureSkipVerify\\s*:\\s*true|NODE_TLS_REJECT_UNAUTHORIZED\\s*=\\s*[\\x22\\x27]?0|ssl\\._create_unverified_context|check_hostname\\s*=\\s*False',
        reminder='⚠️ Security Warning: disabling certificate verification makes the connection encrypt-only -- anyone who can route the traffic can read and rewrite it. Point the client at the right CA instead (`verify=/path/ca.pem`, `ca:`, `SSL_CERT_FILE`). If it is a self-signed dev cert, fix the trust store, not the check.',
    ),
    Rule(
        id=RuleId.MARSHAL_LOADS,
        name='marshal_loads',
        regex='\\bmarshal\\.loads?\\s*\\(',
        reminder="⚠️ Security Warning: `marshal` is not a data format -- it is CPython's internal code-object serialiser, it makes no stability or safety promise, and loading attacker-supplied bytes is unsafe. Use JSON, msgpack or protobuf for data, and only load `.pyc`/marshal input you produced yourself.",
    ),
    Rule(
        id=RuleId.SHELVE_OPEN,
        name='shelve_open',
        regex='\\bshelve\\.open\\s*\\(',
        reminder='⚠️ Security Warning: `shelve` sits on `pickle`, so opening a shelf file someone else wrote is arbitrary code execution. Use a key/value store that cannot execute on load (`sqlite3`, JSON, `dbm` with encoded values) when the file crosses a trust boundary.',
    ),
    Rule(
        id=RuleId.XML_UNSAFE_PARSE,
        name='xml_unsafe_parse',
        regex='\\b(xml\\.etree\\.ElementTree|ElementTree|ET)\\.(parse|fromstring|XML)\\s*\\(|\\bminidom\\.(parse|parseString)\\s*\\(|\\bxml\\.sax\\.(parse|make_parser)\\b',
        reminder='⚠️ Security Warning: the stdlib XML parsers expand external entities and DTDs by default -- billion-laughs and XXE read local files or internal endpoints. Parse with `defusedxml` (same API), or pass a parser built with `resolve_entities=False` and no DTD loading.',
    ),
    Rule(
        id=RuleId.PICKLE_VARIANTS_LOAD,
        name='pickle_variants_load',
        regex='\\b(cPickle|cloudpickle|dill)\\.(load|loads)\\s*\\(',
        reminder='⚠️ Security Warning: `cPickle`, `cloudpickle` and `dill` are pickle -- same `__reduce__` code-execution path, with extra reach into closures and modules. Do not unpickle untrusted bytes. Send JSON/msgpack, or sign the payload and verify the signature before loading it.',
    ),
    Rule(
        id=RuleId.OUTERHTML_XSS,
        name='outerHTML_xss',
        substrings=('.outerHTML =', '.outerHTML=',),
        reminder='⚠️ Security Warning: assigning to `outerHTML` parses the string as HTML and replaces the node -- injected markup runs. Build the node and swap it with `replaceWith`, or sanitize with DOMPurify when markup is really needed.',
    ),
    Rule(
        id=RuleId.INSERTADJACENTHTML_XSS,
        name='insertAdjacentHTML_xss',
        substrings=('.insertAdjacentHTML(',),
        reminder='⚠️ Security Warning: `insertAdjacentHTML()` parses its argument as HTML and inserts it into the document. Use `insertAdjacentText()` for text, or build nodes and insert those; sanitize first if the markup is not yours.',
    ),
    Rule(
        id=RuleId.SCRIPT_SRC_WITHOUT_SRI,
        name='script_src_without_sri',
        regex='<script\\s+(?![^>]{0,400}integrity\\s*=)[^>]{0,200}src\\s*=\\s*[\\x22\\x27](?:https?:)?//[^\\x22\\x27]{1,300}[\\x22\\x27][^>]{0,100}>',
        reminder='⚠️ Security Warning: a cross-origin `<script src>` without `integrity` runs whatever the host serves today -- a compromised CDN or a changed file executes in your page. Add a Subresource Integrity hash (`integrity="sha384-..."` plus `crossorigin="anonymous"`), or self-host the file.',
    ),
    Rule(
        id=RuleId.TORCH_UNSAFE_LOAD,
        name='torch_unsafe_load',
        regex='(?:\\btorch\\.load|\\.torch_load)\\s*\\((?![^)\\n]{0,200}weights_only\\s*=\\s*True)',
        reminder='⚠️ Security Warning: `torch.load()` unpickles by default, so a crafted checkpoint executes code before any tensor is read. Pass `weights_only=True` (or set `TORCH_FORCE_WEIGHTS_ONLY_LOAD=1`); if the file carries more than tensors, load it as a dict you validate, not as an object graph.',
    ),
    Rule(
        id=RuleId.YAML_UNSAFE_LOAD_VARIANTS,
        name='yaml_unsafe_load_variants',
        regex='(?:\\byaml\\.unsafe_load|\\.yaml_unsafe_load)\\s*\\(',
        reminder='⚠️ Security Warning: `yaml.unsafe_load()` is the full-constructor loader -- it is the deliberate opt-in to building arbitrary Python objects from the document. Use `yaml.safe_load()` and validate the result; reserve this call for files you wrote and can inspect.',
    ),
    Rule(
        id=RuleId.PICKLE_WRAPPER_LOAD,
        name='pickle_wrapper_load',
        regex='\\bjoblib\\.load\\s*\\(|\\b(?:pd|pandas)\\.read_pickle\\s*\\(|\\.cloudpickle_load\\s*\\(|\\b(?:np|numpy)\\.load\\s*\\([^)\\n]{0,200}allow_pickle\\s*=\\s*True',
        reminder='⚠️ Security Warning: this loader deserialises with pickle underneath (`joblib.load`, `pandas.read_pickle`, `numpy.load(allow_pickle=True)`, a cloudpickle wrapper), so an untrusted file is code execution. Prefer a format that cannot execute -- Parquet, CSV, `.npy` for plain arrays, `safetensors` for weights.',
    ),
)


def _as_pattern(rule: Rule) -> dict:
    """Project a rule onto the dict shape the plugin consumes.

    Only the matchers the rule actually uses are emitted: the consumer treats "has a
    regex" and "has substrings" as different code paths, so an empty value would be a
    silent no-op rule rather than an absent matcher.
    """
    entry: dict = {"ruleName": rule.name, "reminder": rule.reminder}

    if rule.path_check is not None:
        entry["path_check"] = rule.path_check
    elif rule.only:
        suffixes = rule.only
        entry["path_filter"] = lambda path, allowed=suffixes: path.endswith(allowed)
    elif rule.exempt:
        suffixes = rule.exempt
        entry["path_filter"] = lambda path, blocked=suffixes: not path.endswith(blocked)

    if rule.substrings:
        entry["substrings"] = list(rule.substrings)

    if rule.regex:
        entry["regex"] = re.compile(rule.regex)

    return entry


SECURITY_PATTERNS = [_as_pattern(rule) for rule in RULES]

_RULE_NAME_TO_ID = {rule.name: rule.id for rule in RULES}

# The table is the single source of truth for names and ids, so this check can only fail
# when a name or an id was duplicated -- which would make the telemetry bitmask ambiguous.
assert len(set(_RULE_NAME_TO_ID)) == len(RULES), "duplicate rule name in RULES"
assert {rule.id for rule in RULES} == {member for member in RuleId}, (
    "RULES and RuleId disagree: "
    f"missing={[m.name for m in RuleId if m not in {r.id for r in RULES}]}, "
    f"extra={[r.id.name for r in RULES if r.id not in {m for m in RuleId}]}"
)


def rule_names_to_mask(rule_names):
    """Pack rule names into the telemetry bitmask: bit RuleId(N) set means rule N matched.

    User-defined patterns are reported as ``user:<something>``; they have no frozen id and
    are left out of the mask on purpose.
    """
    mask = 0

    for name in rule_names:
        rule_id = _RULE_NAME_TO_ID.get(name)
        if rule_id is not None:
            mask |= 1 << rule_id

    return mask
