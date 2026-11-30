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
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia_caputo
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

FN0001012: Employee Center Pro theme changes did not appear until the browser cache was cleared
  symptom: A theme change was visible to the author and invisible to everyone else
  constraint: Portal CSS is cached aggressively and the cache is not obviously tied to the change you just made, so the same page looks different to two people at the same time.
  what worked: Flush the portal cache after theme changes and have testers hard refresh before raising a defect.
  module: Employee Center Pro | ask: aileen.mottern

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy

FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter

FN0001005: Updating Journey Designer silently updated Employee Center and blindsided the team that owned it
  symptom: Another team's plugin was updated without their knowledge, discovered when they asked why their environment had changed
  constraint: The dependency list is visible in the install dialog, but who owns those other plugins and who is mid-build on them is not. You can see exactly what will change and still have no idea whom it affects.
  what worked: Notify all stakeholders before any plugin update, including ones you are not sure are stakeholders.
  module: Platform Core | ask: arun.saravanen
```

## Q30

**Question:** How long does an HR case take to close on average?

**Notes returned by search:**

```
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia_caputo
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

FN0001001: HR Journey artifacts cannot be moved between HR LE and HR Enterprise scope
  symptom: (none recorded)
  constraint: The Journey was already built in HR LE scope and phase two required catalog items, which only exist in HR Enterprise. There is no supported way to migrate Journey artifacts across HR scopes.
  what worked: (none recorded)
  module: HRSD | ask: a.saravanen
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
FN0001008: Update sets picked up changes from other scoped apps and broke the promotion to UAT
  symptom: Updates belonging to other scoped applications appeared in the update set and caused failures on promotion to UAT
  constraint: ServiceNow captures every change into whichever update set is current, regardless of which scope the change belongs to. Nothing warns you. A scope switch mid-session is easy to miss, and the set looks fine until it lands somewhere else.
  what worked: Review the update set contents before it leaves DEV and confirm every captured update belongs to the intended scope.
  module: Platform Core | ask: arun.saravanen

FN0001028: A business rule ran twice because it was set to run on both insert and update with a field change condition
  symptom: Two notifications were sent for a single record creation
  constraint: A record created and then updated in the same transaction satisfies both conditions, and nothing in the rule definition makes that visible.
  what worked: Narrow the rule to the operation it is actually about, and guard against re-entry when a field change condition can be satisfied more than once.
  module: Platform Core | ask: alfonso.griglen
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

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy

FN0001012: Employee Center Pro theme changes did not appear until the browser cache was cleared
  symptom: A theme change was visible to the author and invisible to everyone else
  constraint: Portal CSS is cached aggressively and the cache is not obviously tied to the change you just made, so the same page looks different to two people at the same time.
  what worked: Flush the portal cache after theme changes and have testers hard refresh before raising a defect.
  module: Employee Center Pro | ask: aileen.mottern

FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter

FN0001005: Updating Journey Designer silently updated Employee Center and blindsided the team that owned it
  symptom: Another team's plugin was updated without their knowledge, discovered when they asked why their environment had changed
  constraint: The dependency list is visible in the install dialog, but who owns those other plugins and who is mid-build on them is not. You can see exactly what will change and still have no idea whom it affects.
  what worked: Notify all stakeholders before any plugin update, including ones you are not sure are stakeholders.
  module: Platform Core | ask: arun.saravanen
```

## N10

**Question:** What have we learned about Employee Center accessibility compliance?

**Notes returned by search:**

```
FN0001012: Employee Center Pro theme changes did not appear until the browser cache was cleared
  symptom: A theme change was visible to the author and invisible to everyone else
  constraint: Portal CSS is cached aggressively and the cache is not obviously tied to the change you just made, so the same page looks different to two people at the same time.
  what worked: Flush the portal cache after theme changes and have testers hard refresh before raising a defect.
  module: Employee Center Pro | ask: aileen.mottern

FN0001010: Widget cloned into a custom scope stopped receiving Employee Center updates
  symptom: Two pages using the same widget behaved differently after an upgrade
  constraint: A cloned widget has no link to its source. Nothing warns you that the original has moved on, and the divergence only shows up when someone notices different behaviour on two pages.
  what worked: Use widget options or a widget instance to change presentation instead of cloning. Clone only when the logic genuinely differs, and record why.
  module: Employee Center | ask: adriana.wolfe

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy

FN0001009: Employee Center search returned catalog items the user had no criteria to see
  symptom: Search results listed catalog items that returned an access error when opened
  constraint: User criteria are evaluated when the item is opened, not when the search index is built, so the index has no idea who is allowed to see what.
  what worked: Apply user criteria to the catalog and the taxonomy topic as well as the item, so the item never enters the visible set for that audience.
  module: Employee Center | ask: abel.tuter

FN0001005: Updating Journey Designer silently updated Employee Center and blindsided the team that owned it
  symptom: Another team's plugin was updated without their knowledge, discovered when they asked why their environment had changed
  constraint: The dependency list is visible in the install dialog, but who owns those other plugins and who is mid-build on them is not. You can see exactly what will change and still have no idea whom it affects.
  what worked: Notify all stakeholders before any plugin update, including ones you are not sure are stakeholders.
  module: Platform Core | ask: arun.saravanen
```

## N11

**Question:** Any lessons on Workplace Service Delivery visitor management?

**Notes returned by search:**

```
FN0001004: No delivered HR service exists for High Volume Hiring Requests
  symptom: (none recorded)
  constraint: There is no delivered High Volume Hiring service, so there is nothing to configure. A base case table has to be chosen, and that choice is expensive to reverse once the build is underway.
  what worked: Build the HR Service on sn_hr_core_case_talent_management, the closest delivered fit.
  module: HRSD | ask: amelia_caputo
```

## N12

**Question:** What should we know about Legal Service Delivery matter templates?

**Notes returned by search:**

```
FN0001019: Contract clause library was agreed with legal before any templates were built
  symptom: (none recorded)
  constraint: Rewriting clause wording after templates exist means re-approving every template that uses it, and legal approval is not a fast loop.
  what worked: Build and approve the clause library first, then compose templates from it.
  module: Contract Management Pro | ask: abraham.lincoln

FN0001016: Legal matter attachments were visible to requesters after the matter was reassigned
  symptom: A requester could open internal attachments added after their matter was reassigned
  constraint: Attachment visibility follows the parent record's ACLs, and the reassignment changed the assignment group without changing who could read the record.
  what worked: Restrict attachment read by matter state and assignment, not only by the requester relationship, and separate internal work notes from requester-visible attachments.
  module: Legal Service Delivery | ask: alene.rabeck

FN0001017: Legal request types were modelled as catalog variables instead of separate services
  symptom: Reporting on legal request types required parsing variable values
  constraint: Variables are not first class for reporting or routing. Once several request types share one item, splitting them later means migrating live records.
  what worked: Model distinct request types as distinct services or catalog items, and reserve variables for genuinely per-request detail.
  module: Legal Service Delivery | ask: adela.cervantsz
```

## N13

**Question:** How have we handled HRSD multi-language content?

**Notes returned by search:**

```
FN0001008: Update sets picked up changes from other scoped apps and broke the promotion to UAT
  symptom: Updates belonging to other scoped applications appeared in the update set and caused failures on promotion to UAT
  constraint: ServiceNow captures every change into whichever update set is current, regardless of which scope the change belongs to. Nothing warns you. A scope switch mid-session is easy to miss, and the set looks fine until it lands somewhere else.
  what worked: Review the update set contents before it leaves DEV and confirm every captured update belongs to the intended scope.
  module: Platform Core | ask: arun.saravanen

FN0001011: Taxonomy topics were built before content, so nothing needed re-filing later
  symptom: (none recorded)
  constraint: Re-filing content after the fact means touching every item and re-testing every user criteria combination, and the taxonomy is what search and browse both key off.
  what worked: Agree the topic hierarchy first, then tag content as it is built.
  module: Employee Center | ask: alejandro.mascall

FN0001013: No delivered way to vary an Employee Center Pro landing page by department without duplicating pages
  symptom: (none recorded)
  constraint: Audience targeting works at the widget and content level. Page-level variation means duplicate pages, which then have to be maintained in parallel forever.
  what worked: Use audience-targeted content blocks within one page rather than duplicating pages, and set expectations that page-level variation is not a delivered capability.
  module: Employee Center Pro | ask: alissa.mountjoy
```

## N14

**Question:** How many open HR cases do we have this month?

**Notes returned by search:**

```
(the search returned no field notes)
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
```
