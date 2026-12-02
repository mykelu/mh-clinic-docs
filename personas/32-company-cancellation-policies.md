# Persona Guide 32: Company Administrator Cancellation Policies

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Booking Policies](31-company-booking-policies.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-32` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/cancellation-refunds` and explicitly choose the intended fictional **Brand** and **Service scope**. Other company brands appear; the grant remains company-wide.

These tasks configure versioned recommendations. They do not cancel an appointment, approve an individual case, verify client funding or transfer money. **Demo policy service** is a preconfigured active client-payment service used as a synthetic prerequisite; its creation is not demonstrated here. The company editor saves a reasoned policy directly, without a separate review confirmation.

## 1. Read empty cancellation rules and financial queues

1. Open **Cancellation refund policies** with your verified Company administrator account. Explicitly choose the intended fictional **Brand** and **All services in this brand** under **Service scope**. Your grant remains company-wide.

2. Read **No saved rules** and the note that cancellations will go to manual review. The introductory explanation describes priority and notice matching. Reading it does not demonstrate a matching cancellation or a refund.

3. Reload and reselect the intended brand-wide policy. Its saved rule list remains empty. The separate company-wide financial queues also remain empty. **Brand** and **Service scope** select policy rules, not a case queue. Reads create access-audit entries.

The fictional brand still has no saved policy or recorded policy change. The separate company-wide financial queues are empty and no policy submission occurs. The empty tracking-view illustration does not establish that any refund was executed.

The appointment, cancellation-case, payment-evidence and funding/execution tables are empty. Real cancellation matching, financial reviews, external refunds and populated historical cases are not exercised.

## 2. Remove an unsent cancellation-policy rule without saving

1. Choose the intended **Brand** and **All services in this brand**. Select **Add rule**. A new **Priority 1** draft appears; adding it does not save a policy.

2. Enter 24 under **Minimum hours before session**. Keep the initial **Manual review** recommendation. This is a fictional unsaved draft, not an operating recommendation.

3. Select **Remove rule** before **Save versioned policy**. The local rule disappears and the empty-rule note returns. No policy submission, saved policy row or version history is created.

Removing the unsent rule restores the empty local list while the saved scope stays unconfigured. No policy is submitted. This does not delete an existing saved policy or a cancellation case.

This checks removing one unsent rule. Multiple-rule ordering, leaving unsaved changes, invalid saves, conflicts and uncertain-result recovery are separate workflows.

## 3. Save a fictional brand refund recommendation rule

1. Choose the intended fictional **Brand** and **All services in this brand**. Select **Add rule**. This configures a recommendation rule; it does not approve a case or establish available client funds.

2. Set **Minimum hours before session** to 24, leave the maximum blank and keep **Any mode**. Choose client requested under **Cancellation reason**, **Client payment** under **Billing responsibility** and **Refund recommendation**. Set **Recommended refund share (%)** to 50.

3. Enter Demo create under **Reason for policy change**. Select **Save versioned policy** directly and read the saved notice. Reload and select the same brand-wide scope to inspect Version 1, its retained rule and **Policy version history (1)**.

Version 1 retains the fictional 50% refund recommendation, its conditions and reason after reload, with one recorded policy history entry. The illustrated retained share is configuration, not an approved refund, funding finding or money transfer.

The percentage and notice are fictional examples, not recommended terms. No cancellation case exists, so rule selection, entitlement, available funds, case approval and external execution are not demonstrated.

## 4. Update a saved brand rule to recommend no refund

1. Choose the intended **Brand** and **All services in this brand**. Read the existing Version 1 policy. This example starts from the previously saved fictional refund recommendation.

2. Set **Minimum hours before session** to 0 and **Maximum hours before session** to 24. Keep **Any mode**, client requested and **Client payment**. Choose **No refund** under **Recommendation**; the refund-share field is no longer offered.

3. Enter Demo edit as **Reason for policy change** and select **Save versioned policy**. Read the saved notice. Reload and reselect the same scope to inspect Version 2, the retained **No refund** recommendation and **Policy version history (2)**.

The same brand policy retains its revised 0-to-24-hour conditions and **No refund** recommendation as Version 2, with both policy history entries kept. No individual cancellation decision or payment is recorded.

The matching explanation uses an inclusive minimum and exclusive maximum, but no actual cancellation is matched here. This fictional recommendation is not a case decision, legal conclusion or demonstrated refund rejection.

## 5. Read inherited brand cancellation rules for a service

1. Choose the intended **Brand** and **Demo policy service** under **Service scope**. This active client-payment service is preconfigured synthetic setup; its creation is not demonstrated here.

2. Read Version 2 · inherited and the notice that no service override exists. The editor displays the saved brand-level rules, including **No refund**. Saving at this scope would create a service-specific override.

3. Reload, reselect the same fictional **Brand** and service, and inspect the inherited notice again. No service policy row or policy submission is created. The original brand rule and its history remain unchanged.

The selected service still inherits the existing brand policy, with no local override after reload. The illustrated **No refund** field is a configured recommendation, not an actual cancellation result.

The service is a fixture prerequisite and all financial queues are empty. Inheritance for other services, actual matching and financial decisions need separate checked evidence.

## 6. Save a separate service cancellation-policy override

1. Choose the intended **Brand** and preconfigured **Demo policy service**. Start from its inherited brand policy. Confirm the service scope before editing; the administrator grant remains company-wide.

2. Keep the inherited 0-to-24-hour conditions, **Any mode**, client requested and **Client payment**. Choose **Manual review** under **Recommendation**. This is an unsaved service-scope draft.

3. Enter Demo override under **Reason for policy change** and select **Save versioned policy**. Read the saved notice. Reload and reselect the same service: its Version 1 override retains **Manual review**, with **Policy version history (1)** and no inherited notice.

A separate Version 1 service policy retains the fictional **Manual review** rule after reload. The existing brand policy remains Version 2 with its **No refund** recommendation and history unchanged. No case review or financial execution occurs.

This checks one preconfigured active client-payment service. Other billing modes, rejected saves, service deactivation, actual rule matching and financial case handling remain separate.

## 7. Clear service rules while retaining the saved override

1. Choose the intended **Brand** and **Demo policy service** with its saved Version 1 override. Select **Remove rule** for **Priority 1**. This initially changes only the local draft.

2. Read the note that no rules are saved for this scope and cancellations will go to manual review. Before submission, that empty editor is still an unsaved draft; the stored override retains its previous rule.

3. Enter Demo clear under **Reason for policy change** and select **Save versioned policy**. Read the saved notice. Reload and reselect the same service to inspect Version 2, its empty rule list and **Policy version history (2)**.

The service retains its own Version 2 policy with an empty rule list and both history entries. It does not return to brand inheritance. The brand policy stays unchanged; clearing rules does not delete the override or any case.

No matching cancellation is exercised. An empty saved override differs from having no override. Deleting an override or reverting it to inheritance is not offered or demonstrated by this workflow.

## 8. Evidence limits

The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. The native **Brand** and **Service scope** controls identify the intended fictional targets. Service creation is preconfigured setup, not a demonstrated action.

Four direct policy submissions have native saved notices after current-workspace refresh, matched stored policy rows, matched reasoned version-history snapshots, independent fresh reads and full reloads. Submission response bodies are not inspected directly. This policy endpoint returns a policy identifier and version; these saves are not funding-command ledger receipts and have no separate review confirmation.

The brand policy starts with a fictional 50% refund recommendation and later changes to a 0-to-24-hour **No refund** recommendation. Both versions and their reasons remain. Reading the service's inherited rules creates no local policy. A separate **Manual review** override then starts at Version 1. Saving an empty list advances that override to Version 2 and retains both history entries. It does not delete the service policy or return it to brand inheritance. Both service saves leave the brand policy and its history unchanged.

The native explanation describes priority order, inclusive minimum notice and exclusive maximum notice. No actual cancellation is matched against the rules in this batch. Recommendations do not establish case decisions, entitlement or available funds.

Other policies/history, services and their related configuration, parent locations, rooms, equipment, grants, schedules, booking policies, clinical snapshots and landing publications stay unchanged. Note, note-version, appointment, cancellation-case, payment-evidence, funding-review and execution-event tables remain empty. No patient record, financial case, payment or external action is created or changed.

The unsent **Add rule** / **Remove rule** example and inherited read create no policy submission. Reads create access audits. Only safe version-history summaries are pictured; raw actor identifiers and stored policy documents are omitted. Short fictional change reasons keep the complete field values visible.

Other priorities, notice boundaries, multiple-rule ordering, billing modes, invalid or rejected saves, conflicts and uncertain-result recovery require separate checked examples. Financial decisions, funding verification and execution tracking remain separate case workflows. These examples do not establish exhaustive Company administrator coverage.

For separate individual case decisions and manual tracking, use [Company Administrator Cancellation Financial Cases](33-company-cancellation-cases.md). Those examples begin with preconfigured cancelled appointments and distinguish missing funding from explicit verified zero.

## 9. Short task guides

- [Read empty cancellation rules and financial queues](../decks/persona-features/0773-company-administrator-read-empty-cancellation-rules-and-financial-queues.md)
- [Remove an unsent cancellation-policy rule without saving](../decks/persona-features/0774-company-administrator-remove-an-unsent-cancellation-policy-rule-without-saving.md)
- [Save a fictional brand refund recommendation rule](../decks/persona-features/0775-company-administrator-save-a-fictional-brand-refund-recommendation-rule.md)
- [Update a saved brand rule to recommend no refund](../decks/persona-features/0776-company-administrator-update-a-saved-brand-rule-to-recommend-no-refund.md)
- [Read inherited brand cancellation rules for a service](../decks/persona-features/0777-company-administrator-read-inherited-brand-cancellation-rules-for-a-service.md)
- [Save a separate service cancellation-policy override](../decks/persona-features/0778-company-administrator-save-a-separate-service-cancellation-policy-override.md)
- [Clear service rules while retaining the saved override](../decks/persona-features/0779-company-administrator-clear-service-rules-while-retaining-the-saved-override.md)

---

← Previous: [Company Administrator Booking Policies](31-company-booking-policies.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Cancellation Financial Cases](33-company-cancellation-cases.md) →
