# Build log: what `example` needed, session by session

> **Closed 2026-11-04.** This began as the checklist for moving to the practice instance. D-78 cancelled
> that move, so the sections below no longer describe a plan. Sections A to E are still a useful
> checklist for installing on another instance, alongside the setup steps in the README.

**Why this file exists.** The app is built on `example` (personal, single-owner) and will move
to the practice instances (practice dev → practice UAT → practice prod), where the practice has logins
and Claude Enterprise. Nothing about that move is automatic. This file is the running record of
everything the target instance needs, captured **as it is built**, not reconstructed afterwards.

**The rule that makes this necessary:**

> Update sets carry **configuration**. They do not carry **data**.
> Anything in section C has to be moved deliberately or it is silently lost. See D-20.

**How to use it.** Every time you create something on `example`, add a row here in the same
sitting. A row added later from memory is a row that is probably wrong.

---

## A. Prerequisites on the target instance

Check these on practice dev **before** attempting any install.

| # | Item | Needed because | Confirmed on practice dev |
|---|---|---|---|
| A1 | Release / patch level ≥ `example` | The practice instance is currently *newer*, so this direction is safe. Re-check if that changes | ☐ |
| A2 | Plugins / store apps | None activated so far | ☐ |
| A3 | Scope `x_snc_pmem` unused on target | Verified free on `example` (0 rows in `sys_db_object`). **Prefix is `x_snc_`, not `x_pm_`**: the instance sets `glide.appcreator.company.code = snc` and scoped apps must use it. Permanent per D-10 | ☐ |
| A4 | Admin or app-creation rights | Confirmed held on practice dev | ☑ |
| A5 | **Basic-auth gate** | `example` enforces `SNCRestrictBasicAuth`: REST needs the `snc_basic_auth_api_access` role. Check whether the practice instance enforces it too, and grant the role to the service account there. See D-28 | ☐ |

**Plugins activated so far:** none.

**Confirmed absent on `example`:** MCP Server Console / Action Fabric (`sys_plugins` query returned 0). This is the empirical half of D-22.

**Deployment auth:** now-sdk credential alias `example`, basic auth as `admin`. **Each target instance needs its own alias.** This is the deployment credential and is deliberately not the read-only service account the MCP server uses at query time (PM-8).

---

## B. Configuration: travels in the update set / Fluent deployment

| # | Artifact | Created on | Notes | In update set |
|---|---|---|---|---|
| B1 | Scoped app `Practice Memory`, scope `x_snc_pmem` | 2026-08-27, local only | Built, **not deployed**. `scopeId` is local until first install | ☐ |
| B2 | Table `x_snc_pmem_field_note` | 2026-08-27 | All four tiers plus `number`. `constraint` mandatory on purpose. **Numbering needs three things, not one:** an explicit `number` column, a dynamic default on it, and the call **qualified as `global.getNextObjNumberPadded()`**. Unqualified works over REST and fails on the form inside a scoped app (D-63). `autoNumber` alone only writes the `sys_number` config and numbers nothing. Copied from `task.number` | ☐ |
| B3 | Table `x_snc_pmem_retro_session` | 2026-08-28 | Deployed. 12 columns, none mandatory. Field note's `retro_session` is `mandatory=false` (invariant 2) | ☐ |
| B4 | Table `x_snc_pmem_question_log` | 2026-08-28 | Deployed, all 8 fields. `question_text` mandatory. `asked_by` is a string, not a sys_user reference, because the server authenticates as one account | ☐ |
| B5 | Table `x_snc_pmem_taxonomy_module` | 2026-08-27, local only | Created in PM-3 because `field_note.module` references it. Table is config; **its rows are not** → see C1 |  ☐ |
| B6 | Choice lists (`sys_choice`) | 2026-08-28 | 10 fields, 62 values. Frozen per D-32 | ☐ |
| B7 | Roles `x_snc_pmem.reader`, `.contributor`, `.curator` | 2026-08-28 | Deployed. Nested: curator contains contributor contains reader. Role names cannot be renamed once saved | ☐ |
| B8 | ACLs | 2026-08-29 | 22 deployed. **Create is on reader, write on contributor** so the MCP write tool cannot edit existing notes (D-41), including **field-level (`field: '*'`) create and write on every writable table**. Without those, columns are dropped silently and inserts still return 201 (D-39), all active, every one role-gated. read=reader, create/write=contributor, delete=curator everywhere (invariant 6). Taxonomy write is curator-only. Question log create is granted to **reader** so the server can log while staying read-only elsewhere (D-30); its write and delete stay with the curator | ☐ |
| B9 | ~~Clone data preservers~~ | 2026-08-28 | **Not possible from the app.** `sys_data_preserver` does not exist on `example` (Table API returns "Invalid table"), so it cannot be defined in Fluent and shipped. Moved to D6 as a manual step on each target. See D-27 |
| B10 | Business rules / script includes | | | ☐ |
| B11 | Form and list layouts | 2026-08-29 | Deployed. 4 forms, 8 sections, 4 default-view lists, all declared in Fluent under `servicenow/src/fluent/ui/`. `Form()` and `List()` are first-class Fluent APIs, so this is config that travels and needs no step in section D. **Personalised list layouts do not travel and do not get overwritten:** a `sys_ui_list` row with `sys_user` set beats the global one for that user only (D-55) |  ☐ |

---

## C. Data: does NOT travel. Export and import deliberately.

**This is the section that gets forgotten.** Everything here is records, not configuration.

| # | Data | Volume | How it moves | Done |
|---|---|---|---|---|
| C1 | ~~`x_snc_pmem_taxonomy_module` rows~~ | 10 modules | **No longer a migration step.** Shipped as Fluent Records, so they install with the app on every target (D-31). This was the worst trap in this file and it is now closed |  ☑ |
| C2 | `x_snc_pmem_field_note` records. **Exclude everything with `source=seed`** (D-45): 20 synthetic notes exist for retrieval testing and must not travel | 15 seeded (PM-13) | Dev seed data. Decide per environment: practice dev probably wants it, **practice prod starts clean** | ☐ |
| C3 | `x_snc_pmem_retro_session` records | few | Only if referenced by migrated notes | ☐ |
| C4 | `x_snc_pmem_question_log` rows | grows | Do **not** migrate. Instance-specific telemetry | n/a |

**Ordering no longer matters for C1**, since the modules install with the app (D-31). It still matters that C3 precedes C2 where notes reference sessions.

---

## D. Manual setup: travels by neither route

Recreate by hand on each target instance.

| # | Item | Notes | Done |
|---|---|---|---|
| D1 | Service account for REST **and drafts** | 2026-08-28: `pmem.mcp` on `example`. Read-only, `web_service_access_only=true`. Roles: `x_snc_pmem.reader` + `snc_basic_auth_api_access` (D-28). **New credentials per instance.** Verified: 200 on all three app tables, 403 on create | ☑ (example) |
| D2 | `.env` entry for the target host | 2026-08-29: done. `PM_MODE` + `SN_INSTANCE` + `SN_MCP_USER` + `SN_MCP_PASSWORD`. Pointing at the practice instance is a config change, covered by a test | ☑ |
| D3 | User group holding `x_snc_pmem.reader` | On the practice instance this is real people, unlike `example` | ☐ |
| D4 | Read audit on Restricted classification | | ☐ |
| D5 | Scheduled export job | The backstop from D-19 | ☐ |
| D6 | **Clone data preservers** on every `x_snc_pmem_*` table | Create by hand on practice dev, UAT and prod. A refresh there destroys every record (D-11). Cannot ship with the app, see B9 and D-27 | ☐ |

---

## E. Post-migration verification

Run in order. Each one has caught a real class of failure.

| # | Check | Pass |
|---|---|---|
| E1 | App installs with no errors, all tables present | ☐ |
| E2 | `x_snc_pmem_taxonomy_module` has **one row per `Record()` in `taxonomy-data.now.ts`** after install, proving D-31 shipped them. Count the source, do not trust a number written here: it said 15 for two days after the taxonomy was cut to the Employee Workflows modules (D-66). 10 today | ☐ |
| E3 | Choice lists populated on every facet field. `practice_memory/taxonomy.py` is generated from the same source, so `python3 tools/generate_taxonomy.py --check` states the expected shape: 10 fields, 63 values today | ☐ |
| E4 | A field note saves with **no** retro session attached | ☑ on example |
| E4b | A newly created note gets an `FN` number | ☑ on example (FN0001001) |
| E5 | REST `GET /api/now/table/x_snc_pmem_field_note` returns 200 as the service account | ☑ on example |
| E5b | Service account **cannot** create (expect 403) and cannot read `sys_user_role` | ☑ on example |
| E5c | Check what the account can see beyond the app. On `example` `sys_user` returned real rows; `incident` and `sys_properties` were ACL-filtered to empty. See D-29 | ☐ on the practice instance |
| E6 | A **real non-admin user** sees only what ACLs permit (impossible on `example`) | ☐ |
| E7 | MCP server pointed at the target returns records | ☑ on example (FN0001001 via live MCP call) |
| E7b | ~~Service account can read `sys_choice`~~ **Not needed.** Taxonomy and labels are generated from the Fluent source into `practice_memory/taxonomy.py` (D-35), so nothing is read from `sys_choice` at runtime | ☑ |
| E8 | Eval set re-run; score recorded against the new instance and corpus size | ☐ |

E6 is the one `example` cannot test. It is the strongest argument for migrating to practice dev
early rather than at the end.

---

## Running log

Append an entry per build session. Date, what was created, anything the target will need.

| Date | Story | What was created | Rows added above |
|---|---|---|---|
| 2026-08-27 | none | Log created. Nothing built on the instance yet. | none |
| 2026-08-27 | PM-3 | Fluent project in `servicenow/`, scope `x_snc_pmem`. Field note and taxonomy module tables defined and **built locally**. Instance still untouched. | A2, A3, B1, B2, B5, D1 |
| 2026-08-28 | PM-4 | Invariant 2 proven live: a note saved with `retro_session` empty, `state` and `classification` defaulted. Caught a PM-3 defect: `autoNumber` was set with no `number` column, so nothing was numbered. Column added and deployed; numbering unverified until the next insert. | B2, E4, E4b |
| 2026-08-29 | PM-13 | 20 seed notes added (FN0001009-28), `source=seed`, demo users as authors. Every owned module now has coverage so `module=` filtering is testable. Taxonomy gained a `seed` source value. | C2 |
| 2026-08-29 | PM-13 | 7 of 15 notes captured through `draft_field_note`. All four types represented. 6 remain in Draft awaiting a curator publish. Two outstanding: `ask_me_about` is inconsistent, and `duplicate_of` was never built so the recurrence pair cannot be linked. Tracked on ARU-56. | C2 |
| 2026-08-29 | PM-16 | `draft_field_note` live. Create granted to reader, write withheld: create 201, PATCH 403, DELETE 403 verified. Receipt is read back before being returned (D-42). 84 tests. | B8, D1 |
| 2026-08-29 | PM-12 | Question logging live and verified by reading values back. Found and fixed D-39: missing field-level ACLs meant every logged row was blank while the API returned 201. Also D-40, word-level text matching. 71 tests. | B8 |
| 2026-08-29 | PM-10 | `list_taxonomy` and faceted `search_field_notes` live. Taxonomy generated from Fluent (D-35), so labels resolve offline and E7b is moot. Published-only gate verified: drafts are not served. 38 tests. | E7b |
| 2026-08-29 | PM-9 | Fixture/live swap done. MCP server in live mode returned FN0001001 from the instance. 27 tests. Found: the Table API will not resolve this app's choice labels (D-33), and `sys_choice` is 403 for the service account. | D2, E7, E7b |
| 2026-08-28 | PM-4 | Numbering fixed and verified: FN0001001. Needed a dynamic default on the `number` column, not just the column. M2 now complete, 6 of 6. | B2, E4b |
| 2026-08-28 | PM-6 | Taxonomy complete: 10 choice fields, 62 values, plus 15 module rows shipped as Fluent Records. C1 closed. Added `integration_type`, `release_family`, `source`, `roadmap_signal` to the field note. | B2, B6, C1, E2 |
| 2026-08-28 | PM-5 | `x_snc_pmem_question_log` deployed with 4 ACLs. Verified as `pmem.mcp`: 201 log create, 403 note create, 403 log delete. One verification row left in the log, delete it in the UI if you want the table clean. | B4, B8 |
| 2026-08-28 | PM-8 | Service account `pmem.mcp` verified: 200 read on all three app tables, 403 on create. Confirms the ACLs from PM-7 and the D-28 gate fix. `sys_user` visibility noted as D-29. | D1, E5, E5b, E5c |
| 2026-08-28 | PM-7 | 3 roles and 12 ACLs deployed and verified by name, not by count. Done ahead of PM-8 because a service account cannot be scoped to roles that do not exist. | B7, B8 |
| 2026-08-28 | PM-4 | `x_snc_pmem_retro_session` deployed, 12 columns, none mandatory. Optional `retro_session` reference added to the field note. Live insert blocked by the basic-auth gate, see D-28. | A5, B3, D1 |
| 2026-08-28 | PM-3 | **Deployed.** App `Practice Memory` v0.0.1 live, both tables created, 25 columns, 6 mandatory, auto-number FN+7. Clone preservers attempted and found impossible here. | B1, B2, B5, B9, D6 |
| 2026-10-10 | PM-31 | **Corpus exported to `data/corpus.json`, the first copy of the data that is not on `example`.** 33 field notes (13 real, 20 seed), 10 taxonomy modules, 0 retro sessions, 0 question log rows. Both tables held rows in August (34 and 1) and read empty as the service account after the instance came back. **Why is unexplained:** the likely cause is the hand clean-up D-62 and D-77 asked for, but that was never confirmed. 0 values redacted: `client` is empty on all 33 notes and all 33 are `internal_practice` (D-79). Re-running produces a one-line diff, the timestamp. | none |
| 2026-11-04 | PM-31 | Restore tool written and probed: a Draft copy of FN0001028 (FN0001042, PMEM-TEST) written under a chosen sys_id, with every field read back equal. It is not served by search and is not exported. **It stays on the instance until a curator deletes it.** A true delete-then-restore was not run: the service account cannot delete. | none |
| 2026-08-29 | PM-14, PM-15 | 27 notes published (7 ad_hoc, 20 seed), all 10 modules, all 4 types. 45 question eval set. Retrieval baseline: 42% exact, 68% recall, 25% abstention. Answer layer graded offline against a pack, no API key: 95% abstention. Both result files are in `evals/results/`. 145 tests. | C2, E |
