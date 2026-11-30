import {
    BooleanColumn,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

/**
 * The field note: one lesson per record. Design invariant 1.
 *
 * Field tiers come from docs/field-note-template.md and are load bearing:
 *   Required (5) - cannot save without. The contributor supplies narrative and
 *                  ask_me_about; the AI drafts the rest.
 *   Inferred     - AI fills, human corrects. Empty is fine. A field that costs
 *                  someone five minutes is not.
 *   Optional     - only if they have it to hand.
 *   System       - never touched by a human.
 *
 * `constraint` is mandatory on purpose: it is what tells the next reader why
 * the obvious fix was unavailable, and a note without one is what the curator
 * reject list exists to catch.
 */
export const x_snc_pmem_field_note = Table({
    name: 'x_snc_pmem_field_note',
    label: 'Field Note',
    display: 'title',
    // Turns on the platform's own text index, which is what makes the Table API
    // relevance operator `123TEXTQUERY321` and its `ir_query_score` work on this
    // table. Verified on the instance that a table-level flag alone is enough:
    // `sys_properties` has it, has no `ts_index_name` row and no per-field flags,
    // and scores fine. AI Search is not the alternative here, it is disabled on
    // this instance and its answer half is Now Assist metered (D-22). See D-71.
    textIndex: true,
    autoNumber: { prefix: 'FN', number: 1000, numberOfDigits: 7 },
    schema: {
        // --- System identifier ---
        // autoNumber writes here. The Table API docs are explicit: "Do not use
        // [autoNumber] if table does not have (or inherit) a 'number' column."
        // Without this the sys_number config exists and silently numbers nothing.
        // Functionally required: get_field_note() looks records up by number, and
        // the compact record shape in worked-example.md leads with it.
        number: StringColumn({
            label: 'Number',
            maxLength: 40,
            // This is what actually numbers the record. autoNumber only writes the
            // sys_number config; the column needs a dynamic default that reads it.
            // Without it the column stays empty on every insert.
            //
            // `global.` is load bearing. This was copied from task.number, which
            // lives in the global scope where the bare call resolves. Inside a
            // scoped app it does not: a REST insert still numbers correctly, but
            // opening a new-record FORM fails with "getNextObjNumberPadded
            // undefined, maybe missing global qualifier". The server path and the
            // form path disagree, so a fully numbered corpus proves nothing about
            // the form. See D-63.
            default: 'javascript:global.getNextObjNumberPadded();',
        }),

        // --- Required (5) ---
        title: StringColumn({
            label: [
                {
                    label: 'Title',
                    hint: "One sentence naming the specific failure, not the category. 'HR case failed across scopes', not 'Scope issues'.",
                    language: 'en',
                },
            ],
            maxLength: 200,
            mandatory: true,
        }),
        narrative: StringColumn({
            label: [
                {
                    label: 'Narrative',
                    hint: 'The three or four sentences as they were told. Kept verbatim and deliberately not searched, so write plainly rather than for keywords.',
                    language: 'en',
                },
            ],
            maxLength: 4000,
            mandatory: true,
        }),
        constraint: StringColumn({
            label: [
                {
                    label: 'Constraint',
                    hint: 'Why the obvious fix was unavailable. Without this the note reads as a platitude and the next reader repeats the dead end.',
                    language: 'en',
                },
            ],
            maxLength: 1500,
            mandatory: true,
        }),
        module: ReferenceColumn({
            label: 'Module',
            referenceTable: 'x_snc_pmem_taxonomy_module',
            mandatory: true,
        }),
        // Mandatory on purpose. The named person is the highest-value part of
        // any answer, and it is the one field the AI cannot infer. See D-08.
        // Label says 'Who to ask', not 'Ask me about': the field is written by
        // a contributor but read by a consumer, and the old label promised a
        // topic while the column holds a person. Same words as the answer
        // contract and `find_expert`. Column name stays; see D-56.
        ask_me_about: StringColumn({
            label: [
                {
                    label: 'Who to ask',
                    hint: 'The person who would take the call, in first.last form. Not the person who wrote it up.',
                    language: 'en',
                },
            ],
            maxLength: 200,
            mandatory: true,
        }),

        // --- Inferred: AI fills, human corrects ---
        symptom: StringColumn({
            label: [
                {
                    label: 'Symptom',
                    hint: 'How the problem announced itself, before anyone knew the cause. This is one of only four fields a question is matched against, so write what someone would actually type.',
                    language: 'en',
                },
            ],
            maxLength: 1500,
        }),
        resolution: StringColumn({
            label: [
                {
                    label: 'What worked',
                    hint: 'What fixed this instance. Past tense, specific.',
                    language: 'en',
                },
            ],
            maxLength: 2000,
        }),
        // 'Next time', not 'Do differently': this is the prevention half of a
        // pair with `resolution`, and the temporal contrast against 'What
        // worked' says so without explanation. Chosen over 'How to avoid it'
        // because that reads wrong on Play and Roadmap Signal notes, where
        // there is nothing bad to avoid. Label only; column name stays (D-56).
        do_differently: StringColumn({
            label: [
                {
                    label: 'Next time',
                    hint: 'What to do earlier next time so it does not happen. The prevention, not the cure.',
                    language: 'en',
                },
            ],
            maxLength: 1500,
        }),
        type: ChoiceColumn({
            label: [
                {
                    label: 'Type',
                    hint: 'Problem-Solution is an obstacle we got through. Anti-Pattern is a choice we made and regretted. Play is an approach worth repeating. Roadmap Signal is a gap only ServiceNow can close.',
                    language: 'en',
                },
            ],
            choices: {
                problem_solution: 'Problem-Solution',
                play: 'Play',
                roadmap_signal: 'Roadmap Signal',
                anti_pattern: 'Anti-Pattern',
            },
        }),
        origin_phase: ChoiceColumn({
            label: [
                {
                    label: 'Origin phase',
                    hint: 'Where the mistake was made.',
                    language: 'en',
                },
            ],
            choices: {
                presales: 'Pre-sales / Scoping',
                design: 'Discovery / Design',
                build: 'Build / Config',
                data_migration: 'Data Migration',
                integration: 'Integration',
                test: 'Test / UAT',
                golive: 'Deployment / Go-live',
                hypercare: 'Hypercare',
                upgrade: 'Upgrade',
                optimization: 'Optimization',
            },
        }),
        detected_phase: ChoiceColumn({
            label: [
                {
                    label: 'Detected phase',
                    hint: 'Where it was paid for. The gap between this and Origin phase is the shape of most expensive delivery problems.',
                    language: 'en',
                },
            ],
            choices: {
                presales: 'Pre-sales / Scoping',
                design: 'Discovery / Design',
                build: 'Build / Config',
                data_migration: 'Data Migration',
                integration: 'Integration',
                test: 'Test / UAT',
                golive: 'Deployment / Go-live',
                hypercare: 'Hypercare',
                upgrade: 'Upgrade',
                optimization: 'Optimization',
            },
        }),
        failure_category: ChoiceColumn({
            label: [
                {
                    label: 'Failure category',
                    hint: 'What kind of thing went wrong. Setting this to Integration makes Integration type mandatory.',
                    language: 'en',
                },
            ],
            choices: {
                requirements: 'Requirements / Scope',
                architecture: 'Architecture / Design',
                data: 'Data',
                integration: 'Integration',
                performance: 'Performance',
                security: 'Security / ACL',
                platform_limitation: 'Platform Limitation',
                upgrade_impact: 'Upgrade Impact',
                process: 'Process / Governance',
                stakeholder: 'Stakeholder / Change Management',
                estimation: 'Estimation',
                test_coverage: 'Test Coverage',
            },
        }),

        integration_type: ChoiceColumn({
            label: [
                {
                    label: 'Integration type',
                    hint: 'Which integration mechanism. Mandatory when Failure category is Integration.',
                    language: 'en',
                },
            ],
            choices: {
                rest: 'REST',
                soap: 'SOAP',
                mid_server: 'MID Server',
                ih_spoke: 'IntegrationHub spoke',
                ldap_sso: 'LDAP / SSO',
                event_webhook: 'Event / webhook',
                file_sftp: 'File / SFTP',
            },
        }),
        // Tracked because platform guidance goes stale by release, and a note
        // that was true two releases ago is worse than no note. Freshness in
        // section 12 keys off this.
        release_family: ChoiceColumn({
            label: [
                {
                    label: 'Release family',
                    hint: 'The release this was true for. Guidance decays, so a note against an old family should be read with suspicion.',
                    language: 'en',
                },
            ],
            // A rolling window, not a history: n-3 through n+1, where n is the
            // current family. Guidance older than three releases is worse than
            // no guidance, so Vancouver was dropped rather than carried. Safe
            // to drop because no note was filed under it (D-58). Australia is
            // n+1; Brazil is n+2 and gets added when it is worth filing under.
            choices: {
                washington: 'Washington DC',
                xanadu: 'Xanadu',
                yokohama: 'Yokohama',
                zurich: 'Zurich',
                australia: 'Australia',
            },
        }),
        // Invariant 2 in a field: a lesson does not need a meeting to exist.
        source: ChoiceColumn({
            label: [
                {
                    label: 'Source',
                    hint: 'Where the lesson came from. Backfill interview means it was recalled long after the fact, which is weaker evidence than a note written the same week.',
                    language: 'en',
                },
            ],
            default: 'ad_hoc',
            choices: {
                retro: 'Retro',
                escalation: 'Escalation',
                ad_hoc: 'Ad hoc',
                interview: 'Backfill interview',
                // Synthetic. Written to exercise retrieval before a real corpus
                // exists, never observed on a project. Self-identifying so it can
                // be excluded from any count and never mistaken for a real
                // lesson. See D-45.
                seed: 'Seed data (synthetic, not a real incident)',
            },
        }),
        // Separate from type. A Problem-Solution note can also be a roadmap
        // signal, and collapsing the two would lose one of them.
        roadmap_signal: BooleanColumn({
            label: [
                {
                    label: 'Roadmap signal',
                    hint: 'Tick when this is something ServiceNow should hear, not something a colleague can fix. Independent of Type.',
                    language: 'en',
                },
            ],
            default: false,
        }),

        // --- Optional ---
        what_we_tried: StringColumn({
            label: [
                {
                    label: 'What we tried',
                    hint: "Dead ends, including 'we looked and there is no workaround'. It saves the next person the same two days.",
                    language: 'en',
                },
            ],
            maxLength: 2000,
        }),
        reusable_asset_link: StringColumn({
            label: [
                {
                    label: 'Reusable asset',
                    hint: 'A URL to something the next person can copy and use rather than rebuild. Not the ticket, the deck, or the chat thread.',
                    language: 'en',
                },
            ],
            maxLength: 400,
        }),
        impact_band: ChoiceColumn({
            label: [
                {
                    label: 'Impact band',
                    hint: 'Roughly what it cost, in time.',
                    language: 'en',
                },
            ],
            choices: {
                hours: 'Hours',
                days: 'Days',
                weeks: 'Weeks',
                months: 'Months',
            },
        }),
        client: StringColumn({
            label: [
                {
                    label: 'Client',
                    hint: 'Optional. It is how everything for one client could be found later if a relationship ever needs unwinding.',
                    language: 'en',
                },
            ],
            maxLength: 120,
        }),

        // --- System ---
        // Design invariant 2: OPTIONAL, never mandatory. A note that requires a
        // retro session cannot record a lesson from an escalation or an ordinary
        // Tuesday, which is most of them.
        retro_session: ReferenceColumn({
            label: [
                {
                    label: 'Retro session',
                    hint: 'Optional. A lesson does not need a meeting to exist.',
                    language: 'en',
                },
            ],
            referenceTable: 'x_snc_pmem_retro_session',
        }),
        duplicate_of: ReferenceColumn({
            label: [
                {
                    label: 'Duplicate of',
                    hint: 'The original note for this same wall. Both stay searchable: a duplicate is linked and counted, never deleted.',
                    language: 'en',
                },
            ],
            referenceTable: 'x_snc_pmem_field_note',
        }),
        state: ChoiceColumn({
            label: [
                {
                    label: 'State',
                    hint: 'Only Published notes are served. Draft is invisible to search and to the MCP server.',
                    language: 'en',
                },
            ],
            default: 'draft',
            choices: {
                draft: 'Draft',
                in_review: 'In Review',
                published: 'Published',
                needs_update: 'Needs Update',
            },
        }),
        // Mandatory, and deliberately a MARKER rather than a control (D-60).
        // Nothing enforces it: no ACL references it and Restricted notes are
        // served exactly like any other. It exists so that if permission to
        // hold client names ever narrows, the affected notes can be found with
        // a query instead of by re-reading the corpus. See D-12.
        classification: ChoiceColumn({
            label: [
                {
                    label: 'Classification',
                    hint: 'A marker for future filtering, not an access control. Nothing currently restricts a Restricted note.',
                    language: 'en',
                },
            ],
            default: 'internal_practice',
            mandatory: true,
            choices: {
                internal_practice: 'Internal-Practice',
                restricted: 'Restricted',
            },
        }),
        recurrence_count: IntegerColumn({
            label: [
                {
                    label: 'Recurrence count',
                    hint: 'How many other notes are linked to this one as duplicates. Set automatically from Duplicate of, and it is what search sorts on.',
                    language: 'en',
                },
            ],
            default: 0,
        }),
    },
})
