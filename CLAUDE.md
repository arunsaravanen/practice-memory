# Practice Memory

A queryable delivery knowledge system **designed for** a 50 person ServiceNow practice.
Knowledge is captured and governed in ServiceNow. It is consumed in Claude through a
purpose built MCP server. Owner: Arun Saravanen.

**Permanently single-user.** One author, one dev instance, a local MCP server. Wherever the docs
say "50 users" or "the practice", read it as design intent that was never exercised at scale. It
was current state until D-18 and is now final: **D-78 cancels the move to the practice instance.**
The project closes end of November 2026 as a documented artifact.

**Read `docs/worked-example.md` first.** It shows one retro producing three notes, and one
question answered eight months later with citations and a named person. It is the fastest way
to understand what this is.

---

## What this project is, and is not

This is a **personal engineering project**, built to be genuinely useful to Arun's team and to
serve as a portfolio artifact. There is no manager mandate and **no pilot**.

The phased delivery plan, the 5 hour day plan and `docs/charter.md` were **deleted**, not parked:
they described a pilot and an 18 week rollout that D-13 parked and D-21 replaced. Git history has
them if ever needed. Section 15 of `solution-design.md` (adoption metrics) is aspirational until
there is more than one user.

The live plan is `docs/phase1-stories.md`.

---

## Locked constraints

| Constraint | Detail |
|---|---|
| Store | ServiceNow scoped app on `example.service-now.com`, and it stays there. **The move to the practice instance is cancelled (D-78).** It is a private non-production instance that only Arun uses (D-18, D-83) and can suspend, so `data/corpus.json` is the durable copy of the corpus (PM-31) |
| Consume | Custom MCP server, local stdio. Upheld over the ServiceNow Action Fabric connector, which needs a Now Assist SKU per user (D-22). The remote org connector question is void with no second instance and one user |
| Data | Client names permitted, ACL restricted to the practice. The restriction now also covers the repo export and anything published (PM-31, PM-42) |
| Domain | Single ServiceNow delivery practice |
| Authority | Admin on `example`. A production path existed and is not being walked (D-23, superseded by D-78) |

---

## Design invariants: do not violate these without a DECISIONS.md entry

1. **The field note is the atomic unit.** One lesson per record. A record holding several
   lessons cannot answer a question about one of them.
2. **The retro session is optional context, never a required parent.** Lessons arrive from
   escalations and ad hoc moments too, not only meetings.
3. **The human writes three or four sentences. The AI fills the rest.** The contributor never
   sees a 24 field form. That form exists only as the curator's edit view.
4. **Abstention is a first class output.** "No record covers this" must be correct 100 percent
   of the time on the negative eval cases. A confident wrong answer kills adoption permanently.
5. **Every query is logged, answered or not.** Unanswered questions are the content backlog.
6. **Duplicates are linked and counted, never deleted.** Six teams hitting one wall is the most
   valuable fact the system holds.
7. **The retrieval core is plain functions. MCP is a thin wrapper.** The same functions must be
   callable by an export job or a ServiceNow script without change.

---

## Traps, all of which we already walked into once

- Building a form with three big text boxes labelled went well / did not go well / could improve.
  That is the PowerPoint with a ServiceNow skin.
- Adding a vector database. At 200 to 600 records, facets plus LLM synthesis wins and is
  debuggable. Embeddings are gated on eval evidence, not on how the architecture looks.
- Making the record producer mirror the full schema. It is one text box, a name picker, and a
  module dropdown.
- Treating `list_taxonomy` as optional. Without it the model invents filter values, gets zero
  results, and concludes the corpus is empty.
- Assuming Claude cannot write to ServiceNow. The read only constraint is on Microsoft systems,
  not on this instance. See D-15.

---

## Repo layout

```
CLAUDE.md              this file
DECISIONS.md           append only decision log, D-01 onward
docs/
  worked-example.md    start here
  solution-design.md   full design. Org rollout sections are parked
  architecture.md      the system in two minutes
  architecture.mmd     canonical diagram source. tools/render_diagram.sh renders it
  engineering-narrative.md  decisions, defects and reversals
  results.md           how the numbers were measured
  limits.md            what it does not do
  field-note-template.md
  phase1-stories.md    GENERATED from Linear. Do not edit by hand
  migration-log.md     closed build log
servicenow/            Fluent source for the scoped app. now-sdk build / deploy
  src/fluent/tables/   table definitions
practice_memory/       the MCP server. core.py imports no MCP (invariant 7)
data/corpus.json       the backup, redacted per D-79
evals/
  README.md              what an eval is and why there are two scores. Read this first
  golden_questions.json  45 question eval set, 20 of them negatives. Data, not prose (D-46)
  results/               baselines and grading packs. One file per run, never overwritten
tools/
  export_from_linear.py  regenerates phase1-stories.md from the Linear project
  run_eval.py            scores retrieval against golden_questions.json
  judge_answers.py       --emit a grading pack, --score the verdicts back (D-53)
  generate_taxonomy.py   regenerates practice_memory/taxonomy.py from the Fluent source
  export_corpus.py       writes data/corpus.json
  restore_corpus.py      writes it back, plan only without --apply
  set_scope.py           points the code at another instance's prefix
  build_public_copy.py   builds the redacted public copy (D-87). Private only: it
                         holds the unredacted strings and excludes itself
```

---

## Working rules

From `~/Documents/AI-Context/knowledge/engineering-judgment.md`:

- **One slice per commit.** Vertical slices, each leaving something that works.
- **The tool schema is the data model.** Judgment in the prompt, structure in the schema.
  Types, schema, and parser move together.
- **Verification loops terminate.** One repair round, then ship.
- **One home per item.** Any second copy is a pointer, not a duplicate.
- **Check DECISIONS.md before "improving" something odd.** It is probably load bearing.
- **Linear is the source of truth for the plan**, project **practice-memory**, team ARU.
  Edit stories in Linear, never in the repo. `docs/phase1-stories.md` is generated:
  run `python3 tools/export_from_linear.py` after changing the plan, and
  `--check` fails if it is stale. See D-21.

Secrets live in `.env`, gitignored. Never in a commit, never in chat.

---

## Status

**Code complete on 2026-11-04. Every owner item closed on 2026-11-12 (D-87).** M1 to M4 and M6 are
done, M5 closed with PM-18 cancelled, M7 and M8 are built. Target: end of November 2026.

### Owner items, all closed

1. D-81 deployed and FN0001006 linked to FN0001001 (D-85).
2. `pmem.mcp` password changed after its 2026-10-07 exposure (PM-34). The service account logs in.
3. FN0001042, the restore probe, deleted.
4. Whether the question log and retro session tables were emptied by hand: **the owner does not
   remember.** It stays unexplained, and is recorded as such (D-87).
5. Publishing: **public, as a fresh repo** keeping all 33 notes, with one contact's name and the
   instance name replaced (D-87). This repo becomes `practice-memory-private`.
6. Q21 graded blind (D-86).
7. FN0001001 corrected, re-run and regraded (D-87).

### What remains

Build the public copy, show it to the owner, and publish only on the owner's yes.

Five MCP tools are live against `example`: `list_taxonomy`, `search_field_notes`,
`get_field_note`, `find_expert`, `draft_field_note`, plus one MCP prompt, `capture_field_note`,
which carries the capture quality bar to clients with no Skill installed (PM-17). 221 tests, 2 of
them deselected by default because they write to the live instance (D-62).

**Corpus: 33 published field notes, 13 real (`source = ad_hoc`) and 20 seed.** All four types
across all 10 modules. Five of the real notes (FN0001035 to FN0001039) record what building this
system cost, each backed by a decision entry, which makes them the only notes a reader can verify
independently.

### Closing numbers, 33 notes (D-84)

| | Retrieval, 2026-11-12 | Answer layer, 2026-11-12 |
|---|---|---|
| Result file | `evals/results/baseline-2026-11-12-corpus33-run3.json` | `evals/results/answers-2026-11-12-run2.json` |
| Exact match | 71% | not applicable |
| Recall / precision | 87% / 61% | not applicable |
| **Abstention** | **55%** | **95%** |

| Class | Retrieval exact | Answered | Cited expected evidence |
|---|---|---|---|
| direct_lookup | 100% | 100% | 100% |
| facet | 100% | 100% | 100% |
| expertise | 75% | 75% | 75% |
| **synthesis** | **43%** | **100%** | **86%** |

**Read the retrieval number as a floor on system quality, not an estimate of it.** Synthesis scores
43 percent at retrieval and the answer layer answers all seven questions, citing the expected
evidence on six. The retrieval metric demands an exact set match; a synthesis answer needs *enough*
evidence, not all of it. The same gap explains 55 percent abstention at retrieval against 95 at the
answer layer.

This project has now been caught by that twice, D-51 and D-76. **Before optimising retrieval, check
what the answer layer already recovers.**

### Two rules M6 established

**`now-sdk build` and `install` report that XML was generated and shipped, and nothing else.**
Verify against `sys_dictionary`, `sys_ui_list`, `sys_documentation` or the generated XML, and check
for a personalisation before judging any layout change. Seven defects were found this way: D-55,
D-60, D-61, D-62, D-63, D-64, D-65.

**A rule implemented in one of two paths is a rule that does not hold.** D-70 found fixture and live
search were separate code paths and the tests only ran the one production does not take. D-74 found
D-48's facet rule lived in `_rank` while `_encoded_query` never learned it. Both produced fixes that
half-landed and looked complete.

### A pattern worth keeping

Notes made in Build and paid for in UAT: things that only fail when viewed together. That is what
D-07's two phase fields exist to surface, and FN0001035 is the cleanest example, a dictionary
default that worked over REST and failed on the form.
