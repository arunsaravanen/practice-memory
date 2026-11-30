# Field Note: the capture contract

**This is not a form.** The consultant never fills 24 fields. They write three or four
sentences. The AI fills the rest. The full schema below exists as the curator's edit view and
as the target shape for the AI draft.

See D-08 and D-09 in `DECISIONS.md`. **Where** this happens is D-24: the contributor
talks to Claude, which drafts the record and writes it as a Draft. The ServiceNow form is
the fallback for anyone who would rather type into a form and categorise it themselves.

---

## What the human actually does: two minutes

**Step 1, 60 seconds.** Three or four sentences in their own words. What happened, why the
obvious fix did not work, what they did instead.

Real example, as typed:

> "Journey was created for onboarding package handlers in HR LE scope. Phase two wanted catalog
> items, which need HR Enterprise scope. We couldn't move the artifacts across, so we rebuilt
> everything manually in Enterprise scope."

**Step 2, 60 seconds.** Correct whatever the AI got wrong, and supply the one thing it cannot
know: who to ask.

That is the whole contributor experience. If it takes longer, the design has failed.

---

## Field tiers

### Required (5) · cannot save without

| Field | Filled by |
|---|---|
| `title` | AI drafts, searchable phrasing |
| `narrative` | Human, the raw three sentences, kept verbatim |
| `constraint` | AI extracts, human confirms |
| `module` | AI infers, human confirms |
| `ask_me_about` | **Human. AI cannot know this** |

### Inferred · AI fills, human corrects if wrong

`symptom` · `resolution` · `do_differently` · `type` · `origin_phase` · `detected_phase` ·
`failure_category` · `integration_type` · `release_family` · `roadmap_signal`

If the AI cannot infer a field confidently it leaves it empty. **An empty field is fine.
A field that costs someone five minutes is not.**

### Optional · only if they have it to hand

`what_we_tried` (or explicitly: no alternative exists) · `reusable_asset_link` ·
`ootb_deviation` · `evidence` · `impact_band` · `client` · `industry` · `project`

### System · never touched by a human

`number` · `state` · `author` · `created` · `review_due` · `last_verified` ·
`times_retrieved` · `times_marked_useful` · `duplicate_of` · `recurrence_count` ·
`retro_session` · `source` · `classification` (defaulted)

---

## What good looks like, per field

**Title.** Symptom shaped, how someone searches when stuck.
Good: "Catalog items cannot be added to a Journey built in HR Lifecycle Events scope"
Bad: "HRSD scope issue"

**Constraint.** What made the obvious fix impossible. **This is the field that separates a real
note from a platitude.** If there was no constraint, the lesson is probably not worth recording.

**What we tried.** Including failures. "We looked and there is no workaround" is a valid and
useful answer, because it saves the next person a day of hunting.

**Do differently.** Specific. "Communicate earlier" is an automatic reject.

---

## Taxonomy values

| Field | Values |
|---|---|
| Type | Decision · Problem-Solution · Risk · Play · Anti-Pattern · Roadmap Signal |
| Module | HRSD · Employee Center · Employee Center Pro · Workplace Service Delivery · Legal Service Delivery · Contract Management Pro · FSO & S2P · Platform Core · App Engine / Custom · Integration Hub |
| Phase (origin and detected) | Pre-sales/Scoping · Discovery/Design · Build/Config · Data Migration · Integration · Test/UAT · Deployment/Go-live · Hypercare · Upgrade · Optimization |
| Failure category | Requirements/Scope · Architecture/Design · Data · Integration · Performance · Security/ACL · Platform Limitation · Upgrade Impact · Process/Governance · Stakeholder/Change Mgmt · Estimation · Test Coverage |
| Integration type | REST · SOAP · MID Server · IntegrationHub spoke · LDAP/SSO · Event/webhook · File/SFTP |
| Impact band | Hours · Days · Weeks |
| Source | Retro · Escalation · Interview backfill · Ad-hoc · Deck backfill |
| Classification | Internal-Practice · Sanitized-Shareable · Restricted |

---

## Curator reject list

A note comes back if any of these fail:

- A stranger cannot understand the context in 30 seconds
- The title is a category, not a symptom
- No constraint stated
- The action is a platitude
- No name in `ask_me_about`
