# Practice Memory: the engineering narrative

What was decided, what it cost, and what went wrong.

This is a distillation of [`DECISIONS.md`](../DECISIONS.md), which holds 88 entries across 1636
lines. That file is the record. This one is the argument, written to be read in fifteen minutes
and spoken from without notes. Every claim here carries a D-number or an eval result file, and
nothing is asserted that is not already recorded there.

**The discipline:** no new analysis. If a claim is not in `DECISIONS.md` or `evals/results/`, it
does not belong in this document.

---

## The system in one paragraph

Fifty people in a ServiceNow delivery practice keep solving the same problems, and the solutions
die in Teams threads. Practice Memory is a ServiceNow scoped app (`x_snc_pmem`) holding one
lesson per record, plus a custom MCP server that lets Claude answer a normal question from those
records with citations and the name of a person to ask. Five tools, one MCP prompt, 223 tests,
33 field notes, and a 45-question eval set scored at two layers.

It was built by one person on one instance, and it never served a second user.
That is stated here rather than implied away, and [`docs/limits.md`](limits.md) covers what it means.

---

## The shape of the argument

Four claims, in the order an interviewer tends to ask them.

1. **The unit of knowledge decides everything downstream.** One lesson per record is not tidiness,
   it is what makes a question answerable.
2. **The intelligence belongs outside the platform, for a licensing reason, not a technical one.**
3. **Retrieval is lexical and that was a measured choice, re-tested three times.**
4. **Saying "no record covers this" is a feature, and measuring it required building a second
   eval layer.**

---

# Part 1: Thirteen decisions

Each one names the option that was rejected. "I chose X" is unanswerable. "I chose X over Y
because Z, and Y wins if W" is the actual claim.

## 1. The field note is the atomic unit

**D-01, D-02.** One lesson per record. The retro session is an optional container, never a
required parent.

**Rejected: `kb_knowledge`,** the platform's own knowledge base. Knowledge templates enforce
structure into HTML inside the article body, not into typed columns. Facets would have lived
inside prose, and retrieval would have collapsed to text parsing. A custom scoped table with
typed columns is what makes `module=HRSD` a filter rather than a substring search.

**Also rejected: the retro session as a required parent.** Lessons arrive from escalations and ad
hoc moments, not only from meetings. Making the meeting mandatory would have lost most of them.

**Why the atom matters:** a record holding six lessons cannot answer a question about lesson four.
Five sixths of it is noise to the searcher.

**What would reverse it:** nothing plausible. This is the core of the design, and everything else
is downstream of it.

## 2. Two phase fields, not one

**D-07, D-32.** Every note carries `origin_phase` and `detected_phase` separately.

**Rejected: a single `phase` field,** which is what every similar system does.

**Why:** surfaced by the very first real field note, on HRSD scope. The mistake was made in Design
and paid for in Build. That gap is the shape of most expensive delivery problems, and keeping the
two apart is what makes "which design decisions cost us in Build?" an answerable question instead
of an opinion.

D-32 calls the pair load bearing. The best example in the corpus is FN0001035: a dictionary
default that worked over REST and failed on the form, made in Build and paid for in UAT.

**What would reverse it:** the fields staying unused across the first 30 notes. They did not.

## 3. Duplicates are linked and counted, never deleted

**D-06.** Six teams independently hitting one wall is the most valuable fact the system holds.
Deleting the duplicate destroys it.

**Rejected: deduplication,** the obvious hygiene move for a knowledge base.

**The honest part, and say it before being asked:** for most of the project only the counting half
existed. `duplicate_of` was dropped during PM-3, `recurrence_count` read 0 on every row, and D-65
removed it from the list view for being always zero. That was an invariant violated with no entry
accepting it. D-81 closes it in source with a self-reference and a business rule that derives the
count. Check the status in `CLAUDE.md` for whether that rule is deployed.

## 4. A custom MCP server, not the platform's AI

**D-03, D-22.** The consume path is a purpose-built MCP server over stdio, not ServiceNow's
official Claude connector.

**Rejected: Action Fabric and the MCP Server Console,** and this one was evaluated seriously
rather than dismissed. It would have exposed Scripted REST APIs as governed tools with
user-scoped auth, which would have deleted two risks outright and enforced ACLs automatically.

**Three reasons it lost, and the first is the only one that decided it:**

1. **Licensing.** MCP Server Console requires Zurich Patch 4+, the `sn_mcp_server` plugin, and a
   **Now Assist SKU**. At 50 users that is a per-seat AI licence the practice would have to fund.
   A one-time custom-connector approval is far more likely to succeed than a budget line.
2. **Reach.** The advertised connector surface is out-of-box domain apps: alerts, incidents, CMDB.
   A custom scoped table is not something it knows about.
3. **Portfolio.** The custom server is the highest-value artifact in the project.

**What explicitly did not decide it: capability.** Action Fabric is genuinely capable and would
have worked. Saying so is the point: the decision was commercial, and pretending it was technical
would be the weaker answer.

**What would reverse it:** the practice acquiring Now Assist SKUs for other reasons, making the
marginal cost zero.

## 5. The retrieval core is plain functions; MCP is a thin wrapper

**D-04, invariant 7.** `practice_memory/core.py` imports nothing from MCP. The same functions are
callable by an export job or a ServiceNow script without change.

**Rejected: building retrieval inside the MCP server,** which is how the tutorials do it.

**Why:** when this was decided the delivery channel to 50 users was not yet known, and tying the
logic to one transport would have made that choice irreversible. It stayed correct for a reason
nobody predicted: the eval harness, the answer-layer judge and the export tooling all call the
same functions, and none of them speaks MCP.

**The cost, which showed up as a defect.** D-70 found that `search_field_notes` had grown *two*
implementations, a fixture branch and a live branch, and the tests only exercised the fixture one,
which never called `_rank`. A clean core is not automatically a single path. See defect story 4.

## 6. Capture happens in Claude, not in a ServiceNow form

**D-08, D-24.** The human writes three or four sentences. The model structures the note and writes
it through `draft_field_note` as a Draft. The record number and URL come back as a receipt.

**Rejected: the Record Producer as the primary write path,** which the design originally named and
which sat contradicting D-08 for weeks before D-24 resolved it.

**Why the form cannot be the primary path:** a ServiceNow form cannot do the AI half. Doing the
inference in-platform needs Now Assist, which decision 4 already rejected on per-seat licensing.
The form survives as a fallback for people who prefer to categorise by hand.

**Two details that matter more than they look:**

- **A receipt, not a promise.** "It has been saved" is a promise. A record number and a link is
  proof, and it is what stops a contributor wondering whether anything happened. D-42 goes
  further: the tool re-fetches the record and refuses to return a receipt if it came back empty,
  because of defect story 1.
- **The quality bar ships with the server, not with a Skill.** The reject list lives in the tool
  description and an MCP prompt, so it travels with the connector and depends on nothing being
  distributed to 50 people. The curator's reject list moved to the front door: bad notes are
  refused at capture rather than cleaned up weekly, which is cheaper and teaches the contributor
  in the moment.

## 7. Taxonomy is code

**D-31, D-32, D-35, D-43.** The 15 module rows (now 10) ship as Fluent `Record()` calls and
install with the app. `practice_memory/taxonomy.py` is generated from that same Fluent source.

**Rejected: a curator maintaining taxonomy rows in a form.**

**What it fixes, and this is a ServiceNow-specific trap worth being able to explain.** The module
table was deliberately a table rather than a choice list, which made its rows **data**. Update sets
carry configuration, not data. A hand-maintained taxonomy would have arrived on the target instance
**empty**, and every field note's mandatory `module` reference would have landed blank. Shipping
the rows as `Record()`s removes the failure mode instead of documenting it.

**The trade, accepted:** taxonomy is now changed by commit, not by a curator. A row edited in the
UI is overwritten on the next deploy. That matches the phase-1 freeze, and a thing that is supposed
to be hard to change belongs in code.

**Reversal is sticky, which is the part that surprised me.** Deleting a `Record()` does not merely
drop it from the build. It generates a *tracked deletion* that propagates to every instance the app
is installed on. D-43 used exactly that mechanism deliberately, removing eight modules the team
does not own by deleting the `Record()` calls while leaving their `keys.ts` entries in place. The
same asymmetry is why D-27's clone preservers were removed *with* their keys: nothing had ever been
installed, so there was nothing to track a deletion against.

**Why the eight modules had to go:** a facet nobody on the team works in always returns zero
results. A model offered CMDB as a valid module will eventually filter on it, get nothing, and
conclude the corpus is empty. That is the exact failure `list_taxonomy` exists to prevent,
reintroduced through the taxonomy itself.

## 8. Faceted lexical retrieval, with embeddings gated on eval evidence

**D-05.** Facet filters plus `LIKE` across four fields, ranked in Python. No vector index.

**Rejected: a vector database,** and it is listed in `CLAUDE.md` as a trap the project walked into
once.

**Three reasons, in the order they actually carry weight:**

1. **Corpus size.** 200 to 600 records at steady state. Metadata filtering plus model synthesis
   beats vector search at that size.
2. **Debuggability.** The retrieval defects here were diagnosable because the query is
   inspectable text. D-74 was found by literally reading the encoded query the server sent and
   seeing the text clause fetch the facet away. With embeddings the equivalent failure is a cosine
   score you cannot argue with: you do not get a fix, you get a hyperparameter to nudge.
3. **Abstention has no vector equivalent.** An approximate-nearest-neighbour index always returns
   k neighbours. Decision 11 explains why that is disqualifying here.

**What would reverse it, stated as a condition and not as a feeling:** eval evidence of recall
failures that facets cannot fix. D-50 examined the question honestly and declined to call it:
the failures at that point were explainable by a 27-note corpus, no stemming, and questions phrased
in vocabulary the notes do not use. **The known unfixed gap:** `LIKE` has no stemming, so
"migration" does not match "migrate" (D-40).

## 9. Coverage and relevance are two decisions, not one

**D-47, D-49, D-73.** The heart of retrieval, and the one place where the thinking actually
compounded rather than just corrected.

The matching text ORs the question's significant words, weights each by how rare it is across the
**whole published corpus** (IDF), and then asks two separate questions:

1. **Coverage.** How much of the question's weight is carried by words that appear anywhere in the
   corpus? "LIP integration" reaches 41 percent, because `lip` appears in no note and absent words
   carry the *highest* weight. Below the threshold, the corpus does not hold the subject and no
   ranking will change that.
2. **Relevance,** judged only over the reachable part. A question is asked in the reader's
   vocabulary and always contains words the author never wrote: "boundaries", "pitfalls", "root
   cause". Scoring notes against weight they cannot possibly earn took direct lookup from 100
   percent to 62 when the floor was first applied to the raw total.

**Conflating those two caused every abstention bug in the project.** That sentence is D-73's, and
it is the single most transferable thing here.

**The trajectory, because the first version was wrong:**

| Change | Exact | Recall | Note |
|---|---|---|---|
| D-40: AND every word | 23% | 10% | Synthesis and facet both **zero** |
| D-47: OR plus a measured floor | 47% | 50% | 27-note corpus |
| D-73: corpus-wide IDF, two decisions | 60% | 67% | 33-note corpus |
| D-74: facets not narrowed by wording | 68.9% | 82.5% | August baseline |
| D-80: a facet survives the coverage check | **71.1%** | **87.3%** | Closing number |

**Rejected, and recorded so it is not retried: IDF over the candidate set.** D-49 tried it on the
intuition that a word matching everything is uninformative. It made everything worse, synthesis
back to zero and overall down to 40 percent, because document frequency measured over rows a query
already returned is **circular**: candidates were selected because they contain those words, so a
genuinely relevant term appears in most of them by construction. D-73 then showed the same idea is
correct when measured over the whole corpus. The idea was not wrong; the denominator was.

**D-73 inverts D-49 rather than patching it.** D-49 *discounted* an unmatched word to rescue
vocabulary mismatch, and that discount is exactly what let "LIP integration" quietly become
"integration". Under weighting, an absent word is not noise to discard. It is the finding.

**Thresholds were swept, not guessed, and the sweep table sits in `core.py` beside the constants.**
D-47's sweep: 0.4 gave 60 percent recall and 20 percent abstention correctness; 0.5 gave 55 and 40;
0.6 gave 50 and 80. Recall and abstention trade directly, and invariant 4 makes abstention the
thing that must be right, so recall gave way.

**The mistake inside the fix, which is the better story.** D-47's 0.6 was swept for a count of
*words*. D-73 changed the unit to a share of *weight* and reusing the old number cost Q02, whose
one relevant note carried 12.9 of the 13.9 weight it demanded. The constant became 0.55.
**Reusing a measured constant across a change of unit is the mistake to remember.**

**Stated limit, volunteered rather than hidden:** Q22's coverage sits between 0.35 and 0.38, so the
chosen threshold is a cliff rather than a gradient. That is the resolution limit of a 45-question
set, and further tuning would be fitting the test rather than the system.

## 10. The platform's own relevance operator, measured and declined

**D-71.** `textIndex: true` is enabled on the field note table and `123TEXTQUERY321` works on this
scoped table as the service account. The operator is **not** used as search or as an abstention
gate.

**Why this decision is worth telling:** it is the one where the platform offered the feature, it
worked, and it was still the wrong answer, on numbers.

**What the operator actually does, which is not what the docs suggest.** Any term absent from the
corpus zeroes the *entire* result set. `date validation client script` returns FN0001003 at score
522; adding `root`, which appears nowhere, returns nothing. `update set promotion` returns FN0001008
at 722; `update set pitfalls` returns nothing. Effectively AND across terms.

**Measured as a coverage gate over the golden set:** it would decline **18 of 20 negatives**, far
better than retrieval managed, and keep only **8 of 15** direct-lookup and synthesis questions.
Q01 dies on "silently", Q10 on "boundaries", Q12 on "mistakes". Words a reader uses and an author
never wrote, which is the D-49 vocabulary problem with the sign flipped.

**The disqualifying property:** it reports "not covered" for both Q10, which is answerable, and
N13, which is not. It cannot separate the two cases the whole design turns on.

**What it confirmed:** the right shape is per-term corpus presence used as a **weight**, not a
gate. Which is corpus-wide IDF, decision 9. The rejected feature pointed at the accepted design.

**Also examined and rejected on evidence: AI Search.** `glide.ais.enabled=false` on the instance,
`/api/sn_search/*` and `/api/now/ais/*` both return 400, and its answer-generating half is Now
Assist metered, the same SKU decision 4 rejected. The plugins being active misleads; the service
is off.

## 11. Abstention is a first-class output, and it must be measured at the right layer

**Invariant 4, D-48, D-52, D-53.** "No record covers this" is a required output, not a failure
mode. A confident wrong answer kills adoption permanently.

**Rejected: scoring abstention at the retrieval layer,** which is what the first harness did and
what the numbers were reported as for two weeks.

**The error.** The retrieval harness scores a negative as correct when retrieval returns **zero
notes**. Invariant 4 is about the *answer*. Retrieval handing back three marginal notes and the
model correctly saying "no field note covers this" **satisfies the contract completely** and scores
as a failure there.

**Why the proxy was kept anyway:** it is cheap, deterministic, and it moves. It caught that D-40's
100 percent abstention was *accidental*, earned by returning nothing for everything. A metric that
is right for the wrong reason is worth knowing about.

**What no lexical threshold can fix.** One negative asks about major incident management and
matches a note on "configure" and "management", the latter appearing inside the table name
`sn_hr_core_case_talent_management`. Lexically it **is** a match. A model reading the note rejects
it instantly. That is the gap the second layer exists to measure.

**The second layer.** `tools/judge_answers.py` runs real retrieval per question and hands the
returned notes to the model under **`server.mcp.instructions`**, the exact system prompt the server
ships.

**Rejected: an idealised prompt written for the eval.** That would measure a system nobody is
running. If the shipped instructions are too weak to produce an abstention, that is the finding,
and it is only visible if the eval uses them. A test asserts the instructions still contain the
abstention and citation clauses, so weakening them fails the suite.

**The result justifies the whole exercise:**

| | Retrieval | Answer layer |
|---|---|---|
| Abstention | 60% | **95%** |
| Synthesis | 42.9% exact | **100% answered, 85.7% cited expected** |
| Adversarial negatives | 16.7% | **83.3%** |

## 12. Create and write are split in the ACLs, not in Python

**D-41, D-30, D-57.** `x_snc_pmem.reader` holds **create** on the field note table. **Write** stays
with contributor, **delete** with the curator.

**Rejected: granting the service account the contributor role.** That would have satisfied "can
create" and quietly also allowed it to rewrite any published note. Splitting the two makes the
guarantee a property of the ACLs rather than a promise in Python that a later refactor could drop.

**Verified as `pmem.mcp`:** create 201, PATCH on an existing note 403, DELETE 403, note intact
afterwards.

**The same reasoning, one table over.** The reader role can INSERT into the question log and
*nowhere else*, because invariant 5 says every query is logged and the logging is a server-side
side effect of reading. A read-only account that cannot write its own telemetry cannot satisfy
invariant 5. **The 403 on delete is deliberate:** the server can write a log entry and never erase
one. A system that can quietly delete evidence of the questions it failed to answer would destroy
the content backlog.

**The honest correction, and volunteer this one.** D-57 records that D-41 had been over-read,
including by me. The create/write split stops the account **editing an existing note**. It does not
stop it creating one already published: the field-level create ACL is `field: '*'` and there is no
ACL on `state`, so any value can be set at insert. **`draft_field_note` writes Draft because
`core.py` says so, not because the instance refuses anything else. The publish gate is a line of
Python, not a permission.**

D-60 is the second instance of the same shape in one day: `core.py` carried a comment claiming
`classification` was "enforced by ACL". The app has 22 ACLs and **none reference
`classification`**. The comment was false and was fixed; the marker was kept, because its value is
that notes can be *found* by query if permission to hold client names ever narrows, and that value
does not require enforcement. **A false claim about a security control is worse than a missing one,
because it stops the next person looking.**

**The standing rule that came out of both:** when this codebase says something is enforced, check
`acls.now.ts`.

## 13. The grader cannot see the mark scheme

**D-46, D-51, D-53.** `evals/golden_questions.json`: 45 questions, 20 of them negatives, stored as
data and validated by a test.

**Rejected: prose.** A question referencing a note that does not exist would score zero and look
like a retrieval miss rather than a broken test.

**Rejected: grading it myself in the session that built it.** I wrote the retrieval, the
instructions and the eval, and I know which questions are negatives. A model grading its own
pipeline with the answer key in context is not evidence.

**So the pack deliberately omits the mark scheme.** No `expected_notes`, no `must_abstain`. A
grader who can see which questions are meant to be declined is not grading. That also makes the
pack safe to hand to a colleague.

**Three design details in the eval set itself:**

- **The rounding favours the negatives.** 30 questions against the target class ratios gave
  fractional counts. Negatives were rounded **up** and expertise **down**, because invariant 4
  requires abstention to be right and under-weighting the one class that must never fail is the
  wrong rounding error to make.
- **Twenty negatives, not five.** Five moved abstention correctness in 20-point steps, which cannot
  show whether a change helped or hurt. Twenty gives 5-point resolution. The original 30 questions
  were left untouched so the recorded baseline stayed comparable.
- **Tagged by kind:** `out_of_domain`, `adversarial`, `in_domain_gap`, `wrong_kind`. This produced
  the most informative table in the project, because it turned "abstention is bad" into a precise
  statement of *which* kind of bad.

**The negative breakdown on the closing corpus, and what it says:**

| Kind | Retrieval | Answer layer |
|---|---|---|
| out_of_domain | 100% | 100% |
| in_domain_gap | 100% | 100% |
| wrong_kind | 0% | 100% |
| **adversarial** | **16.7%** | **83.3%** |

Adversarial is the weak class: enough vocabulary overlap to look authoritative, nothing that
actually answers. It is where a confident wrong answer comes from in practice, and it is handled at
the answer layer rather than at retrieval, deliberately (D-74).

**A standing rule that came out of grading:** normalising data invalidates any eval expectation
naming the old value. D-69 looked like a regression (expertise falling 75 to 50 percent) and was a
**stale mark scheme**: Q23 expected `amelia_caputo` and the data had been normalised to `amelia.caputo`.
The system was right and the answer key was wrong. Correcting a key because the *data* changed is
legitimate; correcting it to get a better score is not, and the difference is worth stating out
loud before anyone asks.

---

# Part 2: Five defects

Specific, because specificity is the thing a reader cannot fake. Each gets what it cost, how it
was found, and what changed.

## 1. A 201 that stored nothing

**D-39.** ServiceNow checks write access **per column**. A column with no field-level ACL is
dropped **silently**, and the insert still returns 201 with a sys_id.

**The cost.** The question log ran writing rows whose `question_text` was blank and whose
`results_returned` was 0 no matter what was sent. Sending `results_returned: 7` stored `0`. The
caller saw success every time.

**How it was found, and why not sooner.** PM-5's verification asserted the POST returned 201 and
**never read the values back**. That is the same mistake as trusting a 200 on a read, one layer
down, and it is worse on writes because the data loss is permanent and invisible.

**What changed.** Every writable table now carries a `field: '*'` ACL for create and write
alongside its table-level one, wildcard rather than named columns so a new column cannot start life
silently unwritable. Tests now assert on **values read back, never on the status code**. D-42 added
the matching runtime guard: `draft_field_note` re-fetches the record and refuses to return a
receipt if it came back empty, because "Saved as FN0001002" for a blank record is worse than an
error. A cheerful receipt stops anyone looking.

**The generalisation, which earned its own rule.** A 200 from the Table API does not mean access
either: ServiceNow returns 200 with an empty result set when row-level ACLs filter everything,
which is indistinguishable from a successful read of an empty table. **Count returned rows, not
status codes.**

**It happened again, five weeks later.** On 2026-10-07 the instance had suspended itself and
returned HTTP **200** carrying an HTML suspension page. Six live tests failed on a JSON decode
error that named nothing, and the real cause took a curl and a guess to find. Same shape, third
time. Now PM-34 (ARU-75).

## 2. Measuring the pipeline at the wrong stage, twice

**D-51 and D-76.** Lead with this one.

**The first time.** Retrieval-level abstention read 20 percent and looked like the system's worst
number. D-48 and D-50 established it was measuring the wrong layer: retrieval returning three
marginal notes while the model correctly declines satisfies invariant 4 completely, and the harness
cannot see that. The instinct was to tune retrieval. Every change that raised recall lowered
retrieval abstention, across four floor settings and two scoring schemes. No lexical configuration
achieved both.

**The second time, on a different metric.** After the answer layer existed and had rescued
abstention from 60 to 95 percent, synthesis still read **42.9 percent** at retrieval and was listed
as an open weakness. D-76 graded all 45 questions at the answer layer and found the layer **answers
all 7 synthesis questions and cites the expected evidence on 6**.

**Why the two numbers differ, which is the reusable part.** The retrieval metric is an exact set
match, `found == expected`. A synthesis answer needs *enough* evidence, not all of it. Returning 2
of 3 correct notes scores zero at retrieval and produces a good answer.

**The rule it produced, now written at the top of `CLAUDE.md`:** the retrieval number is a **floor**
on system quality, not an estimate of it. Before optimising retrieval, check what the answer layer
already recovers.

**What it cost:** two weeks of treating a healthy subsystem as the problem. The second occurrence
is the damning one, because the lesson had already been written down once.

## 3. A form path no test had ever taken

**D-63, D-77.** Both `number` columns defaulted to a bare `getNextObjNumberPadded()`, copied from
`task.number`, which lives in the global scope where it resolves. **Inside a scoped app it does
not.** The fix is `javascript:global.getNextObjNumberPadded();`.

**Why it hid for the entire project.** A REST insert numbers correctly with the unqualified call.
`sys_number_counter` stood at 1031 with 27 correctly numbered notes on the instance. Opening a
**new-record form** fails with "getNextObjNumberPadded undefined, maybe missing global qualifier".
Every note this project had ever created arrived through `draft_field_note` over REST, so **nobody
had opened that form**.

**The generalisation.** A fully populated, correctly numbered corpus was **zero evidence** about
the form. Server path and form path evaluate the same dictionary default in different contexts.
Testing one path does not test the other, and this project's testing had been almost entirely
REST-shaped.

**Both tables were wrong and only one was visible.** The retro session table had no
`sys_number_counter` row at all, because nothing had ever been created there.

**The resolution, five weeks later, and it is the good half.** PM-30 drove the form in a browser,
and **it found no defects.** A field note created from the form numbered correctly. A retro session
was created, RS0001005, **the first record that table has ever held**. The Data Policy blocked on
the form and not only over REST. The reason nothing broke is that D-63, D-61 and D-64 had already
fixed the form path **blind, from the API side**, and the fixes were right.

**One thing learned from finally using it:** opening a ServiceNow form **consumes a number**.
`getNextObjNumberPadded()` increments when the form renders, not when the record saves. The counter
stood at 1041 against 34 notes. Ordinary platform behaviour, and it explains sequence gaps that
would otherwise read as lost records.

## 4. A rule implemented in one of two paths is a rule that does not hold

**D-70 and D-74.** Twice, and the second time after the lesson was recorded.

**First.** `search_field_notes` had two implementations. The fixture branch returned
`matched[:limit]` and **never called `_rank`**, so the relevance floor, the match ordering and the
matchable gate had no end-to-end coverage at all. Every retrieval test written that week asserted
against a path production does not take. It is also how D-68's word-boundary fix landed on the live
branch only, while `_fixture_text_matches` kept using plain containment and its own docstring
claimed "same subject matching as the live path".

**Second, on a different rule.** D-48 established that a facet has already asserted the topic, so
the relevance floor should drop. That was implemented in `_rank` alone, while `_encoded_query` kept
narrowing by wording **at the instance**. A floor cannot drop for a note that was never fetched.
Measured: `type=roadmap_signal` returns exactly its 3 notes on the facet alone, and **0** once the
text clause is appended, because none of them contains the words in "Are there any platform gaps
with no out of box answer?".

**What it cost.** Facet exact sat at 16.7 percent and was listed as an open weakness for two days.
Fixing it took facet to **83.3** and synthesis from 28.6 to 42.9.

**What changed.** Both branches now go through `_rank`. The rule is written into `CLAUDE.md` as one
of two standing rules, because it produced fixes that half-landed and looked complete, which is the
most expensive kind.

**Third, two months later.** D-74 applied the facet rule to the query and to the relevance floor, and
missed the coverage check. Q21 returned nothing with its facet set, while `CLAUDE.md` claimed retrieval
had returned its notes. Reading the grading pack showed otherwise, and the fix was one condition (D-80).

## 5. Absence is harder to see than error

**D-75.** `score_verdicts` computed its aggregate rates over `class == "negative"` only.

**The cost, in the subjunctive, which is what makes it interesting.** The 45-question pack had been
emitted specifically to find out whether the answer layer rescues synthesis the way it rescued
abstention. **That question was invisible in the report it would have produced.** Thirty graded rows
would have landed as per-row flags and aggregated into nothing. Grading 45 questions would have
returned a 20-question result, and the headline finding of the project would have been missed.

**How it was found: by a second reader.** Not by me. I had read `score_verdicts` earlier the same
day while checking what it measured and did not notice, **because I was reading for what it did
rather than for what it omitted.**

**The conclusion, stated as a method rather than as self-criticism:** absence is harder to see than
error, which is an argument for a second reader rather than for a more careful first one.

**What changed, and it is a second insight in the same fix.** Two rates per class, not one.
`answered` is how often the layer was willing to answer. `cited_expected` is how often it answered
**from evidence the eval expects**. The original proposal was for the first alone, and that would
have reported a system citing entirely wrong notes as a success, because for a positive question
`correct` is just `bool(answered)`. **A high answered rate beside a low cited rate is confident
wrong answering**, which invariant 4 rates as worse than declining. Read them together or not at
all.

---

# Part 3: Four things I got wrong and reversed

A log that only records successes is not a decision log. These are the entries that supersede
earlier ones.

## Linear: connector, then CSV, then API, then generated

**D-14 to D-16 to D-21.** Three attempts at one problem. The connector could not create issues, so
CSV import was chosen; CSV import turned out to be a workspace-admin operation, so a personal API
key replaced it; then both the CSV and the markdown held full copies of every story and **drift
happened inside a single session**. The final answer makes drift structurally impossible rather
than a thing to remember: Linear is the source of truth and `docs/phase1-stories.md` is generated,
with `--check` failing when it is stale.

**The lesson is the pattern, not the tool:** three homes for one piece of text guarantees drift.
It is the same rule as "one home per item", learned the expensive way.

## The rolling release window

**D-58 then D-59, one day apart.** D-58 made `release_family` a rolling window, n-3 to n+1, and
said to drop the oldest family each release. **That rule was safe only by accident:** 26 of 27 notes
left the field empty and nothing had been filed under Vancouver. On a populated corpus, dropping
the tail **orphans every note filed under it**, which is exactly the harm the taxonomy freeze
exists to prevent.

**The instinct behind D-58 was aimed at the wrong thing.** The real question is whether a note is
still trustworthy, and that is answered by comparing its release to the current one. Deleting the
value destroys the fact that makes the note suspect in the first place. The list now grows by one
per release and nothing is removed on a schedule. Roughly ten values in five years, and a dropdown
of ten is not worth engineering around.

## Clone data preservers

**D-11 then D-27.** D-11 required a clone data preserver on every table and three stories carried
it as an acceptance criterion. It is not achievable as written: `sys_data_preserver` **does not
exist** on this instance. Definitions were written in Fluent, built into valid scoped XML, deployed
without error, and **created nothing**.

**The requirement stood and the mechanism changed:** preservers become a manual step per target,
tracked in the migration log. The useful part is the shape of the failure. A successful build and a
successful install reported nothing wrong, and the only evidence was that the table had no row for
it.

## Choice labels

**D-33 then D-35.** The Table API would not resolve this app's choice labels, so D-33 mapped stored
values to labels at runtime through `sys_choice`, best effort, degrading to raw values when the
read was denied. Then D-35 generated the taxonomy from the Fluent source into Python instead.

**What settled it was a requirement, not elegance:** `list_taxonomy` has to work in **fixture
mode**, which has no instance to ask. That alone decided it. The permission problem disappeared as
a side effect, and answers now say "Discovery / Design" rather than "design" in both modes with no
extra call per search.

---

# Part 4: The closing numbers

Same 33-note corpus, both layers measured on 2026-11-12, after the owner corrected FN0001001.
Retrieval is identical to 2026-11-04 except one negative, N15, which now gets three notes back (D-87).
For the answer layer, every input that changed since August was regraded blind: Q21 and Q10 (D-86),
then Q10, Q20 and N15 again after the correction (D-87). The rest are byte-identical and keep their
verdicts. Sources:
[`baseline-2026-11-12-corpus33-run3.json`](../evals/results/baseline-2026-11-12-corpus33-run3.json) and
[`answers-2026-11-12-run2.json`](../evals/results/answers-2026-11-12-run2.json).

| | Retrieval | Answer layer |
|---|---|---|
| Exact match | 71.1% | not applicable |
| Recall / precision | 87.3% / 61.3% | not applicable |
| **Abstention** | **55%** | **95%** |

| Class | n | Retrieval exact | Answered | Cited expected |
|---|---|---|---|---|
| direct_lookup | 8 | 100% | 100% | 100% |
| facet | 6 | 100% | 100% | 100% |
| expertise | 4 | 75% | 75% | 75% |
| **synthesis** | 7 | **42.9%** | **100%** | **85.7%** |
| negative | 20 | 55% | 5% answered | n/a |

**Real notes only** (6 questions, excluding the 20 synthetic seed notes): exact 83.3%, recall 100%,
precision 100%. The corpus is 13 real notes and 20 seed, and the seed notes are labelled
`source = seed` so they can never be mistaken for a lesson someone actually paid for, nor silently
inflate a score (D-45).

**Read the retrieval number as a floor, not an estimate.** Defect story 2 is why.

---

## Where to go next

- [`DECISIONS.md`](../DECISIONS.md) for any entry cited here, in full
- [`docs/results.md`](results.md) for the eval design and what the numbers can and cannot see
- [`docs/limits.md`](limits.md) for what is not built, and what was never tested
- [`docs/worked-example.md`](worked-example.md) for one retro producing three notes, and a question
  answered eight months later with citations and a named person
