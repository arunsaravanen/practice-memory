import { List, default_view } from '@servicenow/sdk/core'

/**
 * List layouts. The default list shows whatever ServiceNow picks, which for
 * these tables is the first few columns in creation order.
 *
 * The field note list is the curator's working queue, so it leads with the
 * columns you triage on: is it published, which module, who owns it, and has
 * anyone else hit this. Recurrence count is last because it is the one number
 * that says "six teams walked into this wall" (invariant 6).
 */
List({
    table: 'x_snc_pmem_field_note',
    view: default_view,
    columns: [
        { element: 'number' },
        { element: 'title' },
        { element: 'module' },
        { element: 'type' },
        { element: 'state' },
        { element: 'ask_me_about' },
        { element: 'source' },
        { element: 'recurrence_count' },
    ],
})

List({
    table: 'x_snc_pmem_retro_session',
    view: default_view,
    columns: [
        { element: 'number' },
        { element: 'project' },
        { element: 'client' },
        { element: 'sprint' },
        { element: 'meeting_date' },
        { element: 'facilitator' },
    ],
})

/**
 * Unanswered questions are the content backlog, so `answered` and
 * `gap_category` earn their place over anything else on this table.
 */
List({
    table: 'x_snc_pmem_question_log',
    view: default_view,
    columns: [
        { element: 'asked_at' },
        { element: 'question_text' },
        { element: 'answered' },
        { element: 'results_returned' },
        { element: 'gap_category' },
        // asked_by deliberately absent: empty on every row because the server
        // authenticates as one account (D-30), so it would be a permanently
        // blank column. It stays on the form.
    ],
})

List({
    table: 'x_snc_pmem_taxonomy_module',
    view: default_view,
    columns: [{ element: 'name' }, { element: 'description' }],
})
