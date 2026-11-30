import { Form, default_view } from '@servicenow/sdk/core'

/**
 * Form layouts. Without these, ServiceNow renders every column in creation
 * order in one unlabelled slab, which for the field note is 25 fields.
 *
 * The field note form is the CURATOR's edit view, and it is the only form a
 * human is expected to work in. Design invariant 3 says the contributor never
 * sees it: they write three or four sentences through `draft_field_note` and
 * the AI fills the rest. So this form optimises for reviewing and correcting a
 * drafted note, not for typing one from scratch.
 *
 * Section order follows how a curator reads: what the lesson is, what happened,
 * how it is filed, then the bookkeeping they rarely touch.
 *
 * Long text is one-column throughout. Choices and references pair up in
 * two-column blocks, per the Form API layout guidance (4+ short fields).
 */
Form({
    table: 'x_snc_pmem_field_note',
    view: default_view,
    sections: [
        {
            caption: 'The lesson',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ field: 'title', type: 'table_field' }],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'module', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        // Mandatory, and the highest-value field in any answer
                        // (D-08). Kept above the fold on purpose.
                        { field: 'ask_me_about', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'What happened',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'symptom', type: 'table_field' },
                        { field: 'narrative', type: 'table_field' },
                        // Straight after the narrative it explains, not at the
                        // end. narrative and constraint are the two mandatory
                        // prose fields and the only two a human always writes
                        // (D-08). The three that follow are AI-filled and
                        // human-corrected, so the section now runs
                        // human-written first, inferred second.
                        { field: 'constraint', type: 'table_field' },
                        { field: 'what_we_tried', type: 'table_field' },
                        { field: 'resolution', type: 'table_field' },
                        { field: 'do_differently', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Classification',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'type', type: 'table_field' },
                        { field: 'failure_category', type: 'table_field' },
                        { field: 'origin_phase', type: 'table_field' },
                        { field: 'detected_phase', type: 'table_field' },
                        { field: 'impact_band', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'integration_type', type: 'table_field' },
                        { field: 'release_family', type: 'table_field' },
                        { field: 'classification', type: 'table_field' },
                        { field: 'client', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Governance',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'source', type: 'table_field' },
                        { field: 'recurrence_count', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'roadmap_signal', type: 'table_field' },
                        { field: 'retro_session', type: 'table_field' },
                        { field: 'duplicate_of', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'reusable_asset_link', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

/**
 * The retro session. Optional context for a note, never a required parent
 * (invariant 2), so this form is only ever opened when a real meeting happened.
 */
Form({
    table: 'x_snc_pmem_retro_session',
    view: default_view,
    sections: [
        {
            caption: 'The engagement',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'project', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'client', type: 'table_field' },
                        { field: 'sprint', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'The meeting',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'meeting_date', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'facilitator', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'attendees', type: 'table_field' },
                        { field: 'deck_link', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            // Now Create's Lessons Learned Meeting Template vocabulary, kept
            // verbatim on purpose so this reads as an extension of Now Create
            // rather than a competing system. Renaming these would break that.
            caption: 'Where the project stood',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'scope', type: 'table_field' },
                        { field: 'timeline', type: 'table_field' },
                        { field: 'budget', type: 'table_field' },
                        { field: 'resources', type: 'table_field' },
                        { field: 'business_value', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

/**
 * The question log. Read far more often than written: invariant 5 makes it the
 * content backlog, so the form is laid out for the person triaging it.
 *
 * Three sections following that triage, in order: what was asked, what the
 * system did with it, and what we are doing about it. The third section is the
 * only one a human writes in, which is why it is last and on its own.
 */
Form({
    table: 'x_snc_pmem_question_log',
    view: default_view,
    sections: [
        {
            caption: 'The question',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ field: 'question_text', type: 'table_field' }],
                },
                {
                    layout: 'two-column',
                    leftElements: [{ field: 'asked_at', type: 'table_field' }],
                    // Empty on every row today and that is expected, not a bug:
                    // the server authenticates as one account so it has nobody
                    // to name (D-30). Kept on the form because it populates the
                    // day per-user credentials exist; dropped from the list,
                    // where a permanently blank column costs a slot.
                    rightElements: [{ field: 'asked_by', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'What retrieval returned',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'results_returned', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'answered', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'facets_used', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Triage',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'gap_category', type: 'table_field' },
                        { field: 'converted_to_note', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

/**
 * Taxonomy modules. Two fields, shipped as Fluent Records (D-31), so this form
 * exists mainly so the list view has somewhere to click through to.
 */
Form({
    table: 'x_snc_pmem_taxonomy_module',
    view: default_view,
    sections: [
        {
            caption: 'Module',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'description', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
