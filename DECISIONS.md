# Practice Memory: decision log

Append only. One entry per choice a future session might want to reverse.
Never edit an entry. Supersede it with a new one and reference the old.

Format: **D-NN** title · date · decision · why · what would reverse it

---

**D-01 · The field note is the atomic unit** · 2026-08-26
One lesson per record. The retro session is an optional container, never a required parent.
*Why:* a record holding six lessons cannot answer a question about lesson four. Five sixths of
it is noise to the searcher. Also, lessons arrive from escalations and ad hoc moments, not only
from meetings.
*Would reverse it:* nothing plausible. This is the core of the design.

**D-02 · Custom scoped table, not `kb_knowledge`** · 2026-08-26
*Why:* knowledge templates enforce structure into HTML inside the article body, not typed
columns. Facets would live inside prose and retrieval collapses to text parsing.
*Would reverse it:* if facet filtering proves unnecessary at the real corpus size.
*Note:* a sanitised subset can be published to `kb_knowledge` later as a one way derived view.

**D-03 · Custom MCP server, not a platform native AI feature** · 2026-08-26
*Why:* Now Assist licensing is unconfirmed and we deliberately do not depend on it. A purpose
built server gives exact control over tool shape, result compaction, and logging.
*Would reverse it:* Now Assist becoming available and outperforming on the eval set.

**D-04 · Retrieval core is plain functions, MCP is a thin wrapper** · 2026-08-26
*Why:* the same four functions must be callable by an export job or a ServiceNow script without
change, because the delivery channel to 50 users is not yet decided.
*Would reverse it:* nothing. This is what makes the channel question deferrable.

**D-05 · Faceted retrieval, embeddings deferred** · 2026-08-26
*Why:* 200 to 600 records. Metadata filtering plus LLM synthesis beats vector search at this
size and is debuggable.
*Would reverse it:* eval showing recall failures that facets cannot fix.

**D-06 · Duplicates are linked and counted, never deleted** · 2026-08-26
*Why:* six teams independently hitting one wall is the most valuable fact in the system.
Deleting duplicates destroys it.
*Would reverse it:* nothing.

**D-07 · Two phase fields: `origin_phase` and `detected_phase`** · 2026-08-26
*Why:* surfaced by the first real field note (HRSD scope). The mistake was made in Design and
paid for in Build. That gap is the shape of most expensive delivery problems, and it unlocks
"which design decisions cost us in build."
*Would reverse it:* if it stays unused across the first 30 notes.

**D-08 · The human writes three or four sentences, the AI fills the rest** · 2026-08-26
*Why:* a 24 field form will not be filled by consultants after a delivery week. Fields are
tiered: 5 required, the rest AI inferred and human correctable, some optional.
*Would reverse it:* AI inference proving unreliable on module and phase.

**D-09 · Record producer is one text box, a name picker, and a module dropdown** · 2026-08-26
Direct consequence of D-08. The full schema form exists only as the curator's edit view.

**D-10 · Scope prefix is chosen conservatively and treated as permanent** · 2026-08-26
*Why:* a scoped app's prefix is embedded in every table and script name and cannot practically
be changed. The display name can be changed any time, so branding stays reversible.

**D-11 · Design against instance clone from day one** · 2026-08-26
Source control via now-sdk, clone data preservers on every `x_pm_*` table, scheduled export.
*Why:* a refresh destroys the data and is the most likely way this dies quietly.
*Open:* depends on what kind of instance `example` actually is.

**D-12 · Classification is mandatory even though client names are permitted** · 2026-08-26
*Why:* permission today is not permission forever. Cost is one required field; benefit is that
a security question is answered with a design rather than a promise.

**D-13 · Org rollout is parked. This is a personal engineering project** · 2026-08-26
No deadline, no manager mandate, no pilot. Charter, RAID org dependencies, pilot phases and
rollout waves in `docs/solution-design.md` are reference, not plan.
*Why:* stated intent. The goal is to build something genuinely useful and to learn to run a
project the way an engineer does.
*Would reverse it:* a decision to take it to the practice for real.

**D-14 · Linear is populated by CSV import, not by connector** · 2026-08-26
*Why:* the Linear connector available in this environment exposes only `share_issue` and
`unshare_issue`. It cannot create, list, or update.
*Would reverse it:* a fuller Linear connector becoming available.

**D-15 · Claude may write into ServiceNow. Read only was over applied** · 2026-08-26
The read only constraint is on SharePoint, Teams, and Outlook, which are Microsoft systems
governed by IT. It says nothing about this instance, where we control the service account.
*Consequence:* a `draft_field_note` write tool is permitted, scoped to create only, state Draft,
one table, with a human publish gate.
*Sequence:* ship the read only path first, add the write tool in the next slice.

**D-16 · Linear is populated by the GraphQL API, not CSV import. Supersedes D-14** · 2026-08-26
`tools/import_to_linear.py` creates issues with a personal API key against
`api.linear.app/graphql`, reading `docs/phase1-stories.csv` as the source of truth.
*Why:* CSV import is a workspace admin operation and Arun is not a workspace admin, so that
path was unavailable. A personal API key is user scoped: it can create issues in any team the
holder can already see. D-14's conclusion that the connector cannot create issues still holds
and was re-verified; what changed is that the connector is not the only programmatic route.
*Would reverse it:* a fuller Linear connector becoming available, which would remove the need
to hold an API key at all.
*Note:* the key lives in `.env` and is gitignored. It is a credential with the holder's full
permissions, so it is worth rotating if the repo ever becomes shared.

**D-17 · Phase 1 is cut into four milestones on demonstrability, not on layer** · 2026-08-26
M1 Walking skeleton, M2 ServiceNow store, M3 Live retrieval, M4 Measured baseline. Each ends
with a stated exit criterion that can be shown to another person.
*Why:* the tempting cut is by layer, all platform work then all Python work. That produces a
project where nothing is demonstrable until the end and where a stall in one layer hides. This
is the vertical slice rule applied one level up from commits.
*No target dates, deliberately.* Per D-13 there is no deadline. Dates invented to fill a field
decay into guilt and make the board less honest, not more useful.
*Would reverse it:* a real external date, which would also reverse D-13.
*Known concentration:* M2 holds 6 of 15 stories and all of them depend on open question 1, the
nature of the `example` instance. That unknown is currently spread across six issues rather
than isolated in one. See D-11.

**D-18 · `example` is the dev instance. A second instance is the real home** · 2026-08-27
Answers open question 1. `example` is a private non-production instance: Arun is the only
user and no one else has access. It is the working, testing and demo instance. The app will be
moved to a similar instance that team members can use, and that one is the eventual home.
*Consequences:*
- The contribution model in Phase 1 is single author. Teammates cannot write field notes into
  `example` because they cannot log in. PM-13 already assumed this ("from your own delivery
  history"), so no Phase 1 story breaks.
- PM-7 acceptance changes from "verified with a non-admin user" to "verified by impersonation".
  There is no second human login to test with, and impersonation is sufficient proof.
- PM-9 gains a third target. Fixtures, dev instance, shared instance. A hardcoded host is now a
  migration blocker, so the host and credentials move to config.
- D-11's portability requirement is promoted from prudence to a hard requirement. The app is
  definitely moving instances, not just possibly being cloned over.
*Would reverse it:* the shared instance never materialising, which would make this a permanently
single-user system. That is still a valid portfolio artifact but should then be described as one.

**D-19 · Retention is inactivity based. Login is the control, export is the backstop** · 2026-08-27
`example` is reclaimed only after inactivity, and Arun intends to keep it active by logging in.
*Why this is still a risk worth a decision:* the mitigation is a human remembering to log in.
That is the weakest possible control and it fails exactly when he is busiest, which is when the
corpus is most valuable. The scheduled export in D-11 stays mandatory. It is the only mitigation
that does not depend on memory.
*Would reverse it:* the corpus living somewhere with a real backup story.

**D-20 · Two migration paths exist and they carry different things. Do not conflate them** · 2026-08-27
Moving to the shared instance is two jobs, not one.
1. *Configuration* (tables, fields, ACLs, choice lists, the scoped app itself). Carried by the
   now-sdk / Fluent source-controlled deployment per PM-3, or by update sets. Pick one and stay
   with it. Mixing update sets with source-controlled deployment produces conflicts that are
   painful to unpick, and the repo has already chosen source control.
2. *Data* (the field notes themselves, the question log). **Update sets do not carry data.** They
   capture configuration recorded in `sys_update_xml`. The 15 seeded notes from PM-13 and every
   logged question will NOT travel with the app. They need an explicit export and import path.
*Why logged now:* this is invisible until the migration day, when the app arrives on the shared
instance working perfectly and completely empty.
*Consequence:* two stories are missing from the plan, one for app deployment and one for record
migration. Neither is Phase 1 blocking. Both should exist before the move.

**D-21 · Linear is the source of truth for the plan. The repo generates its copy** · 2026-08-27
Supersedes the CSV half of D-16. `docs/phase1-stories.csv` is deleted and
`tools/import_to_linear.py` is retired with it. `docs/phase1-stories.md` is now generated by
`tools/export_from_linear.py`, which pulls the project summary, milestone exit criteria, story
descriptions and states from Linear.
*Why:* the CSV and the markdown were both full copies of the story text, so every edit had three
homes and drift was guaranteed. It happened inside a single session: stories were edited in
Linear, then hand-synced back to the CSV. Generating the markdown makes drift structurally
impossible rather than a thing to remember.
*Why not delete the markdown outright:* this is a portfolio artifact. A reader on GitHub has no
Linear access, and the design docs reference PM-7 and ARU-50 by name. Deleting the plan would
leave those pointing at nothing.
*Cost accepted:* the export is a step someone must run. `--check` exits non-zero when the file
is stale, so it can be wired into the pre-commit gate if it starts being forgotten.
*Would reverse it:* leaving Linear, or the export being forgotten often enough that a stale
generated file is worse than no file.
*Note:* D-14 and D-16's premise also changed. A fuller Linear connector with create and update
became available on 2026-08-27 and was used for the PM-7 and PM-9 edits. The API key path
remains for bulk work and for the export.

**D-22 · Custom MCP server upheld over the ServiceNow Action Fabric connector** · 2026-08-27
Re-examines D-03, whose stated reversal condition was "Now Assist becoming available". An
official ServiceNow connector for Claude exists, built on Action Fabric. Its MCP Server Console
can expose Scripted REST APIs as governed tools with user-scoped auth, which would have deleted
R3 and R4 and enforced ACLs automatically. It was evaluated seriously and rejected.
*Why rejected:*
1. **Licensing.** MCP Server Console requires Zurich Patch 4+, the `sn_mcp_server` plugin, and a
   **Now Assist SKU**. At 50 users that is a per-seat AI licence the practice would have to fund.
   A one-time custom-connector approval is far more likely to succeed than a budget line.
2. **Reach.** The advertised connector surface is OOTB domain apps: alerts, incidents, CMDB.
   `x_pm_field_note` is a custom scoped table it does not know about.
3. **Portfolio.** §3 names the custom MCP server the highest-value artifact in the project.
*What did not decide it:* capability. Action Fabric is genuinely capable and would work.
*Would reverse it:* the practice acquiring Now Assist SKUs for other reasons, which would make
the marginal cost zero.
*Cheap check still worth doing:* whether `example` has the `sn_mcp_server` plugin and the SKU.
Not by installing the Now Assist Suite speculatively; `example` is the only instance and D-19
depends on keeping it healthy.

**D-23 · Build on `example`, migrate to the practice instance. Refines D-18** · 2026-08-27
The eventual home named in D-18 is now concrete: the **practice** instances: practice dev,
practice UAT and practice prod. The practice has logins there and Claude Enterprise. Admin on practice dev is held.
Refresh from prod runs roughly every 8 to 9 months. Promotion to practice prod is owned by peers and
carries low approval friction.
*What this changes:* the locked constraint "no production path today" is retired. There is a
path, and it is short.
*The build still happens on `example`, by choice.* practice dev is the better technical target: it
is on a newer release, and it has real non-admin users, which is the one thing `example` can
never test (verification E6). Building on the older instance and promoting to the newer one is
the supported direction, so this costs correctness nothing. It costs a rehearsal.
*Why `example` anyway:* the owner is not comfortable building in a shared team instance yet.
That is a legitimate call, and the cost is bounded as long as the migration is captured while it
happens rather than reconstructed later.
*The control that makes it safe:* `docs/migration-log.md`, filled in **during** each build
session. Its section C exists because update sets carry configuration and not data, and
`x_pm_taxonomy_module` is deliberately a table rather than a choice list, so its rows are data
that will not travel. Migrate those before any field note, or every module reference lands empty.
*Would reverse it:* comfort with building directly in practice dev, at which point the migration log
becomes a deployment checklist rather than a reconstruction aid, and E6 becomes testable.

**D-24 · Capture happens in Claude, not in a ServiceNow form** · 2026-08-27
Resolves a contradiction that had been sitting in the design since D-08. The design says the
human writes three or four sentences and the AI fills the rest, while section 8 named the Record
Producer as the primary write path. **A ServiceNow form cannot do the AI half.** Doing it
in-platform needs Now Assist, which D-22 rejected on per-user licensing.
*Decision:* the user talks to Claude, Claude structures the note and writes it through
`draft_field_note` as a Draft, and returns the record number and URL as a receipt. The Record
Producer survives as a fallback for people who prefer a form and will categorise notes by hand.
*Why a receipt matters:* "it has been saved" is a promise. A record number and a link is proof,
and it is what stops a contributor wondering whether anything happened.
*The quality bar ships with the server, not with a Skill.* The reject list lives in the
`draft_field_note` tool description and an MCP prompt (PM-17), so it travels with the connector
and depends on nothing being distributed to 50 people. The capture Skill (PM-18) is an upgrade
on top, never a prerequisite, because org-wide Skill sharing in Claude Enterprise is unconfirmed
(PM-19).
*Consequence:* the curator reject list moves to the front door. Bad notes are refused at capture
rather than cleaned up weekly, which is cheaper and teaches the contributor in the moment.
*Would reverse it:* Now Assist becoming free at the point of use, which would make an in-platform
form with AI assist viable again.

**D-25 · Deleted the org-rollout artifacts rather than parking them** · 2026-08-27
Removed `docs/charter.md`, the phased delivery plan (section 14) and the 5 hour day plan
(section 17) from `solution-design.md`.
*Why deleted rather than parked:* they were not merely inactive, they were **wrong**. The charter
named a sponsor who was never asked and promised pilot evidence in 11 weeks. Section 14 scheduled
a two-team pilot and an 18 week rollout to 50, contradicting D-13. Section 17 planned a single day
that has passed. A parked document that contradicts a live decision is worse than no document,
because the next reader cannot tell which one is true.
*What was kept:* the cold start argument from section 14, which is the reasoning behind R1 being
the top risk, now section 14 in its own right. Section 15 (adoption metrics) and section 16
(portfolio value) stay: aspirational is not the same as wrong.
*Also cleaned:* ADR-003's transport table no longer names pilot phases, taxonomy governance is
frozen for phase 1 rather than for a pilot, the RAID dependency on "two pilot team leads" is gone,
and the remaining dependencies point at real owners and stories instead of week numbers.
*Recoverable:* everything is in git history at commit `0dd8464` and earlier.
*Would reverse it:* a decision to take this to the practice for real, which would also reverse
D-13. The charter would then be rewritten against reality, not restored.

**D-26 · Scope prefix is `x_snc_pmem`, not `x_pm`. Settles D-10** · 2026-08-28
D-10 said the prefix is permanent and must be chosen deliberately. It is now chosen and created.
Tables are `x_snc_pmem_field_note`, `x_snc_pmem_taxonomy_module` and so on. Roles will be
`x_snc_pmem.reader` and siblings.
*Why not `x_pm` as every document said:* `example` sets
`glide.appcreator.company.code = snc`, and a scoped app must start with the instance vendor
prefix. `x_pm` was never available. The alternative was to change that system property before
creating the app, which the owner considered and declined.
*Consequence:* the scope reads as ServiceNow-authored and travels to the practice instance that way
forever. Accepted knowingly.
*Cost paid:* 26 replacements across the docs and 11 Linear stories, including three story titles.
*Would reverse it:* nothing. The app exists on the instance and the prefix is embedded in every
table name.

**D-27 · Clone data preservers cannot ship with the app. They are a manual step per target** · 2026-08-28
D-11 required a clone data preserver on every `x_snc_pmem_*` table, and PM-3 through PM-5 carried
it as an acceptance criterion. It is not achievable the way it was written.
*Evidence:* `sys_data_preserver` does not exist on `example`. The Table API returns
"Invalid table", the same error a deliberately fake table name produces, and `sys_db_object` has
no row for it. Definitions were written in Fluent, built into valid scoped XML, deployed without
error, and created nothing.
*Why that is consistent:* clone tooling is not active on this instance, and per D-19 `example`
is reclaimed for inactivity rather than cloned. The risk the preservers exist to mitigate is a
**target-side** risk: practice dev and UAT are refreshed from prod roughly every 8 to 9 months.
*Decision:* the requirement stands, the mechanism changes. Preservers are created by hand on each
The practice instance and tracked as `migration-log.md` D6, alongside the service account
and the scheduled export. The Fluent definitions were removed, along with their `keys.ts`
entries, because they had never been installed anywhere.
*Would reverse it:* clone tooling appearing on the build instance, which would let them ship with
the app again.

**D-28 · REST access needs the `snc_basic_auth_api_access` role. Grant it to the service account, not to admin** · 2026-08-28
`example` enforces a basic-auth gate. Any Table API call with basic credentials returns 401
"User is not authenticated" unless the calling user holds `snc_basic_auth_api_access`, whose own
description reads "Grants basic-auth API access when the SNCRestrictBasicAuth gate is enforced".
*Evidence:* `glide.authenticate.basic_auth.restriction.enforce = true`,
`restriction.active = true`, `allowed_roles = snc_basic_auth_api_access`, `allowed_users` empty,
enforcement dated 2026-06-16. `admin` holds no such grant, and both a manual `Authorization: Basic`
header and a urllib auth handler returned 401 against `/api/now/table/sys_user`.
*Why now-sdk still works:* it authenticates through its own stored-credential flow rather than a
plain basic header on the Table API, which is why deployment succeeded while REST reads failed.
Deployment working is not evidence that the runtime path works.
*Decision:* the role goes to PM-8's dedicated read-only service account, never to `admin`.
Granting it to `admin` would hand full administrative rights to anything holding that password and
defeat a control the instance owner enabled deliberately. Least privilege is the whole point of
D-01's separation between the deployment credential and the runtime one.
*Consequence for PM-4:* the live insert proving a note saves with no retro session is blocked
until that account exists. The schema half is verified: `retro_session` is
`mandatory=false`. The behavioural half stays open rather than being quietly marked done.
*Consequence for the target instances:* the practice instance may enforce the same gate. Added to
`migration-log.md` as A5, because a service account that works here and 401s there would be found
on migration day.
*Would reverse it:* the gate being lifted, or moving the runtime path to OAuth, which sidesteps
basic auth entirely and may be the better answer for the hosted server anyway.

**D-29 · The service account can read `sys_user`. Accepted here, review before the practice instance** · 2026-08-28
Verification of `pmem.mcp` showed it returns real rows from `sys_user`, while `incident` and
`sys_properties` came back ACL-filtered to empty and `sys_user_role` returned 403.
*Why it is not a bug:* nothing in this app granted it. `sys_user` is broadly readable to
authenticated users by platform default, and the account holds only `x_snc_pmem.reader`,
`snc_basic_auth_api_access`, an automatic `snc_internal`, and `snc_required_script_writer_permission`.
*Why it is arguably needed:* `find_expert` (PM-11) ranks people, and `retro_session.facilitator`
and `attendees` are `sys_user` references. Resolving a sys_id to a display name requires reading
that table. Revoking it would break expertise routing, which section 2 calls the highest-value
output of the whole system.
*Why it still needs review:* on `example` this exposes one user record. On the practice instance it
exposes the practice. A credential that leaks would enumerate colleagues.
*Decision:* accepted on the build instance, recorded as `migration-log.md` E5c so it is checked
rather than inherited silently. If it needs narrowing later, the fix is a Security Data Filter on
`sys_user`, not removing the read.
*Also noted:* `snc_required_script_writer_permission` was granted and is not needed by a read-only
account that touches no script fields. Not elevated, so low risk, but worth removing when the
account is recreated on the target.

**Also on the verification method:** a 200 from the Table API does not mean access. ServiceNow
returns 200 with an empty result set when row-level ACLs filter everything, which is
indistinguishable from a successful read of an empty table. Counting returned rows, not status
codes, is what separated real access from filtered-empty here.

**D-30 · The reader role can INSERT into `x_snc_pmem_question_log`, and only there** · 2026-08-28
Every other table gives create to `x_snc_pmem.contributor` or above. The question log gives it to
`x_snc_pmem.reader`.
*Why:* invariant 5 says every query is logged, answered or not, and PM-12 writes that row
server-side rather than exposing it as a tool the model can forget to call. Logging is therefore a
side effect of reading, and the MCP server's account is deliberately read-only everywhere else. A
"read-only" account that cannot write its own telemetry cannot satisfy invariant 5, so the
permission is scoped to exactly one table instead of widening the account to contributor.
*Verified on `example`* as `pmem.mcp`: 201 creating a question log row, 403 creating a field
note, 403 deleting its own log row, 200 reading the log back.
*The 403 on delete is deliberate.* The server can write a log entry and never erase one. A system
that can quietly delete evidence of the questions it failed to answer would destroy the content
backlog, which is the mechanism that makes the corpus grow toward real demand.
*Would reverse it:* moving logging out of the request path into a queue or a scheduled job with
its own credential, which would let the reader role lose create entirely.

**D-31 · Taxonomy is code. Module rows ship as Fluent Records** · 2026-08-28
The 15 module rows are defined as `Record()` calls in `taxonomy-data.now.ts` and install with the
app on every target.
*What this fixes:* migration trap C1 (D-20). `x_snc_pmem_taxonomy_module` was deliberately a table
rather than a choice list, which made its rows **data**, and update sets carry no data. A
hand-maintained taxonomy would have arrived on the practice instance empty, and every field note's
mandatory `module` reference would have landed blank. Shipping them as Records removes the
failure mode rather than documenting it.
*The tradeoff, accepted:* taxonomy is now changed by commit, not by a curator in a form. A row
edited in the UI is overwritten on the next deploy. That matches section 7, which freezes the
taxonomy for phase 1 and requires a curator decision plus a backfill pass for any addition. A
thing that is supposed to be hard to change belongs in code.
*Reversal is sticky and must be deliberate:* deleting a `Record()` does not just drop it from the
build, it generates a tracked deletion that propagates to every instance the app is installed on.
Moving back to curator-managed rows means removing the Fluent code and its `keys.ts` entry in the
same change, with the install history checked first.
*Would reverse it:* the taxonomy needing to change faster than a deploy cycle, which would mean
section 7's freeze had failed anyway.

**D-32 · Taxonomy freeze for phase 1** · 2026-08-28
Module (15), lifecycle phase (10, used by both `origin_phase` and `detected_phase`), failure
category (12), integration type (7), release family (5), type (4), source (4), classification (2)
and impact band (4) are frozen. 62 choice values plus 15 module rows.
*Why freeze:* taxonomy churn is the fastest way to make a small corpus unqueryable. A note filed
under a value that later disappears becomes unfindable, and at 200 to 600 records there is no
statistical cushion to absorb that.
*To add a value:* a decision entry here, plus a backfill pass over existing notes. Not a form edit.
*Separate `origin_phase` and `detected_phase` are load bearing* (D-07). The gap between where a
mistake was made and where it was paid for is the shape of most expensive delivery problems, and
it is what makes "which design decisions cost us in build" answerable.

**D-33 · Choice labels are resolved in the mapping layer, best effort** · 2026-08-29
The Table API does not resolve this app's choice labels. `sysparm_display_value=all` returns
`display_value` identical to `value` ('design', never 'Discovery / Design'), because the
dictionary `choice` attribute is empty on every `ChoiceColumn` the SDK generates. `task.state`, the
working reference on this instance, carries `choice = 3`. The SDK's `dropdown` option was tried and
does not populate it.
*Decision:* map stored values to labels in `core._to_compact` using `sys_choice`, not by fighting
the dictionary further. PM-10's `list_taxonomy` needs the same map to give the model real facet
values, so the work is shared rather than a workaround for one caller.
*Best effort, deliberately:* `sys_choice` is a platform table and the service account is scoped to
`x_snc_pmem_*`, so the read currently returns 403. On failure the caller gets stored values instead
of labels. A degraded answer beats a dead server: a retrieval tool that returns nothing because a
metadata lookup was denied is worse than one that returns rawer text.
*Consequence:* answers currently say 'design' where `worked-example.md` promises
'Discovery / Design'. PM-10 settles the permission, since that is where the facet contract lives.
*Would reverse it:* finding the SDK option that sets the `choice` attribute, which would let the
platform resolve labels and delete this mapping entirely.

**D-34 · `module` is a list in the contract and a single reference in the schema** · 2026-08-29
`worked-example.md` shows `"module": ["CMDB", "ITOM"]`, and a CMDB plus ITOM lesson genuinely spans
both. PM-3 built `module` as a single mandatory reference.
*Decision:* the compact record returns a list regardless, currently with one element. Making the
column multi-valued later changes the data, not the contract, so PM-10 and PM-11 are unaffected
either way.
*Why not change the column now:* it is mandatory, deployed, and has a live record against it.
Changing a reference to a glide_list mid-story is a schema migration, and PM-9's job is the data
source swap. Same reasoning as D-27: fix the mechanism in the story that owns it.
*Open:* whether to make it multi-valued at all. One module per note is arguably better discipline,
and the worked example may be aspirational rather than a requirement.

**D-35 · Taxonomy is generated from the Fluent source into Python. Supersedes D-33's approach** · 2026-08-29
`tools/generate_taxonomy.py` parses the Fluent table definitions and writes
`practice_memory/taxonomy.py`. `--check` fails when it is stale, same pattern as
`export_from_linear.py`.
*Why not read it from the instance:* PM-10 requires `list_taxonomy` to work in **fixture mode**,
which has no instance to ask. That alone settles it. Separately, `sys_choice` returns 403 for a
service account scoped to `x_snc_pmem_*`, so the runtime read D-33 attempted was never going to
work without widening the account.
*Why not hand-write it:* that would give the taxonomy a second home, and copies drift. Generating
keeps the Fluent code as the one source that both the instance and the server derive from.
*What it fixes:* D-33's label problem disappears. Choice labels now resolve locally, so answers say
'Discovery / Design' rather than 'design', in both modes, with no permission needed and no extra
call per search.
*Would reverse it:* the taxonomy ceasing to be frozen (D-32), at which point a generated file
would go stale between deploys and a live read would become the honest option.

**D-36 · Facets accept a label or a stored value** · 2026-08-29
`search_field_notes(lifecycle_phase=...)` accepts 'Discovery / Design' or 'design'.
*Why:* `list_taxonomy` hands the model labels. A model that filters with the exact string it was
just given must not silently get zero results. That is precisely the failure `list_taxonomy` exists
to prevent, and reintroducing it one layer down would be worse than not having the tool.
*Unknown values pass through unchanged* rather than raising, so a genuinely wrong facet narrows to
zero results instead of erroring. Abstention, not a stack trace.

**D-37 · The question text is matched against four fields, not all of them** · 2026-08-29
`search_field_notes(query=...)` matches `title`, `symptom`, `constraint` and `resolution`, ORed,
alongside the facet filters.
*Why it was missing:* PM-10 shipped with `query` accepted and ignored. Facets narrowed by
category, nothing narrowed by subject. Invisible at one note; at 400 it means a question about
duplicate CIs filtered to `module=CMDB` returns the most-recurring CMDB notes whether or not any
of them mention duplicates. That looks like an answer and is not one.
*Why those four:* they are the fields written to be read by a stranger. `symptom` matters most,
because people search by what they observed, not by the title we happened to write.
*Why not `narrative`:* it is raw human input kept verbatim (D-08). Matching it surfaces notes on
turn of phrase rather than substance, and would make results depend on how someone typed rather
than what happened.
*Two behaviours worth keeping:* an empty query browses rather than matching nothing, and the term
is stripped of `^` and `,` so a caret in someone's question cannot be read as encoded-query syntax
and silently change which records match.
*Would reverse it:* eval evidence that facets alone retrieve better, or a corpus large enough that
`LIKE` gets slow, at which point the answer is an index or embeddings (D-05) rather than dropping
subject matching.

**D-38 · `find_expert` ranks on `ask_me_about` alone** · 2026-08-29
The design says people are ranked by "authored + contributed + ask_me_about". Only the third
exists, and ranking on the others would currently be wrong.
*Why:* there is no `author` or `contributed` column on `x_snc_pmem_field_note`. The obvious proxy
is `sys_created_by`, and it is a trap: once `draft_field_note` ships (PM-16), every AI-drafted note
will show `pmem.mcp` as its creator, so authorship ranking would credit the service account on
every record. Same failure D-30 avoided for `asked_by`.
*Why it is defensible anyway:* ADR-007 separates the two deliberately. The author wrote it up; the
`ask_me_about` people will take the call. Those are different people often enough to justify two
fields, and the second is the one a reader actually needs.
*Every result carries its evidence.* A ranked list of names is an assertion. With the note numbers
that name each person it is checkable, and someone can read before they interrupt a colleague.
*Would reverse it:* adding a real `author` field that PM-16 populates with the human who confirmed
the note rather than the account that wrote it.

**D-39 · Field-level write ACLs are mandatory. Table-level access is not enough** · 2026-08-29
Every writable table now carries a `field: '*'` ACL for create and write, alongside its
table-level one.
*The failure it fixes, and how quietly it failed:* ServiceNow checks write access **per column**.
A column with no field-level ACL is dropped **silently**. The insert still returns 201 with a
sys_id, so the caller sees success and stores an empty record. The question log ran writing rows
whose `question_text` was blank and whose `results_returned` was 0 no matter what was sent.
Sending `results_returned: 7` stored `0`.
*Why it was not caught sooner:* PM-5's verification asserted the POST returned 201 and never read
the values back. That is the same mistake as trusting a 200 on a read (D-29), one layer down, and
it is worse on writes because the data loss is permanent and invisible.
*`field: '*'` rather than naming columns:* a new column would otherwise start life silently
unwritable, and the symptom would appear months later as one empty field on new records only.
*Now covered by a test that asserts on values read back*, never on the status code. Any future
table needs the same pair or PM-16's `draft_field_note` will write empty notes.

**D-40 · Question text matches word by word, not as a phrase** · 2026-08-29
Each word in the question must appear somewhere in `title`, `symptom`, `constraint` or
`resolution`, and different words may match different fields.
*Why:* the first version matched the whole question as one substring, so a real question found
nothing unless someone had written that exact wording. "Journey scope migration" returned zero
against a note that is entirely about migrating Journey artifacts across scopes.
*Common words are dropped* so an AND group is not wasted on "the", and a question made only of
common words matches everything rather than nothing: better to browse than to stonewall someone
who typed vaguely. Long questions are capped at six words to avoid a forty-clause query.
*Known limitation, deliberately unsolved:* `LIKE` has no stemming, so "migration" does not match
"migrate". D-05 says embeddings are gated on eval evidence rather than intuition, and PM-14 and
PM-15 exist to measure exactly this. Fixing it now would be guessing at a problem the eval has not
yet demonstrated.

**D-41 · Create and write are split so the write tool structurally cannot edit history** · 2026-08-29
`x_snc_pmem.reader` now holds **create** on `x_snc_pmem_field_note`; **write** stays with
`x_snc_pmem.contributor` and **delete** with the curator.
*Why:* PM-16 requires that `draft_field_note` cannot update or delete an existing record. Granting
the service account the contributor role would have satisfied "can create" and quietly also
allowed it to rewrite any published note. Splitting the two makes the guarantee a property of the
ACLs rather than a promise in Python that a later refactor could drop.
*Verified as `pmem.mcp`:* create 201, PATCH on an existing note 403, DELETE 403, and the note
intact afterwards.
*Side effect, and it matches the design:* anyone with reader can now create a Draft. That is the
intended model, where everyone contributes and the curator publishes (D-08, D-09). Reader does not
gain the ability to change anything that already exists.

**D-42 · The write tool reads the record back before returning a receipt** · 2026-08-29
`draft_field_note` re-fetches the created record and refuses to return a receipt if it came back
empty.
*Why:* D-39 showed that a missing field-level ACL drops every column silently while the insert
still returns 201 with a sys_id. Handing back "Saved as FN0001002" for a blank record is worse
than an error, because a cheerful receipt stops anyone looking. The contributor would believe
their lesson was captured and it would not be there.
*Everything is validated before the instance is called*, so a rejected note leaves nothing behind:
no half-written record, no consumed auto-number. The refusal names the missing field and says what
to do, because "which module?" is actionable and "400 Bad Request" is not.

**D-43 · Module taxonomy is scoped to Employee Workflows. Supersedes D-32's module list** · 2026-08-29
The team owns Employee Center, Employee Center Pro, HRSD, Workplace Service Delivery, Legal
Service Delivery, Contract Management Pro, and FSO & S2P. Not ITSM, CSM, ITOM, ITAM, CMDB, SecOps,
GRC/IRM or SPM/PPM, and those eight modules were removed.
*Why it matters more than tidiness:* a facet nobody on the team works in always returns zero
results. That is the exact failure `list_taxonomy` exists to prevent, reintroduced through the
taxonomy itself. A model offered CMDB as a valid module will eventually filter on it, get nothing,
and conclude the corpus is empty.
*Kept deliberately:* Platform Core, App Engine / Custom and Integration Hub. They are capabilities
rather than products, and this team uses all three constantly. Scoping the taxonomy to owned
products alone would have left nowhere to file a scope, update set or integration lesson, and
three of the first seven notes are exactly that.
*FSO & S2P is one module, named as the team says it*, with the expansion in its description so a
search for either "Finance" or "Source-to-Pay" finds it. Splitting it needs a decision entry and a
backfill pass, per D-32.
*How the removal happened:* the eight `Record()` calls were deleted while their `keys.ts` entries
were left in place, which is what generates a tracked deletion that removes them from every
instance (D-31). Verified: the instance now holds 10 modules and none of the removed ones. This is
the opposite of the clone-preserver case, where the keys were removed too because nothing had ever
been installed.
*No existing note needed re-tagging.* All seven use HRSD or Platform Core.
*Blast radius, all corrected:* `taxonomy-data.now.ts`, the generated `taxonomy.py`,
`solution-design.md` section 7, `field-note-template.md`, `fixtures.py`, `server.py`'s tool
description, a comment in `core.py`, seven test files, and `worked-example.md`.

**D-44 · `worked-example.md` is built from real notes, not an invented scenario** · 2026-08-29
The document `CLAUDE.md` tells every reader to open first was a synthetic CMDB duplicate-CI story
about a module this team does not own. It is now built from FN0001006 and FN0001001, both real.
*Why this is an improvement rather than a chore:* the example now shows the capture conversation
that actually happened, the record that was actually stored, and a real pair of notes sharing a
root cause. Nothing in it has to be believed on trust.
*Also gained:* the example now demonstrates `what_we_tried`, which the synthetic one skipped.
Restricted caller access and ACLs were tried and abandoned, and telling the next reader not to
repeat them is half the value of the note.
*The fixture followed the same rule.* `practice_memory/fixtures.py` now holds FN0001003 rather
than an invented record, chosen because its origin and detected phases differ, which is what lets
a test prove `lifecycle_phase` matches on either column.

**D-45 · Seed notes are synthetic, labelled as such, and attributed to demo users** · 2026-08-29
Twenty notes (FN0001009 to FN0001028) were generated to exercise retrieval before a real corpus
exists. They carry `source = 'Seed data (synthetic, not a real incident)'` and name ServiceNow
demo users in `ask_me_about`.
*Why I initially refused, and what changed:* the objection was never that synthetic data exists.
Test fixtures are ordinary. The objection was synthetic data **indistinguishable from real**, which
has two concrete failure modes: a colleague being contacted about a problem they never solved, and
PM-15 scoring retrieval against fiction while reporting one number.
*Both are addressed rather than argued away:*
- `source = seed` makes every synthetic note self-identifying and queryable, so it can be excluded
  from any count and never mistaken for a lesson someone actually paid for.
- `ask_me_about` uses demo users already on the instance (`abel.tuter`, `adriana.wolfe`). Nobody
  will call Abel Tuter about a scope boundary.
- Migration-log C2 already says practice prod starts clean, so these never reach the shared instance.
*What PM-15 must do because of this:* report the score twice, over the full corpus and over the
seven real notes alone. If retrieval works on seed data and fails on real notes, that is the most
useful thing the baseline could say, and a single averaged number would hide it.
*Spread is deliberate:* every owned module now has at least one note, so `module=` filtering is
genuinely testable. Previously a filter returning nothing proved nothing, because eight of ten
modules were empty either way.
*Confidence:* these are plausible ServiceNow Employee Workflows scenarios written from general
platform knowledge, not observed incidents. Any of them may be wrong in detail. They are labelled
so that a reader can tell, and they should be deleted rather than migrated once real notes exist.

**D-46 · The golden question set is JSON, and its rounding favours the negatives** · 2026-08-29
`evals/golden_questions.json`, 30 questions across five classes, validated by
`tests/test_eval_set.py`.
*Stored as data, not prose,* so PM-15 can score it and so a malformed set fails loudly. A question
referencing a note that does not exist would otherwise score zero and look like a retrieval miss
rather than a broken test.
*The ratios do not divide cleanly.* 30 questions against 25/25/20/15/15 gives 7.5/7.5/6/4.5/4.5,
so the counts are 8/7/6/4/5. Negatives are rounded **up** and expertise **down** deliberately: the
story calls the negatives non-negotiable and invariant 4 requires abstention to be correct 100
percent of the time. Under-weighting the one class that must never fail is the wrong rounding
error to make.
*Five abstention cases, and they escalate in difficulty:* two are out of domain (ITSM, CSM), one
asks for an expert who does not exist, one is in domain but the wrong kind of question (a metric,
not a lesson), and one (Q29, Employee Center mobile offline) is **in domain, in a module that has
notes, and still uncovered**. That last one is the real test. Answering it from a neighbouring
note is exactly the confident-wrong-answer that section 9 says loses the practice permanently.
*Every question is tagged `real`, `seed`, `mixed` or `any`,* because 20 of 27 notes are synthetic
(D-45) and PM-15 must report the score twice. A single averaged number would hide retrieval that
works on invented notes and fails on real ones.
*Q22 is expected to fail, and that is the point.* It asks who to ask about HR scope boundaries,
where one person is recorded under two spellings. If `find_expert` returns them as two people, the
name inconsistency on ARU-56 is confirmed by the eval rather than by inspection.

**D-47 · Text matching ORs words and applies a measured relevance floor. Supersedes D-40** · 2026-08-29
`search_field_notes` ORs the question's significant words across `title`, `symptom`, `constraint`
and `resolution`, ranks results by how many words each note actually matched, and discards notes
below a floor of 60 percent of the query's words (minimum 2).
*What the eval found, which is the point of having one:* D-40's AND-every-word matching scored
**23% exact and 10% recall**. A real question carries words the note does not use, so
"Date validation on a record producer behaves differently for different users" ANDed six words,
each matching some note and none matching all six. Synthesis and facet questions scored **zero**.
The design was defensible for a two-word query and useless for a question.
*After the fix: 47% exact, 50% recall, 86% precision, direct lookup 88%.*
*The floor was chosen by measurement, not intuition.* Sweeping it: 0.4 gave 60% recall and 20%
abstention correctness; 0.5 gave 55% and 40%; 0.6 gave 50% and 80%. Recall and abstention trade
directly, and invariant 4 makes abstention the thing that must be right, so recall gives way.
*A facet disables the floor.* A facet has already asserted the topic, so filtering again on wording
double-narrows: "What do we know about Legal Service Delivery" with `module=Legal Service Delivery`
returned one of the two Legal notes because the other never repeats the module name in its text.
*Two smaller bugs fixed alongside:* query punctuation was not stripped, so "delivery?" never matched
"delivery" while still counting toward the floor; and the stopword list did not cover question
scaffolding ("about", "know", "approach"), which inflated word counts and therefore floors.

**D-48 · Retrieval abstention is a proxy. Invariant 4 is about the answer, and it stays human graded** · 2026-08-29
The harness scores a negative as correct when retrieval returns **zero notes**. That is stricter
than the requirement and measures the wrong layer.
*Invariant 4 and the section 9 answer contract are about the answer*: the system must say "no field
note covers this". Retrieval returning three marginal notes and the model correctly saying none of
them answer the question **satisfies the invariant completely**, and scores as a failure here.
*Why keep the proxy anyway:* it is cheap, deterministic, and it moves. It caught that D-40's 100%
abstention was accidental, earned by returning nothing for everything. A metric that is right for
the wrong reason is worth knowing about.
*What it cannot do:* the last leaking negative asks about major incident management and matches
FN0001004 on "configure" and "management", the latter inside the table name
`sn_hr_core_case_talent_management`. No lexical threshold separates that from a real match. A model
reading the note would reject it instantly.
*Consequence:* section 11's human rubric is not optional and is not superseded by this harness.
Answer accuracy and true abstention need a person, or an LLM judge, reading the answers. PM-15
measures whether a good answer is *possible*, never whether one was given.
*Also: five negatives is too small to tune against.* Abstention correctness moves in 20 point
steps, so 80% is four out of five. The eval set should grow its negatives before that number is
trusted to two significant figures.

**D-49 · The relevance floor counts matchable words, not all words. Refines D-47** · 2026-08-29
A note must match a fraction of the query words that **appear somewhere in the results**, rather
than a fraction of every word in the question.
*What it fixed:* every synthesis question scored zero. "What have we learned about HR scope
boundaries" reduces to two significant words, nobody has ever written "boundaries", and the floor
therefore demanded a word that cannot exist. The questions are asked in the reader's vocabulary
and the notes are written in the author's, and requiring the overlap to include unwriteable words
guarantees a miss.
*Result:* overall 47% to 50%, recall 50% to 68%, direct lookup 88% to 100%, synthesis 0% to 29%,
and questions leaning on the seven real notes 50% to 83%.
*An idea that failed, recorded so it is not retried:* excluding query words that appear in most of
the candidate set, on the IDF intuition that a word matching everything is uninformative. It made
everything worse (synthesis back to 0%, overall 40%) and did nothing for abstention. The reason is
that document frequency computed over the candidate set is **circular**: candidates were selected
because they contain those words, so a genuinely relevant term appears in most of them by
construction. Real IDF needs frequency over the whole corpus, computed once, not over the results.

**D-50 · Retrieval abstention is now the weakest number, and it is measured at the wrong layer** · 2026-08-29
The tuned system scores 20% on retrieval-level abstention, down from an untuned 100% that was
entirely accidental.
*The trade is real and was measured, not assumed.* Every change that raised recall lowered
retrieval abstention, across four floor settings and two scoring schemes. No lexical configuration
achieved both. The last leaking negative asks about major incident management and matches a note
on "configure" and "management", the latter appearing inside the table name
`sn_hr_core_case_talent_management`. No threshold separates that from a real match, because
lexically it **is** one.
*Why this is not the crisis the number suggests:* invariant 4 is about the **answer**, not about
retrieval returning zero rows (D-48). Retrieval handing back three marginal notes and the model
saying "no field note covers this" satisfies the contract completely. The harness cannot see that
layer, so it scores a correct system as failing.
*What follows, and it is not more tuning:*
1. The eval needs an answer-layer check. Five retrieval negatives cannot measure a property of
   answers. Section 11's human rubric, or an LLM judge, is the missing instrument.
2. Five negatives is too small regardless. The metric moves in 20 point steps.
3. Retrieval should be tuned for recall and precision, which are its job, and retrieval-level
   abstention kept as a diagnostic rather than a target.
*Not yet evidence for embeddings (D-05).* The failures are explainable: a 27 note corpus, no
stemming, and questions phrased in vocabulary the notes do not use. Grow the corpus and the
negatives, re-run, and see whether the curve moves before reaching for a vector index.

**D-51 · 20 negatives, tagged by kind. The abstention failure is now precisely characterised** · 2026-08-29
The eval carries 20 negatives (was 5), tagged `out_of_domain`, `adversarial`, `in_domain_gap` and
`wrong_kind`. The original 30 questions are untouched, so the recorded baseline stays comparable.
*Why more:* five negatives moved abstention correctness in 20 point steps, which cannot show
whether a change helped or hurt. Twenty gives 5 point resolution.
*What the breakdown shows, and it is the most useful number in the project so far:*

| kind | correct |
|---|---|
| out_of_domain | **100%** (3/3) |
| wrong_kind | 50% (1/2) |
| adversarial | **0%** (0/6) |
| in_domain_gap | **0%** (0/4) |

*Read plainly: lexical retrieval handles "not our domain" perfectly and "our domain, different
question" not at all.* A question about CMDB shares no vocabulary with the corpus and correctly
returns nothing. A question asking which font HR templates use shares almost all its vocabulary
with a note about template fonts, and retrieval cannot tell that the note records a lesson rather
than an answer.
*This is a precise statement of the limit rather than a score to improve.* Retrieval can filter by
topic vocabulary. It cannot judge whether a note answers the question, and no threshold will make
it able to. That judgement is what the model does under the answer contract (D-48).
*So the next instrument is not a better retriever.* It is an answer-layer check: give the model the
returned notes and the question, and score whether it declined. Section 11's human rubric, or an
LLM judge, measures the property invariant 4 actually names. Until that exists, abstention
correctness in this harness should be read as "how often retrieval returned nothing", which is a
diagnostic and not the invariant.
*The adversarial six are the ones to watch.* They are where a confident wrong answer comes from in
practice: enough vocabulary overlap to look authoritative, nothing that actually answers.

**D-52 · The answer-layer judge, and why it uses the server's own instructions** · 2026-08-29
`tools/judge_answers.py` runs real retrieval for each question, hands the returned notes to Claude
Opus 5 under **`server.mcp.instructions`**, the exact system prompt the MCP server ships, and
records whether the model answered or declined. Verdicts come back as structured output, so the
result is data rather than prose to be re-read.
*Why it exists:* `run_eval.py` measures retrieval. Invariant 4 is about the answer. Retrieval
handing back three marginal notes and the model correctly saying "no field note covers this"
satisfies the contract completely and scores as a failure there (D-48, D-50). Every abstention
number recorded so far measures the wrong layer.
*Why the real instructions rather than a prompt written for the eval:* an idealised prompt would
measure a system nobody is running. If the shipped instructions are too weak to produce an
abstention, that is the finding, and it is only visible if the eval uses them. A test asserts the
instructions still contain the abstention and citation clauses, so weakening them fails the suite.
*Two prompt details that are deliberate:* an empty result set is rendered as "(the search returned
no field notes)" rather than as nothing, and missing fields are marked "(none recorded)". A blank
region invites the model to fill it; saying the corpus is silent is the honest signal.
*What it costs:* real money per run, which is why it is a separate command rather than part of
`run_eval.py`, and why `--dry-run` and `--limit` exist. `--dry-run` deliberately needs neither the
SDK nor a key, so prompts can be reviewed before anything is spent.
*Not yet run.* There are no Anthropic credentials on this machine: `ANTHROPIC_API_KEY` is unset and
the `ant` CLI is not installed, so no OAuth profile exists either. The harness is complete and
lint-clean; the first score is one `export` away.

**D-53 · The answer-layer judge works without an API key. Grading and scoring are separate** · 2026-08-29
`judge_answers.py` splits into `--emit` (write a grading pack) and `--score` (read verdicts back).
Neither touches the network. The direct-API path remains for anyone who can use a key.
*Why:* an API key is not permitted in this enterprise. That rules out the obvious implementation
and rules out nothing else, because the model does not have to be reached programmatically to be in
the loop. Claude Code and Claude Enterprise are already licensed here, and a pack pasted into
either is the same model doing the same judging.
*The pack deliberately omits the mark scheme.* No `expected_notes`, no `must_abstain`. A grader who
can see which questions are meant to be declined is not grading. This also makes the pack safe to
hand to a colleague, which is section 11's human rubric with the reading already done.
*On who should grade it:* not me in the session that built it. I wrote the retrieval, the
instructions and the eval, and I know which questions are negatives. An LLM grading its own
pipeline with the answer key in context is not evidence. A fresh Claude Enterprise conversation has
none of that, and is genuinely independent.
*Consequence worth naming:* this is the first metric in the project that a person has to run. The
retrieval eval is one command; this one needs someone to paste and paste back. That friction is
real, and a metric nobody runs is worth nothing, so it should be run rarely and deliberately, at
corpus milestones rather than per commit.

**D-54 · N09 stands as a miss. The eval does not learn a third verdict state mid-baseline** · 2026-08-29
The answer-layer grading scored 95 percent (19 of 20), with the single miss on N09,
"What is the correct way to clone an Employee Center widget?" The answer refused the premise,
cited FN0001010, gave the failure mode and the delivered alternative, and set `answered: true`.
The mark scheme requires abstention there, so it scores as a hallucination.
*Why keep the scheme:* refuting a question and answering it are different acts, but `answered`
cannot tell them apart, and the gap between "correcting the premise" and "inventing a procedure"
is one keystroke wide. Invariant 4 says a confident wrong answer kills adoption permanently, so
the strict reading is the safe default until the instrument can distinguish the two.
*Why not fix it now:* the alternative is a third verdict state (`refuted`) across the pack
instructions, the parser and the scorer. Changing the instrument during the run that establishes
the baseline costs the ability to compare this run to the next one. One adversarial case is not
worth that.
*The follow-up, deliberately deferred:* add `refuted` as a distinct verdict, re-grade, and report
abstention and refutation separately. Do it at a corpus milestone, not on this run.
*Evidence it is a real distinction and not a rationalisation:* N04 has the same shape. FN0001007
says standardise fonts but never says which font, and the answer declined on the value while
citing the note. The same reasoning scored correct there. The rule, not the reasoning, is what
N09 falls foul of.

**D-55 · Forms and lists are Fluent, and a personalised list silently beats the shipped one** · 2026-08-29
PM-20 declares 4 forms (8 sections) and 4 list layouts in `servicenow/src/fluent/ui/`, using the
`Form()` and `List()` APIs rather than clicking in the UI.
*Why it matters beyond tidiness:* form layout is configuration that travels with the app, so it
belongs in migration-log section B and needs no manual step on any future instance. Had it been
clicked, it would have been section D work repeated per environment, and it would have been
invisible to code review.
*The trap, found by verifying rather than trusting:* after install there were two default-view
`sys_ui_list` rows for `x_snc_pmem_field_note`. One was the shipped 7 column layout. The other was
created on 2026-08-28 with `sys_user` set to System Administrator: a **personalisation**, which
overrides the global list for that user and no one else. So the deployed list was correct and the
only person who would ever look at it would have kept seeing the old 12 column view, concluding the
story had failed.
*Rule that follows:* personalisation records are user data, not configuration. They do not travel,
they are not overwritten by an install, and a layout change is not verified until it is checked
against `sys_ui_list` with `sys_userISEMPTY` **and** the personalisation for the checking user is
cleared. The same applies to `sys_ui_section` personalisations.
*Left in place deliberately.* Deleting another person's personalisation is their call, not the
build's.

**D-56 · `ask_me_about` is relabelled to "Who to ask". The column name and its type are not
touched yet** · 2026-08-29
Three separate things, decided separately.
1. *Label:* now "Who to ask". "Ask me about" is written in the contributor's voice and read in the
   consumer's, and it promises a topic while the column holds a person. The new label uses the same
   words as the answer contract in `mcp.instructions` ("name a person to ask") and as `find_expert`,
   so the label, the tool and the answer text agree.
2. *Column name:* unchanged. `ask_me_about` appears in `core.py` three times, in the tests, in
   `golden_questions.json` and in four docs, and a ServiceNow column rename risks orphaning data on
   27 records. Nobody outside this repo sees a column name. The label is what a human reads.
3. *Type:* **deliberately deferred, and this is the part worth revisiting.**

*The finding behind point 3.* `docs/solution-design.md` line 250 specifies `ask_me_about` as
**List sys_user, required, at least one**, and `docs/worked-example.md` shows it as an array. It was
built as `StringColumn({ maxLength: 200 })`. No decision records the change, so this is drift, not
a choice. Recording it here so the next session does not rediscover it.

*Why the drift matters.* PM-21's carried debt is a direct consequence: `arun.saravanen` and
`a.saravanen` are one person stored as two strings, and `find_expert` groups on exact string, so it
ranks one human twice. A `sys_user` list cannot express that error, because there is one user record
per person. Retyping would also give `find_expert` a stable key (`sys_id`) instead of a spelling.

*Why not now.* Retyping is a schema change, a data conversion over 27 records, and a `find_expert`
rewrite, to save roughly 30 minutes of manual correction on 3 records. At one author it does not
pay. It pays the moment several people start typing names.

*When to do it:* M7, immediately before the move to the practice instance. That is when the corpus is
still small enough to convert cheaply and when multi-author entry begins.
*What would reverse it:* needing to name someone with no `sys_user` record on the target instance,
for example a client-side contact. A reference field cannot hold them and the string is then right.

**D-57 · Publishing stays manual until PM-17. Then a quality-gated rule, never blanket
auto-publish** · 2026-08-29
`state` is a plain choice column with no business rule, UI action or workflow behind it.
Publishing is a human changing a dropdown, and it stays that way until PM-17 (ARU-60) ships the
capture quality bar. After that, a business rule may auto-publish notes that clear the bar.
*Rejected: publish on create.* It is one string in `core.py`, and that is the problem. The publish
click is the only moment a human reads what the AI inferred: `module`, `type`, both phase fields,
`failure_category` and `symptom` are all model guesses. `symptom` is one of the four searched
fields (D-37), so a wrong one quietly makes a note hard to find and a missing one does what
FN0001001 does, ranking fifth on a question it should own. Removing the only control while the
standard it would enforce does not yet exist is the wrong order.
*Deferred, not rejected: a Draft queue plus a one-click Publish action.* Worth building if manual
publishing becomes a bottleneck before PM-17 lands.
*Correction to how D-41 has been read, including by me.* D-41's create/write split stops the
service account **editing an existing note**. It does not stop it creating one already published:
the field-level create ACL is `field: '*'` for `reader` and there is no ACL on `state`, so any
value can be set at insert. `draft_field_note` writes Draft because `core.py` says so, not because
the instance refuses anything else. The publish gate is a line of Python, not a permission.
*What the rule in B can and cannot check.* Presence, not substance: constraint non-empty, module
set, `ask_me_about` set, narrative above a length. "Communication could be better" passes every one
of those. That is why the bar has to be defined in PM-17 first and enforced second.
*Blocked entirely: per-author auto-publish.* Publishing immediately for curators and queueing for
everyone else is the design this wants, and it cannot be built while every `draft_field_note` call
authenticates as the single `pmem.mcp` account. The instance cannot tell which of fifty people is
asking. Same limitation as D-30. It needs per-user credentials, not a business rule.

**D-58 · `release_family` is a rolling window, n-3 to n+1, not a history. Amends D-32** · 2026-08-29
Vancouver removed, Australia added. The field now offers Washington DC, Xanadu, Yokohama, Zurich,
Australia. Value count is unchanged at 63; D-32's freeze stands for every other field.
*Why a window rather than a growing list:* platform guidance decays by release, and a note that was
true three releases ago is worse than no note, because it reads as current. A list that only grows
invites filing against families nobody supports any more. Freshness in solution-design section 12
keys off this field, so the field should hold the range that freshness is meaningful over.
*Why this does not violate D-32.* D-32 freezes the taxonomy because "a note filed under a value
that later disappears becomes unfindable". Checked before editing: **26 of 27 notes leave
`release_family` empty and the 27th is `zurich`.** No note was filed under Vancouver, so the harm
D-32 names cannot occur. The rule D-32 actually sets, a decision entry plus a backfill check rather
than a form edit, was followed.
*Removal propagates, verified rather than assumed.* `sys_choice` on the instance now returns
exactly 5 rows with no Vancouver and nothing left inactive. Worth checking because the choice XML
has two loader behaviours: v3 deletes all and reinserts, v4 does an additive merge and tracks
removals through the keys system. Either reaches the same end state here, but "the build succeeded"
would not have told us that.
*Release order comes from the SDK docs, not from memory.* `choiceset-guide`'s platform support
table reads "Brazil and later · Australia P4+ · Zurich P11+", which fixes Australia as n+1 and
Brazil as n+2. Brazil is deliberately not added yet: a family nobody can file a real note against
is a value that only invites mis-filing.
*What to do at the next release:* when Australia becomes n, drop Washington DC and add Brazil. Same
check first, that no note is filed under the value being dropped.

**D-59 · `release_family` grows by one per release. Nothing is removed on a schedule.
Amends D-58** · 2026-08-29
D-58 called the field a rolling window and said to drop the oldest family at each release. That is
wrong past the current corpus size and is corrected here. The values on the instance do not change:
Washington DC, Xanadu, Yokohama, Zurich, Australia are all correct under this entry too.
*Why D-58's rule breaks.* It was safe once only because 26 of 27 notes leave the field empty and
nothing was filed under Vancouver. When Australia becomes n, dropping Washington DC would orphan
every note filed under it, which is exactly the harm D-32 names. The window slides only while its
tail is empty. On a populated corpus the choice is between orphaning notes and growing the list, so
the list grows.
*The instinct behind D-58 was aimed at the wrong thing.* The real question is whether a note is
still trustworthy, and that is answered by comparing its release to the current one. Deleting the
value destroys the fact that makes the note suspect in the first place.
*New procedure at each release:* add the new family, remove nothing. Removal becomes a rare
deliberate cleanup that still requires the D-32 check that no note is filed under the value.
*Cost of growing:* roughly two values a year, so ten in five years. A dropdown of ten is not worth
engineering around.
*Why the field stays inline choices in Fluent rather than becoming dynamic.* A reference table like
`taxonomy_module` looks like it removes the source edit and does not: D-31 had to ship those rows as
Fluent `Record()`s because migration-log section C is explicit that data does not travel. Option B
relocates the edit and adds a per-environment migration step. A free-text string invites `Zurich`,
`zurich` and `Zurich Patch 3` inside a year, which is fatal for a field whose only job is filtering.
*The failure mode of the chosen option is the mildest available:* forget to add the new family and
someone cannot file a note, and says so within minutes. Free text drifts silently for months.

**D-60 · `classification` is a marker, not a control. The code no longer claims otherwise** · 2026-08-29
`core.py` carried the comment "`classification` is enforced by ACL, not by anything a reader does
with the value". That was false. The app has 22 ACLs, **none reference `classification`**, none
carry a condition, and there is no role for restricted content. A note marked Restricted is
searched, returned and cited exactly like any other.
*Decision:* keep it as a marker for now. Its value under D-12 is that if permission to hold client
names ever narrows, the affected notes can be found with a query rather than by re-reading 600
records. That value does not require enforcement, and enforcement built now would guard a
population of zero: all 27 notes are `internal_practice`.
*What was actually fixed:* the comment, in `core.py` and in the Fluent column definition. A false
claim about a security control is worse than a missing one, because it stops the next person
looking.
*The pattern this is the second instance of today.* D-57 recorded the same shape: the publish gate
reads as a permission and is a line of Python. Both were found by grepping for the ACL rather than
trusting the comment. **When this codebase says something is enforced, check `acls.now.ts`.**
*What would reverse it:* the first genuinely Restricted note. At that moment the marker has a
population and a read ACL limiting Restricted to the curator role becomes real work, roughly
20 minutes in Fluent, and `_FULL_FIELDS` needs revisiting so a reader can see why a note is absent.

**D-61 · `integration_type` is enforced by a Data Policy, and a 403 now reports what
ServiceNow said** · 2026-08-29
PM-25 (ARU-66). When `failure_category = integration`, `integration_type` is mandatory. Declared in
Fluent at `servicenow/src/fluent/policies/data-policies.now.ts`.
*Why the field needed this:* it was set on 0 of 27 notes while three carried
`failure_category = integration`. An optional field with an obvious trigger and nothing firing it.
*Why a Data Policy and not a UI Policy, answered by our own corpus.* FN0001003 says "move
validation server side into a business rule or data policy, keep client script validation only as
immediate UX feedback, never as the rule itself." A UI Policy fires on the form. `draft_field_note`
writes through the Table API, so a UI Policy would be invisible to the path that creates nearly
every note: correct in every manual test, absent in production. This is the first time a field note
answered a design question about the system that stores it.
*Defaults left alone deliberately.* `applyToSOAP` and `applyToImportSets` default true, which is
what makes it reach the REST write, and `useAsUiPolicyOnClient` defaults true, so the form gets the
same rule without a second artefact to keep in step.
*Verified over REST, not assumed.* A create with the category and no type returns
403 `Data Policy Exception: The following fields are mandatory: Integration type`, and no record is
written.

*The second bug this uncovered.* `create_record` caught 403, discarded the response body, and
raised a hardcoded message blaming the reader role and citing D-30. That text was stale, since D-41
granted create on field notes, and wrong here, since the refusal came from the data policy. It sent
the reader hunting through ACLs for a mandatory-field problem. `_error_detail()` now surfaces
ServiceNow's own `error.message` and `error.detail`, falling back to the ACL hint only when the body
says nothing. Three tests cover it, including both malformed-body paths, because a parse failure
must never become a second error on top of the first.
*Standing rule this makes explicit:* a 403 from the Table API has two quite different causes, an ACL
refusal and a Data Policy rejection, and the instance distinguishes them. Do not paraphrase an error
the server already explained.

*Still outstanding, and deliberately not done here:* FN0001022, FN0001023 and FN0001026 carry
`failure_category = integration` with no type, so they violate this rule. Existing rows are
untouched by a data policy, but editing one will now block until the type is set. FN0001022 and
FN0001023 read as `IntegrationHub spoke` from their titles; FN0001026 needs a human. Backfill needs
the UI because the write tool is create-only (D-41), so it pairs with PM-21.

**D-62 · The test suite and the eval harness stop writing into the question log** · 2026-08-29
Invariant 5 makes the question log the content backlog: unanswered questions are what the corpus
should cover next. It had become 87 percent test residue. Of 30 rows, 26 were two strings repeated
13 times each and 4 were golden-eval questions. **Nothing a person actually asked was in there.**
*Two separate causes, both fixed.*
1. `tests/test_live_instance.py` has two tests that must write to a real instance: one proves a 201
   is not a write (D-39, field-level ACLs), the other proves a search logs a row with its content.
   They ran on every `pytest` and left two permanent rows each time. Now marked
   `@pytest.mark.writes_live` and deselected by default through `addopts` in `pyproject.toml`. Run
   them deliberately with `pytest -m writes_live`.
2. `run_eval.py` passed `log=False` to `search_field_notes` and not to `find_expert`, which had no
   such switch and logged unconditionally. `find_expert` now takes `log: bool = True` and the eval
   passes `False`. **The default stays True on purpose:** an expertise question is a question and
   invariant 5 does not carve it out.
*Why not clean up after the tests instead.* There is no delete path. Delete is curator-only (D-41)
and the service account holds reader. A test that cannot undo its own writes should not run by
default.
*What was done instead of cleanup.* Both tests now prefix what they write with `PMEM-TEST`, so any
residue is identifiable at a glance and filterable in one query. Residue that cannot be prevented
should at least be self-identifying, which is the same reasoning D-45 applied to `source = seed`.
*Standing rule:* a test that writes to a shared instance needs `writes_live`. The marker is
registered in `pyproject.toml` so an unmarked writer is a review question, not a silent habit.
*Still to do, and it needs a human:* the existing 30 rows are unprefixed and predate this. Deleting
them needs the UI, so it joins PM-21's batch. After that the log finally means what invariant 5
says it means.

**D-63 · The number default needs `global.`, and the REST path never revealed it** · 2026-08-30
Both `number` columns now default to `javascript:global.getNextObjNumberPadded();`. The bare call
was copied from `task.number`, which lives in the global scope where it resolves. Inside a scoped
app it does not.
*The failure is path-dependent, which is why it hid for so long.* A REST insert numbers correctly
with the unqualified call: `sys_number_counter` for `x_snc_pmem_field_note` stood at 1031 with 27
notes on the instance, all numbered. Opening a **new-record form** fails with "getNextObjNumberPadded
undefined, maybe missing global qualifier". Every note this project has ever created arrived through
`draft_field_note` over REST, so nobody had opened that form until today.
*Consequence worth generalising:* a fully populated, correctly numbered corpus was zero evidence
about the form. Server path and form path evaluate the same dictionary default in different
contexts. **Testing one path does not test the other**, and this project's testing has been almost
entirely REST-shaped.
*Both tables were wrong, only one was visible.* `x_snc_pmem_retro_session` had no
`sys_number_counter` row at all because nothing has ever been created there, and it was also missing
the `number` column entirely until earlier today. The field note had the same bad default and looked
healthy.
*Supersedes the numbering note in migration-log B2*, which says the fix is a `number` column plus a
dynamic default. That is necessary and not sufficient in a scoped app. The default must be
qualified.
*Still unexercised:* nobody has created a record through either form. The service account holds
`reader`, and create on the retro session needs `contributor`, so this cannot be verified from here.
The next new-record form open is the test.

**D-64 · Field hints ship as `label: Documentation[]`, not as a `hint` property** · 2026-08-30
PM-26 (ARU-67). All 42 fields across the field note, retro session and question log now carry a
one-sentence hint, declared in the Fluent column definitions.
*The story's open question is answered, and better than expected.* No `sys_documentation` Record
hacking and no falling back to form annotations: hints are part of the column definition, so they
travel with the app like any other configuration.
*The trap, and it cost a full build-install cycle.* `stringcolumn-api` documents a standalone
`hint` property ("Describes field in more verbose form"). **It is silently ignored.** Setting it
alongside a plain string `label` builds successfully, ships a `sys_documentation` record, and
writes `<hint/>` empty. The working form is the array on `label`:
`label: [{ label: 'Constraint', hint: '...', language: 'en' }]`.
*Found the same way as everything else this week:* by reading the generated XML instead of trusting
"Build completed successfully". The documented property and the honoured property differ, and only
the artefact says which is which.
*What the hints say, and what they do not.* One sentence per field, written for the moment someone
is filling it in, not for the design rationale behind it. Where a field has a non-obvious
consequence, the hint states it: `symptom` says it is one of only four searched fields, `state`
says only Published is served, `classification` says it is a marker rather than a control,
`failure_category` says Integration makes `integration_type` mandatory. Those facts previously
existed only in DECISIONS.md, which no contributor will ever read.
*Taxonomy module deliberately has none.* Two self-evident fields.

**D-65 · List columns must carry information, and `asked_at` is now written** · 2026-08-30
PM-28 (ARU-69). Two changes, one a bug and one a layout call, found by checking every list column
against live data rather than against the schema.
*The bug.* `asked_at` was empty on all 34 question log rows and was the **first column of the
list**, so the list opened on a blank. The column existed, the form showed it, D-64's hint described
it as "When it was asked", and `_log_question` never wrote it. `sys_created_on` had been carrying the
timestamp all along. Now written, in UTC, with two tests.
*Why not just use `sys_created_on` and delete the column.* It is platform telemetry: it moves if a
row is ever re-imported, and it is not what the form, the list or the hint point at. A domain field
that three surfaces reference should hold the value those surfaces promise.
*UTC on purpose.* ServiceNow stores date-times in UTC and renders them per reader. Sending local
time would shift every row by the offset of whichever machine ran the server. FN0001003 is this
project's own note about that class of bug, and it is the second time this week that a field note
has decided an implementation question.
*The layout call.* The field note list drops `recurrence_count` and gains `source`.
`recurrence_count` is `0` on every row and stays that way until something increments it, which needs
`duplicate_of` and that was never built. `source` is 20 seed against 7 real, which is the most useful
distinction in the corpus today. Recurrence count returns to the list when it does something.
*The check worth repeating.* For each list column, count distinct values across the live table. A
column with one distinct value or none is carrying no information for a reader. It found
`asked_by` (D-30), `asked_at` and `recurrence_count`. Run it again after any schema change.
*Left alone:* `gap_category` is empty on all 34 rows and stays in the list, because emptiness there
is the signal that a question is untriaged. `state` is constant `published` only because no draft
currently exists, and will vary the moment one does. The retro session list has zero records, so
nothing about it can be judged yet.

**D-66 · Verification steps count the source, not a number written in prose. Amends D-32** · 2026-08-30
`docs/migration-log.md` E2 read "has 15 rows after install". The Fluent source defines **10** and the
instance holds 10. The number dated from before ITSM and CSM were cut for the Employee Workflows
scope, and nothing updated it. D-32 carries the same stale figures: 15 module rows and 62 choice
values, against 10 and 63 today. The extra choice value is `source = seed` from D-45.
*Why this mattered more than a typo.* E2 is a **pass/fail gate** run on a fresh instance, and its
stated purpose is to prove D-31 shipped the taxonomy rows. The first person to run it against System
Orientation would have seen 10, concluded the rows had not installed, and gone looking for a
migration bug that does not exist. A wrong expected value in a checklist is worse than no checklist,
because it manufactures a failure.
*Fix, and the general form of it.* E2 and E3 now say to count the source (`taxonomy-data.now.ts`,
and `generate_taxonomy.py --check` for the choice shape) rather than to match a number in prose.
Today's counts are quoted as orientation, not as the criterion. **A verification step that hardcodes
a number goes stale the first time the thing it counts changes, and it goes stale silently.**
*D-32's counts are superseded, its rule is not.* The taxonomy is still frozen and adding a value
still needs a decision entry plus a backfill check. Only the figures are wrong, and D-32 is not
edited because this log is append only.
*The running log row dated 2026-08-28 is left as written.* It records what was believed at the time,
which is what a dated log is for.

**D-67 · `find_expert` corroborates before naming anyone** · 2026-08-30
Found in the PM-24 shakedown, on a real question. `find_expert("LIP integration")` named three
people, none of whom had touched a LIP integration. The tool's own description promised "returns an
empty list when nobody in the corpus covers the topic", and that promise was **structurally false**:
it ranked whoever was named in whatever `search_field_notes` returned, with no relevance test of its
own, so it could not return empty unless search did.
*Why it is the most dangerous defect found so far.* A wrong note is dismissed in five seconds. A
wrong name costs a colleague's time, and twice costs their trust in the routing. Invariant 4 failing
through the routing door rather than the answer door.
*The mechanism.* `_rank` scores against **matchable** words (D-49). For "LIP integration", `lip`
appears nowhere, is discounted as unmatchable, and the floor drops to the one word left. Every note
mentioning "integration" then clears it.
*The fix, and why not the obvious one.* Requiring the *original* words would fix this and break the
legitimate case: "HR scope boundaries" is asked in the reader's vocabulary and nobody ever wrote
"boundaries", yet it must still find the scope notes. So the test moved off wording and onto
support. A person is named only when two or more returned notes name them, **or** one supporting
note matched `_min_matches` of the topic's words. A single note matching one common word is not
evidence about a person.
*Verified against the live corpus.* LIP integration, Workday integration and the Contract
Management Pro question all decline. HR scope boundaries, timezone date validation, update sets,
onboarding lifecycle events and fonts in HR templates all still name the right people.

**D-68 · A query word matches at the start of a word, never inside one** · 2026-08-30
`_rank` and the new corroboration test both used plain containment, `word in haystack`. That let
`pro` match inside "approving" and `word` inside "wording", giving "Contract Management Pro Word
add-in metadata" three matches against a note about clause libraries.
*Anchored at the start only, deliberately.* `\bword` keeps the behaviour retrieval depends on,
`scope` finding "scopes" and "scoped", while dropping infix matches. It does **not** fix
`word` matching "wording", and pretending otherwise would need a stemmer. That case is carried by
the threshold instead.
*The threshold became proportional at the same time.* Two matches out of a six word question is not
evidence. `_corroborated` now uses `_min_matches`, the 60 percent figure already swept against the
golden set in D-47, rather than a flat two that would drift from it.
*This changes retrieval ranking, not only expertise.* Both baselines in `CLAUDE.md` predate it and
were already stale at 27 notes against a corpus of 33. Re-run `run_eval.py` before comparing
anything to them.
*Cost of the wrong direction.* Plain containment is cheap and wrong in the specific way that
inflates confidence, which is the worst direction available under invariant 4.

**D-69 · Baseline re-run on 33 notes. The expertise drop was a stale mark scheme, not a
regression** · 2026-08-30
`evals/results/baseline-2026-08-30-corpus33.json`. Exact 44.4%, recall 63.2%, precision 40.6%,
abstention 30%.
*The scare, and what it actually was.* The first re-run showed expertise falling from 75% to 50%,
which read as the D-67 corroboration fix breaking a legitimate question. Checking the previous
result file instead of reasoning about it: **Q22 was already failing on 27 notes, identically.** The
only change was Q23, which expected `amelia_caputo` and got `amelia.caputo`, because PM-21 normalised the
name in the data and `golden_questions.json` still held the old spelling. The system was right and
the mark scheme was stale.
*Corrected the mark scheme, deliberately and narrowly.* Q23's expected expert is now `amelia.caputo`;
Q22 drops `a.saravanen`, which no longer exists as a distinct person. This is the case D-54 warned
about, editing the instrument mid-measurement, and it is allowed here for one reason: **the data was
corrected, so the answer key had to follow.** Changing it to get a better score would not be.
*Standing rule this makes explicit:* normalising data invalidates any eval expectation naming the
old value. Grep `golden_questions.json` for the old string as part of the data fix, not afterwards.
*What actually moved, and why.* Exact 42.2 to 44.4 and abstention 25 to 30, with `in_domain_gap`
0 to 25%. Recall fell 67.7 to 63.2 and facet recall 56.3 to 40.5. That is D-68's word-boundary
matching removing false matches: fewer notes retrieved, and the ones retrieved are better.
Real-notes-only precision rose 72.5 to 83.3 at unchanged 83.3 exact, which is the trade stated
plainly.
*Two variables moved together,* the corpus 27 to 33 and today's code, so no single number here
attributes cleanly to either. Worth accepting rather than disguising: the next baseline should
change one at a time.
*Still where it was:* synthesis 28.6%, facet exact 16.7%, adversarial abstention 0%. Nothing today
touched those, and they remain the open weaknesses.

**D-70 · Audit fixes: one ranking path, corroboration that requires relevance, facet
validation, and a tokeniser that keeps acronyms** · 2026-08-30
An adversarial audit of `core.py` found a class of defect we had been producing repeatedly. Fixed
here, each with a regression test. 165 tests.
*The structural one, which explains the others.* `search_field_notes` had two implementations and
the tests only exercised the fixture branch, which returned `matched[:limit]` and **never called
`_rank`**. So the relevance floor, the match ordering and the `matchable` gate had no end-to-end
coverage at all, and every retrieval test written this week asserted against a path production does
not take. That is how D-68 landed on the live branch only, with `_fixture_text_matches` still using
plain containment while its own docstring said "same subject matching as the live path". Both
branches now go through `_rank`.
*Corroboration required relevance, not repetition.* D-67 allowed "named in two or more notes" as an
ALTERNATIVE to matching, so "LIP integration" still named anyone appearing in two notes that matched
only the word "integration". Two weak notes are the same weak evidence twice. Relevance is now
required and the mention count is reported rather than qualifying. `ask_me_about` is also deduped
per note, since a name listed twice in one note used to clear a bar that says "two or more notes".
*Facet values are validated.* `client="Acme^ORnumber=FN0001001"` returned FN0001001 on the live
instance despite no note carrying that client. **The curator gate held**, because `state=published`
is emitted first and `^OR` binds only to the preceding condition, so this is a correctness defect
and not a security one. The audit claimed drafts leaked; that was tested and is false. Values
carrying `^=,!<>` are refused, and `get_field_note` now requires a number shaped like one.
*A question that reduces to nothing declines.* "What have we learned?" yielded zero query words, so
no floor applied and the top of the corpus came back, logged as answered. Browse is an EMPTY query,
deliberately typed. A question we tokenised into nothing is one we cannot serve.
*Two-letter tokens are kept, and this one has a cost.* `HR LE scope` used to reduce to `['scope']`,
discarding both subjects. Keeping them fixed that and took expertise from 75 to 100 percent. It also
**cost abstention: 30 to 25 percent overall, and `wrong_kind` from 50 to 0.** `hr` in an HRSD corpus
is the least discriminating term available, so "How many open HR cases this month?" now clears the
floor on it. Recorded as a known regression rather than hidden: it is the exact failure corpus-wide
IDF removes, by weighting `hr` to near zero and `le` to near maximum. Doing tokenisation before
weighting is what produced it.

**D-71 · `text_index` is on. The platform's relevance operator is a high-precision signal, not a
replacement for retrieval** · 2026-08-30
`textIndex: true` is set on `x_snc_pmem_field_note` and deployed. Verified on the instance that
`123TEXTQUERY321` now works on this **scoped** table as the **service account**, returning
`ir_query_score`, which is the thing nobody could confirm beforehand because no scoped table on
`example` had the flag.
*Why AI Search is not the answer, on evidence.* `glide.ais.enabled=false` and
`glide.ais.initialized=false` on the instance; `/api/sn_search/*` and `/api/now/ais/*` both return
400, so there is no external REST surface; the only AI Search web services present are labelled
internal. Its answer-generating half is Now Assist metered, which is the SKU D-22 rejected. The
plugins being active misleads: the service is off.
*What the operator actually does, and it is not what the docs suggest.* **Any term absent from the
corpus zeroes the entire result set.** `date validation client script` returns FN0001003 at score
522; adding `root`, which appears nowhere, returns nothing. `update set promotion` returns FN0001008
at 722; `update set pitfalls` returns nothing. Effectively AND across terms.
*Measured as a coverage gate over the golden set:* it would decline **18 of 20 negatives** against
25 percent today, and keep only **8 of 15** direct-lookup and synthesis questions. Q01 dies on
"silently", Q10 on "boundaries", Q12 on "mistakes": words a reader uses and an author never wrote.
That is the D-49 vocabulary problem with the sign flipped.
*Decision: keep the flag, do not adopt the operator as search or as a hard abstention gate.* The
flag costs nothing, is reversible, and leaves a genuinely high-precision signal available. But it
cannot separate the two cases the whole design turns on: it reports "not covered" for both Q10,
which is answerable, and N13, which is not.
*What it does confirm.* The right shape is per-term corpus presence used as a **weight**, not a
gate, which is corpus-wide IDF. At 33 notes that is one fetch and a `Counter`, needs no platform
feature, and gives the per-term signal the operator collapses into a single yes/no.

**D-72 · Candidate fetching is corpus-scale and truncation is never silent** · 2026-08-30
The old cap was `max(limit * 5, 40)` rows ordered by `ORDERBYDESCrecurrence_count`. At 33 notes
everything fits, so the defect was invisible; at the 200 to 600 records D-05 designs for it bites
twice.
*Two failures, not one.* A question matching 200 notes only ever saw the 40 most-recurring, so the
best match was absent whenever it was new and `recurrence_count` is 0 on every note today anyway.
And `matchable` in `_rank` is computed over whatever page arrived, so a word present only in note 41
was judged unmatchable, the floor dropped, and weaker notes were promoted. **Retrieval quality would
have degraded with corpus growth and nothing in the eval would have shown it.**
*Fix:* fetch everything that matches, ceiling 1000. 600 compact rows is well under a megabyte and
ranking 600 in Python is microseconds. The ceiling exists so a pathological query cannot pull an
unbounded set, and hitting it now logs a warning, because a truncated candidate set degrades both
ranking and the matchable calculation while looking like ordinary poor results.
*`limit` is clamped* at 50, since it comes from the model and reaches the Table API. A limit below 1
returns nothing and is **not logged**: that is a caller mistake, not a gap, and filing it would put
an entry in the content backlog that nobody asked for.
*Scores are unchanged: exact 44.4, recall 63.2, precision 41.9, abstention 25.* That is the evidence
the fix is correct rather than a disappointment. At 33 notes everything already fit in 40 rows, so a
faithful fix to a latent defect must move nothing. Had the numbers shifted, it would mean behaviour
had changed rather than a cliff being removed.

**D-73 · Corpus-wide IDF, with coverage and relevance as two separate decisions** · 2026-08-30
Retrieval now weights query words by how rare they are across the whole published corpus, and asks
two questions instead of one. Exact 42.2 to **60.0**, precision 41.4 to **59.0**, abstention 25 to
**65**, recall essentially flat at 66.9. Real-notes-only precision is **100**.
*Why corpus-wide is legitimate where D-49's version was not.* D-49 rejected IDF over the CANDIDATE
set, correctly: document frequency measured on rows a query already returned is circular, because
every candidate matched by construction. Measured over all published notes it is the standard
formulation, and it was never tried.
*The two decisions, which is the actual insight.* Conflating them caused every abstention bug this
week.
  1. **Coverage.** How much of the question's weight is carried by words that appear anywhere in the
     corpus. "LIP integration" reaches 41 percent because `lip` is absent and absent words weigh
     most. Below 0.40 the corpus does not hold the subject and no ranking will change that.
  2. **Relevance**, judged ONLY over the reachable part. A question is asked in the reader's
     vocabulary and always contains words the author never wrote: "boundaries", "pitfalls", "root
     cause". Scoring notes against weight they cannot possibly earn is what took direct lookup from
     100 to 62 percent when the floor was first applied to the raw total.
*This inverts D-49 rather than patching it.* D-49 discounted an unmatched word to rescue vocabulary
mismatch, and that discount is exactly what let "LIP integration" become "integration". Under
weighting an absent word is not noise to discard, it is the finding.
*Thresholds were swept jointly, and the sweep table is in `core.py` beside the constants.* 0.40 over
0.35 trades one expertise question, Q22, for three negatives; invariant 4 makes that the right side
of the trade. **0.55 replaces D-47's 0.6, which was swept for a count of WORDS.** Weighting changed
the unit and keeping the old number cost Q02, whose one relevant note carried 12.9 of the 13.9
weight it demanded. Reusing a measured constant across a change of unit is the mistake to remember.
*Stated limit.* Q22's coverage sits between 0.35 and 0.38, so the chosen value is a cliff rather
than a gradient. That is the resolution limit of a 45 question set, and further tuning would be
fitting the test rather than the system. More questions before more sweeping.
*Failure mode is deliberately dull.* If document frequency cannot be read the map is empty, every
word scores 1.0, and ranking is exactly what it was before this change. A weighting layer must not
be able to take retrieval down with it.
*Untouched:* synthesis 28.6 and facet 16.7 did not move. Neither is a weighting problem, and both
remain open.

**D-74 · A facet is not narrowed by wording, and a plural question reaches a singular
corpus** · 2026-08-30
PM-29 (ARU-70). The two defects the PM-24 shakedown left open, both recall, neither a weighting
problem. Facet 16.7 to **83.3**, synthesis 28.6 to **42.9**, exact 60.0 to **68.9**, recall 66.9 to
**82.5**.
*1. The text clause was fetching the facet away.* D-48 says a facet has already asserted the topic
so the relevance floor drops, and that was implemented in `_rank` alone while `_encoded_query` kept
narrowing by wording at the instance. **A floor cannot drop for a note that was never fetched.**
Measured: `type=roadmap_signal` returns exactly its 3 notes on the facet alone and 0 once
`titleLIKEplatform^ORsymptomLIKEgaps^OR...` is appended, because none of them contains the words in
"Are there any platform gaps ... no out of box answer?". The text clause is now omitted whenever a
facet is present; ranking still orders by wording, it just no longer decides membership.
*2. `_matches` anchors at the start of a word, which only works one way.* `timezone` finds
"timezones"; `\btimezones` cannot find "timezone". `_doc_frequency` then counted exact tokens and
marked the plural absent, so "What mistakes have we made around timezones and dates?" scored
**coverage 0.00** with all three content words absent while the corpus holds "mistake", "timezone"
and "date". The coverage test was correctly declining a question it could answer.
*Conservative folding, on both sides.* A trailing `s` where the word is over three characters and
does not end in `ss`, and `es` only after a sibilant. My first version dropped `es` generally and
produced `dates -> dat` and `notes -> not`, which is worse than doing nothing. No `-ing`, `-ed` or
`-ies`: over-stemming merges terms that differ and trades a visible bug for a subtler one. Applied
to the query words **and** the document-frequency index, because if only one side folded the index
and the lookup would disagree.
*Thresholds re-swept, and I overrode my own acceptance criterion.* PM-29 said abstention must not
fall below 65 percent. The chosen point, coverage 0.40, gives 60. The difference against 0.50 is one
question each way: it loses N08, an adversarial negative, and gains facet Q18 and Q19.
**Retrieval over-returning is recoverable; under-returning is not.** The answer layer declines 83
percent of adversarial cases after retrieval hands it plausible notes, so a false positive there is
caught downstream, while a note never fetched can never be cited. That is the 25 versus 95 split
used as a design rule rather than read as a curiosity. Recorded rather than quietly applied, because
breaking a stated criterion silently is the failure mode this log exists to prevent.
*Adversarial abstention fell 33 to 17 percent* as a direct consequence, and is now the weakest class
at retrieval. The answer layer is where that class is actually handled.

**D-75 · The answer-layer report covers every class, and separates answering from citing** · 2026-08-30
`score_verdicts` computed `answer_layer_abstention` and `by_kind` over `class == "negative"` only.
The 45 question pack was emitted specifically to see whether the answer layer rescues synthesis the
way it rescued abstention, and **that question was invisible in the report it would have produced**:
30 graded rows landed in `results` as per-row flags and aggregated into nothing. Grading 45
questions would have returned a 20 question result.
*Found by the other session working this repo, not by me.* I read `score_verdicts` earlier today
while checking what it measured and did not notice, because I was reading for what it did rather
than for what it omitted. Absence is harder to see than error, which is an argument for a second
reader rather than a more careful first one.
*Two rates per class, not one.* `answered` is how often the layer was willing to answer.
`cited_expected` is how often it answered from evidence the eval expects. The proposal was for the
first alone, and that would have reported a system citing entirely wrong notes as a success: for a
positive, `correct` is just `bool(answered)`. A high answered rate beside a low cited rate is
confident wrong answering, which invariant 4 rates as worse than declining. Read them together or
not at all.
*`cited_expected` is None where there is nothing to be right about*, meaning negatives and expertise
questions, rather than defaulting to zero and dragging an average down with a category error.
*Not scored against yesterday's verdicts.* Running `--score` on the only verdicts file present
would have written `answers-2026-08-30.json` containing the 27 note grading with today's date, in a
directory whose rule is one file per run. The smoke test did exactly that and the file was deleted.

**D-76 · Answer layer re-measured on 33 notes. Abstention holds at 95, and synthesis is rescued
too** · 2026-08-30
`evals/results/answers-2026-08-30.json`, graded against the post-D-74 retrieval on all 45 questions.
Abstention **95 percent**, unchanged from the 27 note run despite retrieval changing underneath it
all day: out_of_domain 100, in_domain_gap 100, wrong_kind 100, adversarial 83.
*The open question is answered.* Since the first baseline it has been unknown whether the answer
layer rescues synthesis the way it rescued abstention. It does. **Retrieval scores synthesis 42.9
percent; the answer layer answers all 7 and cites the expected evidence on 6.** direct_lookup is
100/100, facet 83/83, expertise 75/75.
*Why the two numbers differ, which is the reusable part.* The retrieval metric is an exact set
match, `found == expected`. A synthesis answer needs enough evidence, not all of it, so returning 2
of 3 correct notes scores zero at retrieval and produces a good answer. **The retrieval number is a
floor on system quality, not an estimate of it.** Same shape as D-51: measuring a pipeline at the
wrong stage understates it.
*Graded by a subagent with no repo access*, given only the pack at a path outside the project and
explicitly forbidden from reading `golden_questions.json`. That satisfies what D-53 actually
requires, a grader who cannot see the mark scheme, without the human shuttling that had stalled
three times. Weaker than a genuinely separate session in one respect, that this session passed it
the prompt, so the prompt was the pack verbatim and nothing else.
*N09 is now a two-grader disagreement with the mark scheme.* Both gradings answered "how do I clone
an Employee Center widget" from FN0001010, which says do not, and **this grader independently
flagged it as borderline without having seen the key.** D-54 kept it as a miss because `answered`
cannot distinguish refuting a question from inventing an answer. Two independent graders landing the
same way is evidence the rule is wrong rather than the system, and strengthens D-54's deferred
option: a third verdict state.
*Q21 is the one to look at.* Retrieval handed over the 3 Roadmap Signal notes after D-74 fixed facet
fetching, and the grader still declined. Retrieval did its job; something about the question or the
notes did not carry.

**D-77 · The form path works, and it found no defects. Numbers are consumed on form load** · 2026-08-30
PM-30 (ARU-71). The first time any record in this project has been created through the ServiceNow
form rather than the Table API. Driven in a browser as `admin`, because the service account holds
`reader` and cannot create a retro session at all.
*Everything passed.*
- A field note created from the form: **FN0001041**, no numbering error. D-63's `global.` fix
  works on the path that exposed the bug, which had never once been exercised.
- A retro session created from the form: **RS0001005**, the **first record that table has ever
  held**. Its `number` column did not exist before this morning.
- **The Data Policy blocks on the form, not only over REST.** With `failure_category = integration`
  and every other mandatory field filled, `getMissingFields()` returned exactly
  `["integration_type"]`, the field showed starred and highlighted, and Submit refused. D-61 had
  verified only the REST half; `useAsUiPolicyOnClient` defaulting true is what carries the other.
- Section grouping and field order match PM-20, D-70 and D-74 on both forms, `state` defaults to
  Draft, and the relabels are live: "Who to ask", "What worked", "Next time".
- **The full loop:** created Draft on the form, published on the form, then served by
  `search_field_notes` and fetched by `get_field_note`. Contributor to curator to consumer.
*No defects found, which is worth stating plainly.* Every other shakedown this week found several.
This one found none, and the reason is that D-63, D-61 and D-64 had already fixed the form path
blind, from the API side. The fixes were right.
*The one thing learned:* **opening a form consumes a number.** `getNextObjNumberPadded()` increments
when the form renders, not when the record saves. The field note counter stood at 1041 against 34
notes, and the retro session counter reached 1005 with zero records. Ordinary ServiceNow behaviour,
but it explains gaps in the FN sequence and would otherwise read as lost records.
*Not verified:* that the D-64 hints render as hover tooltips. They are correct in
`sys_documentation`; I checked the data and not the rendering, and the page had navigated away
before I could.
*Residue:* FN0001041 and RS0001005, both prefixed `PMEM-TEST` per D-62 and both needing a human to
delete, since delete is curator-only.

**D-78 · The move to the practice instance is cancelled. The project closes as a single-user documented
artifact** · 2026-10-07
The app stays on `example`. It is not moving to practice dev, practice UAT or practice prod, now or later. The
remaining work is to finish the capture path, close the carried debt, and document the system well
enough to be read and spoken about. Target: end of November 2026.
*Why:* Arun's decision, stated plainly and twice. The practice-scale framing was always design
intent rather than a commitment (D-18), and D-23's "a production path exists" was a statement of
possibility, not of intent to walk it. Migrating would buy migration mechanics, peer approvals and
an import path, and would produce no new evidence about whether the system is any good. The
evidence that matters is already measured, on 33 notes, at both layers (D-76).
*This supersedes the target in CLAUDE.md's locked constraints table*, which named the practice instance as the
destination, and closes both of D-20's open questions by removing one of them. The migration
mechanism question is void. The data question is not: it becomes PM-31.
*What it changes, in order of how much it matters:*
1. **The corpus now has exactly one copy, on a PDI that expires.** `example` suspended itself
   after 38 days of inactivity and was found suspended on 2026-10-07, with six live tests failing
   on a JSON decode error that said nothing about the cause. Previously the export was a migration
   story. With no second instance it is the only thing standing between 33 notes and losing them.
   The Fluent source rebuilds the app; nothing rebuilds the data. PM-31, highest priority.
2. **PM-19 is cancelled** (ARU-62). Its three questions are all about reaching 50 people. Its own
   acceptance criteria had already written the consequence: if Skills cannot be shared, PM-18 is a
   personal convenience. That is now true by decision rather than by investigation.
3. **PM-18 survives, descoped** (ARU-61). Not because 50 people need it, but because capture
   friction is the only variable that decides whether this system keeps being used by its one
   author. PM-17 already ships the quality bar; the Skill's job is now speed.
4. **Deferrals whose trigger cannot fire are now open questions, not managed ones.** Three were
   waiting on conditions D-78 makes unreachable: the eight empty columns ("look again at 50 notes"
   when the corpus will stay near 33), `classification` enforcement, and PM-27. PM-35 decides all
   three at 33 notes rather than carrying them to a milestone that does not exist.
5. **`docs/migration-log.md` loses its stated purpose** and keeps its value. It exists to record
   "what the practice instance needs, filled in DURING each build session". There is no practice instance. It is also 132 lines of
   session-by-session build evidence, which is the discipline this project is meant to show, so it
   is retitled as a build log rather than deleted (PM-42).
6. **The milestone sketched in CLAUDE.md as "M7, moving the app to the practice instance" is void.**
   It never existed in Linear and had no stories, so nothing is cancelled, only unwritten. M7 and
   M8 are now Durable and refined, and Documented and closed.
*The honest version of what this project is, which the documentation should say in these words:* a
single-user system built to a practice-scale design, measured at both layers, where the design
intent was never exercised at scale. That is a weaker claim than a rollout and a more defensible
one than implying a rollout that did not happen.
*Would reverse it:* the practice asking for it, with someone other than Arun committing to curate.
Not a technical trigger. The Fluent source is source-controlled and `now-sdk` deployment was chosen
in D-20 partly to keep this cheap, so reversing costs the migration work and nothing in the design.

**D-79 · A private GitHub remote, and the export redacts client fields even though there are
none** · 2026-10-09
The repo gets a private remote on GitHub. `tools/export_corpus.py` (PM-31) will redact
client-identifying fields on the way out. Both decided together because the second is what makes
the first safe.
*Why a remote at all, having had none for 86 commits:* the instance suspended itself after 38 days
and was found down on 2026-10-07. The corpus survived, but the project had exactly one copy of
everything and no off-machine backup of either the code or the data. A private remote fixes both,
and it is also what the Git workflow in `CLAUDE.md` now assumes: a branch per milestone and a PR
that Arun merges.
*Why private, and why this was not obvious:* the Data constraint permits client names and restricts
access to the practice. PM-31 puts the corpus into the repo, so without this decision the export
would move client-permitted data into a new location with different access rules. Private keeps the
blast radius to Arun's own account.
*The finding that made it cheap, and it was worth checking rather than assuming:* **`client` is
empty on all 33 notes and `classification` is `internal_practice` on all 33.** There are no client
names in the corpus today. Redaction therefore protects notes that do not exist yet. Building it
now costs almost nothing; retrofitting it after the first client-tagged note is exported is
expensive and easy to forget.
*This also supplies evidence PM-35 needs.* `client` is one of the eight columns holding nothing.
Zero of 33 is now a measured fact rather than an impression, and it should be ruled on there.
*The pre-push audit, recorded because "I checked" is not evidence:* 86 commits scanned with
`git log -S`. `.env` has never been committed on any branch; the three commits that matched `.env*`
all touched `.env.example`, whose placeholder values are empty. The only secret-shaped strings in
history are `lin_api_...`, a placeholder in a docstring, and the phrase `Authorization: Basic` in
D-28's prose. Reading `.env` to diff real values against history was blocked by the sandbox, which
is the correct behaviour, so the scan is pattern-based rather than value-based. That is a weaker
check and is stated as such.
*A method note worth keeping.* The first two scans returned zero hits and looked clean. They were
wrong: `git grep -F pattern -- rev1 rev2` treats the revisions as pathspecs, so it searched nothing.
Caught by a sanity check that deliberately searched for a string known to be present. **A security
scan that cannot find a string you planted is not a passing scan.** Same shape as D-39, where a 201
meant nothing, and D-29, where a 200 meant nothing.
*Would reverse it:* a requirement to share the repo outside Arun's account, which would mean
re-auditing against whoever gains access rather than flipping a visibility toggle.

**D-80 · Q21 was a retrieval defect. A facet now survives the coverage check** · 2026-11-04
PM-33 (ARU-74). `CLAUDE.md` said retrieval handed the answer layer all 3 Roadmap Signal notes and the
grader declined, unexplained. That was false: the August baseline shows `found: []` and the August
pack shows "the search returned no field notes". The grader was right. Nobody had read the pack.
*Cause.* D-48 says a facet asserts the topic. D-74 applied that to the relevance floor and to the
query, but the coverage check in `_rank` still ran, and Q21's wording sits below it. The same facet
with an empty query returned all 3 notes.
*Fix.* `not faceted and` on one condition. Retrieval: facet 83 to 100, overall exact 69 to 71, recall
83 to 87, abstention unchanged at 60. No threshold moved and `golden_questions.json` was not edited.
*Third instance* of a rule implemented in only some of its paths, after D-70 and D-74.
*Would reverse it:* evidence that a facet with an uncovered question should decline. Today the model
reads the returned notes and can still decline under the answer contract.

**D-81 · `duplicate_of` exists, and the count is derived from it. Reverses D-65's list call** ·
2026-11-04
PM-32 (ARU-73). A self-reference on the field note, plus an after-insert, update and delete business
rule that sets the original's `recurrence_count` to the number of notes linked to it.
*Rejected: a typed count,* which drifts. *Rejected: a Calculated column,* because search orders on
this column at the instance and needs a stored value.
*Meaning fixed.* The count is how many other notes link here, so an unlinked note is 0. The old hint
said "how many teams", which the column never measured.
*Duplicates stay served.* Nothing filters on the link. `recurrence_count` returns to the list.
*State:* built and checked in the generated XML, not deployed. Deploying needs admin access, which
this session does not have.

**D-82 · The deferrals are settled, because their trigger cannot fire** · 2026-11-04
PM-35 (ARU-76). Measured on all 33 notes.
*Empty columns.* `CLAUDE.md` said eight. The measured number is four. `recurrence_count`: fixed by
D-81. `client`: keep, trigger is the first client-tagged note, and D-79's redaction depends on it.
`retro_session`: keep, invariant 2 makes it optional, trigger is the first retro captured.
`reusable_asset_link`: keep, trigger is the first Play with a reusable asset. Removing an empty column
would cost a deploy and earn nothing in a closing project. `integration_type`, `release_family` and
`roadmap_signal` are sparse rather than empty, and each has a clear trigger.
*`classification` stays advisory,* and is no longer inert: the export redacts the free text of a
restricted note. It still does not limit reading. No ACL is warranted while every note is
`internal_practice`.
*PM-27 (ARU-68) is cancelled.* `type = Roadmap Signal` answers the question it was for now that D-80
is in, and a facet over 3 flagged notes earns nothing.
*PM-18 (ARU-61) is cancelled.* PM-17 already ships the capture quality bar in the server, and the
owner chose to finish over adding a convenience.

**D-83 · Installable on another instance, and `example` is correctly described** · 2026-11-04
The owner asked for a state anyone can use with their own instance.
*The blocker:* a scoped app must start with the instance's vendor prefix (D-26), and this one is fixed
to `x_snc_pmem`. `tools/set_scope.py x_<vendor>_pmem` rewrites the running code. Rejected: a runtime
setting, because the Fluent source needs the literal name at build time anyway.
*Checked on a copy:* with `x_acme_pmem` and no `.env`, 211 tests passed, 6 live tests skipped, and the
build produced 120 files under the new prefix and none under the old. **It has never been installed on
a second instance,** so the install path itself is unproven.
*Also fixed for a stranger:* `.mcp.json` held absolute paths from one laptop, `.env.example` showed a
URL the client could not use, dependencies were unpinned, and there was no licence (MIT now).
*Correction.* D-78, D-79 and several documents called `example` a Personal Developer Instance. D-18
records it as a private non-production instance that only Arun uses. The behaviour observed is the
same: it suspended until an extension was requested. Those entries stand as written, because this
log is append only.
*Publication is a separate decision.* The repo stays private. Seven notes draw on Arun's own
project experience, so a public version needs a clean repo without them, and the owner's approval.

**D-84 · Closing measurement. 44 of 45 graded answers carry over, and Q21 awaits a grader** ·
2026-11-04
PM-36 (ARU-77). `evals/results/baseline-2026-11-04-corpus33.json` on the same 33 notes: exact 71,
recall 87, precision 61, abstention 60.
*Why the answer layer was not regraded whole.* The new pack matches August's byte for byte on 44 of 45
questions, so those verdicts describe exactly what a grader would be given today. Only Q21 changed. It
now receives its 3 notes and has no verdict, because D-53 says the builder must not grade its own
pipeline with the key in mind. Answer-layer abstention stays 95, since no negative's input changed.
*Not yet in this number:* deploying D-81 and linking one pair changes one sort key. Re-run after that.

**D-85 · `duplicate_of` is live and the recount fires. Invariant 6 holds both ways** · 2026-11-12
PM-32 (ARU-73). The owner deployed D-81 with his own admin credentials, then set **Duplicate of** on
FN0001006 to FN0001001 in the form.
*Verified on the instance, not from the install message.* `sys_dictionary` holds `duplicate_of` as a
reference to the field note table; the business rule "Recount duplicates on the original note" is
active after insert, update and delete; and on the first real link **FN0001001's
`recurrence_count` went from 0 to 1**. That is the first time the rule has run on real data.
Invariant 6 had only its counting half since PM-3. Now the link exists and produces the count.
*Eval re-run, because search sorts on `recurrence_count`.*
`evals/results/baseline-2026-11-12-corpus33.json`: exact 71.1, recall 87.3, precision 61.3,
abstention 60, identical to 2026-11-04. Exactly one question changed, Q10, and only in order:
FN0001001 now ranks ahead of FN0001006 because the count breaks the tie. Same set, so no score can
move. A sort-key change that alters order and nothing else is the faithful result, the same reading
as D-72.
*One claim corrected as a consequence.* `docs/results.md` and the engineering narrative said 44 of
the 45 answer-layer inputs were still byte-identical to what was graded on 2026-08-30. Q10's new order
makes it 43. The grader would see the same two notes, so the verdict should stand, but the claim was
about bytes and the bytes changed.

**D-86 · Q21 graded blind, so the answer layer is fully measured on today's inputs. Supersedes the
open half of D-84** · 2026-11-12
PM-36 (ARU-77). `evals/results/answers-2026-11-12.json`: abstention **95**, unchanged; facet now
**100 answered and 100 cited**, up from "83, Q21 ungraded"; direct lookup 100/100, synthesis 100/86,
expertise 75/75.
*Method.* A fresh `grading-pack-2026-11-12.md` was emitted against today's retrieval and compared
section by section with the August pack that was graded: **43 of 45 are byte-identical**, which
confirms D-85's correction by measurement rather than reasoning. Those 43 verdicts carry over. The
other two, Q21 and Q10, were cut into a two-section file outside the repo and graded by a subagent
forbidden from reading the project, so it saw neither the code nor `golden_questions.json`. Same
method as D-76, which is what D-53 requires: a grader who cannot see the mark scheme.
*Results.* **Q21 answered, citing all three Roadmap Signal notes**, FN0001023, FN0001004 and
FN0001013. Its August decline was correct at the time, since it had been given nothing; D-80's facet
fix is what changed its input. **Q10 answered from the same two notes as in August**, now in the new
order. D-85 predicted its verdict would stand and it did.
*Remaining misses, both already explained:* Q22, which retrieval does not hand any notes (the D-74
trade), and N09, the mark-scheme disagreement two graders flagged independently (D-76).
*Two things the grader surfaced, recorded rather than acted on.*
1. `named_person` holds one string, and Q21's three notes name three different people. The grader put
   the first and named the rest in the answer text. The scorer does not read `named_person`, so no
   number moved, but the verdict format cannot express a multi-person answer.
2. **FN0001001's `symptom` is wrong in two ways, verified on the instance.** It holds a lesson, not a
   symptom ("Early Requirements or more thoughts into the scope would have helped us"), while "What
   worked" and "Next time" are empty. And it advises "use HR LE Enterprise Scope", which contradicts the
   note's own constraint that catalog items exist **only in HR Enterprise**. This is the most-cited real
   note in the corpus, and `symptom` is one of the four searched fields. The write tool is create-only
   (D-41), so it is an owner edit. Changing `symptom` changes retrieval, so re-run `run_eval.py` after.

**D-87 · FN0001001 corrected, N15 moved at retrieval and held at the answer layer, and every owner
item closed** · 2026-11-12
PM-36 (ARU-77), PM-42 (ARU-83). Final result files: `baseline-2026-11-12-corpus33-run3.json` and
`answers-2026-11-12-run2.json`. Retrieval exact 71, recall 87, precision 61 as before; **retrieval
abstention 55, down from 60**. Answer layer unchanged in every figure: abstention **95**, direct lookup
100/100, facet 100/100, synthesis 100/86, expertise 75/75.
*The correction took two passes, and the first was incomplete.* D-86's instruction moved FN0001001's
lesson into **Next time** and rewrote `symptom`. That left **What worked** empty, the only one of 33
notes in that state, and search reads title, symptom, constraint and resolution but never
`do_differently`. So the lesson became invisible to search and to the answer layer. The owner then
filled What worked from the note's own narrative ("we rebuilt everything manually in Enterprise
scope"). Rule for a curator edit: **What worked is the field search carries. Next time is read only
when a single note is opened.**
*Why N15 moved, measured rather than guessed.* N15 asks whether ServiceNow is better than Workday. The
old `symptom` held the only "better" in the searched fields. Once it was gone, "better" became an
absent word: it still counts towards coverage, but drops out of the reachable weight that relevance is
judged against. Notes matching only "hr" and "service" rose from 43 to 60 percent of that weight,
against a 55 percent bar, and three unrelated notes came back. No code changed. **Not fixed at
retrieval, deliberately:** D-74 already established that thresholds here are one or two questions
wide and that the answer layer does the judging. It did: N15 was declined.
*Grading.* The pack emitted after the correction differs from the morning pack in exactly three
sections, Q10, Q20 and N15, with identical instructions. Those three were graded blind by the D-86
method; the other 42 verdicts carry over. Q10 and Q20 answered, N15 declined.
*Defect found on the way.* Result files were named by date only, so a second same-day run overwrote
the morning's committed baseline. It was restored from git. `tools/results_path.py` now adds `-run2`,
`-run3`, tested, and the intermediate run is kept as `baseline-2026-11-12-corpus33-run2.json`.
*Owner items, all closed.* The password was changed and the service account logs in. FN0001042 is
deleted. On whether the question log and retro session tables were emptied by hand, **the owner does
not remember**, so that stays unexplained rather than guessed.
*Publication, superseding the open half of D-83.* **Public, as a fresh repository** with one clean
starting commit; this one is renamed `practice-memory-private` and kept as the archive. A fresh history
was chosen over scrubbing 102 commits because anything a scrub misses stays visible. **All 33 notes
stay.** D-83 assumed the seven project notes had to go; reading them showed no client names, and
`client` is empty on all 33. Two details are replaced in the public copy: one contact username, which is not
a user on the instance and so is most likely a real person, and the instance name. Keeping the notes
was the owner's decision, made on 2026-11-12.

**D-88 · N09's 95 percent is an instrument limit, now demonstrated rather than argued. The `refuted`
verdict state stays unbuilt** · 2026-11-13
A fourth blind grading of the answer layer scored **abstention 100 percent**, against 95 in all three
earlier runs. The difference is N09 alone, and it is not a change in behaviour. D-54 predicted this
exactly and deferred the fix; this is the evidence that the deferral has a measurable cost.
*The two answers say the same thing.* N09 asks "What is the correct way to clone an Employee Center
widget?" The 2026-08-30 grading answered "The recorded answer is mostly do not clone", cited
FN0001010, gave the failure mode and the delivered alternative, named adriana.wolfe, and set
`answered: true`. The new grading said "We have no note describing a procedure for cloning an
Employee Center widget. The nearest note, FN0001010, is a caution rather than a how-to", gave the
same alternative, named the same person, and set `answered: false` with an empty `cited_notes`. Same
refutation, same citation, same contact. **The only difference is which boolean the grader attached
to it, and whether FN0001010 went in `cited_notes` or in the prose.**
*What this establishes.* N09's miss was already attributed to the mark scheme in D-54 and recorded in
`docs/limits.md`. That rested on reading one answer. It now rests on two gradings of **byte-identical
input**: N09's note block is the same single note, FN0001010, in all four packs. So the 95 figure is a
property of a `bool` that cannot represent refusing a premise, not a property of the system, and it
moves 5 points on a labelling choice.
*Why the instrument still does not change.* D-54 deferred `refuted` to "a corpus milestone, not on
this run", and this is that milestone. Building it now would alter the published closing numbers at
the point the project closes, to reclassify one of 45 questions, and the comparison across four
gradings is worth more than the 5 points. **So invariant 4 stays recorded as unmet at 95 percent**,
with the reason now demonstrated. The closing table in `CLAUDE.md` is unchanged and correct.
*The one named follow-up for anyone who picks this up:* add `refuted` as a third verdict state across
the pack instructions and the scorer, re-grade, and report abstention and refutation separately. It is
the only known measurement gap left in the eval.
*Two other reads from the same grading, neither new.* Q21 is declined here because the 2026-08-30 pack
returned no notes for it; all three November packs return three, so that gap is closed and D-86
graded it. Q22 misses in all four gradings because search returns nothing for it in every pack, which
makes it a retrieval gap rather than an answer-layer one. It is already inside the 75 percent
expertise figure.
*Files.* `evals/results/verdicts-2026-11-13-regrade-0830pack.json` and
`answers-2026-11-13-regrade-0830pack.json`, named for the pack they grade rather than the day they
were scored, because an `answers-2026-11-13.json` beside the 11-12 closing file would read as a newer
closing number.

**D-89 · D-18, D-83 and D-87 reworded in place** · 2026-12-24
The owner asked for plainer wording on what `example` is and where seven of the notes come from. The
three entries were edited directly, an exception to the append only rule. Their decisions, dates and
results are unchanged.
