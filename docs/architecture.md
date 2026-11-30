# Practice Memory: architecture

**How to read this.** The first section is the whiteboard version: what you need to redraw this
from memory. Everything after it is reference, organised so you can jump to the layer you are
being asked about. The diagram source is [`architecture.mmd`](architecture.mmd), which is
canonical; the SVG is rendered from it by [`tools/render_diagram.sh`](../tools/render_diagram.sh).

---

## The two-minute version

![Practice Memory architecture](architecture.svg)

Four tables in a ServiceNow scoped app hold the knowledge, one lesson per record. A local MCP
server exposes five tools over stdio, and all five are a few lines that call into
`practice_memory.core`, which contains the retrieval logic and imports nothing from MCP. Claude is
the only client and it does two jobs: it interviews a person and writes a Draft note, and it
answers questions from published notes with citations and a name. A human publishes. Nothing is
automated across that gate.

**The request path, question to cited answer:**

1. The model calls `list_taxonomy` first, because without it the model invents filter values,
   filters on one, gets nothing, and concludes the corpus is empty.
2. It calls `search_field_notes` with a question and up to seven facets.
3. `core` builds a ServiceNow encoded query: `state=published` first, the facets next, and a
   word-level `LIKE` clause **only if no facet was supplied**.
4. The Table API returns every matching row, not a page of them, up to a ceiling of 1000.
5. `core` ranks in Python. Two separate decisions: does the corpus hold this subject at all, and
   then which notes answer it.
6. Compact records come back, with choice labels already resolved locally.
7. The model answers under instructions that require citing note numbers and naming a person, and
   require declining when nothing covers the question.
8. The query is logged server side, answered or not.

**The one thing people get wrong when they hear "RAG":** there is no vector index and no
embeddings. Retrieval is facets plus IDF-weighted lexical matching. See
[the retrieval path](#the-retrieval-path) for why, and
[`engineering-narrative.md`](engineering-narrative.md) decisions 8 to 10 for the evidence.

---

## The store: four tables

Scoped app **`x_snc_pmem`** on `example.service-now.com`. The prefix is `x_snc_pmem` and not
`x_pm` because the instance sets `glide.appcreator.company.code = snc` and a scoped app must start
with the vendor prefix, so `x_pm` was never available (D-26). A prefix is embedded in every table
name and is permanent in practice.

| Table | Holds | Why it is shaped this way |
|---|---|---|
| `x_snc_pmem_field_note` | One lesson. 25 columns. | The atomic unit. See below |
| `x_snc_pmem_retro_session` | Optional meeting context | Never a required parent (invariant 2). `retro_session` on the note is `mandatory=false`, proven by saving a note with it empty |
| `x_snc_pmem_taxonomy_module` | The 10 owned modules | A **table**, not a choice list, so its rows are **data**. Update sets carry configuration, not data, so the rows ship as Fluent `Record()` calls instead (D-31) |
| `x_snc_pmem_question_log` | Every query, answered or not | Invariant 5. Unanswered questions are the content backlog |

### Why the field note is the atomic unit

One lesson per record, and the retro session is a container rather than a parent (D-01).

**A record holding six lessons cannot answer a question about lesson four.** Five sixths of it is
noise to the searcher, and the facets become meaningless because a six-lesson note belongs to six
categories at once.

**Rejected: `kb_knowledge`,** the platform's own knowledge base. Knowledge templates push structure
into HTML inside the article body rather than into typed columns, so facets would live inside prose
and retrieval would collapse to text parsing (D-02).

**Also rejected: requiring the retro session.** Lessons arrive from escalations and ordinary
Tuesdays, not only from meetings. Making the meeting mandatory loses most of them.

Two columns are worth knowing about because they are unusual. `origin_phase` and `detected_phase`
are separate, so the gap between where a mistake was made and where it was paid for is queryable
(D-07). That gap is the shape of most expensive delivery problems.

---

## The server: five tools and one prompt

Registered in `.mcp.json`, run with `python -m practice_memory.server`. Local stdio.

| Tool | Does | Note |
|---|---|---|
| `list_taxonomy` | Returns every valid facet value | **Call it first.** Treating it as optional is a listed trap: the model invents values, gets zero results, and reports an empty corpus |
| `search_field_notes` | Query plus 7 facets, returns compact records | `module`, `lifecycle_phase`, `failure_category`, `integration_type`, `release_family`, `type`, `client`. Facets accept a label or a stored value, because `list_taxonomy` hands the model labels (D-36) |
| `get_field_note` | One note, full fields, by number | Number must be shaped like one, validated |
| `find_expert` | Ranks people for a topic | Ranks on `ask_me_about` only, and **corroborates before naming anyone** |
| `draft_field_note` | Creates one note, `state=Draft` | Create-only. Reads the record back before returning a receipt |

**One MCP prompt, `capture_field_note`.** It carries the capture quality bar to clients that
support prompts. The same bar also lives in `draft_field_note`'s tool description, as one shared
string so the two cannot drift, which is what makes the quality bar travel with the connector
rather than depending on a Skill being distributed (PM-17, D-24).

**Why `find_expert` corroborates.** It originally ranked whoever was named in whatever
`search_field_notes` returned, with no relevance test of its own, so its promise to "return an
empty list when nobody covers the topic" was structurally false. `find_expert("LIP integration")`
named three people who had never touched one. A wrong note is dismissed in five seconds; a wrong
name costs a colleague's time and their trust in the routing (D-67, D-70).

---

## Where the logic lives, and why

`practice_memory/core.py` holds all retrieval. Its imports are `datetime`, `json`, `logging`,
`math`, `re`, and its own package modules. **Nothing from MCP.**

That is invariant 7, and it has paid off in a way nobody predicted. The reason given at the time
was that the delivery channel to 50 users was undecided and tying the logic to one transport would
make that choice irreversible (D-04). What actually happened is that three other callers appeared,
and none of them speaks MCP:

- `tools/run_eval.py`, the retrieval eval
- `tools/judge_answers.py`, the answer-layer judge
- the live tests, which drive `core` against the real instance directly

```
server.py       thin wrapper: it adapts, it never decides
   |
   v
core.py  <----  run_eval.py, judge_answers.py, tests
   |
   v
servicenow.py   Table API client
```

**The cost, and it showed up as a real defect.** A clean core is not automatically a *single* path.
`search_field_notes` grew two implementations, a fixture branch and a live branch, and the tests
only exercised the fixture one, which never called the ranking function at all. Every retrieval
test written that week asserted against a path production does not take (D-70). The standing rule
in `CLAUDE.md` came from this: **a rule implemented in one of two paths is a rule that does not
hold.**

---

## The retrieval path

Facets plus IDF-weighted lexical matching, ranked in Python. No vector index.

**Two decisions, not one.** Conflating them caused every abstention bug in the project.

1. **Coverage** (`_COVERAGE = 0.40`). How much of the question's weight is carried by words that
   appear *anywhere* in the published corpus. An absent word carries the **highest** IDF weight,
   because a word in no note is the most discriminating term a question can contain. "LIP
   integration" reaches 41 percent because `lip` is absent, and the answer is that the corpus does
   not hold the subject.
2. **Relevance** (`_SHARE = 0.55`), judged only over the reachable part. A question is asked in the
   reader's vocabulary and always contains words the author never wrote: "boundaries", "pitfalls",
   "root cause". Scoring notes against weight they cannot possibly earn took direct lookup from 100
   percent to 62 when the floor was first applied to the raw total.

Both constants were chosen by sweeping against the golden set, and **the sweep table is in
`core.py` beside them** so the number that ships is the number that was measured.

**A facet suppresses the text clause entirely.** A facet has already asserted the topic, so
narrowing again by wording double-narrows. This was implemented in the ranking function alone while
the query builder kept narrowing at the instance, and a floor cannot drop for a note that was never
fetched: `type=roadmap_signal` returned its 3 notes on the facet alone and **0** once the text
clause was appended (D-74).

**Why no vector index**, which is the first thing anyone asks:

- **Corpus size.** 200 to 600 records at steady state. Metadata filtering plus model synthesis
  beats vector search at that size (D-05).
- **Debuggability.** The query is inspectable text. D-74 was found by reading the encoded query the
  server sent. The embedding equivalent is a cosine score you cannot argue with.
- **Abstention has no vector equivalent.** An approximate-nearest-neighbour index always returns k
  neighbours. The coverage floor above is what lets the system say "we do not hold this".

**What would reverse it:** eval evidence of recall failures that facets cannot fix. Examined
honestly in D-50 and declined, because the failures at that point were explainable by a small
corpus and missing stemming.

**Known limit, deliberately unfixed:** `LIKE` has no stemming. Plural folding is conservative, a
trailing `s` over three characters and `es` only after a sibilant, because a first attempt at
general `es` stripping produced `dates -> dat` and `notes -> not` (D-74). "migration" still does
not match "migrate" (D-40).

**Candidate fetching is corpus-scale.** Every matching row, ceiling 1000, and hitting the ceiling
logs a warning. The old cap of 40 rows ordered by recurrence count was invisible at 33 notes and
would have degraded retrieval silently as the corpus grew, because the matchable-word calculation
was computed over whatever page happened to arrive (D-72).

---

## The capture path, and the curator gate

```
person -> Claude (capture_field_note prompt) -> draft_field_note -> state=Draft
                                                                        |
                                                    human reads and publishes
                                                                        |
                                                                        v
                                                          served by search_field_notes
```

**Capture happens in Claude, not in a ServiceNow form.** A form cannot do the AI half, and doing
the inference in-platform needs Now Assist, which was rejected on per-seat licensing (D-22, D-24).
The Record Producer survives as a fallback for people who prefer to categorise by hand.

**A receipt, not a promise.** `draft_field_note` returns the record number and URL. It also
re-fetches the record and refuses to return a receipt if it came back empty, because a missing
field-level ACL drops columns silently while the insert still returns 201. "Saved as FN0001002" for
a blank record is worse than an error, because a cheerful receipt stops anyone looking (D-39,
D-42).

**Only `state=published` is served.** `state=published` is emitted first in every encoded query, so
drafts never reach a reader.

**The honest part, and volunteer it.** The publish gate is **a line of Python, not a permission.**
The field-level create ACL is `field: '*'` for `reader` and there is no ACL on `state`, so any
value can be set at insert. `draft_field_note` writes Draft because `core.py` says so, not because
the instance refuses anything else (D-57). The ACLs do prevent the service account **editing** an
existing note, which is a different and genuinely structural guarantee.

---

## The ServiceNow specifics

The parts an interviewer will probe.

**Source control: Fluent, via `now-sdk`.** Tables, columns, ACLs, roles, forms, lists, the data
policy and the taxonomy rows are all declared in TypeScript under `servicenow/src/fluent/` and
deployed from source. Nothing was clicked. Form layout is configuration that travels with the app,
so declaring it means no manual step on any future instance, and it is visible to code review
(D-55).

**The rule that cost seven defects to learn:** `now-sdk build` and `install` report that XML was
generated and shipped, and nothing else. Verify against `sys_dictionary`, `sys_ui_list`,
`sys_documentation`, or the generated XML itself. D-55 through D-65 were all found this way. The
sharpest case: clone data preservers were written in Fluent, built into valid scoped XML, deployed
without error, and **created nothing**, because `sys_data_preserver` does not exist on this
instance (D-27).

**Runtime access: the Table API with basic auth.** The instance enforces a basic-auth gate, so any
Table API call returns 401 unless the caller holds `snc_basic_auth_api_access`. That role went to
the service account and **never to `admin`**, because granting it to admin would hand full
administrative rights to anything holding that password and defeat a control the instance owner
enabled deliberately (D-28).

**Deployment working is not evidence that the runtime path works.** `now-sdk` authenticates through
its own stored-credential flow rather than a plain basic header, which is why deploys succeeded
while every REST read returned 401.

**Three roles, 22 ACLs.** `x_snc_pmem.reader`, `.contributor`, `.curator`.

| Operation | Role | Why |
|---|---|---|
| Read published notes | reader | The MCP service account, `pmem.mcp` |
| **Create** a field note | reader | So `draft_field_note` works |
| **Write** an existing note | contributor | **Split from create deliberately.** Granting contributor would have satisfied "can create" and quietly also allowed rewriting any published note (D-41) |
| Delete | curator | Verified: PATCH 403, DELETE 403 |
| Insert into `question_log` | reader | Logging is a server-side side effect of reading. A read-only account that cannot write its own telemetry cannot satisfy invariant 5 (D-30) |
| Delete from `question_log` | nobody | The server can write a log entry and never erase one |

**Field-level ACLs are mandatory, not optional.** ServiceNow checks write access **per column**,
and a column with no field-level ACL is dropped **silently** while the insert returns 201. Every
writable table carries a `field: '*'` ACL alongside its table-level one, wildcard rather than named
columns so a new column cannot start life silently unwritable (D-39).

**Data Policy, not UI Policy**, and our own corpus decided it. When `failure_category = integration`,
`integration_type` is mandatory. A UI Policy fires on the form; `draft_field_note` writes through
the Table API, so a UI Policy would be invisible to the path that creates nearly every note:
correct in every manual test, absent in production. `useAsUiPolicyOnClient` defaults true, so the
form gets the same rule from one artefact. Verified both ways: a REST create returns
`403 Data Policy Exception`, and on the form `getMissingFields()` returned exactly
`["integration_type"]` with Submit refused (D-61, D-77).

**A 403 has two different causes**, an ACL refusal and a Data Policy rejection, and the instance
distinguishes them. The error handler surfaces ServiceNow's own `error.message` rather than
paraphrasing, because a hardcoded "check your ACLs" message sent a reader hunting through ACLs for
a mandatory-field problem (D-61).

**Taxonomy has one source feeding two consumers.** The Fluent definitions produce both the instance
configuration and `practice_memory/taxonomy.py`, generated by `tools/generate_taxonomy.py` with a
`--check` mode that fails when stale. That is why choice labels resolve to "Discovery / Design"
rather than "design" with no runtime call and no permission: `list_taxonomy` has to work in fixture
mode, which has no instance to ask (D-35).

---

## The invariants, and what actually enforces each

Stated at the top of `CLAUDE.md` as rules not to break without a decision entry. Here is what
stands behind each one, honestly graded.

| # | Invariant | Enforced by | Strength |
|---|---|---|---|
| 1 | The field note is the atomic unit | Schema shape, plus the quality bar instructing "one lesson per record, or none of them can be found" | **Convention.** Nothing structurally stops a multi-lesson note |
| 2 | The retro session is optional, never a required parent | `retro_session` is `mandatory=false` on the table, proven by saving a note with it empty | **Structural** |
| 3 | The human writes three or four sentences, the AI fills the rest | `QUALITY_BAR`, shared between the tool description and the MCP prompt | **Convention** |
| 4 | Abstention is a first-class output | The `_COVERAGE` floor in `core.py`, plus `mcp.instructions`, plus a test asserting those instructions still contain the abstention and citation clauses | **Code and prompt.** Measured: 95% at the answer layer |
| 5 | Every query is logged, answered or not | `_log_question` runs server side rather than being a tool the model could forget, and the reader role has INSERT on the log and no DELETE anywhere | **Structural** |
| 6 | Duplicates are linked and counted, never deleted | `duplicate_of` and a business rule that derives `recurrence_count` from the links (D-81). Nothing filters duplicates out of search | **Structural once deployed.** See `CLAUDE.md` for its status |
| 7 | The retrieval core is plain functions, MCP is a thin wrapper | A test fails if importing `core` pulls in `mcp` | **Structural** |

Two rows have a history worth knowing. Invariant 6 went unenforced for most of the project with no
entry accepting that, and invariant 7 lived only in a docstring until PM-34 added its test. See
[`limits.md`](limits.md).

---

## What is not here

Deliberately out of scope for this page:

- The eval design, what the two layers can and cannot see, and the closing numbers.
  See [`docs/results.md`](results.md).
- What was never built or tested, and what that means.
  See [`docs/limits.md`](limits.md).
- The decisions behind any of this, in full. See [`DECISIONS.md`](../DECISIONS.md), or
  [`engineering-narrative.md`](engineering-narrative.md) for the distilled version.

Two things in the diagram are drawn dashed because they are **built but barely exercised**: the
Record Producer form path, which no automated test has ever taken and which was driven by hand
exactly once, and the retro session table, which held one test record and reads empty today. The form path is drawn bypassing `core` entirely, which is not a stylistic choice: it is
the reason a fully populated, correctly numbered corpus was zero evidence about the form, and why
D-63 hid for the whole project.

**One thing is deliberately not in the diagram:** the loop where unanswered questions in
`question_log` become the content backlog that drives the next capture. It is real and it is what
makes this a system rather than a pipeline, but drawing it as an edge creates a cycle, and the
cycle made the layout engine invert the entire diagram so the flow read backwards. The `.mmd`
carries a warning about this, because the next person to add an edge will hit it.
