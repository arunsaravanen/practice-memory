import { BusinessRule } from '@servicenow/sdk/core'

// Invariant 6: duplicates are linked and counted, never deleted. The count is
// derived from the links so it cannot drift from them (PM-32). It runs as a
// script rather than a Calculated column because search orders on this column at
// the instance, and that needs a stored value.
BusinessRule({
    $id: Now.ID['recount-duplicates'],
    name: 'Recount duplicates on the original note',
    table: 'x_snc_pmem_field_note',
    when: 'after',
    action: ['insert', 'update', 'delete'],
    active: true,
    script: `(function executeRule(current, previous) {
    var table = current.getTableName();

    function recount(original) {
        if (!original) {
            return;
        }
        var links = new GlideAggregate(table);
        links.addQuery('duplicate_of', original);
        links.addAggregate('COUNT');
        links.query();
        var count = links.next() ? parseInt(links.getAggregate('COUNT'), 10) : 0;

        var note = new GlideRecord(table);
        if (note.get(original)) {
            note.setValue('recurrence_count', count);
            note.setWorkflow(false); // this rule must not trigger itself
            note.update();
        }
    }

    var now = current.getValue('duplicate_of');
    var before = previous ? previous.getValue('duplicate_of') : '';
    recount(now);
    if (before !== now) {
        recount(before);
    }
})(current, previous);`,
})
