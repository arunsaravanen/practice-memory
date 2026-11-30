import {
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

/**
 * Every question the MCP server receives, answered or not.
 *
 * Design invariant 5. This is the single element that makes the system compound:
 * unanswered questions become the prioritised content backlog, so the corpus
 * grows toward real demand instead of growing randomly and stalling. It is the
 * content backlog and the adoption metric in one table.
 *
 * Written server-side on every search (PM-12), never as a tool the model has to
 * remember to call. A model that can choose not to log will not log.
 */
export const x_snc_pmem_question_log = Table({
    name: 'x_snc_pmem_question_log',
    label: 'Question Log',
    display: 'question_text',
    schema: {
        question_text: StringColumn({
            label: [
                {
                    label: 'Question',
                    hint: 'Exactly what was asked, verbatim. This is the content backlog, so the wording is the evidence.',
                    language: 'en',
                },
            ],
            maxLength: 4000,
            mandatory: true,
        }),
        facets_used: StringColumn({
            label: [
                {
                    label: 'Facets used',
                    hint: 'Which filters retrieval applied. A question that returned nothing under narrow facets is a different problem from one with no coverage.',
                    language: 'en',
                },
            ],
            maxLength: 1000,
        }),
        results_returned: IntegerColumn({
            label: [
                {
                    label: 'Results returned',
                    hint: 'How many notes came back. Zero here with a real question is a gap.',
                    language: 'en',
                },
            ],
            default: 0,
        }),

        // Set from the calling model's own assessment, not inferred from the
        // count. Eight results the model could not use is an unanswered question,
        // and that distinction is the whole value of this table.
        answered: BooleanColumn({
            label: [
                {
                    label: 'Answered',
                    hint: 'Whether the asker got something usable, not whether rows came back.',
                    language: 'en',
                },
            ],
            default: false,
        }),

        gap_category: ChoiceColumn({
            label: [
                {
                    label: 'Gap category',
                    hint: 'Why it went unanswered. This is the field that turns a log row into a piece of work.',
                    language: 'en',
                },
            ],
            choices: {
                no_coverage: 'No coverage: nobody has written this down',
                too_thin: 'Covered but too thin to use',
                wrong_facets: 'Corpus has it, retrieval missed it',
                out_of_scope: 'Out of scope for this system',
            },
        }),

        converted_to_note: ReferenceColumn({
            label: [
                {
                    label: 'Converted to note',
                    hint: 'The note written to close this gap. Set it and the question stops being a backlog item.',
                    language: 'en',
                },
            ],
            referenceTable: 'x_snc_pmem_field_note',
        }),

        // Deliberately a string, not a sys_user reference. The MCP server
        // authenticates as one service account, so sys_created_by is always
        // pmem.mcp and a reference here would record that forever. This holds
        // whatever caller identity the server actually has, and stays empty when
        // it has none, which is honest rather than misleading.
        asked_by: StringColumn({
            label: [
                {
                    label: 'Asked by',
                    hint: 'Empty on every row today: the server authenticates as one account so it has nobody to name.',
                    language: 'en',
                },
            ],
            maxLength: 120,
        }),

        // Usually identical to sys_created_on. Kept because the acceptance
        // criteria name it, and because a batched or retried write would make the
        // two differ, at which point the question's own time is the true one.
        asked_at: DateTimeColumn({
            label: [
                {
                    label: 'Asked at',
                    hint: 'When it was asked.',
                    language: 'en',
                },
            ],
        }),
    },
})
