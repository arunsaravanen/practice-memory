# Limits and retrospective

Two halves, kept apart because they are different claims.

**Limits** are true of the system as it shipped. **Retrospective** is what would be done differently
with the time again. Conflating them turns an honest limit into an excuse, which is why they do not
share a section.

Nothing here is softened after being stated. A limit that is immediately walked back reads worse
than the limit itself.

---

# Part 1: Limits

## Scale and use

**Nobody except the author has ever used this.** One author, one dev instance, a local stdio MCP
server. Every usability claim in this repo is therefore untested: the two-minute capture target,
the quality bar refusing vague notes, whether a stranger can follow a note in thirty seconds. None
of it has met a second human.

*Why accepted:* the practice-scale design was always intent rather than commitment (D-18), and
D-78 made that final by cancelling the move to a shared instance. The alternative was a rollout
nobody asked for.

**33 field notes, against a design aimed at 200 to 600.** 13 real, 20 synthetic seed notes. Every
retrieval number in this project is measured an order of magnitude below the corpus size the design
targets.

*Why accepted:* a corpus grows at the speed of lessons actually learned, and faking it further
would measure fiction. The 20 seed notes are labelled `source = seed` precisely so they can never
be mistaken for real lessons or silently inflate a score (D-45).

*What this specifically means:* D-05 rejects a vector index on the grounds that facets win at 200
to 600 records. That argument has never been tested at 200 to 600 records.

## Measurement

**The eval set was written inside the project that built the system.** This is the weakest link in
every number the project reports. The retrieval design, the server instructions and the choice of
which questions should be answerable all came from the same place: one person working with a coding
agent. There is no record of who wrote which question.

*Why accepted:* there was no second person available. It is mitigated and not solved: the grading
pack deliberately omits the mark scheme, so whoever grades cannot see which questions are meant to
be declined (D-53), and the grading was done by a grader with no repo access (D-76). That fixes
grader bias. It does not fix authorship bias in the questions themselves.

**No latency has ever been measured.** Not one number. Not retrieval, not the Table API round trip,
not end to end.

*Why accepted:* nothing forced it. At 33 notes everything is fast enough that nobody noticed, which
is exactly the condition under which a performance problem hides. D-72 fixed a candidate-fetching
defect that would have degraded quality as the corpus grew, and the same blind spot applies to
speed.

**The retrieval thresholds are tuned to the resolution limit of a 45-question set.** `_COVERAGE` at
0.40 beats 0.50 by one question in each direction. `_SHARE` at 0.55 is a similar width.

*Why accepted:* stated openly in `core.py` beside the constants, because the honest conclusion is
that further sweeping would fit the test rather than the system. More questions before more tuning.

## Retrieval

**No stemming.** "migration" does not match "migrate". Plural folding is deliberately conservative,
a trailing `s` over three characters and `es` only after a sibilant, because a first attempt at
general `es` stripping produced `dates -> dat` and `notes -> not` (D-40, D-74).

*Why accepted:* over-stemming merges terms that genuinely differ, trading a visible bug for a
subtler one. The known miss is carried by the relevance threshold instead.

**Adversarial negatives are the weak class, and retrieval cannot fix them.** On the closing corpus:

| Negative kind | Retrieval | Answer layer |
|---|---|---|
| out_of_domain | 100% | 100% |
| in_domain_gap | 100% | 100% |
| wrong_kind | 0% | 100% |
| **adversarial** | **16.7%** | **83.3%** |

An adversarial negative shares almost all its vocabulary with a note that does not answer it.
Lexically it **is** a match, and no threshold separates it from a real one. A question about major
incident management matches a note on "configure" and "management", the latter appearing inside the
table name `sn_hr_core_case_talent_management`.

*Why accepted:* this is a precise statement of what lexical retrieval cannot do, not a score to
improve. Judging whether a note *answers* a question is the model's job under the answer contract,
and the answer layer handles 83.3 percent of this class. D-74 took the trade deliberately:
**retrieval over-returning is recoverable, under-returning is not**, because the model can decline
a note it was handed and cannot cite one it never received.

*Correction worth recording:* D-51 measured `in_domain_gap` at 0 percent on the 27-note corpus, and
that figure was repeated in later planning as though it still held. It does not. D-73's coverage
weighting and D-74's plural folding took it to 100 percent. The weakness is adversarial alone.

## Enforcement

**Invariant 6 went unmet for most of the project.** `duplicate_of` wasn't built, and `recurrence_count`
read 0 on every row, with no decision entry accepting that. It was an omission rather than a design
trade, which makes it the project's clearest process failure. D-81 closes it in source. `CLAUDE.md`
records whether it is deployed.

**Invariant 1 is enforced by convention, not by code.** Nothing structurally prevents a note holding
several lessons; only the quality bar asks for one.

*Why accepted:* the atom is a judgement about content and no schema can check it.

**Invariant 4 is measured at 95%, not the 100% it asks for.** The miss is N09, a refuted premise the
mark scheme counts as an answer (D-54).

*Why accepted:* the fix is a third verdict state in the eval, not a change to the system.

*Demonstrated, not inferred (D-88).* A fourth blind grading of the same pack scored abstention at 100%.
N09 was the only question that moved, and the two answers say the same thing: both refute the premise,
cite FN0001010, give the same alternative and name the same person. One set `answered: true`, the other
`answered: false`. N09's note block is byte-identical in all four packs, so **5 points of this metric
turn on a labelling choice about a boolean that cannot represent refusing a premise.** Read 95% as 19 of
20 plus one question the instrument cannot score.

**The publish gate is a line of Python, not a permission** (D-57), and `classification` limits nothing
about reading (D-60, D-82).

*Why accepted:* one author, and every note is `internal_practice`.

## Deployment

**It runs on one personal instance that can suspend.** `example` was found suspended on 2026-10-07,
38 days after the last commit, and it can happen again.

*Why accepted:* D-78 cancelled the only alternative. The export in `data/corpus.json` protects the
data, but it isn't a deployment. There is no uptime story and no instance anyone else can reach.

**The restore has never replaced a deleted record.** The service account can't delete, so the test
wrote a labelled Draft copy and confirmed every field read back equal (PM-31). Keeping a note's
original number is untested.

**It has never been installed on a second instance.** `tools/set_scope.py` passes tests and a build
under another prefix, but the deploy, the roles and the seed load haven't been run anywhere else (D-83).

*Why accepted:* no second instance was available before closing.

---

# Part 2: Retrospective

What would be done differently. Decisions that were right are not relitigated here.

## 1. Planning documents were written before anything was built

A charter, an 18-week rollout plan to 50 people, and a single-day delivery plan all existed before
the first table. The charter named a sponsor who was never asked and promised pilot evidence in 11
weeks. All of it was deleted rather than parked (D-13, D-25).

**What the signal was, in hindsight:** every one of those documents described *other people's*
commitments. Nothing in them could be verified by doing work. A plan whose claims cannot be checked
by building the next thing is a plan about an imagined project.

**What to do instead:** write the walking skeleton first and let the plan follow what it teaches.
The milestone structure that eventually worked (D-17) cut on demonstrability, where each milestone
ends in something that can be shown to a person.

## 2. A rule enforced in one of two code paths, twice

`search_field_notes` grew two implementations and the tests exercised only the one production does
not take, so the ranking logic had no end-to-end coverage at all (D-70). Then the facet rule was
implemented in the ranking function while the query builder never learned it, so a floor dropped
for notes that were never fetched (D-74).

**Why it happened twice:** the first occurrence produced a written rule and no mechanism. A rule in
`CLAUDE.md` is a rule in one place.

**What to do instead:** when a behaviour has two paths, the test should drive the path production
takes, or the two paths should be collapsed. Writing the lesson down was not enough, which is the
uncomfortable part given this is a project about writing lessons down.

## 3. The form path was tested one story before the project closed

No automated test has ever gone through a ServiceNow form. PM-30 drove it by hand, and it was the
second-to-last story in the build. D-63 had already proved months earlier that the form and API
paths evaluate the same dictionary default differently.

**The saving grace, and it is real:** PM-30 found zero defects, because D-61, D-63 and D-64 had
fixed the form path blind from the API side and the fixes were right.

**What to do instead:** when a defect proves two paths can disagree, that is the moment to test the
untested path, not eleven stories later. The evidence arrived long before the test did.

## 4. The first eval set had five negatives

Abstention correctness moved in 20-point steps, so a change could not be told apart from noise.
Growing to 20 negatives, tagged by kind, produced the most informative table in the project and
turned "abstention is bad" into "adversarial is bad and the rest are fine" (D-51).

**What to do instead:** size the eval for the resolution needed to detect the change being made.
Eval sizing is a design decision, and it was treated as an afterthought.

## 5. Two variables moved in one baseline

The 2026-08-30 baseline changed the corpus from 27 to 33 notes and the retrieval code on the same
day, so no number in it attributes cleanly to either (D-69, recorded at the time rather than
disguised).

**What to do instead:** change one at a time, or accept that the run measures a direction and not a
cause.

## 6. A measured constant was reused across a change of unit

The relevance floor of 0.6 was swept against the golden set as a fraction of **words**. When
weighting changed the unit to a fraction of **weight**, the number was carried over unchanged and
cost a question whose one relevant note held 12.9 of the 13.9 weight the old figure demanded
(D-73).

**What to do instead:** a constant is measured against a definition. Change the definition and the
measurement is void, however carefully it was taken the first time.

---

## The question worth answering honestly

**Did ServiceNow plus a custom MCP server earn its complexity for a single-user system?**

No. Not on the use case. One person storing 33 notes needs a SQLite file and a script. The scoped
app, the ACLs, the service account, the Fluent source control, the data policy and the basic-auth
gate are all overhead against that requirement, and most of this project's defects came from that
overhead rather than from the retrieval problem.

The complexity was earned by the **purpose**, which is a different claim and the one worth making.
The system was built to a practice-scale design on the platform a ServiceNow practice actually
uses, and the point was to demonstrate that it can be. What the overhead produced is the material
in [`engineering-narrative.md`](engineering-narrative.md): a silent 201 that stored nothing, a form
path that disagreed with the API, a rule that lived in one of two places. None of those exist in
the SQLite version, and none of them are things you learn by reading.

The honest summary is that the architecture is right for the system that was designed and
oversized for the system that was built, and the gap between those two is exactly what D-78 made
permanent.

---

## See also

- [`engineering-narrative.md`](engineering-narrative.md) for the decisions and the defects in full
- [`architecture.md`](architecture.md) for what was built and what enforces each invariant
- [`results.md`](results.md) for the eval design and the closing numbers
- [`DECISIONS.md`](../DECISIONS.md) for any entry cited here
