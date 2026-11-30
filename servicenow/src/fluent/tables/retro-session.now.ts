import {
    DateColumn,
    ListColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

/**
 * Optional container. One record per retro.
 *
 * Design invariant 2: the retro session is optional context, never a required
 * parent. Lessons arrive from escalations and ordinary Tuesdays too, not only
 * from meetings, so a field note must save with nothing attached here.
 *
 * Field names deliberately mirror the Now Create Lessons Learned Meeting
 * Template (scope, timeline, budget, resources, business_value) so this reads
 * as an extension of Now Create rather than a competing system. See
 * solution-design section 6.
 *
 * Claude never queries this table directly. It is context for a human reading a
 * note, which is why nothing here is mandatory.
 */
export const x_snc_pmem_retro_session = Table({
    name: 'x_snc_pmem_retro_session',
    label: 'Retro Session',
    display: 'project',
    autoNumber: { prefix: 'RS', number: 1000, numberOfDigits: 7 },
    schema: {
        // autoNumber above writes the sys_number config and nothing else. The
        // column plus this dynamic default is what actually numbers a record.
        // Same two-part fix the field note needed and this table missed: the
        // sys_number row existed with prefix RS while no column held a value.
        // See migration-log B2.
        number: StringColumn({
            label: [
                {
                    label: 'Number',
                    hint: 'Auto-numbered RS. Leave it alone.',
                    language: 'en',
                },
            ],
            maxLength: 40,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        project: StringColumn({
            label: [
                {
                    label: 'Project',
                    hint: 'The engagement this retro was for.',
                    language: 'en',
                },
            ],
            maxLength: 200,
        }),
        client: StringColumn({ label: 'Client', maxLength: 120 }),
        sprint: StringColumn({
            label: [
                {
                    label: 'Sprint',
                    hint: 'Optional. Only if the project runs in sprints.',
                    language: 'en',
                },
            ],
            maxLength: 60,
        }),
        meeting_date: DateColumn({ label: 'Meeting date' }),
        facilitator: ReferenceColumn({
            label: [
                {
                    label: 'Facilitator',
                    hint: 'Who ran the meeting. Not necessarily who learned anything.',
                    language: 'en',
                },
            ],
            referenceTable: 'sys_user',
        }),
        attendees: ListColumn({
            label: [
                {
                    label: 'Attendees',
                    hint: "Who was in the room. Useful later for 'who would remember this'.",
                    language: 'en',
                },
            ],
            referenceTable: 'sys_user',
        }),

        // Now Create vocabulary, deck slide 10. Same names on purpose.
        scope: StringColumn({
            label: [
                {
                    label: 'Scope',
                    hint: 'Now Create Lessons Learned vocabulary. How scope actually behaved against plan.',
                    language: 'en',
                },
            ],
            maxLength: 1000,
        }),
        timeline: StringColumn({
            label: [
                {
                    label: 'Timeline',
                    hint: 'Now Create Lessons Learned vocabulary. How the schedule actually behaved.',
                    language: 'en',
                },
            ],
            maxLength: 400,
        }),
        budget: StringColumn({
            label: [
                {
                    label: 'Budget',
                    hint: 'Now Create Lessons Learned vocabulary. How cost actually behaved.',
                    language: 'en',
                },
            ],
            maxLength: 400,
        }),
        resources: StringColumn({
            label: [
                {
                    label: 'Resources',
                    hint: 'Now Create Lessons Learned vocabulary. People and skills, planned against actual.',
                    language: 'en',
                },
            ],
            maxLength: 400,
        }),
        business_value: StringColumn({
            label: [
                {
                    label: 'Business value',
                    hint: 'Now Create Lessons Learned vocabulary. Whether the outcome landed.',
                    language: 'en',
                },
            ],
            maxLength: 1000,
        }),

        deck_link: StringColumn({
            label: [
                {
                    label: 'Deck link',
                    hint: 'Where the retro deck lives. A pointer out of this system, so nothing here can check it still resolves.',
                    language: 'en',
                },
            ],
            maxLength: 1024,
        }),
    },
})
