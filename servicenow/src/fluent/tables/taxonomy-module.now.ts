import { StringColumn, Table } from '@servicenow/sdk/core'

/**
 * Module taxonomy. Deliberately a table, not a choice list: modules carry
 * attributes (release sensitivity, owning capability lead) and coverage per
 * module is a thing we report on. See solution-design section 6.
 *
 * Consequence, and it is the one that bites at migration time: the rows here
 * are DATA. They do not travel in an update set. Migrate them before any field
 * note, or every module reference lands empty. See D-20 and migration-log C1.
 *
 * PM-3 creates the table because x_snc_pmem_field_note.module references it.
 * PM-6 populates the rows and the remaining choice lists.
 */
export const x_snc_pmem_taxonomy_module = Table({
    name: 'x_snc_pmem_taxonomy_module',
    label: 'Module',
    display: 'name',
    schema: {
        name: StringColumn({ label: 'Module', maxLength: 60, mandatory: true }),
        description: StringColumn({ label: 'Description', maxLength: 400 }),
    },
})
