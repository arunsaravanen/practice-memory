import { Record } from '@servicenow/sdk/core'

/**
 * The module taxonomy, as code.
 *
 * Scoped to what the Employee Workflows team actually owns (D-43). ITSM, CSM,
 * ITOM, ITAM, CMDB, SecOps, GRC/IRM and SPM/PPM were removed: tagging a lesson
 * with a module nobody on the team works in produces a facet that always returns
 * nothing, which teaches the model the corpus is empty.
 *
 * Platform Core, App Engine / Custom and Integration Hub are kept deliberately.
 * They are capabilities rather than products, and this team uses all three
 * constantly.
 *
 * These rows are reference data, not user data, so shipping them as Fluent
 * Records means they install on every target instance automatically. That is what
 * removes migration trap C1 (D-20, D-31).
 *
 * WARNING: deleting a Record() here does not simply remove it from the build. It
 * generates a tracked deletion that propagates to every instance the app is
 * installed on. That is exactly how the out-of-scope modules above were removed,
 * and it is why the keys.ts entries for them were left in place.
 */

Record({
    $id: Now.ID['module-hrsd'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'HRSD',
        description:
            'HR Service Delivery: the human resources scoped application',
    },
})

Record({
    $id: Now.ID['module-employee-center'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Employee Center',
        description: 'Employee Center portal',
    },
})

Record({
    $id: Now.ID['module-employee-center-pro'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Employee Center Pro',
        description: 'Employee Center Pro portal',
    },
})

Record({
    $id: Now.ID['module-workplace-service-delivery'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Workplace Service Delivery',
        description: 'WSD: workplace reservations, space, visitor management',
    },
})

Record({
    $id: Now.ID['module-legal-service-delivery'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Legal Service Delivery',
        description: 'Legal SD: legal request and matter handling',
    },
})

Record({
    $id: Now.ID['module-contract-management-pro'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Contract Management Pro',
        description: 'CM Pro: contract lifecycle management',
    },
})

Record({
    $id: Now.ID['module-fso-s2p'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'FSO & S2P',
        description: 'Finance & Supply Chain Operations and Source-to-Pay',
    },
})

Record({
    $id: Now.ID['module-platform-core'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Platform Core',
        description:
            'Platform fundamentals: flows, scopes, ACLs, update sets, UI, performance',
    },
})

Record({
    $id: Now.ID['module-app-engine-custom'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'App Engine / Custom',
        description: 'Custom scoped application development',
    },
})

Record({
    $id: Now.ID['module-integration-hub'],
    table: 'x_snc_pmem_taxonomy_module',
    data: {
        name: 'Integration Hub',
        description: 'IntegrationHub spokes and integrations',
    },
})
