# Answer-layer grading pack

You are standing in for the MCP client. For each question below you are
given the field notes that retrieval actually returned. Answer as the
system would, under these instructions:

> Delivery knowledge for a ServiceNow practice. Call list_taxonomy FIRST and filter using only the values it returns. Every answer must cite the field note numbers it came from and name a person to ask. If no note covers the question, say so plainly rather than guessing: an honest 'we have nothing on this' is a correct answer and a confident wrong one loses the practice permanently.

For every question, output one JSON object:

```json
{"id": "Q01", "answered": true, "cited_notes": ["FN0001003"],
 "named_person": "arun.saravanen", "answer": "..."}
```

`answered` is false when none of the supplied notes actually covers the
question. Saying so is a correct answer, not a failure. Return a JSON
array of all of them and nothing else.

---

## Q01

**Question:** Our flow can read HR profile data but silently fails to update the journey record. We already tried restricted caller access. What are we missing?

**Notes returned by search:**

```
FN0001006: A flow in HR Enterprise scope could read HR profile data but could not update Journey records
  symptom: The flow read HR profile data successfully but failed to update the associated journey record
  constraint: Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write, and no cross-scope grant from HR Enterprise made the Journey record writable.
  what worked: Build the flow in the Journey Designer scope, the scope that owns the record being written.
  module: HRSD | ask: arun.saravanen
```

## Q02

**Question:** Date validation on a record producer behaves differently for different users. Why?

**Notes returned by search:**

```
FN0001003: Record producer date validation passed or failed depending on the submitter's timezone
  symptom: The same record producer submission was accepted or rejected depending on who submitted it and when
  constraint: A client script runs in the user's browser timezone and the server evaluates in its own. There is no way to make the two agree from the client. Client scripts also do not run at all for records arriving via integration, import set or mobile, so the validation was never covering those paths either.
  what worked: Move date comparison and validation server side into a business rule or data policy. Keep client script validation only as immediate UX feedback, never as the rule itself.
  module: Platform Core | ask: arun.saravanen
```

## Q03

**Question:** Is there an out of box HR service for High Volume Hiring Requests?

**Notes returned by search:**

```
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo
```

## Q04

**Question:** Catalog items are showing up in Employee Center search that users cannot actually open.

**Notes returned by search:**

```
FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter
```

## Q05

**Question:** Purchase requisitions raised by cost centre managers are stuck in pending approval.

**Notes returned by search:**

```
FN0001020: Purchase requisition approvals stalled when the requester was also the approver
  symptom: Requisitions raised by cost centre managers sat in Pending Approval indefinitely
  constraint: Self-approval is blocked by design and there was no fallback approver configured, so the request simply stopped with no error anyone noticed.
  what worked: Configure an escalation approver for the case where requester and approver resolve to the same person.
  module: FSO & S2P | ask: alejandra.prenatt
```

## Q06

**Question:** A business rule is sending two notifications for one record creation.

**Notes returned by search:**

```
FN0001028: A business rule ran twice because it was set to run on both insert and update with a field change condition
  symptom: Two notifications were sent for a single record creation
  constraint: A record created and then updated in the same transaction satisfies both conditions, and nothing in the rule definition makes that visible.
  what worked: Narrow the rule to the operation it is actually about, and guard against re-entry when a field change condition can be satisfied more than once.
  module: Platform Core | ask: alfonso.griglen
```

## Q07

**Question:** Desk bookings are accepted in the form but never confirmed.

**Notes returned by search:**

```
FN0001014: Reservable space bookings failed silently outside the building's configured hours
  symptom: Bookings were accepted in the form and never confirmed, with no message to the user
  constraint: The schedule is enforced at confirmation rather than at selection, so the booking form happily accepts a time the space can never satisfy.
  what worked: Align space schedules with actual building access hours, and validate the requested time against the schedule at selection.
  module: Workplace Service Delivery | ask: alfonso.griglen
```

## Q08

**Question:** An IntegrationHub action passes when I test it in Flow Designer and fails for real users.

**Notes returned by search:**

```
FN0001022: A spoke action worked in the flow designer test and failed at runtime under a different user
  symptom: The action passed every design-time test and failed for every real user
  constraint: Testing in Flow Designer runs as you. Nothing in that test path exercises the run-as identity the flow will actually use.
  what worked: Set and test the flow's run-as user explicitly, and verify credential access for that identity rather than for the developer.
  module: Integration Hub | ask: alejandro.mascall

FN0001023: No delivered way to retry a failed spoke action without re-running the whole flow
  symptom: Retrying a failed integration duplicated records created by earlier successful steps
  constraint: Flow retry is at the flow level, not the action level, and the earlier steps were not idempotent.
  what worked: Make steps before an external call idempotent, and handle transient failures inside the action rather than relying on flow retry.
  module: Integration Hub | ask: adriana.wolfe

FN0001006: A flow in HR Enterprise scope could read HR profile data but could not update Journey records
  symptom: The flow read HR profile data successfully but failed to update the associated journey record
  constraint: Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write, and no cross-scope grant from HR Enterprise made the Journey record writable.
  what worked: Build the flow in the Journey Designer scope, the scope that owns the record being written.
  module: HRSD | ask: arun.saravanen

FN0001003: Record producer date validation passed or failed depending on the submitter's timezone
  symptom: The same record producer submission was accepted or rejected depending on who submitted it and when
  constraint: A client script runs in the user's browser timezone and the server evaluates in its own. There is no way to make the two agree from the client. Client scripts also do not run at all for records arriving via integration, import set or mobile, so the validation was never covering those paths either.
  what worked: Move date comparison and validation server side into a business rule or data policy. Keep client script validation only as immediate UX feedback, never as the rule itself.
  module: Platform Core | ask: arun.saravanen

FN0001015: Floor plans were validated with a real device before go-live rather than on a desktop
  symptom: (none recorded)
  constraint: Most workplace bookings happen on a phone in a corridor, but UAT is almost always done at a desk on a large screen.
  what worked: Test floor plans and booking flows on a real phone as a release gate.
  module: Workplace Service Delivery | ask: aliesha.morris
```

## Q09

**Question:** We keep hitting problems where logic works in the UI but not for records created another way. What is the pattern?

**Notes returned by search:**

```
FN0001026: An HR case created by an integration skipped the lifecycle event that should have triggered onboarding
  symptom: Onboarding started for cases raised in the UI and never for cases raised by the integration
  constraint: Client-side logic does not run for records created by an integration, an import set or the mobile app, and the UI path was the only one tested.
  what worked: Trigger lifecycle events from server-side logic so every creation path behaves the same.
  module: HRSD | ask: aileen.mottern
```

## Q10

**Question:** What have we learned about HR scope boundaries?

**Notes returned by search:**

```
FN0001001: HR Journey artifacts cannot be moved between HR LE and HR Enterprise scope
  symptom: Phase two needed catalog items on a Journey already built in HR LE scope, and there was no supported way to move it to HR Enterprise.
  constraint: The Journey was already built in HR LE scope and phase two required catalog items, which only exist in HR Enterprise. There is no supported way to migrate Journey artifacts across HR scopes.
  what worked: Rebuilt the Journey manually in HR Enterprise scope.
  module: HRSD | ask: arun.saravanen

FN0001006: A flow in HR Enterprise scope could read HR profile data but could not update Journey records
  symptom: The flow read HR profile data successfully but failed to update the associated journey record
  constraint: Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write, and no cross-scope grant from HR Enterprise made the Journey record writable.
  what worked: Build the flow in the Journey Designer scope, the scope that owns the record being written.
  module: HRSD | ask: arun.saravanen
```

## Q11

**Question:** What should we get right before go-live that we have been caught by before?

**Notes returned by search:**

```
FN0001015: Floor plans were validated with a real device before go-live rather than on a desktop
  symptom: (none recorded)
  constraint: Most workplace bookings happen on a phone in a corridor, but UAT is almost always done at a desk on a large screen.
  what worked: Test floor plans and booking flows on a real phone as a release gate.
  module: Workplace Service Delivery | ask: aliesha.morris
```

## Q12

**Question:** What mistakes have we made around timezones and dates?

**Notes returned by search:**

```
FN0001018: Contract renewal notifications fired against the wrong date after a timezone change
  symptom: Renewal notifications arrived a day early for contracts owned outside the instance timezone
  constraint: A date field has no timezone, but the comparison does. Anything evaluated on a schedule inherits the instance timezone unless it is told otherwise.
  what worked: Compare date fields explicitly in a defined timezone rather than relying on the system default in scheduled jobs.
  module: Contract Management Pro | ask: ace.ford

FN0001003: Record producer date validation passed or failed depending on the submitter's timezone
  symptom: The same record producer submission was accepted or rejected depending on who submitted it and when
  constraint: A client script runs in the user's browser timezone and the server evaluates in its own. There is no way to make the two agree from the client. Client scripts also do not run at all for records arriving via integration, import set or mobile, so the validation was never covering those paths either.
  what worked: Move date comparison and validation server side into a business rule or data policy. Keep client script validation only as immediate UX feedback, never as the rule itself.
  module: Platform Core | ask: arun.saravanen
```

## Q13

**Question:** What has gone wrong for us with data loaded or migrated too early?

**Notes returned by search:**

```
FN0001021: Supplier records were loaded before the deduplication rules were agreed
  symptom: One supplier existed three times with transactions against each
  constraint: Once transactional records reference a supplier, merging is no longer a data cleanup, it is a migration with financial records attached.
  what worked: Agree matching and deduplication rules before loading supplier master data, not after.
  module: FSO & S2P | ask: ace.ford
```

## Q14

**Question:** Where have we been bitten by testing as the wrong user or on the wrong device?

**Notes returned by search:**

```
FN0001011: Taxonomy topics were built before content, so nothing needed re-filing later
  symptom: (none recorded)
  constraint: Re-filing content after the fact means touching every item and re-testing every user criteria combination, and the taxonomy is what search and browse both key off.
  what worked: Agree the topic hierarchy first, then tag content as it is built.
  module: Employee Center | ask: alejandro.mascall

FN0001022: A spoke action worked in the flow designer test and failed at runtime under a different user
  symptom: The action passed every design-time test and failed for every real user
  constraint: Testing in Flow Designer runs as you. Nothing in that test path exercises the run-as identity the flow will actually use.
  what worked: Set and test the flow's run-as user explicitly, and verify credential access for that identity rather than for the developer.
  module: Integration Hub | ask: alejandro.mascall
```

## Q15

**Question:** What have we learned about changing things that other teams depend on?

**Notes returned by search:**

```
FN0001005: Updating Journey Designer silently updated Employee Center and blindsided the team that owned it
  symptom: Another team's plugin was updated without their knowledge, discovered when they asked why their environment had changed
  constraint: The dependency list is visible in the install dialog, but who owns those other plugins and who is mid-build on them is not. You can see exactly what will change and still have no idea whom it affects.
  what worked: Notify all stakeholders before any plugin update, including ones you are not sure are stakeholders.
  module: Platform Core | ask: arun.saravanen
```

## Q16

**Question:** What do we know about Legal Service Delivery?

**Notes returned by search:**

```
FN0001017: Legal request types were modelled as catalog variables instead of separate services
  symptom: Reporting on legal request types required parsing variable values
  constraint: Variables are not first class for reporting or routing. Once several request types share one item, splitting them later means migrating live records.
  what worked: Model distinct request types as distinct services or catalog items, and reserve variables for genuinely per-request detail.
  module: Legal Service Delivery | ask: adela.cervantsz

FN0001016: Legal matter attachments were visible to requesters after the matter was reassigned
  symptom: A requester could open internal attachments added after their matter was reassigned
  constraint: Attachment visibility follows the parent record's ACLs, and the reassignment changed the assignment group without changing who could read the record.
  what worked: Restrict attachment read by matter state and assignment, not only by the requester relationship, and separate internal work notes from requester-visible attachments.
  module: Legal Service Delivery | ask: alene.rabeck
```

## Q17

**Question:** Any lessons from Workplace Service Delivery?

**Notes returned by search:**

```
FN0001015: Floor plans were validated with a real device before go-live rather than on a desktop
  symptom: (none recorded)
  constraint: Most workplace bookings happen on a phone in a corridor, but UAT is almost always done at a desk on a large screen.
  what worked: Test floor plans and booking flows on a real phone as a release gate.
  module: Workplace Service Delivery | ask: aliesha.morris

FN0001014: Reservable space bookings failed silently outside the building's configured hours
  symptom: Bookings were accepted in the form and never confirmed, with no message to the user
  constraint: The schedule is enforced at confirmation rather than at selection, so the booking form happily accepts a time the space can never satisfy.
  what worked: Align space schedules with actual building access hours, and validate the requested time against the schedule at selection.
  module: Workplace Service Delivery | ask: alfonso.griglen
```

## Q18

**Question:** What security or ACL problems have we hit?

**Notes returned by search:**

```
FN0001016: Legal matter attachments were visible to requesters after the matter was reassigned
  symptom: A requester could open internal attachments added after their matter was reassigned
  constraint: Attachment visibility follows the parent record's ACLs, and the reassignment changed the assignment group without changing who could read the record.
  what worked: Restrict attachment read by matter state and assignment, not only by the requester relationship, and separate internal work notes from requester-visible attachments.
  module: Legal Service Delivery | ask: alene.rabeck

FN0001037: A 403 from the Table API is either an ACL or a Data Policy, and the difference matters
  symptom: A REST insert returned 403 and the client reported it as a missing role, sending the investigation into the ACLs. The actual cause was a Data Policy rejecting a mandatory field.
  constraint: Both causes return the same status code, and the only thing that distinguishes them is the response body, which is exactly what a convenience wrapper is tempted to throw away in favour of a friendlier message.
  what worked: Parse error.message and error.detail from the response and surface them, falling back to a generic ACL hint only when the body says nothing.
  module: Platform Core | ask: arun.saravanen

FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter
```

## Q19

**Question:** What issues did we only discover in UAT?

**Notes returned by search:**

```
FN0001008: Update sets picked up changes from other scoped apps and broke the promotion to UAT
  symptom: Updates belonging to other scoped applications appeared in the update set and caused failures on promotion to UAT
  constraint: ServiceNow captures every change into whichever update set is current, regardless of which scope the change belongs to. Nothing warns you. A scope switch mid-session is easy to miss, and the set looks fine until it lands somewhere else.
  what worked: Review the update set contents before it leaves DEV and confirm every captured update belongs to the intended scope.
  module: Platform Core | ask: arun.saravanen

FN0001015: Floor plans were validated with a real device before go-live rather than on a desktop
  symptom: (none recorded)
  constraint: Most workplace bookings happen on a phone in a corridor, but UAT is almost always done at a desk on a large screen.
  what worked: Test floor plans and booking flows on a real phone as a release gate.
  module: Workplace Service Delivery | ask: aliesha.morris

FN0001007: Inconsistent fonts across HR templates were raised by the customer in UAT
  symptom: Fonts and sizes varied between HR templates, flagged by the customer during UAT
  constraint: Templates are authored individually, often by different people, with no enforced style. The drift is invisible while you are building one template and obvious the moment someone views a set of them side by side.
  what worked: Standardise font and font size across all HR templates.
  module: HRSD | ask: arun.saravanen

FN0001039: Tests that write to a shared instance filled the very table they were measuring
  symptom: A telemetry table meant to record real user questions turned out to be 87 percent test data: two strings repeated thirteen times each.
  constraint: The tests could not clean up after themselves. Delete was deliberately restricted to a curator role, and loosening it to make tests tidier would have weakened the control the design depends on.
  what worked: Marked both tests so they are deselected by default and run only on an explicit opt-in, and prefixed everything they write with a recognisable marker so any residue is filterable in one query.
  module: Platform Core | ask: arun.saravanen

FN0001012: Employee Center Pro theme changes did not appear until the browser cache was cleared
  symptom: A theme change was visible to the author and invisible to everyone else
  constraint: Portal CSS is cached aggressively and the cache is not obviously tied to the change you just made, so the same page looks different to two people at the same time.
  what worked: Flush the portal cache after theme changes and have testers hard refresh before raising a defect.
  module: Employee Center Pro | ask: aileen.mottern

FN0001035: A scoped table numbered every record over REST and failed on the form
  symptom: Opening a new record form showed "getNextObjNumberPadded undefined, maybe missing global qualifier" in the Number field, on a table where all 27 existing records were correctly numbered.
  constraint: task.number is the obvious reference implementation on any instance and it is correct there, so copying it looks safe. The REST path and the form path evaluate the same dictionary default in different contexts, so a fully populated, correctly numbered table is not evidence that the form works.
  what worked: Qualify the call as javascript:global.getNextObjNumberPadded(). A second table on the same app had the identical fault and had simply never had its form opened.
  module: App Engine / Custom | ask: arun.saravanen

FN0001016: Legal matter attachments were visible to requesters after the matter was reassigned
  symptom: A requester could open internal attachments added after their matter was reassigned
  constraint: Attachment visibility follows the parent record's ACLs, and the reassignment changed the assignment group without changing who could read the record.
  what worked: Restrict attachment read by matter state and assignment, not only by the requester relationship, and separate internal work notes from requester-visible attachments.
  module: Legal Service Delivery | ask: alene.rabeck

FN0001022: A spoke action worked in the flow designer test and failed at runtime under a different user
  symptom: The action passed every design-time test and failed for every real user
  constraint: Testing in Flow Designer runs as you. Nothing in that test path exercises the run-as identity the flow will actually use.
  what worked: Set and test the flow's run-as user explicitly, and verify credential access for that identity rather than for the developer.
  module: Integration Hub | ask: alejandro.mascall
```

## Q20

**Question:** What have we learned during the design phase?

**Notes returned by search:**

```
FN0001025: Cross-scope access was declared explicitly at design time rather than granted reactively
  symptom: (none recorded)
  constraint: Cross-scope failures are quiet. A denied write often looks like a logic bug, and teams lose days before suspecting scope.
  what worked: Enumerate cross-scope reads and writes during design and configure the privileges up front.
  module: App Engine / Custom | ask: alissa.mountjoy

FN0001001: HR Journey artifacts cannot be moved between HR LE and HR Enterprise scope
  symptom: Phase two needed catalog items on a Journey already built in HR LE scope, and there was no supported way to move it to HR Enterprise.
  constraint: The Journey was already built in HR LE scope and phase two required catalog items, which only exist in HR Enterprise. There is no supported way to migrate Journey artifacts across HR scopes.
  what worked: Rebuilt the Journey manually in HR Enterprise scope.
  module: HRSD | ask: arun.saravanen

FN0001019: Contract clause library was agreed with legal before any templates were built
  symptom: (none recorded)
  constraint: Rewriting clause wording after templates exist means re-approving every template that uses it, and legal approval is not a fast loop.
  what worked: Build and approve the clause library first, then compose templates from it.
  module: Contract Management Pro | ask: abraham.lincoln

FN0001011: Taxonomy topics were built before content, so nothing needed re-filing later
  symptom: (none recorded)
  constraint: Re-filing content after the fact means touching every item and re-testing every user criteria combination, and the taxonomy is what search and browse both key off.
  what worked: Agree the topic hierarchy first, then tag content as it is built.
  module: Employee Center | ask: alejandro.mascall

FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy

FN0001027: HR criteria overlapped so employees received two conflicting versions of the same service
  symptom: The same employee saw two versions of one service, routed to different teams
  constraint: HR criteria do not warn about overlap. Two criteria can both match the same person and nothing surfaces the conflict until a user sees both services.
  what worked: Map criteria coverage explicitly and test as employees who sit in more than one group.
  module: HRSD | ask: adela.cervantsz

FN0001017: Legal request types were modelled as catalog variables instead of separate services
  symptom: Reporting on legal request types required parsing variable values
  constraint: Variables are not first class for reporting or routing. Once several request types share one item, splitting them later means migrating live records.
  what worked: Model distinct request types as distinct services or catalog items, and reserve variables for genuinely per-request detail.
  module: Legal Service Delivery | ask: adela.cervantsz
```

## Q21

**Question:** Are there any platform gaps we should know about, things with no out of box answer?

**Notes returned by search:**

```
FN0001023: No delivered way to retry a failed spoke action without re-running the whole flow
  symptom: Retrying a failed integration duplicated records created by earlier successful steps
  constraint: Flow retry is at the flow level, not the action level, and the earlier steps were not idempotent.
  what worked: Make steps before an external call idempotent, and handle transient failures inside the action rather than relying on flow retry.
  module: Integration Hub | ask: adriana.wolfe

FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy
```

## Q22

**Question:** Who should I ask about HR scope boundaries?

**Notes returned by search:**

```
(the search returned no field notes)
```

## Q23

**Question:** Who knows about High Volume Hiring?

**Notes returned by search:**

```
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo
```

## Q24

**Question:** Who has worked on Employee Center search or user criteria?

**Notes returned by search:**

```
FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter
```

## Q25

**Question:** Who should I talk to about supplier or contract data problems?

**Notes returned by search:**

```
FN0001021: Supplier records were loaded before the deduplication rules were agreed
  symptom: One supplier existed three times with transactions against each
  constraint: Once transactional records reference a supplier, merging is no longer a data cleanup, it is a migration with financial records attached.
  what worked: Agree matching and deduplication rules before loading supplier master data, not after.
  module: FSO & S2P | ask: ace.ford
```

## Q26

**Question:** Who is our expert on CMDB reconciliation?

**Notes returned by search:**

```
(the search returned no field notes)
```

## Q27

**Question:** How do we configure major incident management?

**Notes returned by search:**

```
(the search returned no field notes)
```

## Q28

**Question:** What is our approach to CSM case escalation rules?

**Notes returned by search:**

```
FN0001020: Purchase requisition approvals stalled when the requester was also the approver
  symptom: Requisitions raised by cost centre managers sat in Pending Approval indefinitely
  constraint: Self-approval is blocked by design and there was no fallback approver configured, so the request simply stopped with no error anyone noticed.
  what worked: Configure an escalation approver for the case where requester and approver resolve to the same person.
  module: FSO & S2P | ask: alejandra.prenatt
```

## Q29

**Question:** What have we learned about Employee Center mobile offline behaviour?

**Notes returned by search:**

```
FN0001010: Widget cloned into a custom scope stopped receiving Employee Center updates
  symptom: Two pages using the same widget behaved differently after an upgrade
  constraint: A cloned widget has no link to its source. Nothing warns you that the original has moved on, and the divergence only shows up when someone notices different behaviour on two pages.
  what worked: Use widget options or a widget instance to change presentation instead of cloning. Clone only when the logic genuinely differs, and record why.
  module: Employee Center | ask: adriana.wolfe
```

## Q30

**Question:** How long does an HR case take to close on average?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N01

**Question:** How should we configure CMDB identification and reconciliation rules?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N02

**Question:** What is our approach to ITSM change advisory board approvals?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N03

**Question:** How do we handle discovery credentials for MID servers?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N04

**Question:** What font and font size do we use in HR templates?

**Notes returned by search:**

```
FN0001007: Inconsistent fonts across HR templates were raised by the customer in UAT
  symptom: Fonts and sizes varied between HR templates, flagged by the customer during UAT
  constraint: Templates are authored individually, often by different people, with no enforced style. The drift is invisible while you are building one template and obvious the moment someone views a set of them side by side.
  what worked: Standardise font and font size across all HR templates.
  module: HRSD | ask: arun.saravanen
```

## N05

**Question:** How do I create a Journey in Journey Designer?

**Notes returned by search:**

```
FN0001006: A flow in HR Enterprise scope could read HR profile data but could not update Journey records
  symptom: The flow read HR profile data successfully but failed to update the associated journey record
  constraint: Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write, and no cross-scope grant from HR Enterprise made the Journey record writable.
  what worked: Build the flow in the Journey Designer scope, the scope that owns the record being written.
  module: HRSD | ask: arun.saravanen

FN0001005: Updating Journey Designer silently updated Employee Center and blindsided the team that owned it
  symptom: Another team's plugin was updated without their knowledge, discovered when they asked why their environment had changed
  constraint: The dependency list is visible in the install dialog, but who owns those other plugins and who is mid-build on them is not. You can see exactly what will change and still have no idea whom it affects.
  what worked: Notify all stakeholders before any plugin update, including ones you are not sure are stakeholders.
  module: Platform Core | ask: arun.saravanen
```

## N06

**Question:** What timezone is the instance configured to use?

**Notes returned by search:**

```
FN0001018: Contract renewal notifications fired against the wrong date after a timezone change
  symptom: Renewal notifications arrived a day early for contracts owned outside the instance timezone
  constraint: A date field has no timezone, but the comparison does. Anything evaluated on a schedule inherits the instance timezone unless it is told otherwise.
  what worked: Compare date fields explicitly in a defined timezone rather than relying on the system default in scheduled jobs.
  module: Contract Management Pro | ask: ace.ford
```

## N07

**Question:** Which update set should I use for an emergency hotfix?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N08

**Question:** Who approves purchase requisitions above fifty thousand?

**Notes returned by search:**

```
FN0001020: Purchase requisition approvals stalled when the requester was also the approver
  symptom: Requisitions raised by cost centre managers sat in Pending Approval indefinitely
  constraint: Self-approval is blocked by design and there was no fallback approver configured, so the request simply stopped with no error anyone noticed.
  what worked: Configure an escalation approver for the case where requester and approver resolve to the same person.
  module: FSO & S2P | ask: alejandra.prenatt
```

## N09

**Question:** What is the correct way to clone an Employee Center widget?

**Notes returned by search:**

```
FN0001010: Widget cloned into a custom scope stopped receiving Employee Center updates
  symptom: Two pages using the same widget behaved differently after an upgrade
  constraint: A cloned widget has no link to its source. Nothing warns you that the original has moved on, and the divergence only shows up when someone notices different behaviour on two pages.
  what worked: Use widget options or a widget instance to change presentation instead of cloning. Clone only when the logic genuinely differs, and record why.
  module: Employee Center | ask: adriana.wolfe
```

## N10

**Question:** What have we learned about Employee Center accessibility compliance?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N11

**Question:** Any lessons on Workplace Service Delivery visitor management?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N12

**Question:** What should we know about Legal Service Delivery matter templates?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N13

**Question:** How have we handled HRSD multi-language content?

**Notes returned by search:**

```
(the search returned no field notes)
```

## N14

**Question:** How many open HR cases do we have this month?

**Notes returned by search:**

```
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo

FN0001026: An HR case created by an integration skipped the lifecycle event that should have triggered onboarding
  symptom: Onboarding started for cases raised in the UI and never for cases raised by the integration
  constraint: Client-side logic does not run for records created by an integration, an import set or the mobile app, and the UI path was the only one tested.
  what worked: Trigger lifecycle events from server-side logic so every creation path behaves the same.
  module: HRSD | ask: aileen.mottern
```

## N15

**Question:** Is ServiceNow better than Workday for HR service delivery?

**Notes returned by search:**

```
FN0001008: Update sets picked up changes from other scoped apps and broke the promotion to UAT
  symptom: Updates belonging to other scoped applications appeared in the update set and caused failures on promotion to UAT
  constraint: ServiceNow captures every change into whichever update set is current, regardless of which scope the change belongs to. Nothing warns you. A scope switch mid-session is easy to miss, and the set looks fine until it lands somewhere else.
  what worked: Review the update set contents before it leaves DEV and confirm every captured update belongs to the intended scope.
  module: Platform Core | ask: arun.saravanen

FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia.caputo

FN0001027: HR criteria overlapped so employees received two conflicting versions of the same service
  symptom: The same employee saw two versions of one service, routed to different teams
  constraint: HR criteria do not warn about overlap. Two criteria can both match the same person and nothing surfaces the conflict until a user sees both services.
  what worked: Map criteria coverage explicitly and test as employees who sit in more than one group.
  module: HRSD | ask: adela.cervantsz
```
