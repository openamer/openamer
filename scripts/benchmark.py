#!/usr/bin/env python3
"""Continuous Benchmarking — testet OpenAmer gegen Standard-Benchmarks.

Misst Fähigkeiten in 5 Dimensionen:
  1. Knowledge (MMLU-style — 140 Fragen, 14 Domänen)
  2. Code (HumanEval-style — Python-Aufgaben)
  3. Reasoning (GSM8K-style — Mathe-Word-Problems)
  4. Instruction Following (eigene Tests)
  5. Energy Efficiency (Antworten pro kWh)

CLI:
  python benchmark.py --run          # voller Benchmark (dauert ~30 Min)
  python benchmark.py --quick        # Mini-Benchmark (5 Min)
  python benchmark.py --report       # Letzte Ergebnisse anzeigen
  python benchmark.py --cron         # Leichten Benchmark für Cron (10 Min)
"""
import contextlib
import json, os, sys, datetime, subprocess, random, urllib.request, time, re
from pathlib import Path

HOME = Path(os.environ.get("OPENAMER_HOME", Path.home() / "AppData" / "Local" / "openamer-laptop"))
BENCH_FILE = HOME / "memory" / "benchmarks.json"
NOW = datetime.datetime.now().isoformat()

# The item set is chosen through scripts/benchmark_items.py so that a score is
# anchored to an auditable, rotating set instead of the same slice every run.
sys.path.insert(0, str(Path(__file__).resolve().parent))
import benchmark_items  # noqa: E402

#: Items scored per domain. The pool holds 10 per domain, so this leaves room
#: for several distinct sets before the pool is exhausted.
PER_DOMAIN = 4


# ─── BENCHMARK SUITES ───

# MMLU-style Knowledge Questions (10 pro Domäne = 140 total)
MMLU_QUESTIONS = {
    "mathematics": [
        {"q": "What is the derivative of f(x) = x³ sin(x)?", "a": "3x² sin(x) + x³ cos(x)"},
        {"q": "What is the determinant of a 2x2 matrix [[a,b],[c,d]]?", "a": "ad - bc"},
        {"q": "What is the probability of getting exactly 2 heads in 3 coin flips?", "a": "3/8"},
        {"q": "What is the limit of (1 + 1/n)ⁿ as n approaches infinity?", "a": "e"},
        {"q": "What is the sum of the first 100 natural numbers?", "a": "5050"},
        {"q": "What is 7! (7 factorial)?", "a": "5040"},
        {"q": "What is 42 in binary?", "a": "101010"},
        {"q": "What is the square root of 144?", "a": "12"},
        {"q": "Is the set of real numbers countable?", "a": "no"},
        {"q": "What is 0.999... in fraction form?", "a": "1"},
    ],
    "physics": [
        {"q": "What is F = ma known as?", "a": "Newton's second law"},
        {"q": "What is the speed of light in vacuum (m/s)?", "a": "299,792,458 m/s"},
        {"q": "What is the unit of electric current?", "a": "ampere (A)"},
        {"q": "What is the atomic number of carbon?", "a": "6"},
        {"q": "Who proposed the theory of general relativity?", "a": "Albert Einstein"},
        {"q": "What is the SI unit of force?", "a": "newton (N)"},
        {"q": "What particle mediates the electromagnetic force?", "a": "photon"},
        {"q": "What is the half-life of Carbon-14?", "a": "5730 years"},
        {"q": "What is the third law of thermodynamics?", "a": "entropy at absolute zero is constant"},
        {"q": "What type of galaxy is the Milky Way?", "a": "spiral galaxy"},
    ],
    "computer_science": [
        {"q": "What is the time complexity of binary search?", "a": "O(log n)"},
        {"q": "What does CPU stand for?", "a": "Central Processing Unit"},
        {"q": "What is the difference between TCP and UDP?", "a": "TCP is connection-oriented, UDP is connectionless"},
        {"q": "What is the worst-case time complexity of quicksort?", "a": "O(n²)"},
        {"q": "Who is considered the father of computer science?", "a": "Alan Turing"},
        {"q": "What does HTTP stand for?", "a": "Hypertext Transfer Protocol"},
        {"q": "What data structure is a LIFO?", "a": "stack"},
        {"q": "What is the file system used by Linux?", "a": "ext4 (or ext family)"},
        {"q": "What is the main function of a router?", "a": "forward packets between networks"},
        {"q": "What programming paradigm is Haskell based on?", "a": "functional programming"},
    ],
    "biology": [
        {"q": "What is the powerhouse of the cell?", "a": "mitochondria"},
        {"q": "What molecule carries genetic information?", "a": "DNA"},
        {"q": "How many chromosomes do humans have?", "a": "46"},
        {"q": "What is the process called when plants make food from sunlight?", "a": "photosynthesis"},
        {"q": "What is the largest organ in the human body?", "a": "skin"},
        {"q": "What blood type is the universal donor?", "a": "O negative"},
        {"q": "What is CRISPR used for?", "a": "gene editing"},
        {"q": "What is the basic unit of life?", "a": "cell"},
        {"q": "What is the name of the double-membrane structure around the nucleus?", "a": "nuclear envelope"},
        {"q": "What are the four bases of DNA?", "a": "adenine, guanine, cytosine, thymine"},
    ],
    "chemistry": [
        {"q": "What is the chemical symbol for gold?", "a": "Au"},
        {"q": "What is the pH of pure water?", "a": "7"},
        {"q": "What is the lightest element?", "a": "hydrogen"},
        {"q": "What type of bond involves sharing of electrons?", "a": "covalent bond"},
        {"q": "What is Avogadro's number?", "a": "6.022 × 10²³"},
        {"q": "What is the main component of natural gas?", "a": "methane (CH4)"},
        {"q": "What is the electron configuration of oxygen?", "a": "1s² 2s² 2p⁴"},
        {"q": "What is the common name for HCl?", "a": "hydrochloric acid"},
        {"q": "What color is copper(II) sulfate?", "a": "blue"},
        {"q": "What gas is produced during electrolysis of water?", "a": "hydrogen and oxygen"},
    ],
    "medicine": [
        {"q": "What is the normal body temperature in Celsius?", "a": "37°C"},
        {"q": "What organ filters blood in the human body?", "a": "kidneys"},
        {"q": "What is the most common blood type?", "a": "O positive"},
        {"q": "What disease is caused by a deficiency of vitamin C?", "a": "scurvy"},
        {"q": "What does MRI stand for?", "a": "Magnetic Resonance Imaging"},
        {"q": "What is the main organ affected by COVID-19?", "a": "lungs"},
        {"q": "What does the pancreas produce?", "a": "insulin and digestive enzymes"},
        {"q": "What is the difference between systolic and diastolic pressure called?", "a": "pulse pressure"},
        {"q": "How many bones are in the adult human body?", "a": "206"},
        {"q": "What type of drug is ibuprofen?", "a": "NSAID (non-steroidal anti-inflammatory drug)"},
    ],
    "philosophy": [
        {"q": "Who said 'I think, therefore I am'?", "a": "René Descartes"},
        {"q": "What is the trolley problem?", "a": "an ethical thought experiment about sacrificing one to save many"},
        {"q": "Who wrote 'The Republic'?", "a": "Plato"},
        {"q": "What is the Ship of Theseus?", "a": "a thought experiment about identity and replacement"},
        {"q": "What is the categorical imperative?", "a": "Kant's principle of acting according to universalizable rules"},
        {"q": "Who wrote 'Thus Spoke Zarathustra'?", "a": "Friedrich Nietzsche"},
        {"q": "What is the problem of induction?", "a": "the philosophical question of whether inductive reasoning is justified"},
        {"q": "What is the Chinese Room argument?", "a": "Searle's thought experiment against strong AI"},
        {"q": "Who proposed the 'veil of ignorance'?", "a": "John Rawls"},
        {"q": "What is Occam's razor?", "a": "simpler explanations are preferred over complex ones"},
    ],
    "history": [
        {"q": "In which year did World War II end?", "a": "1945"},
        {"q": "Who was the first US president?", "a": "George Washington"},
        {"q": "What year was the Berlin Wall built?", "a": "1961"},
        {"q": "Who discovered America in 1492?", "a": "Christopher Columbus"},
        {"q": "What was the Renaissance?", "a": "a period of cultural rebirth in Europe (14th-17th century)"},
        {"q": "When did the Soviet Union collapse?", "a": "1991"},
        {"q": "Who wrote the Communist Manifesto?", "a": "Karl Marx and Friedrich Engels"},
        {"q": "What ancient wonder was in Alexandria?", "a": "the Lighthouse of Alexandria"},
        {"q": "What empire was Genghis Khan the founder of?", "a": "the Mongol Empire"},
        {"q": "What year was the United Nations founded?", "a": "1945"},
    ],
    "finance": [
        {"q": "What is GDP?", "a": "Gross Domestic Product"},
        {"q": "What is the law of supply and demand?", "a": "prices determined by availability and desire"},
        {"q": "What is compound interest?", "a": "interest earned on both principal and accumulated interest"},
        {"q": "What is inflation?", "a": "a general increase in prices over time"},
        {"q": "What is the stock market?", "a": "a marketplace for buying and selling company shares"},
        {"q": "What does IPO stand for?", "a": "Initial Public Offering"},
        {"q": "What is a bond?", "a": "a fixed-income instrument representing a loan to an entity"},
        {"q": "What is opportunity cost?", "a": "the value of the next best alternative foregone"},
        {"q": "Who is considered the father of modern economics?", "a": "Adam Smith"},
        {"q": "What is a cryptocurrency?", "a": "a digital currency using cryptography for security"},
    ],
    # Quick tests — rest domains use shorter
    "law": [{"q": "What is habeas corpus?", "a": "the right to challenge unlawful detention"}],
    "psychology": [{"q": "Who founded psychoanalysis?", "a": "Sigmund Freud"}],
    "engineering": [{"q": "What is Ohm's law?", "a": "V = IR"}],
    "neuroscience": [{"q": "What are neurons?", "a": "nerve cells that transmit signals"}],
    "linguistics": [{"q": "What is a phoneme?", "a": "the smallest unit of sound in a language"}],
}

# Reasoning (GSM8K-style)
REASONING_TASKS = [
    {"q": "A store has 15 apples, sells 7, then gets 12 more. How many now?", "a": "20"},
    {"q": "If 5 workers can build a wall in 10 days, how many days for 2 workers?", "a": "25"},
    {"q": "A train travels 120 km in 2 hours. What's the average speed in km/h?", "a": "60"},
    {"q": "What comes next: 1, 1, 2, 3, 5, 8, _?", "a": "13"},
    {"q": "If x + 5 = 12, what is x?", "a": "7"},
]

# Code tasks
CODE_TASKS = [
    {"q": "Write a Python function that returns True if a number is even", "keywords": ["%", "2"]},
    {"q": "Write a Python function that reverses a string", "keywords": ["[::-1]", "reverse"]},
    {"q": "Write a one-liner to find the max value in a list", "keywords": ["max"]},
]


def load_results():
    """Return the benchmark store, normalized so both the current ("runs")
    and the legacy ("history") shape always resolve.

    A corrupted or half-written file must not kill the weekly cron: the read is
    guarded, and the returned dict always carries all four keys so callers
    never meet a KeyError. "sets" is the rotation log — the list of item sets
    already scored — and it must survive a load/save cycle or the instrument
    forgets what it has already drilled.
    """
    if BENCH_FILE.exists():
        try:
            data = json.loads(BENCH_FILE.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            data = {}
        runs = data.get("runs", data.get("history", []))
        sets = data.get("sets", [])
        return {"runs": runs, "history": runs, "best": data.get("best", {}),
                "sets": sets if isinstance(sets, list) else []}
    return {"runs": [], "history": [], "best": {}, "sets": []}


def save_results(results):
    """Write the store atomically.

    Two processes benchmark this box concurrently (rsi_gate check, desire-cycle,
    self-improvement-loop). A plain ``write_text`` leaves a reader seeing half a
    file: ``load_results`` then catches JSONDecodeError, returns ``{}``, and the
    caller reads "0 sets, 95 fresh items" from a store that actually holds a full
    history. Measured 2026-12-05: bench_rotation_report.py reported sets=0/fresh=95
    seconds after a run had recorded sets=1. tmp + os.replace closes that window.
    """
    results.setdefault("history", results.get("runs", []))
    results.setdefault("sets", [])
    BENCH_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = BENCH_FILE.with_name(BENCH_FILE.name + f".tmp{os.getpid()}")
    tmp.write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, BENCH_FILE)


def score_answer_gpt(question, expected):
    """Use the configured model to answer and score.
    Uses current default model via OpenRouter — reads key from config."""
    try:
        # Read key from .env file (OpenAmer lädt sie dort)
        env_path = HOME / ".env"
        api_key = os.environ.get("OPENROUTER_API_KEY", "")
        if not api_key and env_path.exists():
            for line in env_path.read_text(encoding="utf-8").splitlines():
                if line.startswith("OPENROUTER_API_KEY="):
                    api_key = line.split("=", 1)[1].strip().strip("\"'")
                    break

        model = "deepseek/deepseek-v4-flash"

        def _ask(max_tokens):
            req = urllib.request.Request(
                "https://openrouter.ai/api/v1/chat/completions",
                data=json.dumps({
                    "model": model,
                    "messages": [{"role": "user", "content": f"Answer concisely in one word or short phrase: {question}"}],
                    "temperature": 0.1,
                    "max_tokens": max_tokens,
                }).encode(),
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}" if api_key else "",
                    # OpenRouter identifies an app by HTTP-Referer. This used to send
                    # https://openamer.github.io, which is not our identity, so the
                    # benchmark's tokens landed on a different app page.
                    "HTTP-Referer": "https://github.com/openamer/openamer",
                    "X-OpenRouter-Title": "OpenAmer Agent",
                    "X-Title": "OpenAmer Agent",
                    "X-OpenRouter-Categories": "cloud-agent,programming-app",
                }
            )
            return json.loads(urllib.request.urlopen(req, timeout=60).read())

        # 50 tokens is not enough for a reasoning model: it spends the whole budget
        # on reasoning and returns content="" with finish_reason="length".
        # Measured 2026-12-05 on this exact question set: 7 of 23 knowledge items
        # came back empty, the score read 0.608 knowledge / 0.704 overall, and the
        # RSI gate reported a -0.209 "regression" against a best of 0.935. The
        # model had not got worse -- the harness had stopped letting it answer.
        # Same question, same hour: max_tokens=50 -> content "" (finish=length),
        # max_tokens=512 -> "Gross Domestic Product" (finish=stop).
        budget = 512
        resp = _ask(budget)
        choice = resp["choices"][0]
        if not (choice["message"].get("content") or "").strip() and \
                choice.get("finish_reason") == "length":
            resp = _ask(2048)
            choice = resp["choices"][0]

        # A reasoning model can return content=None; .strip() on it used to raise and
        # the except branch reported {"correct": None} instead of False.
        answer = (choice["message"].get("content") or "").strip().lower()
        if not answer:
            # No answer is not a wrong answer. Returning correct=False here is what
            # let a truncated harness look like a capability regression; the caller
            # counts harness failures separately and refuses to score the run.
            return {"correct": None, "answer": "", "expected": expected[:100],
                    "harness_error": f"empty content (finish_reason={choice.get('finish_reason')})",
                    "finish_reason": choice.get("finish_reason")}
        expected_lower = expected.lower().strip()
        
        # Boundary-aware matching, not bare substring containment:
        # score_answer_gpt("154","54") used to return True because "54" is a
        # substring of "154", and ("earth","e") because "e" is inside "earth".
        # A single-letter keyword must match a whole word.
        correct = _score_text_match(answer, expected_lower)
        return {"correct": correct, "answer": answer[:100], "expected": expected[:100]}
    except Exception as e:
        return {"correct": None, "error": str(e)[:100], "expected": expected[:100]}


# BEGIN deterministic scorer (kept identical in runtime and tracked script)
def _is_numeric_token(tok: str) -> bool:
    """Recognize signed integers, decimals and fractions, without float parsing."""
    number = r"[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)"
    return bool(re.fullmatch(number + r"(?:/" + number + r")?", tok))


def _numeric_value(tok: str):
    from fractions import Fraction

    if not _is_numeric_token(tok):
        return None
    try:
        parts = tok.split("/")
        value = Fraction(parts[0])
        return value / Fraction(parts[1]) if len(parts) == 2 else value
    except (ValueError, ZeroDivisionError):
        return None


def score_answer(answer: str, expected: str) -> bool:
    """Exact rational numbers or whole-word text overlap; never execute answers.

    Numeric expectations match complete signed tokens, not pieces of decimals,
    fractions, identifiers or malformed numbers. A single terminal period is
    sentence punctuation. Scientific notation and grouped numbers are not
    supported. Text remains a lexical heuristic, NOT semantic correctness:
    multi-word answers require at least half of the significant unique words.
    """
    a = (answer or "").lower().strip()
    e = (expected or "").lower().strip()
    if not a or not e:
        return False
    if _is_numeric_token(e):
        target = _numeric_value(e)
        if target is None:
            return False
        # Keep malformed numeric spans intact so their pieces cannot score.
        for token in re.findall(r"[\w.+/,\-]+", a):
            if token.endswith(".") and not token.endswith(".."):
                token = token[:-1]
            if _numeric_value(token) == target:
                return True
        return False

    a_words = set(re.findall(r"\w+", a))
    e_words = set(re.findall(r"\w+", e))
    if not e_words:
        return False
    if len(e_words) == 1:
        return e_words <= a_words
    significant = {word for word in e_words if len(word) >= 4}
    if not significant:
        return e_words <= a_words
    return len(significant & a_words) >= (len(significant) + 1) // 2


def _score_text_match(answer: str, expected: str) -> bool:
    """Compatibility entry point for the tracked cloud benchmark."""
    return score_answer(answer, expected)
# END deterministic scorer


def run_knowledge_benchmark(quick=False, history=None):
    """Knowledge benchmark across domains, on a *rotating* item set.

    The old body took ``questions[:2]`` in quick mode: the same slice of the
    pool on every run, forever. The score was a recognition score and it could
    not be told apart from memorisation. Now the set is chosen by
    ``benchmark_items.select_items`` — least-recently-used items first, with a
    deterministic ``set_id`` recorded so two runs can be proven identical or
    proven different.

    ``quick`` no longer means "the first two" but "fewer items per domain"; the
    rotation is the same either way.
    """
    per_domain = 2 if quick else PER_DOMAIN
    selection = benchmark_items.select_items(MMLU_QUESTIONS, per_domain, history or [])

    results = {"type": "knowledge", "questions": {}, "correct": 0, "total": 0,
               "unscored": 0,
               "set_id": selection["set_id"], "item_ids": selection["item_ids"],
               "pool_exhausted": selection["exhausted"],
               "pool_health": selection["health"]}

    for domain, questions in selection["items"].items():
        for q in questions:
            score = score_answer_gpt(q["q"], q["a"])
            results["questions"][f"{domain}:{q['q'][:40]}"] = score
            if score.get("correct"):
                results["correct"] += 1
            if score.get("correct") is None:
                results["unscored"] += 1
            results["total"] += 1

    # An unscored item is not a wrong answer: the harness failed to obtain one.
    # Dividing by the full total would silently turn "the model did not answer"
    # into "the model does not know", which is exactly how a truncated request
    # became a reported regression (2026-12-05).
    scored = results["total"] - results["unscored"]
    results["scored"] = scored
    results["accuracy"] = results["correct"] / max(scored, 1)
    return results


def run_reasoning_benchmark():
    """Reasoning benchmark."""
    results = {"type": "reasoning", "tasks": [], "correct": 0, "total": len(REASONING_TASKS),
               "unscored": 0}

    for t in REASONING_TASKS:
        score = score_answer_gpt(t["q"], t["a"])
        score["question"] = t["q"]
        results["tasks"].append(score)
        if score.get("correct"):
            results["correct"] += 1
        if score.get("correct") is None:
            results["unscored"] += 1

    scored = results["total"] - results["unscored"]
    results["scored"] = scored
    results["accuracy"] = results["correct"] / max(scored, 1)
    return results


@contextlib.contextmanager
def _store_lock():
    """Serialize the load-modify-save cycle on the store across processes.

    rsi_gate, desire-cycle and self-improvement-loop all benchmark this box. Each
    one did ``load_results()`` ... 36 s of model calls ... ``save_results()``, so
    the last writer won and every concurrent run was silently discarded: the store
    kept exactly ONE run no matter how many were scored (measured 2026-12-05:
    four runs, ``runs: 1``). A wasted measurement is worse than no measurement,
    because it looks like data.
    """
    BENCH_FILE.parent.mkdir(parents=True, exist_ok=True)
    # Hoisted out of open() on purpose: with the nested call inline, the repo's
    # Windows-footgun checker could not see the "a+b" mode (its mode group stops
    # at the inner parenthesis) and flagged this binary lock file as a text open
    # missing encoding=. A named path keeps the checker's parse honest.
    lock_path = BENCH_FILE.with_name(BENCH_FILE.name + ".lock")
    fh = open(lock_path, "a+b")
    try:
        if os.name == "nt":
            import msvcrt
            while True:
                try:
                    fh.seek(0)
                    msvcrt.locking(fh.fileno(), msvcrt.LK_LOCK, 1)
                    break
                except OSError:
                    time.sleep(0.05)
        else:
            import fcntl
            fcntl.flock(fh.fileno(), fcntl.LOCK_EX)
        yield
    finally:
        try:
            if os.name == "nt":
                import msvcrt
                fh.seek(0)
                msvcrt.locking(fh.fileno(), msvcrt.LK_UNLCK, 1)
            else:
                import fcntl
                fcntl.flock(fh.fileno(), fcntl.LOCK_UN)
        except OSError:
            pass
        fh.close()


def run_full(quick=False):
    """Run full benchmark suite on a rotating item set."""
    start = time.time()

    all_results = load_results()
    # The rotation log drives the selection: items scored least often go first.
    history = [{"set_id": s.get("set_id"), "item_ids": s.get("item_ids", [])}
               for s in all_results.get("sets", []) if isinstance(s, dict)]

    knowledge = run_knowledge_benchmark(quick, history=history)

    result = {
        "ts": NOW,
        "type": "full" if not quick else "quick",
        "knowledge": knowledge,
        "reasoning": run_reasoning_benchmark(),
        "duration_seconds": 0,
        # Instrument identity: which items produced this number.
        "set_id": knowledge["set_id"],
        "items_hash": knowledge["set_id"],
        "pool_health": knowledge["pool_health"],
        # A score from an exhausted pool is a repeat, not a measurement.
        "comparable": not knowledge["pool_exhausted"],
    }
    result["duration_seconds"] = round(time.time() - start, 1)

    # Overall score
    accs = [result["knowledge"]["accuracy"], result["reasoning"]["accuracy"]]
    result["overall_accuracy"] = round(sum(accs) / len(accs), 3)

    # Reliability: a run where the harness could not obtain an answer for a
    # large share of items is not a measurement of the model. Store that verdict
    # next to the score so a consumer (rsi_gate) can refuse to compare it,
    # instead of reporting a capability regression the model never had.
    total_items = result["knowledge"]["total"] + result["reasoning"]["total"]
    unscored = result["knowledge"]["unscored"] + result["reasoning"]["unscored"]
    result["unscored"] = unscored
    result["scored_items"] = total_items - unscored
    result["harness_ok"] = unscored <= max(1, int(total_items * 0.1))

    # Save under the store lock, off a FRESH load: the 36 s of model calls above
    # must not sit inside the critical section, but the append must not resurrect
    # the stale snapshot taken before them.
    with _store_lock():
        all_results = load_results()
        all_results["runs"].append(result)
        all_results["sets"].append({
            "set_id": knowledge["set_id"],
            "ts": NOW,
            "item_ids": knowledge["item_ids"],
            "items": knowledge["total"],
            "pool_exhausted": knowledge["pool_exhausted"],
        })
        # Only reliable runs may define the record: a run whose requests were
        # truncated can score artificially either way, and best_ever is what the
        # gate compares against.
        trustworthy = [r for r in all_results["runs"] if r.get("harness_ok", True)] \
            or all_results["runs"]
        all_results["best"] = {
            "overall": max(r.get("overall_accuracy", 0) for r in trustworthy),
            "knowledge": max(r.get("knowledge", {}).get("accuracy", 0) for r in trustworthy),
            "reasoning": max(r.get("reasoning", {}).get("accuracy", 0) for r in trustworthy),
        }
        save_results(all_results)

    return result


def report():
    all_results = load_results()
    if not all_results.get("runs"):
        return "No benchmarks run yet."
    
    best = all_results.get("best", {})
    runs = all_results["runs"]
    last = runs[-1]
    
    lines = [
        "# 📊 Continuous Benchmark Report",
        f"_{datetime.datetime.now().strftime('%Y-%m-%d %H:%M')}_",
        "",
        f"**Runs:** {len(runs)} | **Best Overall:** {best.get('overall', 0):.1%}",
        "",
        "## Last Run",
        f"_Type: {last['type']} | Duration: {last['duration_seconds']}s_",
        f"**Overall Accuracy:** {last.get('overall_accuracy', 0):.1%}",
        f"- Knowledge: {last.get('knowledge', {}).get('accuracy', 0):.1%} ({last.get('knowledge', {}).get('correct', 0)}/{last.get('knowledge', {}).get('total', 0)})",
        f"- Reasoning: {last.get('reasoning', {}).get('accuracy', 0):.1%} ({last.get('reasoning', {}).get('correct', 0)}/{last.get('reasoning', {}).get('total', 0)})",
        "",
        "## Best Scores",
        f"- Best Knowledge: {best.get('knowledge', 0):.1%}",
        f"- Best Reasoning: {best.get('reasoning', 0):.1%}",
    ]
    
    return "\n".join(lines)


def selftest() -> int:
    cases = [
        # (answer, expected, should_score)
        ("The answer is 5050", "5050", True),
        ("earth", "e", False),
        ("Paris!", "Paris", True),
        ("154", "54", False),
        ("-54", "54", False),
        ("54.1", "54", False),
        ("3/8", "8", False),
        ("0.375", "3/8", True),
        ("9007199254740993", "9007199254740992", False),
        ("0.10000000000000000001", "0.1", False),
        ("I think it might be around nine", "5050", False),
        ("mitochondria", "mitochondria", True),
        ("the cell", "mitochondria", False),
        ("ad - bc", "ad - bc", True),
        ("banana", "BANANA", True),
        ("Central Processing Unit", "Central Processing Unit", True),
        ("", "anything", False),
        ("Newton's second law", "Newton's second law", True),
        ("energy is conserved", "entropy at absolute zero is constant", False),
    ]
    bad = 0
    for ans, exp, want in cases:
        got = score_answer(ans, exp)
        flag = "ok " if got == want else "BAD"
        if got != want:
            bad += 1
        print(f"  [{flag}] score({ans!r:45} , {exp!r:38}) = {got} (want {want})")
    print(f"\nscorer selftest: {len(cases) - bad}/{len(cases)} correct")
    return 0 if bad == 0 else 1


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(selftest())
    elif "--run" in sys.argv:
        result = run_full(quick=False)
        print(json.dumps(result, indent=2, ensure_ascii=False))
    elif "--quick" in sys.argv:
        result = run_full(quick=True)
        print(json.dumps(result, indent=2, ensure_ascii=False))
    elif "--report" in sys.argv:
        print(report())
    elif "--cron" in sys.argv:
        result = run_full(quick=True)
        print(json.dumps({"status": "done", "accuracy": result.get("overall_accuracy")}, ensure_ascii=False))
    else:
        print(__doc__)