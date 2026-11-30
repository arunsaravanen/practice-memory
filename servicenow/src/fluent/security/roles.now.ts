import { Role } from '@servicenow/sdk/core'

/**
 * Three roles, deliberately nested so a curator does not need three grants.
 *
 * Names must be scope-prefixed and cannot be renamed once saved, which is the
 * same permanence trap as the scope prefix itself (D-10, D-26).
 */
export const readerRole = Role({
    $id: Now.ID['role-reader'],
    name: 'x_snc_pmem.reader',
})

export const contributorRole = Role({
    $id: Now.ID['role-contributor'],
    name: 'x_snc_pmem.contributor',
    containsRoles: [readerRole],
})

export const curatorRole = Role({
    $id: Now.ID['role-curator'],
    name: 'x_snc_pmem.curator',
    containsRoles: [contributorRole],
})
