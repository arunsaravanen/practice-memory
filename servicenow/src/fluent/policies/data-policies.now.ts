import { DataPolicy } from '@servicenow/sdk/core'

/**
 * When the failure was an integration, say which kind.
 *
 * `integration_type` was set on 0 of 27 notes while three carried
 * `failure_category = integration`, so the field had an obvious trigger and
 * nothing fired it.
 *
 * A Data Policy, not a UI Policy, and the reason is in our own corpus.
 * FN0001003: "Move validation server side into a business rule or data policy.
 * Keep client script validation only as immediate UX feedback, never as the
 * rule itself." A UI Policy fires on the form, and `draft_field_note` writes
 * through the Table API, so it would be invisible to the path that creates
 * almost every note: correct in every manual test, absent in production.
 *
 * Defaults left alone deliberately. `applyToSOAP` and `applyToImportSets` are
 * both true by default, which is what makes this reach the REST write, and
 * `useAsUiPolicyOnClient` is true, so the form gets the same rule without a
 * second policy to keep in step.
 */
DataPolicy({
    $id: Now.ID['dp_field_note_integration_type'],
    table: 'x_snc_pmem_field_note',
    shortDescription:
        'Integration type is mandatory when the failure category is Integration',
    // Stored value, not the label. `integration` is what sys_choice holds.
    conditions: 'failure_category=integration',
    rules: {
        integration_type: {
            $id: Now.ID['dp_field_note_integration_type_rule'],
            mandatory: true,
        },
    },
})
