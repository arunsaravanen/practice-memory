# Practice Memory: Phase 1 stories

<!-- GENERATED FILE. Do not edit by hand. -->

> **Published copy.** The Linear URLs were stripped for publication; the story IDs
> are unchanged. `tools/export_from_linear.py --check` will therefore report this
> file as stale against a workspace you cannot reach. CI does not run that check
> (D-21).

Generated from Linear by `tools/export_from_linear.py`. The **practice-memory**
project in Linear (team ARU) is the source of truth for the plan. See D-21.

Delivery knowledge for a ServiceNow practice: lessons captured in ServiceNow, queried in Claude via a custom MCP server. Currently single-user; 50 users is the design target.

40 stories, 48h. 34 done. Sliced vertically so each one leaves something that works.

---

## M1 Walking skeleton

Prove the pipe end to end with no real data. Exit: a question asked in Claude returns a field note.

*2 stories, 1h.*

### PM-1. Confirm local MCP is permitted on the work laptop ✅

ARU-44 · Urgent · Done

Five minute policy check before any build work. Verify you can register a local MCP server in Claude Desktop and/or Claude Code on the managed machine, and that you can run a local Python process.

Acceptance criteria:

* Local MCP server registers and appears in Claude
* A trivial test tool returns a value
* If blocked, the fallback path is written into DECISIONS.md

Estimate: 15m

### PM-2. Walking skeleton: answer one question from a hardcoded note ✅

ARU-45 · Urgent · Done

Thinnest possible end to end path. A local MCP server with one tool that returns one hardcoded field note. No ServiceNow, no real data, no facets. Proves the pipe before anything is real.

Acceptance criteria:

* ~~Repo initialised with .gitignore and .env.example~~ already done
* **Closes PM-1's residual gap:** register the server, restart Claude Code, confirm it is actually spawned. PM-1 proved a stdio server runs on this machine; it could not prove Claude Code spawns one, because a new server only appears after a restart
* Core retrieval is plain functions with no MCP import, per invariant 7. The MCP layer is a thin wrapper over it
* Asking a question in Claude returns the hardcoded note
* Committed

Estimate: 45m. Was 2h, but the repo is initialised and PM-1 already proved the protocol, the SDK and PyPI access.

## M2 ServiceNow store

The real store exists and is reachable. Exit: tables, taxonomy and ACLs on the instance, REST returns 200.

*6 stories, 6h 30m.*

### PM-3. Create scoped app and x_snc_pmem_field_note table ✅

ARU-46 · High · Done

Scoped application with a conservative, durable prefix (the prefix is permanent, the display name is not). Field note table with the tiered fields: 5 required, the inferred set, the optional set, the system set.

Acceptance criteria:

* Scoped app created on the instance
* x_snc_pmem_field_note exists with all tiers
* Definitions tracked in source control. **Fluent versus update sets is still open (D-20)**, so do not let this story settle it by accident: whichever is used here becomes the de facto choice for the the practice instance migration
* ~~Clone data preserver registered ~~**Not possible on this instance. **`sys_data_preserver` does not exist on `example`, so preservers cannot ship with the app. Created by hand on each the practice instance target instead, tracked as migration-log D6. See D-27
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 2h

### PM-4. Create x_snc_pmem_retro_session and link it to field notes ✅

ARU-47 · High · Done

Optional container table using Now Create vocabulary (scope, timeline, budget, resources, business value). Field note references it optionally, never required.

Acceptance criteria:

* x_snc_pmem_retro_session exists
* Optional reference field on x_snc_pmem_field_note
* ~~A note saves with no session attached ~~**Schema half verified: **`retro_session` is `mandatory=false` on `x_snc_pmem_field_note`, so nothing can block the save. **Live insert still outstanding**, blocked by the basic-auth gate (D-28). Finishes as part of PM-8, which creates the account that can actually call the Table API
* ~~Clone data preserver registered ~~**Not possible on this instance. **`sys_data_preserver` does not exist on `example`, so preservers cannot ship with the app. Created by hand on each the practice instance target instead, tracked as migration-log D6. See D-27
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 1h

### PM-5. Create x_snc_pmem_question_log ✅

ARU-48 · High · Done

Table that records every query the MCP server receives, the facets used, result count, and whether it was answered. This is the content backlog.

Acceptance criteria:

* x_snc_pmem_question_log exists
* Fields: question_text, facets_used, results_returned, answered, gap_category, converted_to_note, asked_by, asked_at
* ~~Clone data preserver registered ~~**Not possible on this instance. **`sys_data_preserver` does not exist on `example`, so preservers cannot ship with the app. Created by hand on each the practice instance target instead, tracked as migration-log D6. See D-27
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 45m

### PM-6. Define taxonomy choice lists ✅

ARU-49 · High · Done

Module, lifecycle phase (origin and detected), failure category, integration type, release family, type, source, classification, impact band. Frozen for phase 1: additions require a decision entry.

Acceptance criteria:

* Choice lists populated for lifecycle phase (origin and detected), failure category, integration type, release family, type, source, classification, impact band. These are **configuration** and travel in the update set
* **Module is a table, not a choice list** (`x_snc_pmem_taxonomy_module`, see solution-design section 6). Its rows are **data** and will NOT travel. Log them under section C of the migration log
* origin_phase and detected_phase are separate fields
* Roadmap Signal present as a type
* Taxonomy freeze noted in DECISIONS.md
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 1h

### PM-7. Create roles and ACLs ✅

ARU-50 · High · Done

x_snc_pmem.reader, x_snc_pmem.contributor, x_snc_pmem.curator. No public read, no guest, no inheritance from global. Read audit on Restricted classification.

Acceptance criteria:

* Three roles exist
* ACLs enforce read by role and write by contributor/curator
* Verified by impersonating a non-admin user. example is single-owner, so no second human login exists to test with. Impersonation is the only available proof here, and it is sufficient for this story. Real non-admin users exist on practice dev, so verification E6 in the migration log covers it properly at migration time.
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 1h

### PM-8. Create service account and prove REST connectivity ✅

ARU-51 · High · Done

Dedicated read-only service account scoped to the x_snc_pmem_* tables. Credentials in .env, never in the repo.

**Blocker found during PM-4 (D-28): **`example` enforces a basic-auth gate. Every Table API call with basic credentials returns 401 unless the calling user holds `snc_basic_auth_api_access`. `admin` does not hold it, which is why deployment works while REST reads fail. Deployment succeeding is not evidence the runtime path works.

The role goes to this service account, never to `admin`: granting it to admin would hand full administrative rights to anything holding that password and defeat a control the instance owner enabled deliberately.

Acceptance criteria:

* Service account created with minimum rights
* **Holds** `snc_basic_auth_api_access` (D-28). Without it every call 401s
* `admin` is NOT granted that role
* curl against /api/now/table/x_snc_pmem_field_note returns 200
* Unblocks PM-4's outstanding criterion: a field note saves with no retro session attached
* Credentials in .env, .env gitignored
* No secret in any commit
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 45m

## M3 Live retrieval

The four tools answer from real records. Exit: Claude answers from the instance and every query is logged.

*4 stories, 8h.*

### PM-9. Swap the fixture layer for the live Table API ✅

ARU-52 · Medium · Done

Keep the fixture layer behind the same interface so evals can run offline. One config setting selects the target: fixtures, the build instance (example), or the practice instance (D-23). Three targets, not two, because the app is going to practice dev, UAT and prod, and a hardcoded host becomes a migration blocker.

Acceptance criteria:

* One function signature serves all three targets
* Fixtures still work with no network
* Live mode returns real records from the instance
* Both paths covered by a test
* Instance host and credentials come from config, never hardcoded, so pointing at the shared instance is a config change and not a code change

Estimate: 2h

### PM-10. Implement list_taxonomy and search_field_notes ✅

ARU-53 · Medium · Done

list_taxonomy first: without it the model invents filter values, gets zero results, and concludes the corpus is empty. search_field_notes takes query plus facets and returns compact records, not full text.

Acceptance criteria:

* list_taxonomy returns valid facet values
* search_field_notes filters on module, phase, failure_category, release_family
* Returns compact record shape per the worked example
* Both work in fixture and live mode

Estimate: 3h

**Carried in from PM-9 (D-33):** the Table API does not resolve this app's choice labels, so answers currently say `design` where the answer contract promises `Discovery / Design`. `core._to_compact` maps them from `sys_choice`, but that read returns **403** for the service account, which is scoped to `x_snc_pmem_*` only.

`list_taxonomy` needs exactly the same map to give the model real facet values, so this story owns settling it: either grant the account read on `sys_choice`, or source the taxonomy another way. Until then label resolution degrades to stored values rather than failing.

### PM-11. Implement get_field_note and find_expert ✅

ARU-54 · Medium · Done

get_field_note returns the full record. find_expert ranks people by authored plus contributed plus ask_me_about, with notes as evidence.

Acceptance criteria:

* get_field_note returns full record by number
* find_expert returns ranked people with supporting note numbers
* Both work in fixture and live mode

Estimate: 2h

### PM-12. Add automatic server side question logging ✅

ARU-55 · Medium · Done

Every search_field_notes call writes one row to x_snc_pmem_question_log. Server side, not a tool the model has to remember to call.

Acceptance criteria:

* Every search writes exactly one log row
* Facets and result count captured
* Logging failure never breaks the query

Estimate: 1h

## M4 Measured baseline

A number on the board that later work is compared against. Exit: 15 notes seeded, 30 question eval set, first score recorded.

*3 stories, 6h.*

### PM-13. Seed 15 real field notes ✅

ARU-56 · Low · Done

From your own delivery history, sanitised. Mix of types: Problem-Solution, Play, Roadmap Signal, Anti-Pattern. This is the corpus the eval set is scored against.

**15 is a floor to prove the pipeline, not a target.** Section 12 puts a meaningful corpus at 40+, and section 14 argues the backfill harvest is the highest-return work in the project. Expect to re-run the baseline as the corpus grows; that is why PM-15 records corpus size alongside the score.

Acceptance criteria:

* 15 notes in Published state
* At least 3 types represented
* Every note passes the curator reject list
* At least 2 notes share a root cause so recurrence can be tested

Estimate: 2h

---

**Blocked criterion: "at least 2 notes share a root cause so recurrence can be tested".**

The pair exists in substance: FN0001001 (Journey artifacts cannot move between HR LE and HR Enterprise scope) and FN0001006 (a flow in HR Enterprise scope cannot write Journey records). Same root cause, same resolution shape: build in the scope that owns the object.

It cannot be expressed in data yet, for two reasons:

1. `duplicate_of` **was never created.** It is listed under System fields in `field-note-template.md` but PM-3 did not build the column, so there is nowhere to record that two notes are related. Invariant 6 says duplicates are linked and counted; only the counting half exists.
2. **Linking is a curator action by design.** Setting `recurrence_count` on an existing note needs *update*, which `draft_field_note` deliberately cannot do (D-41). That is correct, but there is no curator tool or UI path wired up for it either.

Also outstanding: `ask_me_about` values are inconsistent (`a.saravanen`, `amelia_caputo`, `arun.saravanen`). Convention agreed as ServiceNow `first.last`. `find_expert` groups on exact string, so until they are normalised it ranks one person as several. Needs a UI edit, since the write tool is create-only.

### PM-14. Write the 30 question golden eval set ✅

ARU-57 · Low · Done

Five classes: direct lookup 25 percent, multi-note synthesis 25 percent, facet-constrained 20 percent, expertise routing 15 percent, out-of-corpus negatives 15 percent. The negatives are non negotiable.

Acceptance criteria:

* 30 questions with expected answers and expected source notes
* All five classes represented at the stated ratios
* Stored in the repo as data, not prose

Estimate: 2h

### PM-15. Run the baseline eval and record the score ✅

ARU-58 · Low · Done

First point on the curve. Record the date, corpus size, and score per metric. Never tune before the baseline exists.

Acceptance criteria:

* Harness runs the full set against the MCP server
* Scores recorded: accuracy, citation precision, abstention correctness, expert routing
* Abstention correctness on negatives reported separately
* Result committed with date and corpus size

Estimate: 2h

## M5 Capture path

The half of the system that makes the corpus exist. Users write field notes by talking to Claude, which structures them and writes them to ServiceNow as Drafts. Exit: someone who is not the author can add a usable field note in under two minutes without seeing a 24 field form.

The quality bar ships with the server (tool description plus MCP prompt), so it does not depend on Skill distribution reaching 50 users.

*4 stories, 6h.*

### PM-16. Add the draft_field_note write tool ✅

ARU-59 · Low · Done

Permitted by D-15. Create-only, state Draft, one table, human publish gate. Ships after the read-only path, not before.

The service account needs a write scope for this, scoped to create on x_snc_pmem_field_note only. Nothing else gains write.

Acceptance criteria:

* draft_field_note creates a record in state Draft, never Published
* It cannot update or delete an existing record
* Returns the record number and URL, so the user gets a receipt rather than a promise
* Service account write scope limited to create on x_snc_pmem_field_note
* Rejected input never half-writes a record
* Recorded in `docs/migration-log.md` in the same build session, not reconstructed later

Estimate: 1.5h

### PM-17. Ship the capture quality bar with the server ✅

ARU-60 · Low · Done

The quality bar lives in the tool description and an MCP prompt, so it travels with the connector and depends on nothing being distributed to 50 people. PM-18's Skill is an upgrade on top of this, never a prerequisite.

The curator reject list moves to the front door: enforced at capture instead of cleaned up weekly.

Acceptance criteria:

* draft_field_note's description encodes the reject list: require a constraint, refuse vague entries like "communication could be better", demand a named person to ask
* Several lessons in one input produce several records, never one mushy record (invariant 1)
* An MCP prompt exposes a guided capture flow in clients that support prompts
* Verified by capturing a note end to end with no Skill installed
* A note missing a constraint is refused with a specific question, not a generic error

Estimate: 2h

### PM-18. Build the field note capture Skill

ARU-61 · Low · Canceled

> **Cancelled 2026-11-04 by D-82.** PM-17 already ships the capture quality bar in the server, and the owner chose to finish the project rather than add a convenience.

---

> **Descoped 2026-10-07 by D-78.** This is now a personal capture tool, not a distribution question. PM-19 is cancelled, so there is no "will 50 people get this" to answer and no reason to design for a reader who is not Arun.
>
> It survives the descope because it is the only story that affects whether the corpus keeps growing. With one author, capture friction is the single variable that decides whether this system is used after November or becomes a repo. PM-17 already ships the quality bar in the tool description and the MCP prompt, so the Skill's remaining job is speed: fewer questions, better defaults, no re-reading the reject list every time.
>
> Drop from the criteria below: "works against fixtures so it can be tested without writing to the instance" stays (it is good practice and PM-34 makes it more valuable, not less), but "walks a non-author through a note" becomes "walks Arun through a note in under a minute". There is no non-author.

---

The richer guided flow: the user invokes it, Claude interviews them for three or four sentences and fills the rest. Judgment in the prompt, structure in the schema.

This is an upgrade on PM-17, not a replacement. If Skill distribution to 50 users turns out to be blocked (PM-19), the system still works without it.

Acceptance criteria:

* Invoking the Skill walks a non-author through a note in under two minutes
* It asks for the constraint and the named person when they are missing, rather than inventing them
* It calls draft_field_note rather than reimplementing the write
* It shows the drafted record for confirmation before saving
* It works against fixtures so it can be tested without writing to the instance

Estimate: 2h

### PM-19. Confirm how Skills and the connector reach the 50 users

ARU-62 · Low · Canceled

> **Cancelled 2026-10-07 by D-78.** The move to the practice instance is not happening, and this system stays single-user permanently. All three questions here are about reaching 50 people: whether a Skill can be shared org-wide, whether a custom connector can be enabled for the practice and who approves it, and whether the answer differs by client. None of them changes anything now.
>
> Its own acceptance criteria already wrote the outcome: *"If Skills cannot be shared, PM-18 is descoped to a personal convenience and PM-17 carries the quality bar alone."* That is now true by decision rather than by investigation, so PM-18 survives descoped and this story is closed unasked.
>
> Kept rather than deleted because the risk it was built to retire (R3, rated H/H, the whole consume path for 50 people) is a real risk that was correctly identified and then made moot by a scope decision. That sequence is worth being able to point at.

---

A policy check, same shape as PM-1. Cheap to ask, and the answer changes what PM-18 is worth.

Ask whoever administers Claude Enterprise:

1. Can a Skill be shared org-wide, or is creation per user only?
2. Can a custom MCP connector be enabled for the practice, and who approves it?
3. Does the answer differ between web, desktop and Claude Code?

Question 2 is the one that matters most. It is R3, rated H/H, and the whole consume path for 50 people depends on it.

Acceptance criteria:

* All three questions answered by a named person, not assumed
* If Skills cannot be shared, PM-18 is descoped to a personal convenience and PM-17 carries the quality bar alone
* If a custom connector is refused, that is logged as a decision and the consume path is rethought before any hosted work starts
* Findings recorded in DECISIONS.md

Estimate: 30m

## M6 Solid on example

Make the app good to live with on the instance it was built on. Forms readable, data clean, and proven by use rather than by unit tests. Exit: a real session of questions produces a defect list, and the list is empty or triaged.

*8 stories, 0h.*

### PM-20. Form and list layouts for the four tables ✅

ARU-63 · High · Done

The four tables were created in Fluent with no form or list definitions, so every form is the ServiceNow default: all 25 columns in creation order, one section, no grouping. The field note form is the curator's edit view (invariant 3), so it is the one that has to be readable.

Fluent 4.11.2 has `Form()` (sys_ui_form / sys_ui_section / sys_ui_element) and `List()` (sys_ui_list), so this is source-controlled and travels with the app. It belongs in migration-log section B, not section D manual setup.

Acceptance criteria:

* Field note form has four sections. **The lesson:** number, title, module, ask_me_about, state. **What happened:** symptom, narrative, what_we_tried, resolution, do_differently, constraint. **Classification:** type, failure_category, origin_phase, detected_phase, impact_band, integration_type, release_family, classification, client. **Governance:** source, recurrence_count, roadmap_signal, reusable_asset_link, retro_session
* Field note list shows number, title, module, type, state, ask_me_about, recurrence_count
* Retro session, question log and taxonomy module get form and list layouts sized to their content
* Defined in Fluent under `servicenow/src/fluent/`, never clicked in the UI
* Verified by opening a record on the instance, not by trusting the build output. Every numbering attempt in PM-3 reported success while doing nothing

### PM-21. Data housekeeping: expert names and the question log ✅

ARU-64 · Medium · Done

Two data corrections on `example`. Neither needs code.

1. `ask_me_about` is inconsistent. `arun.saravanen` x4 and `a.saravanen` x2 are the same person, and `find_expert` groups on exact string, so it ranks one human as two. `amelia_caputo` needs its underscore changed to a dot. Convention is ServiceNow `first.last`. All 20 seed notes already follow it, so this is 3 records.
2. Two rows in the question log are test strings from 2026-08-28 23:47 under `pmem.mcp`, one of them literally a persistence check. The log is meant to be the content backlog (invariant 5), so noise in it has a cost.

Both need the UI. The write tool is create-only by design (D-41).

Acceptance criteria:

* `find_expert` returns `arun.saravanen` once, with the combined count
* Question log holds only real questions
* No new write path added to the MCP server to make this easier. D-41 is deliberate

### PM-24. End to end shakedown on example ✅

ARU-65 · Medium · Done

Use the system the way a user would and write down what breaks. The five tools have 145 unit tests and two eval baselines. Neither is the same as asking it a real question through Claude and reading the answer.

Acceptance criteria:

* All five tools exercised through a real Claude client rather than pytest: `list_taxonomy`, `search_field_notes`, `get_field_note`, `find_expert`, `draft_field_note`
* At least 10 questions Arun actually has, not questions written to match the corpus
* Every failure recorded with the question, the tool call, and what was wrong with the answer
* Abstention probed on purpose: ask several things the corpus does not cover and confirm it declines
* Output is a defect list. Anything real becomes a story or a DECISIONS entry, not a memory

### PM-25. Integration type is mandatory when the failure is an integration ✅

ARU-66 · Medium · Done

`integration_type` is set on 0 of 27 notes. Three notes carry `failure_category = integration` (FN0001022, FN0001023, FN0001026) and all three leave the type empty. The field has an obvious trigger and nothing fires it.

**Data Policy, not UI Policy.** FN0001003 in our own corpus says it: *"Move validation server side into a business rule or data policy. Keep client script validation only as immediate UX feedback, never as the rule itself."* A UI Policy fires on the form, and `draft_field_note` writes through the Table API, so it would be invisible to the path that creates almost every note. It would appear to work in every manual test and never fire in production.

Acceptance criteria:

* Data Policy: when `failure_category = integration`, `integration_type` is mandatory
* Declared in Fluent, not clicked. It is configuration and must travel with the app
* Applies to REST writes, verified by calling `draft_field_note` with the category and no type and confirming the create is rejected rather than silently half-filled
* A form save is also blocked, verified on the instance
* `draft_field_note`'s tool description states the pairing, so the model supplies the type up front instead of discovering the rule by failing. The policy is the control, the description is the UX (same split as D-57)
* The three existing notes are backfilled first, so the field is not in violation of its own rule on day one. Needs the UI: the write tool is create-only (D-41), so pair this with PM-21
* A DECISIONS entry recording why Data Policy over UI Policy, so the next validation does not relearn it

### PM-26. Field help on the form, so the meaning is not only in DECISIONS.md ✅

ARU-67 · Medium · Done

The evidence for this story is one reader walking the form once, on 2026-08-29, and needing an explanation for nine of the 25 fields: `ask_me_about`, `do_differently`, `symptom`, `state`, `classification`, `client`, `release_family`, `reusable_asset_link` and `roadmap_signal`. Three were fixed by relabelling (D-56, and 'Next time'). The rest are fields whose meaning is real but not visible on the form.

Every one of those explanations currently lives in DECISIONS.md or in someone's head. A contributor opening the form has none of it.

**Two mechanisms, and only one is confirmed.**

* **Form annotations are available now.** The `Form()` API supports `annotation` elements (`AnnotationType.Info_Box_Blue`, `Section_Details`, separators). These carry section-level and multi-field guidance and are already how `servicenow/src/fluent/ui/forms.now.ts` is structured.
* **Per-field hover hints need** `sys_documentation`**, and that is unverified.** There is no `hint` property on the Fluent column API. Writing hints means `Record({ table: 'sys_documentation' })`, which is a global table, so the scoped app may not be permitted to write it. Coalesce is on name + element + language.

Acceptance criteria:

* Establish first whether this scoped app can write `sys_documentation`. If it cannot, say so in DECISIONS and let annotations carry the whole load rather than half-building both
* Every field a reader needed explained has help text: `symptom` (how the problem announced itself, and one of only four searched fields, D-37), `state` (only Published is served), `classification` (a marker, not a control, D-60), `client`, `release_family` (D-59), `reusable_asset_link` (defined by PM-17), `roadmap_signal` (routes upward to ServiceNow, not sideways to peers)
* Declared in Fluent, not clicked. It is configuration and must travel
* Verified by opening the form on the instance, not from the build output
* Wording is one sentence per field. A paragraph on a form is not read

Explicitly out of scope: rewriting labels. That was done under D-56.

### PM-28. List columns must carry information, and asked_at must be written ✅

ARU-69 · High · Done

List columns were chosen from the schema rather than from what the data actually distinguishes, so several carry no information.

Measured on the live corpus:

| List | Column | Reality |
| -- | -- | -- |
| Question log | `asked_at` | Empty on all 34 rows, **and it is the first column**. The list opens on a blank |
| Question log | `gap_category` | Empty on all 34, but that emptiness is the signal: untriaged |
| Field note | `state` | Constant `published` today, will vary as soon as a draft exists. Keep |
| Field note | `recurrence_count` | Constant `0` and inert until something increments it. `duplicate_of` was never built |
| Field note | `source` | 20 seed / 7 ad_hoc and **not in the list at all**, though it is the most useful distinction in the corpus today |

`asked_at` is a genuine bug rather than a layout choice: the column exists, it is on the form with a hint reading "When it was asked", and `_log_question` never writes it. `sys_created_on` has been carrying the timestamp instead.

Acceptance criteria:

* `_log_question` populates `asked_at`, with a test. The field stops being decorative
* Field note list drops `recurrence_count` and gains `source`. Seed and real are the distinction a curator needs at a glance today; recurrence count returns when something populates it
* Every list column checked against live data for constant or empty values, and the check recorded so the next schema change repeats it
* Retro session list is left alone: zero records, so nothing can be judged
* Verified against `sys_ui_list_element` on the instance, not from the build output

Precedent: `asked_by` was dropped from this same list under D-30 for exactly this reason, a permanently blank column costing a slot.

### PM-29. Facet recall and query morphology ✅

ARU-70 · High · Done

The two defects the PM-24 shakedown left open. Both are retrieval recall, both diagnosed against the live corpus, and neither is a weighting problem: D-73's IDF work moved abstention from 25 to 65 percent and left these two classes untouched at synthesis 28.6 and facet 16.7.

## 1. A facet is narrowed by the text clause at the instance

D-48 says a facet has already asserted the topic, so the relevance floor drops. That is implemented in `_rank` only. The encoded query still carries the `LIKE` text clause, so a note matching the facet but not the question's wording is never fetched, and a floor cannot drop for a note that does not arrive.

Measured: Q21 `type=Roadmap Signal` expects 3 and gets **0**. The facet alone returns exactly the 3 expected notes; adding `titleLIKEplatform^ORsymptomLIKEgaps^OR...` removes all of them. Q20 `lifecycle_phase=Discovery / Design` expects 7 and gets 2.

Fix: when facets are present, fetch on facets alone and let `_rank` order by text with the floor already at zero.

## 2. A question's plural does not match the corpus's singular

`_matches` anchors at the start of a word, so `timezone` finds "timezones". It does not work in reverse: `\btimezones` cannot find "timezone". `_doc_frequency` then counts exact tokens and marks the plural absent.

Measured: Q12 "What mistakes have we made around timezones and dates?" scores **coverage 0.00**. All three content words are absent, though the corpus holds "mistake", "timezone" and "date". The coverage test then correctly declines a question it should have answered.

Fix: conservative singular normalisation, strip a trailing `s`/`es` where the word is over three characters and does not end in `ss`, applied to **both** the query words and the document-frequency index so they agree. Deliberately not a real stemmer and no `-ing`/`-ed`: over-stemming merges distinct terms and would trade a visible bug for a subtler one.

Acceptance criteria:

* Q21 returns its 3 Roadmap Signal notes; facet class improves from 16.7 percent
* Q12 stops scoring coverage 0.00; synthesis class improves from 28.6 percent
* Both fixes carry regression tests naming the measured question
* `_COVERAGE` and `_SHARE` are **re-swept** afterwards. They were tuned against a corpus where plurals were spuriously absent, which inflated the weight of unmatchable words, so the chosen values are no longer the measured ones
* Abstention does not regress below 65 percent. Invariant 4 outranks recall
* No further tuning after that sweep. D-73 records that 45 questions is the resolution limit, and Q22's coverage already sits between two adjacent threshold values

Known and explicitly out of scope: synthesis is scored as an exact set match, so returning 2 of 3 correct notes scores zero. That metric is harsher than reality for a class whose answers only need enough evidence. Changing the instrument mid-measurement is what D-54 warns against; the honest route is `judge_answers.py` over the synthesis class, which needs the class filter PM-27's sibling still lacks.

### PM-30. Shake down the form path, which no test has ever taken ✅

ARU-71 · High · Done

PM-24's shakedown was **entirely API**. Every test this project has ever run goes through REST, and D-63 proved the two paths can disagree: the `number` dictionary default worked over the Table API on all 27 notes and failed the moment anyone opened a new-record form, because a scoped app needs `global.` on a bare global function call.

I recommended adding form-path coverage to PM-24's scope, then closed PM-24 without it. This story is that gap, tracked rather than remembered.

**It matters because contributors will use the form.** Notes arrive through `draft_field_note` today because there is one author. At the practice instance, people who cannot install an MCP server will type into the form, and nothing we have tested covers them.

Acceptance criteria, all performed **in the browser**, not through the API:

* Create a field note from the form. It numbers `FN...` with no error (D-63 fixed this but it has still never been exercised end to end)
* Create a **retro session** from the form. It numbers `RS0001000`. This has never been done: the table has zero records, and its `number` column did not exist until 2026-08-30
* Set `failure_category = Integration` and save with `integration_type` empty. The Data Policy must block it on the form, not only over REST (D-61 verified the REST half only)
* Field hints appear on hover for the fields D-64 set them on
* The four sections read in the order D-70 and the PM-20 work put them in, and `state` defaults to Draft
* Publish from the form, then confirm the note is served by `search_field_notes`. That is the full loop a contributor and a curator actually walk
* Anything that fails becomes a defect entry, same as PM-24

Out of scope: retrieval quality. That was PM-24 and PM-29. This is purely about the path, not the answers.

## M7 Durable and refined

The corpus survives the instance, and nothing known-broken ships.

`example` is a PDI and it suspended itself after 38 days of inactivity (2026-10-07). With the practice instance cancelled (D-78) there is no second instance, so the repo is the only durable copy and an export is not optional. This milestone also closes the carried debt that a reader of the invariants would otherwise catch: invariant 6 is currently half built.

Exit: the corpus can be exported and restored from the repo, invariant 6 fully holds, the deferred decisions are decided rather than carried, and both eval layers are re-measured on the closing corpus.

*6 stories, 9h.*

### PM-31. Export the corpus to the repo, and restore from it ✅

ARU-72 · High · Done

Closes the second of the two stories D-20 named and never wrote. The first one, the migration mechanism, is cancelled by D-78 along with the practice instance. This one survives and gets more urgent, not less.

`example` is a Personal Developer Instance. It suspended itself after 38 days of inactivity and will do it again. There is now no second instance, so the repo is the only durable copy of the corpus. The Fluent source in `servicenow/` means the app is rebuildable from scratch; the 33 field notes, 13 of them real, and the question log are not. Losing them costs the eval set its subject and the project its evidence.

Restore is not optional and not a later story. An export nobody has restored from is a backup nobody has.

Acceptance criteria:

* `tools/export_corpus.py` writes every published field note, every retro session and the whole question log to versioned JSON under `evals/` or a new `data/` directory, pretty-printed so a diff is readable
* Export runs through `practice_memory.core` or `servicenow`, not a fourth copy of the API client (invariant 7, and D-70's rule about a path the tests do not take)
* `tools/restore_corpus.py` recreates the records on an empty instance from that JSON, and is actually run at least once against a cleared or rebuilt scope
* The round trip is verified by `search_field_notes` returning the same note after restore as before export, not by row counts matching
* **Redact client-identifying fields on the way out (D-79).** The export drops or masks `client` and anything else that names an external party, and the export header states what was redacted. Decided 2026-10-09 when the repo gained a private GitHub remote
* Measured 2026-10-09 before deciding: `client` **is empty on all 33 notes and** `classification` **is** `internal_practice` **on all 33.** So redaction protects notes that do not exist yet. It is built now because retrofitting it after the first client-tagged note is exported is expensive and easy to forget. Feed that zero-of-33 into PM-35's ruling on the eight empty columns
* A test covers the redaction with a fixture note that DOES carry a client value, since no real note exercises it
* Exported counts and the restore result recorded in `docs/migration-log.md` in the same session

Open question to settle while building, not before: whether `sys_id` is preserved on restore or records are recreated with new ones. Preserving keeps `duplicate_of` and `retro_session` references intact and is probably worth the extra work, which is the reason PM-32 should land after this.

Estimate: 2h

---

**Done 2026-11-04 with one criterion narrowed.** Export and restore are built, with read-back on every write. Commits `cd8153d`, `05ab7f1`. **Not met as written:** restore was not run against a cleared scope, because the service account cannot delete. Instead `--probe` wrote a labelled Draft copy of FN0001028 (now FN0001042) under a chosen sys_id and every field read back equal. Keeping a note's original number is untested. Recorded in `docs/limits.md`.

### PM-32. Build duplicate_of and close invariant 6

ARU-73 · Medium · In Progress

Invariant 6 says duplicates are linked and counted, never deleted (D-06). Only the counting half was ever built, and `recurrence_count` reads 0 on every row because nothing increments it. The `duplicate_of` column was dropped from PM-3 and never came back, so the known recurrence pair FN0001001 and FN0001006 cannot be linked. D-65 then removed `recurrence_count` from the field note list precisely because it was always zero, which is the tell: a column nobody can trust gets hidden rather than fixed.

This is carried debt item 1, and it is the one a reader will catch. The invariants are stated at the top of CLAUDE.md as things not to violate without a decision entry, and this one is violated without one. Either build it or write the entry that accepts the gap. Building it is cheaper than defending it.

"Six teams independently hitting one wall is the most valuable fact in the system" is the project's own claim for why this matters. Right now the system cannot express that fact at all.

Acceptance criteria:

* `duplicate_of` exists on `x_snc_pmem_field_note` as a reference to itself, defined in Fluent, and verified against `sys_dictionary` rather than trusting what `now-sdk install` reported
* FN0001001 and FN0001006 are linked, which is the first real use
* `recurrence_count` is derived from the links rather than typed by hand, so it cannot drift. A business rule or a calculated value, decided when you see what the platform makes cheap
* `recurrence_count` returns to the field note list (reversing D-65 explicitly, with a decision entry noting it was hidden for being always zero and is back because it is not)
* `search_field_notes` ranking still breaks ties on `recurrence_count` and now actually has values to break on, which `_rank` already expects
* A note marked duplicate is still served, never silently suppressed. Linked and counted, not deleted
* At least one test covers the link surviving a round trip, on the live path and not only against fixtures (D-70)

Depends on PM-31 landing first, because preserving `sys_id` on restore is what keeps these references intact.

Estimate: 2h

---

**Built in source, not deployed (2026-11-04, D-81).** Column, business rule, form and list changes are in `d560522`, checked in the generated XML. Blocked on the owner: admin access for `now-sdk install`, then linking FN0001006 to FN0001001. The live round-trip test can only follow the deploy.

### PM-33. Diagnose Q21, the one question retrieval solved and the answer layer declined ✅

ARU-74 · Low · Done

Carried debt item 5, and the one open question left from PM-24.

After D-74 fixed facet fetching, retrieval handed the answer layer all three Roadmap Signal notes for Q21. The grader still declined to answer. Retrieval did its job and something between the notes and the answer did not carry. It is recorded as unexplained, which is honest and not good enough to close a project on.

Worth doing for two reasons beyond tidiness. First, it is the only known case where the answer layer is the weaker half, and every other finding this project made runs the other way (D-51, D-76: retrieval understates the system). A counterexample to your own main lesson is worth understanding before you present the lesson. Second, it is cheap: the inputs are already on disk.

Acceptance criteria:

* Re-run Q21 through the live path and confirm retrieval still returns all 3 notes, so this is not a stale observation from a since-changed code path
* Read the 3 notes as the grader saw them and name the cause. Candidate hypotheses to test and discard rather than assume: the notes carry the facet but not the question's vocabulary; `roadmap_signal` content is thin because PM-27 never made it a facet; the compact record shape drops the field the answer needed; the question is genuinely unanswerable from these 3 notes and the mark scheme is wrong, as N09 turned out to be
* The finding is written as a decision entry whichever way it lands, including "the mark scheme was wrong", which is a legitimate outcome and the same shape as N09
* If the cause is the compact record dropping a field, that is a retrieval defect and gets its own fix before PM-36 re-measures

Do not tune anything to make Q21 pass. The point is the explanation, and a corpus of 33 notes cannot support fitting to one question.

Estimate: 1h

---

**Done 2026-11-04 (D-80).** The premise was wrong: retrieval returned nothing for Q21, so the grader was right to decline. The coverage check ignored facets. Fixed with one condition and a test. Facet retrieval 83 to 100, abstention unchanged.

### PM-34. Live tests must survive a suspended instance, and must not print the password ✅

ARU-75 · Medium · Done

Two defects found on 2026-10-07 while taking stock, both in `tests/test_live_instance.py`, neither previously known.

**1. A suspended instance reads as a code defect.** The PDI returned HTTP 200 with an HTML suspension page, `servicenow.get_records` passed it to `json.load`, and six tests failed with `json.decoder.JSONDecodeError`. Nothing in the output said "your instance is suspended". The real cause took a curl and a guess to find. A 200 carrying HTML instead of JSON is exactly the shape of D-39, where the API returned 201 for rows it had silently blanked: the status code agreeing with you is not evidence.

**2. The service account password is printed in plain text on failure.** pytest renders the `live_cfg` fixture in the failure header, and `Config.__repr__` includes the password. It appeared in full in terminal output today. In CI, or in a pasted traceback, that is a credential leak.

Acceptance criteria:

* `servicenow.get_records` and its siblings detect a non-JSON response and raise something that names the likely cause, mentioning suspension and auth as the two candidates, rather than letting `json.load` fail
* The live tests skip with that reason when the instance is unreachable or suspended, so an expired PDI reports as skipped and not failed. Skipped is the honest state: the test did not run, it did not fail
* `Config` stops exposing the password through `repr` or `str`. Redact it, with a test asserting the redaction, since this will otherwise regress the next time the dataclass is touched
* Confirm the current password is not in any committed file or in `evals/results/`, and rotate it if the leak reached anywhere outside a local terminal
* `.env.example` unchanged in shape, so nothing about setup gets harder
* **Fail fast after the first timeout.** *Corrected 2026-10-10: this criterion originally said there was no request timeout at all. That was wrong.* `servicenow.TIMEOUT_SECONDS = 20` *exists and every* `urlopen` *uses it.* What the 124s run actually shows is six tests each waiting the full 20 seconds independently, because the module-scoped fixture has no memory that the instance already timed out once. The defect is the absence of fail-fast, not of a timeout. Make the first timeout or non-JSON body skip the whole module, rather than letting each test rediscover it
* **Guard invariant 7 with a test.** Found writing PM-38: `core.py` imports nothing from MCP, which is what invariant 7 requires, but it is asserted only in a docstring. A future `import mcp` would pass CI. Add a test that fails if `practice_memory.core` (or anything it imports) pulls in `mcp`. Folded in here because this is the story about making the tests honest, and a three-line test does not earn its own story

Small and real. It is also the only defect in this project found by the passage of time rather than by testing, which earns it a line in the retrospective.

Estimate: 1h

---

**Done 2026-11-04,** `ff165fd`**, except one item that needs the owner:** changing the `pmem.mcp` password, which reached this session's output. The check that the password is in no committed file stayed pattern-based (D-79), because reading `.env` is blocked.

### PM-35. Settle the three deferred decisions, because their trigger will never fire ✅

ARU-76 · Low · Done

Three items are carried rather than decided, and each was deferred against a condition that D-78 has now made impossible. The practice never arrives, the corpus will not reach 50 notes with one author by November, and there is no second instance to decide on. A deferral whose trigger cannot fire is not a deferral, it is an open question pretending to be managed.

Decisions, mostly not code. The output is DECISIONS.md entries. Any code that follows should be small, and if it is not, that is a finding worth recording instead.

**1. The eight empty columns** (carried debt 2). The stated plan was "a deliberate look at 50 notes: a field still empty then is either missing a trigger, as `integration_type` was before D-61, or surplus." The corpus is 33 and will stay near it. So look now, at 33, and rule on each of the eight: keep with a named trigger that would populate it, or drop it. Note `symptom` is empty on Plays by design and is not one of the eight to question (D-74 context). Dropping a column is cheap; defending an empty one in an interview is not.

**2.** `classification` **is a marker, not a control** (carried debt 3, D-60). Nothing enforces it. Either enforce it, or write the entry saying it is advisory by design and why that is acceptable for a single-author corpus. The second is probably right and takes ten minutes. Leaving it as a noted gap is the only wrong answer.

**3. PM-27,** `roadmap_signal` **as a searchable facet** (ARU-68). Parked with no milestone, which means `export_from_linear.py` omits it from the repo entirely, so it is invisible to anyone reading the plan. Decide it: build it into M7, or cancel it with a reason. PM-33 may force this, since thin `roadmap_signal` content is one of its candidate causes for Q21. Sequence PM-33 first and let the evidence choose.

Acceptance criteria:

* One decision entry per item, each naming what the deferral was waiting for and why that condition is now unreachable
* Every one of the eight columns individually ruled keep-with-trigger or drop, listed by name, no collective verdict
* ARU-68 ends this story either on a milestone or cancelled, never parked
* Any column actually dropped is removed from Fluent, verified against `sys_dictionary`, and reflected in `docs/field-note-template.md`
* Carried debt items 2, 3 and the PM-27 line are struck from CLAUDE.md, because the point is to stop carrying them

Estimate: 1.5h

---

**Done 2026-11-04 (D-82).** Four empty columns, not eight, each ruled on and all kept with a named trigger, with `recurrence_count` fixed by PM-32. `classification` stays advisory. PM-27 cancelled.

### PM-36. Final eval run on the closing corpus, both layers, same day

ARU-77 · Medium · In Progress

The closing numbers. Everything in M8 quotes these, so they are measured once, after M7's code changes land, and not revised afterwards.

The last run was 2026-08-30 on 33 notes: retrieval 69% exact, 83/60 recall and precision, 60% abstention; answer layer 95% abstention, synthesis answered 7 of 7 and cited expected evidence on 6. PM-32 changes ranking inputs by giving `recurrence_count` real values, PM-33 may fix a retrieval defect, and PM-35 may drop columns that `_haystack` reads. Any of those moves the numbers, so the August run cannot be the one that ships.

Both layers on the same corpus on the same day, which is the discipline D-76 established and the thing that made the August measurement trustworthy.

Acceptance criteria:

* `tools/run_eval.py` against the final corpus, written to `evals/results/` as a new dated file, never overwriting an existing one
* `tools/judge_answers.py --emit` then `--score`, graded by a grader with no access to `golden_questions.json`, per D-53 and the method D-76 used
* Both result files dated the same day, and the corpus size stated in the filename as the existing ones do
* A regression against the August baseline is a finding to explain, not a number to improve. If retrieval drops because a column was dropped in PM-35, that is the answer and it gets written down
* `golden_questions.json` is not edited. A 45 question set tuned after seeing the results measures nothing
* If PM-33 concluded the Q21 mark scheme was wrong, that correction happens before this run and is recorded, not applied silently to the score

Blocked by PM-32, PM-33 and PM-35. This is the last story in M7 and the gate into M8.

Estimate: 1.5h

---

**Mostly done 2026-11-04 (D-84).** Retrieval re-measured: exact 71, recall 87, precision 61, abstention 60. The grading pack matches August on 44 of 45 questions, so those verdicts carry over rather than being graded again the same day. **Open:** an independent grade for Q21, and a retrieval re-run after PM-32 deploys.

## M8 Documented and closed

The project can be read, understood and spoken about by someone who was not here, including Arun in six months.

The raw material is already strong and currently unusable for speaking: 78 decision entries across 1368 lines, two eval layers, and roughly a dozen defects each with a real story. None of that is in a form you can talk from. This milestone extracts it.

Primary audience is an interviewer, so the test for every document is whether it survives being questioned: a claim with a number behind it, a trade-off with the rejected option named, a defect with what it taught.

Exit: README is the front door and is accurate, the architecture is one diagram plus one page, the decisions are distilled to roughly a dozen with evidence, the measurement story is written including where it was wrong twice, the limits are stated plainly, and the project is formally closed.

*6 stories, 11h 30m.*

### PM-37. Rewrite README as the front door ✅

ARU-78 · High · Done

README.md is the first thing any reader sees and it is badly wrong. It currently closes with "**PM-1 done:** the laptop permits a local MCP server. Next: PM-2, the walking skeleton." The project is 25 of 28 stories done with two measured eval layers. A reader who stops at the README concludes the project never started.

It is also written for the wrong reader. The current text pitches the problem to a practice lead who might sponsor it. The actual reader is now an interviewer, or Arun in six months, and both want to know what exists and whether it works before they want the pitch.

Keep the problem statement. It is good, it is concrete, and "six months later someone else hits the same wall and starts over" is the right opening line. Everything after it needs replacing.

Acceptance criteria:

* Accurate status in the first screen: what is built, what it measures, what is deliberately not built
* The closing numbers from PM-36, with the one-line reason retrieval and answer-layer scores differ, because a reader seeing 69% without that context reads it as a weak result
* Architecture in three or four sentences with the rendered diagram from PM-38 inline
* How to run it: install, env, start the server, run the tests, run the eval. Commands that work, verified by running them from a clean shell
* Honest scope note replacing the "50 person practice" framing. D-18 said design intent, D-78 makes it final: this is a single-user system built to a practice-scale design, and saying so plainly is stronger than implying a rollout that never happened
* Links to the four docs a reader should go to next, in the order they should read them
* No stale "next story" line. The README stops tracking progress; Linear does that

Estimate: 1.5h

### PM-38. One architecture page, one rendered diagram ✅

ARU-79 · Medium · Done

`docs/architecture.mmd` is the canonical diagram source and CLAUDE.md says everything renders from it. Nothing renders from it. It is 2295 bytes of Mermaid that no reader can see without pasting it somewhere, and there is no prose page explaining the data model or the request path.

The target is the whiteboard version: what someone needs to redraw this from memory after two minutes of reading. If the page cannot be absorbed in two minutes it has failed, regardless of how complete it is.

Acceptance criteria:

* `docs/architecture.mmd` reviewed against what was actually built, since it predates M3 through M6 and may describe an earlier design. Correct it before rendering, and note any drift found, which is itself worth a line in the retrospective
* Rendered to SVG or PNG, committed, and referenced from README and from the architecture page. Make the render a command in `tools/` or a documented one-liner so it cannot silently go stale again
* `docs/architecture.md` covering: the four tables and why the field note is the atomic unit; the five MCP tools and the one prompt; the request path from a question in Claude to a cited answer; where the retrieval logic lives and why `core.py` imports no MCP (invariant 7); the capture path and the Draft-to-Published curator gate
* The ServiceNow-specific parts named precisely: scoped app `x_snc_pmem`, Fluent source control, the Table API, ACLs and the service account, Data Policy versus UI Policy. These are the parts an interviewer will probe and vagueness here is expensive
* Every invariant mapped to the thing that enforces it, including the two that are enforced by convention rather than code after PM-35 decides them
* Trade-offs stated inline where the design is unusual, especially retrieval being lexical with no vector index, since that is the first thing anyone will ask about

Estimate: 2h

---

**Done 2026-10-07**, commit `b2e53a7`. `docs/architecture.md` (318 lines), corrected `architecture.mmd`, rendered `architecture.svg`, and `tools/render_diagram.sh`.

**Drift found, and it was worse than "may describe an earlier design".** Five things:

1. A whole `FUT` subgraph of the practice instance, a hosted server and 50 licensed consultants, cancelled by D-78.
2. The write path drawn as the capture Skill, which is PM-18 and unbuilt.
3. "Eval harness, 30 golden questions" against 45 across two layers.
4. **"Weekly digest + recurrence report", which was never built at all.** The only surviving mention of "weekly" in the codebase is a comment about the reject list moving *away* from a weekly pass.
5. Curator triage drawn as "dedupe, link, publish" when dedupe and link need `duplicate_of` (PM-32).

Added because they are load-bearing and were missing: `core` as its own layer with the three non-MCP callers that justify invariant 7, and the Fluent source feeding both the instance and `taxonomy.py`.

**Three render attempts.** The first failed to parse on bare `%%` lines. The second drew the store left of the server so the flow read backwards, at 2963px wide. The third inverted the entire layout under `flowchart TB`. Cause in both layout cases was the content-backlog loop drawn as an edge: the cycle makes dagre invert ranks. The diagram is strictly acyclic now, the loop lives in the prose, and the `.mmd` carries a warning for whoever adds the next edge.

**The invariant table is the part worth reading.** Two of seven are enforced only by convention, which the criterion anticipated but for different reasons than PM-35:

* **Invariant 1** (atomic unit): nothing structural stops a multi-lesson note. Only the quality bar asks.
* **Invariant 7** (core imports no MCP): true in fact, asserted in a docstring, **guarded by no test**. A future import would pass CI. This is the D-70 shape again and is a candidate for a 3-line test, deliberately not added here to keep a docs story a docs story.
* **Invariant 6** is not enforced at all (PM-32).

mermaid-cli was installed via npx with the user's approval. 169 tests pass; the live-instance file was excluded because the PDI is still suspended.

### PM-39. Distil 78 decision entries into something speakable ✅

ARU-80 · High · Done

The highest-value story in M8. DECISIONS.md is 1368 lines across 78 entries and it is the best thing in this repo, but nobody can talk from it and nobody will read it. The job is extraction, not summary: pick the entries that carry a transferable lesson and write them so each survives being questioned.

`docs/engineering-narrative.md`. Target twelve to fifteen decisions and five defect stories, every claim carrying its evidence and its D-number so the long form is one click away.

The decisions that probably earn a place, to confirm against the log rather than take as given: the field note as the atomic unit (D-01); a custom scoped table over `kb_knowledge` (D-02); a custom MCP server over a platform AI feature and the licensing reason (D-03, D-22); retrieval core as plain functions with MCP as a thin wrapper (D-04, invariant 7); faceted lexical retrieval with embeddings gated on eval evidence (D-05); duplicates linked and counted, never deleted (D-06); abstention as a first-class output (invariant 4); create and write split so the write tool structurally cannot edit history (D-41); the eval set as data rather than prose (D-46); the OR clause plus IDF-weighted ranking and the floor measured by sweep, not intuition (D-47, D-74); the grader who cannot see the mark scheme (D-53, D-76); and twenty negatives tagged by kind (D-51).

The defect stories, which are the stronger material because they are specific:

1. **D-39.** Missing field-level ACLs meant every logged row was blank while the API returned 201. The status code agreeing with you is not evidence. PM-34 found the same shape again in October with a 200 carrying HTML.
2. **D-51 and D-76 together.** Measuring a pipeline at the wrong stage, twice. Retrieval scored synthesis at 43% while the answer layer answered 7 of 7. Lead with this one: being caught twice by your own metric and then fixing the metric is a better answer than any clean result.
3. **D-63 and D-77.** The API and form paths disagreeing, a form path no test had ever taken, and a blind fix that turned out to be right. Also the finding that opening a ServiceNow form consumes a number.
4. **D-70 and D-74.** A rule implemented in one of two paths is a rule that does not hold. Twice: fixture and live search as separate paths with tests on the wrong one, then D-48's facet rule living in `_rank` while `_encoded_query` never learned it.
5. **D-75.** An absent aggregation in the eval report, found by a second reader and not by the author rereading it. Absence is harder to see than error, which is an argument for a second reader rather than a more careful first one.

Acceptance criteria:

* Each decision gets the rejected option named, not just the chosen one. "We chose X" is unanswerable; "we chose X over Y because Z, and Y would win if W" is the actual skill being demonstrated
* Each defect story gets what it cost, how it was found, and what changed as a result
* Honest about what was wrong, including the three decisions that were later reversed or corrected. A log that only records successes is not a decision log
* Every claim traceable to a D-number or an eval result file
* Readable end to end in fifteen minutes
* No new analysis invented here. If a claim is not already in DECISIONS.md or `evals/results/`, it does not belong in this document

Estimate: 3h

---

**Done 2026-10-07**, commit `89d582f`. `docs/engineering-narrative.md`, 658 lines.

Delivered: 13 decisions (consolidated from the \~20 candidates listed above, each citing 2 to 3 entries), 5 defect stories, 4 reversals, and the closing numbers from both result files.

Two departures from the brief, both deliberate:

1. **A fourth part was added: "Four things I got wrong and reversed."** The criterion asked for honesty about reversed decisions and the cleanest way to meet it was its own section rather than asides inside the decisions. Covers the three-step Linear reversal (D-14/16/21), the rolling release window that was safe only by accident (D-58/59), clone preservers that deployed without error and created nothing (D-11/27), and choice labels settled by a requirement rather than by elegance (D-33/35).
2. **It is \~6000 words, so 20 to 25 minutes rather than the 15 in the criterion.** Not padded; every section is load-bearing. The structure is readable in parts, and the fix if 15 minutes is the real constraint is to cut Part 3 and three of the thirteen decisions. Flagged rather than silently missed.

One claim was corrected during the write: an early draft said every retrieval defect was found by reading an inspectable encoded query. Only D-74 was. D-70 came from a code audit and D-73 from an eval sweep.

Forward links to `results.md` (PM-40) and `limits.md` (PM-41) are marked pending rather than left dead.

### PM-40. Write the measurement story, including where it was wrong twice ✅

ARU-81 · Medium · Done

`docs/results.md`. The eval design and what it found, written for a reader who wants to know whether the numbers mean anything before they care what they are.

This is a separate document from PM-39 because it answers a different question. The narrative answers "what did you decide and why"; this answers "how do you know it works". Most portfolio projects cannot answer the second at all, which is why it is worth its own page rather than a section.

The spine is the thing this project learned twice and the hardest part to explain quickly: **a retrieval metric demanding an exact set match is a floor on system quality, not an estimate of it.** Synthesis scored 43% at retrieval while the answer layer answered all 7 and cited expected evidence on 6, because a synthesis answer needs enough evidence, not all of it. Abstention showed the same gap, 60% against 95%. Both times the instinct was to go tune retrieval, and both times that would have been optimising a number that was already fine.

Acceptance criteria:

* The eval set explained as a design artifact: 45 questions, 20 negatives tagged `out_of_domain`, `adversarial`, `in_domain_gap` and `wrong_kind`, and why five negatives were too few to measure anything (they moved the score in 20-point steps, per D-51)
* Why there are two scores and what each one can and cannot see, which `evals/README.md` already covers and this should link to rather than restate
* The closing numbers from PM-36 by class, with the August run shown alongside so the trajectory is visible
* The negative breakdown, which is the most informative table in the project: lexical retrieval handles "not our domain" at 100% and "our domain, different question" far worse. Say plainly what that implies and what it would take to fix
* How abstention is actually enforced, since invariant 4 claims 100% and the measured number is lower. The gap between the design target and the measurement is the honest content here
* The grading method and its one weakness: the grader could not see the mark scheme, but this session passed it the prompt (D-76)
* What the numbers do not cover: no latency measurement, no measurement with more than one author, a 33 note corpus, and an eval set written by the same person who built the system

Blocked by PM-36.

Estimate: 2h

### PM-41. State the limits and what you would do differently ✅

ARU-82 · Medium · Done

`docs/limits.md`. The shortest document in M8 and the one most likely to be the difference in an interview, because volunteering a limit before being asked is the clearest signal that you understand your own system.

Two halves, kept separate because they are different claims. **Limits** are true of the system as shipped. **Retrospective** is what you would change with the time again. Conflating them turns an honest limit into an excuse.

Limits to state plainly, each with the reason it was accepted rather than fixed:

* One author, one dev instance, a local stdio MCP server. Nobody else has ever used it, so every usability claim is untested (D-18, D-78)
* 33 field notes. Every retrieval number is measured at a corpus size the design was not aimed at, and the design explicitly targets 200 to 600
* The eval set was written by the person who built the system, which is the weakest link in every number in `docs/results.md`
* No stemming in retrieval, so "migration" does not match "migrate" (D-40). Known, measured, deliberately unfixed
* Lexical retrieval fails `adversarial` and `in_domain_gap` negatives badly, which is the measured shape of its weakness (D-51)
* Hosted on a Personal Developer Instance that suspends itself. PM-31 mitigates the data loss; it does not make the deployment real
* No latency measurement at all
* Running on `example`, a personal instance, never on an instance the practice uses

Retrospective, which should be specific enough to be uncomfortable:

* The 18-week rollout plan and the charter were written before anything was built and then deleted. What that cost and what the signal was that they should never have existed (D-13, D-21)
* Two tables of the four carried a rule that only one code path enforced (D-70, D-74). What a reviewer would do differently from the start
* The form path went untested until PM-30, one story before the project closed, and a D-63-class defect had already proved the paths could disagree
* Five negatives in the first eval set, which could not resolve a 20-point change (D-51). Eval sizing as a design decision rather than an afterthought
* Whether the ServiceNow-plus-MCP split earned its complexity, answered honestly. A single-user system could have been a SQLite file and a script, and the reason it is not is that the practice-scale design was the point

Acceptance criteria:

* Nothing in the limits section contradicts a claim made in README, the narrative or the results page. Cross-check all four before closing
* Each limit names why it was accepted, not just that it exists
* The retrospective does not relitigate decisions that were right. It covers what you would change
* No hedging language. A stated limit that is immediately softened reads worse than the limit itself

Estimate: 1.5h

---

**Done 2026-10-07**, commit `15ce1d7`. `docs/limits.md`, 227 lines, and it is the shortest document in M8 as intended (architecture 326, narrative 659).

**A figure in this story's own brief was wrong and is corrected in the doc.** The brief said "lexical retrieval fails `adversarial` and `in_domain_gap` negatives badly (D-51)". That is D-51's 27-note measurement and it no longer holds. On the closing corpus `in_domain_gap` is **100 percent** at retrieval, fixed by D-73's coverage weighting and D-74's plural folding. **Adversarial is the only weak class**, 16.7 at retrieval and 83.3 at the answer layer. The stale number had been repeated in planning more than once, so the correction is recorded in the doc rather than silently applied.

Two additions beyond the brief, both found while writing PM-38 and worth stating as limits:

* Invariants 1 and 7 are enforced by convention rather than code. Invariant 7 in particular is true but guarded by no test, so a future `import mcp` in `core.py` would pass CI.
* The retrieval thresholds sit at the resolution limit of a 45 question set, which `core.py` already states beside the constants but which no document had surfaced.

The retrospective runs to six items rather than the brief's five. The added one is D-73's reused constant: a number swept as a fraction of words, carried over unchanged when weighting made it a fraction of weight. A constant is measured against a definition, and changing the definition voids the measurement.

**The complexity question is answered rather than dodged.** No, ServiceNow plus a custom MCP server did not earn its complexity for one person storing 33 notes; a SQLite file and a script would do it. It earned it for the purpose, which is the defensible claim, and the overhead is what produced the defect material in the narrative.

Cross-checked against the narrative, the architecture page and README per the criterion. Adversarial figures now use one precision across all three. The three forward links to `limits.md` elsewhere in the docs are now live; only `results.md` (PM-40) remains pending.

### PM-42. Close the project, and publish the revision page

ARU-83 · Low · In Progress

The last story. Two parts: make the repo's own bookkeeping true, and produce the one thing the repo cannot be, which is a page you can revise from on a phone.

**Close the repo honestly.** A project that stops being worked on without saying so reads as abandoned, and the difference between "abandoned" and "closed deliberately" is this story.

* CLAUDE.md status section rewritten: 28 of 28, the closing numbers, carried debt empty or each item pointing at the decision that accepted it
* `docs/migration-log.md` closed with a final entry. Its stated purpose was "what the practice instance needs, fill in DURING each build session" and D-78 removes the practice instance. It is not deleted: it is 132 lines of session-by-session evidence of exactly the discipline this project is meant to demonstrate. Retitle it as a build log and say in its header what it was for and why it stopped
* `docs/solution-design.md` gets a closing note at the top, not a rewrite. Its parked rollout sections and ADR-004's "phase-3 option" language now describe a future that was cancelled. One paragraph saying so is honest; editing 562 lines to pretend the plan was always this is not
* `docs/phase1-stories.md` regenerated, final, and `--check` clean
* The open questions section in CLAUDE.md emptied. Both D-20 questions are now answered: the migration mechanism is cancelled, the data path is PM-31
* Full test suite green, with the live tests skipping cleanly if the PDI has suspended itself again (PM-34)

**Publish the revision page.** One Artifact, built from the four M8 documents, private by default.

* The narrative, the architecture diagram, the closing numbers and the limits on one page, structured for revision rather than for reading start to finish
* Readable on a phone, since that is where revision actually happens
* Built from the repo docs, not written fresh. The repo stays the source of truth and the page is a view of it. If they disagree, the page is wrong
* Client names from field notes are not on it. The data restriction applies to a published page more than to anything else in this project

Acceptance criteria:

* No document in the repo claims a status that another document contradicts
* A reader who has never seen the project can get from README to understanding what it does and whether it works, without opening DECISIONS.md
* The project is marked complete in Linear with all 34 stories in a terminal state, none left in Backlog
* The revision page link recorded in README or CLAUDE.md so it is findable in six months

Estimate: 1.5h

## Not on a milestone

- ARU-68 PM-27. Make roadmap_signal a searchable facet
