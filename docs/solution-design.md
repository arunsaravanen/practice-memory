# Practice Memory: Solution Design Document

*An AI-queryable delivery knowledge system **designed for** a 50-person ServiceNow practice.
Capture is AI-assisted, storage is governed in ServiceNow, consumption is through Claude over MCP.*

> **Closed design, read as history (2026-11-04).** D-78 cancelled the move to the practice instance, so
> the rollout and migration sections describe a future that isn't happening, and ADR-004's phase-3
> embeddings option was never taken up. What was actually built is in `architecture.md`.

> **Single-user build, real target.** One author building on `example` with a local MCP
> server. The 50 people are not hypothetical: they have logins on the practice instance and
> Claude Enterprise already. Where this document says "50 users", read it as the target the
> app migrates to, not as today's deployment. See D-18, D-23.

**Owner:** Arun Saravanen · **Status:** closed, see the note above · **Working name:** Practice Memory · **Record type:** Field Note

**Decisions locked:**
Store = ServiceNow custom scoped app. Built on `example` (single-owner); **the practice instance**
(practice dev, UAT, prod) is the target, captured in `migration-log.md` (D-18, D-20, D-23) · Consume = **custom MCP server**, upheld over the ServiceNow
Action Fabric connector on licensing grounds (D-22) · Data = client names permitted,
ACL-restricted · Authority = admin on `example` and practice dev; **a real prod path exists** via
peers who own practice prod (D-23) · Domain =
single ServiceNow delivery practice

> ## STATUS: partially parked. Read this first.
>
> This document was written when the project was scoped as an organisational rollout.
> It has since been rescoped as a **personal engineering project**: no deadline, no manager
> mandate, **no pilot**. See D-13 in `DECISIONS.md`.
>
> **Still current:** sections 2, 3, 4 (architecture), 5 (ADRs), 6 (data model), 7 (taxonomy),
> 9 (consume design), 11 (eval strategy), 12 (NFRs), 13 (RAID), 14 (cold start), 16 (portfolio).
>
> **Later corrections folded in:** D-18 (single-owner dev instance, a shared instance later),
> D-19 (retention is inactivity-based), D-20 (config and data migrate separately), D-21 (Linear
> owns the plan; `phase1-stories.md` is generated), D-22 (Action Fabric evaluated and rejected),
> D-23 (target is the practice instance, dev/UAT/prod; a real prod path exists).
> Section 8's capture design assumes many contributors; there is currently one.
>
> **Deleted, not parked:** the phased delivery plan (a pilot and an 18 week rollout that D-13
> parked and D-21 replaced with Linear), the 5 hour day plan, and `charter.md`, a one pager for
> practice leadership who were never asked. All recoverable from git history.
>
> **Aspirational, not current:** section 15 (adoption metrics) needs more than one user to mean
> anything.
>
> **Superseded by later decisions:** section 8's capture design predates D-08 and D-09. The
> contributor writes three sentences and the AI fills the rest. See `field-note-template.md`.
> Section 9's read-only framing is superseded by D-15: write tools are permitted.
>
> **The live plan is the practice-memory project in Linear.** `phase1-stories.md` is generated
> from it and must not be hand-edited (D-21).

---

## 1. Scope reality-check (read this first)

The originating idea was "collect lessons learned from all projects and use AI to poll them." That framing points at the wrong half of the problem, and building it as stated produces the standard failure: a thin corpus of diplomatic prose that returns useless answers, which nobody queries twice.

Three corrections are baked into this design.

| Original framing | This design | Why |
|---|---|---|
| AI on the retrieval side | **AI on the capture side first** | Retrieval quality is capped by corpus quality. The scarce resource is a well-written entry, not a search algorithm. |
| Harvest at project close | **Harvest at sprint retro prep** | Project-close writeups are compliance theater. The internal prep for the client retro is where the honest material already exists. |
| Build a RAG system | **Build a structured, faceted store** | 200 to 600 entries at steady state. Metadata filtering plus LLM synthesis beats vector search at this size and is debuggable. Embeddings are a phase-3 option, gated on eval evidence. |

**The single design element that makes this compound: the question log.** Every question asked through the MCP server is recorded, along with whether the corpus could answer it. Unanswered questions become the prioritized content backlog. That closes the loop between consume and capture, so the corpus grows toward actual demand instead of growing randomly and then stalling.

---

## 2. What the system is

A ServiceNow-resident, structured store of delivery knowledge, queried in natural language from Claude, that always answers with three things: **an answer, the source records it came from, and a named person to go ask.**

The expertise routing is not a nice-to-have. In a 50-person practice, "Priya solved this on the HRSD data migration, here is the record" is more valuable than any generated paragraph. The document is the index; the human is the payload.

**A representative query, end to end:**

> "We are three sprints into a CSM build and the client just told us their case data has 400k historical records in a legacy system with no clean unique key. How have teams handled this?"

The system filters on module=CSM, phase=Data Migration, failure_category=Data, returns 4 field notes, synthesizes the two viable approaches with the tradeoff that killed the third, cites FN0001042 and FN0001157, and names the two people who ran those migrations. If nothing in the corpus covers it, it says so plainly and logs the gap.

---

## 3. Locked constraints and what each one forces

| Constraint | Design consequence |
|---|---|
| **Consumption via MCP** | A custom MCP server is a first-class component with its own repo, versioning, and test suite. Not a script. This is also the highest-value portfolio artifact in the project. |
| **Client names permitted, team-restricted** | No sanitization pipeline blocking v1. But ACLs, a classification field, and a read-audit become mandatory, and the non-prod data question goes to security in week 1. |
| **Admin on the build instance, and a real prod path** | Build as a scoped app tracked in source control from commit one. The app moves to the practice instance (dev, UAT, prod), so portability is a hard requirement, not insurance. See D-20, D-23. |
| **Single ServiceNow practice** | The taxonomy can be deeply platform-specific instead of generically useful. This is a large quality advantage. Take it. |

---

## 4. Architecture

> **The diagram lives in `architecture.mmd`, which is canonical.** An ASCII copy used to sit here
> and had already drifted: it showed the Record Producer as the primary write path (corrected by
> D-24) and a shared instance that is now named (D-23). One home per item, so it was removed
> rather than re-synced.

**Capture starts with a person, not a pipeline.** Nothing reads automatically from Teams,
SharePoint or Outlook. Those are read-only Microsoft systems (D-15) and no story ingests from
them. The architecture begins when someone decides to write a lesson down, whether that moment is
a retro, an escalation, or an ordinary Tuesday. Section 8's sources are where lessons *come from*
as a human activity; they are not system inputs.

**The shape, in words.** Claude is one client doing two jobs. On the **write** side the capture
Skill interviews the contributor, drafts a structured note and calls `draft_field_note`, which
creates the record in state Draft. On the **read** side Claude calls `search_field_notes`,
`get_field_note` and `find_expert`, and calls `list_taxonomy` first so it filters with real facet
values instead of guessing. Both directions go through the **same MCP server**, which is why the
retrieval core is plain functions and MCP is a thin wrapper (invariant 7).

ServiceNow is the system of record. Only Published notes are served. Every search writes a row to
`x_snc_pmem_question_log` server-side, and the unanswered ones become the content backlog that drives
the next harvest. The eval harness talks to the same tools headlessly, so scoring never depends
on a chat client.

**Four independent surfaces, deliberately.** Capture works without the MCP server. Browsing works without Claude. The eval harness runs headless. Nothing in the chain is a single point of total failure, which matters because the MCP connector approval for 50 users is the riskiest dependency in the project.

---

## 5. Architecture decision records

### ADR-001: Custom scoped table, not `kb_knowledge`

| Option | Pros | Cons |
|---|---|---|
| **Custom table (chosen)** | Exact schema, strong typing, real references to projects/stories/users, clean facet filtering, purpose-built API surface for MCP | Build your own lifecycle, versioning, and browse UI |
| `kb_knowledge` | Free versioning, approval workflow, ratings, view counts, native search UI | Content is one HTML blob. Metadata limited to category/topic. Retrieval collapses to text extraction and you lose every facet. |

**Decision: custom scoped table.** The structured fields *are* the product. A knowledge article body forces the MCP server to parse prose back into structure, which is exactly the information loss this design exists to prevent.

**Consequence:** if a subset ever needs to go wider than the practice, publish those to `kb_knowledge` as a derived, sanitized view. One-directional, custom table stays the source of truth.

### ADR-002: Custom MCP server, not a platform-native AI feature

Now Assist and native AI Search are not assumed available and are not depended on. A purpose-built MCP server over the Table API gives exact control over tool shape, result compaction, and logging, works regardless of AI licensing, and is portable if the store ever moves.

**Decision: custom MCP server.** Language: Python or TypeScript, chosen on which one you want the reps in. Recommendation is **Python**, because your rebuild track needs Python volume more than it needs another TypeScript project.

### ADR-003: Transport-agnostic MCP server from day one

| Phase | Transport | Who it serves | Approval needed |
|---|---|---|---|
| Now | Local stdio | You only | None |
| Next | Local stdio on the practice instances | Anyone who can run it locally | Minimal |
| Target | Remote HTTP + OAuth, registered as an org connector | All 50 | Claude Enterprise admin (PM-19) |

**Decision: write the tool layer independent of transport so the move to hosted is configuration, not a rewrite.** Business logic in a core module, thin transport adapters on top.

**Named risk:** a cloud-hosted MCP server may not be able to reach a corporate non-prod instance behind network controls. Mitigation is internal hosting. Local stdio is the fallback for the single-author build, but it is **not** a 50-user fallback: that would mean 50 installs and 50 credential sets. See R3. Confirm reachability before writing the remote adapter.

### ADR-004: Faceted structured retrieval, embeddings deferred

At 200 to 600 records, semantic search solves a problem you do not have while adding an index to keep in sync, a failure mode that is hard to debug, and a component that looks impressive and earns nothing.

**Decision: MCP exposes faceted query (module, phase, failure category, client, release family, tags) plus full-text over the structured fields, returns compact top-N records, and Claude synthesizes.** Add embeddings only if the eval set shows recall failures that facets cannot fix. Document the decision either way, because "I did not build a vector database, and here is the eval data that says I was right" is a stronger interview answer than having built one.

### ADR-005: Design against instance clone as a first-class requirement

A non-prod instance refreshed from production destroys this app's data. This is the most likely way the project dies quietly.

**Decision, three layers:**
1. Scoped app tracked in source control (Fluent / now-sdk) so structure is rebuildable from git
2. Clone data preservers registered for all `x_snc_pmem_*` tables so records survive a refresh
3. Scheduled weekly export of published field notes to a controlled location as the last-resort backup

### ADR-006: Classification on every record, even though client names are permitted

Permission today is not permission forever, and a practice-wide read grant on a non-prod instance is a weaker control than most people assume.

**Decision: mandatory `classification` field with three values (Internal-Practice, Sanitized-Shareable, Restricted), ACL enforced per value, and a read audit on Restricted.** Cost is one required field. Benefit is that when security asks, the answer is a design, not a promise.

### ADR-007: Expertise routing is a first-class output, not a byline

**Decision: `ask_me_about` is a required list field, separate from `author`.** The author wrote it up. The `ask_me_about` people will actually take the call. Those are different people often enough to justify two fields, and the MCP server exposes `find_expert` as its own tool so routing works even when no single note answers the question.

---

### ADR-008: The field note stands alone, the retro session is optional context

Lessons arrive continuously and from several directions: sprint retros, escalations, backfill
interviews, and mid-sprint moments when something breaks. Making a meeting the required parent
would silently exclude every lesson that did not come from one.

**Decision: `x_snc_pmem_field_note` is the primary object and is valid with no parent.
`x_snc_pmem_retro_session` is an optional container that carries project context when the note came
from a meeting, so a contributor writing three notes from one retro does not retype the project
background three times.** A `source` field records where the note came from regardless.

**Consequence:** the MCP server queries field notes only. It never searches sessions.

### ADR-009: Duplicates are the highest-value signal, not a cleanup chore

At 400 notes across eight months, six teams will independently write the same lesson. The
instinct is to merge and delete. That destroys the most valuable fact in the system.

**Decision: link duplicates to a canonical note and keep a count rather than deleting them.**
"Nine teams lost time to the same HR scope boundary between March and October" is a
finding that justifies a platform fix or a process change, and no individual retro can produce
that sentence. It is the strongest artifact this system generates for leadership.

---

## 6. Data model

### `x_snc_pmem_retro_session` (optional container)

One record per retro. Mirrors the Now Create Lessons Learned Meeting Template. Holds context,
never queried directly by Claude.

| Field | Type | Notes |
|---|---|---|
| `number` | Auto | RS0001000 series |
| `project`, `client`, `sprint`, `meeting_date` | Mixed | Deck slide 1 |
| `facilitator`, `attendees` | Reference / List sys_user | |
| `scope`, `timeline`, `budget`, `resources`, `business_value` | String | Deck slide 10, same field names as the template so it reads as an extension of Now Create rather than a competing system |
| `deck_link` | URL | The completed PowerPoint, when one exists |

### `x_snc_pmem_field_note` (primary)

| Field | Type | Notes |
|---|---|---|
| `number` | Auto | FN0001000 series |
| `title` | String(160) | Symptom-shaped or question-shaped, never noun-phrase-shaped. "CSM case migration fails when legacy records have no unique key" not "Data migration lessons" |
| `type` | Choice | Decision · Problem-Solution · Risk · Play · Anti-Pattern · **Roadmap Signal** (routes upward to ServiceNow rather than sideways to peers; from deck slide 12) |
| `state` | Choice | Draft · In Review · Published · Needs Update · Retired |
| `classification` | Choice | Internal-Practice · Sanitized-Shareable · Restricted |
| `source` | Choice | Retro · Escalation · Interview backfill · Ad-hoc · Deck backfill |
| `retro_session` | Reference | **Optional.** Set only when the note came from a meeting. Context is inherited, not retyped |
| `context` | String(1000) | Situation: client size, industry, team shape, what was being built |
| `symptom` | String(1000) | **What actually happened, phrased the way someone would search for it.** The single highest-leverage field for retrieval. |
| `constraint` | String(1000) | What made the obvious fix impossible. This is what separates a real note from a platitude. |
| `attempted` | String(2000) | What was tried, including what failed and why |
| `resolution` | String(2000) | What actually worked |
| `do_differently` | String(1000) | Forward-looking guidance |
| `impact` | Choice + Integer | Severity band, plus estimated hours lost |
| `evidence` | URL list / related list | Links to stories, incidents, problems, design docs |
| `module` | List (ref taxonomy) | Multi-value |
| `lifecycle_phase` | Choice | Single value |
| `failure_category` | Choice | Single value |
| `discipline` | Choice | Architecture · Development · BA · PM · Test · Platform Admin |
| `integration_type` | Choice | Nullable, set when relevant |
| `release_family` | Choice list | Platform releases the note is valid for |
| `client` | String | Permitted per data policy |
| `industry` | Choice | |
| `project` | Reference / String | |
| `author` | Reference sys_user | |
| `contributors` | List sys_user | |
| `ask_me_about` | List sys_user | **Required.** At least one. |
| `version` / `superseded_by` | Integer / Reference | |
| `review_due` | Date | Default +12 months or on release-family change |
| `last_verified` | Date | |
| `times_retrieved` | Integer | Written by the MCP server |
| `times_marked_useful` | Integer | |
| `duplicate_of` | Reference | Points at the canonical note. Never delete the duplicate |
| `recurrence_count` | Integer | Teams that independently hit this. The recurrence report reads this |

### `x_snc_pmem_question_log`

| Field | Purpose |
|---|---|
| `question_text` | Verbatim query |
| `facets_used` | What the MCP server filtered on |
| `results_returned` | Count |
| `answered` | Boolean, set by the calling model's own assessment |
| `gap_category` | Curator-assigned when unanswered |
| `converted_to_note` | Reference, closes the loop |
| `asked_by`, `asked_at` | |

This table is the content backlog and the adoption metric in one place. Build it in phase 1, not later.

### `x_snc_pmem_taxonomy_module`

A real table rather than a choice list, because modules carry attributes (release sensitivity, owning capability lead) and you will want to report on coverage per module.

---

## 7. Taxonomy

Single-practice scope means these can be specific. Specificity is the whole advantage.

**Module:** HRSD · Employee Center · Employee Center Pro · Workplace Service Delivery · Legal Service Delivery · Contract Management Pro · FSO & S2P · Platform Core · App Engine / Custom · Integration Hub

Scoped to what the Employee Workflows team owns (D-43). ITSM, CSM, ITOM, ITAM, CMDB, SecOps, GRC/IRM and SPM/PPM were removed: a facet nobody on the team works in always returns nothing, which teaches the model the corpus is empty. Platform Core, App Engine / Custom and Integration Hub stay because they are capabilities rather than products and this team uses all three.

**Lifecycle phase:** Pre-sales / Scoping · Discovery / Design · Build / Config · Data Migration · Integration · Test / UAT · Deployment / Go-live · Hypercare · Upgrade · Optimization

**Failure category:** Requirements / Scope · Architecture / Design · Data · Integration · Performance · Security / ACL · Platform Limitation · Upgrade Impact · Process / Governance · Stakeholder / Change Management · Estimation · Test Coverage

**Integration type:** REST · SOAP · MID Server · IntegrationHub spoke · LDAP / SSO · Event / webhook · File / SFTP

**Release family:** tracked because platform guidance goes stale by release, and a note that was true two releases ago is worse than no note.

**Taxonomy governance:** frozen for phase 1. Additions require a curator decision and a backfill pass. Taxonomy churn is the fastest way to make a small corpus unqueryable.

---

## 8. Capture design and operating model

### Trigger

**Internal pre-brief, 10 minutes, immediately before each client sprint retro.** Not a new meeting. A formalized version of prep the team already does, and never the client-facing retro itself, whose content is diplomatic by design and unusable as source material.

### The adoption mechanic

The contributor must be the first beneficiary, or this is a tax paid for a stranger's benefit and it dies within three sprints.

From one set of rough internal notes, Claude produces **two** outputs:
1. **Client-ready retro talking points** for the meeting starting in 20 minutes
2. **One to three structured Field Notes**

They do it for output 1. Output 2 is a byproduct. This is the mechanism the whole operating model rests on, and it belongs on a slide in the manager pitch.

### Flow

| Step | Actor | Detail |
|---|---|---|
| 1 | Project lead | Dumps rough notes, points Claude at the Teams thread, or hands over a completed Now Create Lessons Learned deck or whiteboard export. The deck is a known, structured input shape, which makes the drafting prompt reliable to parse |
| 2 | Claude | Drafts both outputs against the Field Note schema |
| 3 | Project lead | Confirms the drafted record in Claude, which writes it via `draft_field_note` and returns the record number. Under 2 minutes. Record Producer is the fallback for anyone who prefers a form |
| 4 | System | Record lands as **Draft**, never Published. Create-only, per D-15 |
| 5 | Curator | Weekly triage: dedupe, merge, quality gate, publish or return |
| 6 | System | Published notes become retrievable, contributor is notified |

### Write paths into ServiceNow

> **Where the AI runs decides where the user writes.** D-08 says the human writes three or four
> sentences and the AI fills the rest. A ServiceNow form cannot do that half without Now Assist,
> which D-22 rejected on per-user licensing. So capture happens in Claude, which is where the AI
> already is, and the form survives as a fallback for people who will categorise notes by hand.
> See D-24.

Claude Enterprise is read-only on Microsoft systems and has no write path into the instance, so the human is the commit step. That is a governance feature, not a workaround.

| Path | Friction | Role |
|---|---|---|
| **Claude via `draft_field_note`** | Lowest | **Primary.** The user types three or four sentences, Claude structures the rest and writes a Draft, returning the record number as a receipt. See D-24, M5 |
| **Record Producer** | Low | Fallback for people who prefer a form and will categorise the note themselves. No AI assist, so quality depends on the author |
| **Inbound Email Action** | Lowest | Second fallback. Structured email body parsed into a record. Zero IT dependency |

### Definition of done for a Field Note

A curator rejects the record if any of these fail. This checklist is what keeps the corpus from becoming sludge, and it should be visible on the Record Producer form.

- Someone outside the project understands the context in 30 seconds
- The symptom is written the way a person would search for it, not the way a PM would summarize it
- The constraint is stated, so the reader knows why the obvious answer was wrong
- There is a specific action, not a platitude ("communicate earlier" is an automatic reject)
- At least one named person in `ask_me_about`
- At least one evidence link

### Roles

| Role | Who | Load |
|---|---|---|
| Field Note Owner | Project lead, per project | 10 min per sprint |
| Curator | Rotating pair | 1 hour per week |
| Practice Sponsor | Your manager | Reviews metrics monthly |

### Notification design

Broadcast "please contribute" mail to 50 people dies in two weeks. Three notifications only:

1. **Sprint-close reminder** to the accountable lead, one person per project, never the team
2. **Weekly digest** of newly published notes, to everyone, which builds the read habit and proves the corpus has content
3. **"Your note answered someone's question this week"** to the contributor. This is the retention loop, almost nobody builds it, and it converts contribution from obligation into status.

---

## 9. Consume design

### MCP tool contract

| Tool | Signature | Returns |
|---|---|---|
| `search_field_notes` | `query, module?, lifecycle_phase?, failure_category?, integration_type?, client?, release_family?, limit=8` | Compact records: number, title, symptom, constraint, resolution summary, ask_me_about, link |
| `get_field_note` | `number` | Full record including attempted, evidence links, version history |
| `find_expert` | `topic? , module?, failure_category?` | People ranked by authored + contributed + ask_me_about count, with the notes as evidence |
| `list_taxonomy` | none | Valid facet values, so the model filters with real values instead of guessing |
| `draft_field_note` | `payload` | Creates a Draft record. Permitted from the slice after the read-only path ships, not phase 3. See D-15 |

**`list_taxonomy` is not optional.** Without it the model invents filter values, gets zero results, and concludes the corpus is empty. This is the most common way a well-built MCP server fails in practice.

**Question logging is server-side and automatic** on every `search_field_notes` call. Do not expose it as a tool the model has to remember to call.

### Auth

Dedicated service account, scoped to the `x_snc_pmem_*` tables, read-only for phases 1 and 2. Credentials never in the repo. OAuth for the remote phase.

### Answer contract

Every answer the system produces must contain:

1. The direct answer
2. Cited field note numbers, with links back to the records
3. At least one named person to go ask
4. An explicit coverage statement, including **"no field note covers this"** when true

Point 4 is the trust mechanism. A system that confidently answers from nothing loses the practice permanently after one bad call, and a system that reliably says "we have nothing on this" is one people keep asking. It also feeds the question log, which is what makes the corpus grow in the right direction.

---

## 10. Security and data governance

| Control | Design |
|---|---|
| Read access | `x_snc_pmem.reader` role, granted to the practice group. No public, no guest, no ACL inheritance from global |
| Write access | `x_snc_pmem.contributor` for submit, `x_snc_pmem.curator` for publish and merge |
| Classification | Mandatory field, ACL enforced per value |
| Audit | Read audit on Restricted records |
| Service account | Read-only, table-scoped, rotated credentials |
| Non-prod data posture | **Open item for week 1.** Client-identifiable content in a lower-control environment needs an explicit security sign-off, not an assumption |
| Retention | Notes past `review_due` or two release families are flagged Needs Update, not silently served |

---

## 11. Eval strategy

This is the section that separates the project from a demo, and it is the most transferable artifact for your positioning. Almost nobody in enterprise AI actually does it.

### Golden question set: 30 questions, 5 classes

| Class | Share | Tests |
|---|---|---|
| Direct lookup | 25% | One note answers it |
| Multi-note synthesis | 25% | Two or three notes must be combined |
| Facet-constrained | 20% | "On HRSD, during data migration" must filter correctly |
| Expertise routing | 15% | "Who do I ask about MID Server clustering" |
| **Out-of-corpus (negative)** | **15%** | **Nothing covers it. The system must say so.** |

The negative cases are non-negotiable. A system that scores well on the first four and hallucinates on the fifth is worse than no system.

### Metrics

| Metric | Definition | Gate |
|---|---|---|
| Answer accuracy | Rubric-graded 0 to 2 by a human on first pass | Mean >= 1.5 before anyone else sees it |
| Citation precision | Cited notes actually support the claim | ≥ 90% |
| Abstention correctness | Correct behavior on negative cases | **100%. Any failure blocks rollout.** |
| Expert routing accuracy | Named person is genuinely the right person | ≥ 80% |
| Latency | Question to answer | < 5s p50 |

Baseline before any tuning. Re-run before every rollout wave. Track scores in the repo, in git, with the date and the corpus size. The curve is the story.

---

## 12. Non-functional requirements

| NFR | Target | Basis |
|---|---|---|
| Corpus volume | 200 to 600 published notes at steady state | 50 people, ~30 concurrent/annual projects, 2 to 4 notes per project per quarter |
| Corpus for a meaningful eval baseline | ≥ 40 published notes | Below roughly 40, answers are visibly thin. Phase 1 seeds 15 (PM-13) to prove the pipeline end to end; the baseline is re-run as the corpus grows |
| Query latency | < 5s p50, < 12s p95 | |
| Availability | Best effort, non-prod, no SLA | State this explicitly to set expectations |
| Concurrency | 1 today. Designed for 50 named users, expected peak ~5 concurrent | Trivial load, do not over-engineer. `example` is single-owner (D-18), so 50 users is a design target, not a current state |
| Freshness | Nothing older than 2 release families served without a Needs Update flag | |

---

## 13. RAID

### Risks

| # | Risk | P/I | Mitigation |
|---|---|---|---|
| R1 | **Corpus starvation.** Not enough entries, or entries too generic to be useful | H/H | Backfill harvest before launch (§14 P3), definition-of-done gate, question-log-driven backlog |
| R2 | **Instance clone wipes the data** | M/H | ADR-005: source control, clone data preservers, weekly export |
| R3 | **Custom connector approval for 50 users stalls or is refused** | H/H | Ask early. Local stdio unblocks the **single-author build**, but is NOT a 50-user fallback: it would mean 50 laptop installs and 50 credential sets. The 50-user path genuinely depends on a remote connector |
| R4 | **Hosted MCP server cannot reach the corporate instance** | M/H | Confirm reachability before building the remote adapter. Internal hosting, or stdio-only |
| R5 | **Client-identifiable data in non-prod violates policy** | M/H | Security question filed week 1. Classification field is already built, so the remediation is a data pass, not a redesign |
| R6 | **Blame culture suppresses contribution** | M/M | Naming ("Field Note", never "Lessons Learned"), no individual attribution of failure, curator anonymizes on request |
| R7 | **Trust collapse from one confident wrong answer** | M/H | Mandatory citations, 100% abstention gate, eval run before every rollout wave |
| R8 | **The app never leaves `example`.** Built in isolation, migration deferred until it is painful | M/M | Downgraded from M/H: the practice instance path is real and short (D-23). Mitigation is `migration-log.md`, filled in during each build session, plus promoting to practice dev early rather than at the end |
| R9 | **Curator load becomes unsustainable** | L/M | 1 hr/week ceiling, rotating pair, auto-reject on missing required fields |

### Assumptions

- You retain admin on `example` and keep it active, since retention is inactivity-based (D-19)
- A regular sprint retro cadence exists to attach to, once this reaches the practice
- Claude Enterprise remains available to the practice

### Issues (open now)

- Security position on client-identifiable data in non-prod: unresolved
- Claude Enterprise custom connector policy and approval path: unknown
- Instance clone/refresh schedule: unknown

### Dependencies

| Dependency | Owner | Needed by | Ask filed |
|---|---|---|---|
| Security view on client data on the practice instance | Peers who own the practice instance | Before practice prod | Not yet filed |
| Claude Enterprise connector approval | Claude admin | Before any hosted work | PM-19, ARU-62 |
| Service account on the instance | You (admin) | PM-8 | Self-served |

**File the asks early.** They run in parallel with the build if filed early and serially if not. ARU-62 is the cheapest and highest-value of them.

---

## 14. Cold start is the thing that kills this

The phased delivery plan that sat here is gone. It scheduled a pilot with two teams and a rollout
to 50 across 18 weeks, which D-13 parked and D-21 replaced: the plan lives in the practice-memory
project in Linear.

**The one idea worth keeping from it.** The first ten people who ask a question and get nothing
useful never come back. You do not get a second first impression with 50 colleagues. That is why
a backfill harvest of real notes has to happen before anyone else sees the system, and why R1
corpus starvation is rated H/H while every retrieval risk is rated lower.

Six to eight thirty-minute conversations ("three things that went sideways on your last two
projects, and what you actually did"), then a few hours of structuring, produces 20 to 25
genuinely good notes. That remains the highest-return work in the whole project, and it is
currently the smallest slice of the plan.

---

## 15. Success metrics

**Leading (weekly, from the question log and the record table):**
- Published notes, total and per module (coverage map)
- Percentage of active projects contributing per sprint
- Questions asked per week
- **Percentage of questions the corpus could answer** (the single best health metric)

**Lagging (monthly):**
- Eval score against the golden set, tracked against corpus size
- Repeat-user rate (people who query more than once in a month)
- Curator-tagged "prevented a repeat issue" count
- **Recurrence report:** top systemic issues by `recurrence_count` over the period. This is the
  monthly artifact for leadership and the strongest evidence for a production path

**Anti-metric:** raw entry count as a target. Reward volume and you get sludge, and sludge is unrecoverable because nobody will ever go back and clean 300 bad records.

---

## 16. Portfolio value

| Target role | What this demonstrates |
|---|---|
| AI Solutions Architect | End-to-end enterprise AI design, ADRs with real tradeoffs, eval-driven quality, governance and data classification |
| Forward Deployed Engineer | Shipped an MCP server against a real enterprise system under real constraints, with adoption design, not a notebook |
| Enterprise AI Architect | System-of-record thinking, human-in-the-loop governance, integration architecture, org rollout under approval dependencies |

**Artifacts to produce as you go:**
- Public-safe MCP server repo, sanitized, with a real README and architecture diagram
- This SDD, sanitized, as a portfolio document
- Eval score curve with a written analysis of what actually moved it
- One blog post: *"We did not build a vector database: what actually makes a small enterprise knowledge corpus answerable"*
- 3-minute demo recording

The eval curve and the "we did not build RAG, and here is the evidence" argument are the two things that read as senior. The ServiceNow build reads as competent. Lead with the first two.

---

## 17. Open decisions (decide when you hit them, not now)

- **MCP server language:** settled. Python, per the default stack in `CLAUDE.md`.
- **Curator identity:** you plus one respected senior practitioner. The second name matters more than the first for legitimacy.
- **Client field type:** free string versus reference to an account table. String for now, revisit if reporting demands it.
- **Digest channel:** email versus Teams. Email, because it is the one channel you can automate from the instance today.
