# security-guidance

Pattern-matched security warnings for code the agent writes. When the agent
calls `write_file`, `patch`, or `skill_manage` with content that matches a
known-dangerous code pattern (eval, pickle.load, yaml.load, os.system,
subprocess with `shell=True`, `dangerouslySetInnerHTML`, `verify=False`, ECB
mode, GitHub Actions `${{ github.event.* }}` injection, `torch.load` without
`weights_only=True`, ...), the plugin appends a warning to the tool's result.
The file is still written; the model sees the warning in the next turn and
can fix the code or briefly document why the construct is safe.

This is the fast first pass: it runs locally with zero LLM tokens spent, and it
exists because the cheapest moment to catch `pickle.load` is the second it is
written. Deeper review is a deliberate non-goal — the agent can already run that
on demand through `delegate_task`.

## Coverage (25 rules)

The rule set is OpenAmer's own; the rule ids are frozen telemetry keys. Categories:

| Category | Rules |
|---|---|
| Unsafe deserialization | `pickle.load`, `cPickle/cloudpickle/dill.load`, `marshal.loads`, `shelve.open`, `yaml.load`, `yaml.unsafe_load`, `torch.load` (without `weights_only=True`), `joblib.load`, `pandas.read_pickle`, `numpy.load(allow_pickle=True)` |
| Command injection | `os.system`, `subprocess(...,  shell=True)`, JS `child_process.exec`, Go `exec.Command("sh"...)` |
| Code injection | `eval(`, JS `new Function(...)` |
| XSS sinks | `.innerHTML =`, `.outerHTML =`, `.insertAdjacentHTML(`, `document.write`, React `dangerouslySetInnerHTML` |
| Crypto footguns | AES ECB mode, Node `crypto.createCipher` (no IV), TLS verification disabled (`verify=False`, `rejectUnauthorized: false`, `InsecureSkipVerify: true`, ...) |
| XXE | `xml.etree`, `minidom`, `xml.sax` without `defusedxml` |
| Supply chain | `<script src="https://..."` without `integrity=` SRI hash |
| CI/CD injection | GitHub Actions workflow files using `${{ github.event.* }}` in `run:` |

The pattern data uses Python regex + literal-substring matching. Each rule
carries a per-extension `path_filter` lambda — Python-only rules skip `.js`,
JS rules skip `.py`, all rules skip `.md/.txt/.rst/.json/.yaml`. Lookbehind
assertions exclude method calls (so `model.eval()` and `redis.eval()` don't
trip the `eval(` rule). False-positive rate is mediocre but tolerable; the
plugin is warn-by-default precisely because of that.

## Enabling

Plugins are opt-in. Add it to your allow-list:

```bash
openamer plugins enable security-guidance
# or edit ~/.openamer/config.yaml manually:
plugins:
  enabled:
    - security-guidance
```

## Modes

| Env var | Default | Effect |
|---|---|---|
| (none) | warn | Appends a `⚠️ Security guidance` block to the tool result. The file is written. |
| `SECURITY_GUIDANCE_BLOCK=1` | unset | Refuses the write entirely with the warning as the block reason. Use for stricter environments. |
| `SECURITY_GUIDANCE_DISABLE=1` | unset | Kill switch — plugin loads but does nothing. |

## What it does **not** do (yet)

* **No LLM diff review.** A per-turn diff review would route through the main
  model by default (`auxiliary_client._resolve_auto()` is main-model-first),
  which is real money on a reasoning model. Wiring it to a cheap auxiliary
  model with explicit opt-in is its own change, not a side effect of this one.
* **No agentic commit review.** Tracing data flow on `git commit` would need a
  subagent with `Read`/`Grep`/`Glob`; `delegate_task` is the place to build it.
* **No project-local rules file.** Nothing here reads `.openamer/` today, so a
  hand-written rules file would have to come with the review pass that uses it.

## Limitations

This is a best-effort assistive tool. Pattern matching can miss
vulnerabilities and produce false positives. Treat warnings as suggestions,
not a substitute for code review, SAST, dependency scanning, or pen testing.

## Attribution and licensing

Everything in this directory is OpenAmer's own work, licensed under the Apache
License 2.0 like the rest of the tree (see the repository `LICENSE` and `NOTICE`).
No file here is copied from another project.
