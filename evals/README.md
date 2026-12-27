# evals

## What this folder is, in plain terms

An eval is a test set. This one has 45 questions and, for each one, the answer
that would be accepted. A script asks the system all 45 and counts
how many it gets right. That is the whole idea. It is a spelling test for the software.

25 of the questions have a real answer somewhere in the corpus. **20 are traps:**
questions the system is supposed to refuse, because no field note covers them.
The traps carry more weight than the rest. Invariant 4 in `CLAUDE.md` says a
confident wrong answer kills adoption permanently, so "no record covers this" is
a correct answer here, not a failure.

**You do not need this folder to use the system.** It is a measuring instrument,
not a feature. There is exactly one occasion that calls for it: you changed how
retrieval works and want to know whether you made it better or worse. Capturing
notes, asking questions, and publishing all work without ever opening this folder.

## Why there are two scores and not one

The system does two separable things, and each one is measured on its own.

| Step | What it does | Abstention on the 20 traps |
|---|---|---|
| 1. Retrieval | Matches question words against note text | **55%** |
| 2. Answer layer | Reads what came back and writes the reply | **95%** |

Retrieval is lexical on purpose. Ask about a module you own but have no note for
and it returns the closest-looking notes, because they genuinely do share words
with the question. It gets 9 of the 20 traps wrong. The answer layer reads those
same notes, notices they do not answer the question, and declines. It gets 19 of 20.

A user only ever sees step 2. So **95% is the number that describes this system**,
and 55% describes an internal component that step 2 covers for. Read alone, the
55% looks like invariant 4 is badly broken. It is not. Abstention is a reading behaviour,
and a retrieval-only probe cannot see it. D-51 measured the wrong layer; D-54 and
the status table in `CLAUDE.md` carry the correction.

## The files

```
golden_questions.json   the 45 questions and their expected answers
results/                one file per run, never overwritten
  baseline-<date>-corpus<n>.json   retrieval scores
  answers-<date>.json              answer-layer scores
  verdicts.json                    raw judgements the answer scores came from
  grading-pack.md                  what gets pasted into Claude to grade
```

A question looks like this:

```json
{
  "id": "Q01",
  "class": "direct_lookup",
  "question": "Our flow can read HR profile data but silently fails to update ...",
  "expected_notes": ["FN0001006"],
  "must_mention": ["scope", "Journey Designer"],
  "tests": "The highest-value real note. A wrong answer sends someone back to ACLs."
}
```

A trap adds `"must_abstain": true` and leaves `expected_notes` empty.

The `tests` field is the point of each entry: it says what breaks in the real world
if this question is answered wrong. A question that cannot answer that is not worth
a slot.

## Running them

Retrieval, one command, no network beyond ServiceNow:

```bash
.venv/bin/python tools/run_eval.py
```

The answer layer needs a person, because grading requires a model reading the notes
and this enterprise does not permit an API key (D-53). Three steps:

```bash
.venv/bin/python tools/judge_answers.py --emit evals/results/grading-pack.md --negatives-only
```

`--emit` takes the path to write. `--negatives-only` limits the pack to the 20 traps,
which is how the 2026-08-29 run was done; drop it to emit all 45 and the pack roughly
doubles. Paste the whole file into a **fresh** Claude
conversation, save the JSON it returns as `results/verdicts.json`, then:

```bash
.venv/bin/python tools/judge_answers.py --score evals/results/verdicts.json
```

Two rules about that middle step. Grade in a **new** conversation, never the one that
built the thing being graded: a model that has seen the answer key is not evidence.
And the pack deliberately omits `expected_notes` and `must_abstain` for the same
reason, which is also what makes it safe to hand to a colleague.

Because the answer-layer run needs a human, run it **rarely and deliberately**, at
corpus milestones. A metric nobody runs is worth nothing.

## Where the numbers came from

Both baselines were measured on the same 27 note corpus on 2026-08-29. Retrieval:
42% exact, 68% recall, 41% precision. Strong where the question names a thing
(direct lookup 100%, real notes only 83%), weak where it does not (synthesis 29%,
facet 17%).

**Synthesis is the open weakness**, and it is the one thing here still unmeasured
end to end. Whether the answer layer rescues synthesis the way it rescued abstention
is open. Answering it needs a class filter that does not exist yet: `judge_answers.py`
has `--negatives-only` and `--limit`, but no way to select a single class. Either add
a `--class` flag or emit all 45 and read the synthesis rows out of the result.
