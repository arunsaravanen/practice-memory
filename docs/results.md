# Results: how we know whether it works

The decisions are in [`engineering-narrative.md`](engineering-narrative.md). This page answers a
different question: what was measured, and what the numbers can't tell you.

**The main lesson:** a retrieval score that demands an exact set of notes is a floor on system
quality, not an estimate of it. This project learned that twice (D-51, D-76).

---

## The instrument

`evals/golden_questions.json` holds 45 questions, stored as data and validated by a test (D-46).

| Class | Questions | What it tests |
|---|---|---|
| direct_lookup | 8 | One note clearly answers it |
| facet | 6 | A filter such as module or type decides the answer |
| synthesis | 7 | The answer draws on several notes |
| expertise | 4 | Who to ask |
| negative | 20 | No note answers it, so the system must decline |

The first set had 5 negatives, so the abstention score moved in 20-point steps and couldn't show
whether a change helped. Twenty give 5-point resolution, and tagging them by kind turned "abstention
is bad" into a statement of which kind (D-51).

There are two scores because the system does two separate things
([`evals/README.md`](../evals/README.md)):

- **Retrieval** (`tools/run_eval.py`) checks whether the expected notes came back.
- **The answer layer** (`tools/judge_answers.py`) gives a grader the notes that came back, under the
  server's own shipped instructions, and records whether it answered or declined. The grader can't
  see the mark scheme (D-52, D-53).

---

## The closing numbers

The corpus is 33 notes in every column: 13 real and 20 synthetic.

| Retrieval | August 30 | November 4 | November 12, final |
|---|---|---|---|
| Exact match | 68.9% | **71.1%** | 71.1% |
| Recall | 82.5% | **87.3%** | 87.3% |
| Precision | 59.9% | **61.3%** | 61.3% |
| Abstention | 60% | 60% | 55% |

| Class | Retrieval exact, Nov 12 | Answered | Cited expected notes |
|---|---|---|---|
| direct_lookup | 100% | 100% | 100% |
| facet | **100%** | 100% | 100% |
| expertise | 75% | 75% | 75% |
| synthesis | 42.9% | 100% | 85.7% |

Each change has one cause. Between August and November 4 the only retrieval change is D-80. Between
November 4 and 12 the code did not change; the owner corrected FN0001001's text, and that moved one
question, N15 (D-87).

**How the answer-layer column was graded.** The 2026-11-12 grading pack matches August's byte for
byte on 43 of 45 questions, so those 43 verdicts carry over: they describe exactly what a grader is
given today. The other two were regraded on 2026-11-12 by a session that saw only those two sections,
never the repo or the mark scheme (D-53, D-86):

- **Q21** now receives its 3 Roadmap Signal notes (D-80). It was answered, citing all three. Its
  August "declined" was correct at the time: it had been given nothing.
- **Q10** receives the same two notes in a new order, FN0001001 first, because D-85 gave it a
  recurrence count of 1. It was answered from the same two notes, as in August.

Later that day the owner corrected FN0001001, which changed what three questions receive. Those three
were regraded the same way (D-87):

- **Q10 and Q20** see the corrected note. Both were answered, as before.
- **N15** ("Is ServiceNow better than Workday for HR service delivery?") now gets three unrelated notes
  where it used to get none. It was declined, which is correct.

Sources: [`baseline-2026-11-12-corpus33-run3.json`](../evals/results/baseline-2026-11-12-corpus33-run3.json),
[`answers-2026-11-12-run2.json`](../evals/results/answers-2026-11-12-run2.json),
[`grading-pack-2026-11-12-run2.md`](../evals/results/grading-pack-2026-11-12-run2.md).

---

## The most informative table

| Negative kind | n | Retrieval | Answer layer |
|---|---|---|---|
| out_of_domain | 3 | 100% | 100% |
| in_domain_gap | 4 | 100% | 100% |
| wrong_kind | 2 | 0% | 100% |
| **adversarial** | 6 | **16.7%** | **83.3%** |
| **All 20** | | **55%** | **95%** |

An adversarial question shares most of its words with a note that doesn't answer it. Keyword
retrieval can't tell the difference, and no threshold will fix that. So retrieval is tuned to return
too much and the model does the judging, because **a model can decline a note it was handed, and it
can't cite one it never received** (D-74).

Stronger retrieval abstention would need something that reads for meaning. The answer layer already
does that.

---

## Where the measurement was wrong

1. **Abstention at the wrong layer.** Retrieval-level abstention read 20% and looked like the worst
   number in the system. It only counted empty results, so a correct decline by the model scored as a
   failure. The real figure, measured at the answer layer, was 95% (D-48, D-50, D-54).
2. **Synthesis at the wrong layer.** Even after that, synthesis read 43% and was listed as a weakness.
   The answer layer answered all 7 and cited the expected evidence on 6, because an answer needs
   enough notes, not every note (D-76).
3. **An accidental 100%.** The first version scored perfect abstention by returning nothing for
   almost everything. It was right for the wrong reason (D-48).
4. **A false story about Q21.** The log said retrieval had returned Q21's notes and the grader had
   declined anyway. The result files showed retrieval returned nothing. It stood for two months
   because nobody had read the pack, and it hid a real defect (D-80).
5. **A false clean scan.** The first two pre-push secret scans searched nothing, and only a search for
   a known string exposed that (D-79).
6. **A stale answer key.** A scare about expertise falling to 50% was a mark scheme still naming a
   spelling the data had dropped (D-69).

---

## How abstention is enforced, against what it claims

Invariant 4 asks for correct abstention 100% of the time on the negative cases. **The measured figure
is 95%.** The one miss is N09: the answer refuted the question's premise and scored as answered. Two
independent gradings handled it the same way, which suggests the mark scheme needs a third verdict,
`refuted` (D-54, D-76). That change wasn't built, so 95% stands and the invariant isn't fully met.

It rests on the coverage check in `core.py`, the shipped instructions, and a test that fails if those
instructions lose their abstention and citation clauses. None of this is a guarantee.

---

## What the numbers don't cover

- **Scale:** 33 notes, against a design aimed at 200 to 600. The argument for keyword search over
  embeddings has never been tested at that size.
- **Other people:** no question came from a real second user, and nobody else has captured a note.
- **Independence:** the eval was written inside the project that built the system. Hiding
  the mark scheme removes grader bias, not authorship bias.
- **Grader setup:** the 2026-08-30 grader was a subagent given only the pack, so its prompt still came
  from the building session (D-76).
- **Speed:** latency has never been measured.
- **Resolution:** threshold choices are one or two questions wide, so further tuning would fit the
  test rather than the system (D-74).
- **Synthetic data:** 20 of the 33 notes are invented. On the 6 questions leaning on real notes,
  retrieval scored 83.3% exact, 100% recall and 100% precision, which is too few to generalise from.
