import { Acl } from '@servicenow/sdk/core'

import { contributorRole, curatorRole, readerRole } from './roles.now'

/**
 * Table ACLs. One ACL per operation per table, which is the platform's model.
 *
 * Two design points are enforced here rather than trusted to convention:
 *
 * 1. No public read, no guest, no inheritance from global (solution-design
 *    section 10). Every ACL names a role, so an unroled user gets nothing.
 * 2. Delete is curator-only everywhere. Invariant 6 says duplicates are linked
 *    and counted, never deleted, because six teams hitting one wall is the most
 *    valuable fact the system holds. Making delete hard is how that survives
 *    contact with a tidy-minded admin.
 *
 * adminOverrides stays true so the owner can always administer the app.
 * Impersonation drops admin, which is what makes PM-7's verification honest.
 *
 * Two Fluent constraints learned the hard way here, both of which still report
 * "Build completed successfully" while silently producing no ACL:
 *   - Table names must be literal strings. Fluent transforms source statically,
 *     so an array index like TABLES[0] fails with "Cannot convert a Symbol value
 *     to a string".
 *   - Roles are passed as the imported Role object, not `role.$id`. The type is
 *     `string | Role`; `$id` widens to include `number` and fails to compile.
 */

// read: anyone with reader (contributor and curator contain it)
Acl({
    $id: Now.ID['acl-field-note-read'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    operation: 'read',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-read'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    operation: 'read',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-taxonomy-module-read'],
    type: 'record',
    table: 'x_snc_pmem_taxonomy_module',
    operation: 'read',
    roles: [readerRole],
    adminOverrides: true,
})

// create and write: contributor upwards
// Create is granted to READER, not contributor, and deliberately so. The MCP
// server drafts notes on a contributor's behalf (PM-16) while holding only
// reader, and PM-16's acceptance says it must not be able to update or delete an
// existing record. Splitting create from write is what makes that structural
// rather than a promise in the Python. Anyone who can read can also contribute a
// Draft, which matches the design: everyone writes, the curator publishes.
Acl({
    $id: Now.ID['acl-field-note-create'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    operation: 'create',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-field-note-write'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    operation: 'write',
    roles: [contributorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-create'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    operation: 'create',
    roles: [contributorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-write'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    operation: 'write',
    roles: [contributorRole],
    adminOverrides: true,
})

// taxonomy is curated, not contributed to: churn makes a small corpus unqueryable
Acl({
    $id: Now.ID['acl-taxonomy-module-create'],
    type: 'record',
    table: 'x_snc_pmem_taxonomy_module',
    operation: 'create',
    roles: [curatorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-taxonomy-module-write'],
    type: 'record',
    table: 'x_snc_pmem_taxonomy_module',
    operation: 'write',
    roles: [curatorRole],
    adminOverrides: true,
})

// Question log. The MCP server must be able to INSERT here while remaining
// read-only everywhere else: invariant 5 makes logging a side effect of every
// search, so anyone who can query must be able to log. Create is therefore
// granted to reader, scoped to this one table. Write and delete stay with the
// curator, so a logged question can be triaged but not quietly rewritten.
Acl({
    $id: Now.ID['acl-question-log-read'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    operation: 'read',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-question-log-create'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    operation: 'create',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-question-log-write'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    operation: 'write',
    roles: [curatorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-question-log-delete'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    operation: 'delete',
    roles: [curatorRole],
    adminOverrides: true,
})

// FIELD-LEVEL write ACLs. Table access alone is not enough: ServiceNow checks
// each column separately on write, and a column with no write ACL is dropped
// SILENTLY. The insert still returns 201 with a sys_id, so the caller sees
// success and stores an empty record. Found when question log rows arrived with
// no question text and results_returned reset to 0. See D-39.
//
// `field: '*'` covers every column, including ones added later, which matters
// because a new field would otherwise start life silently unwritable.
Acl({
    $id: Now.ID['acl-question-log-field-write'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    field: '*',
    operation: 'write',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-question-log-field-create'],
    type: 'record',
    table: 'x_snc_pmem_question_log',
    field: '*',
    operation: 'create',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-field-note-field-write'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    field: '*',
    operation: 'write',
    roles: [contributorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-field-note-field-create'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    field: '*',
    operation: 'create',
    roles: [readerRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-field-write'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    field: '*',
    operation: 'write',
    roles: [contributorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-field-create'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    field: '*',
    operation: 'create',
    roles: [contributorRole],
    adminOverrides: true,
})

// delete: curator only, on every table. See invariant 6.
Acl({
    $id: Now.ID['acl-field-note-delete'],
    type: 'record',
    table: 'x_snc_pmem_field_note',
    operation: 'delete',
    roles: [curatorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-retro-session-delete'],
    type: 'record',
    table: 'x_snc_pmem_retro_session',
    operation: 'delete',
    roles: [curatorRole],
    adminOverrides: true,
})
Acl({
    $id: Now.ID['acl-taxonomy-module-delete'],
    type: 'record',
    table: 'x_snc_pmem_taxonomy_module',
    operation: 'delete',
    roles: [curatorRole],
    adminOverrides: true,
})
