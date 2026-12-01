# Persona Guide 35: Company Administrator Case-Management Assignments

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Staff-Domain Eligibility](34-company-staff-domain-eligibility.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-35` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/configuration/case-management`, select the intended **Brand** and identify the intended **Staff member**.

These tasks change a separate operational case-management assignment. The fictional brands and **Synthetic case colleague** account, verified identity and active brand **Coordinator** staff grant are preconfigured operator setup. Their creation is not a demonstrated native workflow. Clinical note access is managed separately.

## 1. Read an unassigned staff member for case-management access

1. Open **Case management assignments** with your verified Company administrator account. **Brand** starts at **Select a brand**. Choose the intended preconfigured Demo case team brand, checking its company and brand name.

2. Choose Synthetic case colleague under **Staff member**. Read **Unassigned** and the blank **Assignment reason**. The colleague already has active Coordinator staff access in this brand; that prerequisite is preconfigured, not created by this read.

3. Reload the page. Explicitly reselect the same **Brand** and **Staff member** because the page starts with no brand selected. The colleague still reads **Unassigned**. No assignment save occurs.

The eligible fictional staff member remains **Unassigned** after reload and explicit reselection. Reading creates access audits without a case-management assignment. Clinical note access is managed separately.

The fictional brands and underlying verified staff grant are operator setup. This guide does not demonstrate brand creation, staff invitation, the colleague’s sign-in or their operational case workspace.

## 2. Read an empty brand case-management assignment roster

1. Choose the preconfigured Demo empty team brand under **Brand**. Confirm its company and brand name; it is separate from the brand containing Synthetic case colleague.

2. Read **No staff members are available in this brand.** **Staff member** is disabled because this fictional brand has no eligible or historically assigned staff in the checked roster.

3. Reload the page and explicitly reselect the same empty **Brand**. The empty message remains and **Staff member** stays disabled. No assignment is submitted.

The reloaded empty brand retains a disabled staff selector and no assignment. This does not mean another brand’s staff were deleted or that an existing assignment was revoked.

The empty brand is preconfigured synthetic setup. Adding staff, reading inactive historical members and rejecting an ineligible grant require separate checked examples.

## 3. Clear an unsent case-management reason by switching brands

1. Select the intended Demo case team brand and Synthetic case colleague, who is **Unassigned**. Enter Demo draft under **Assignment reason** without selecting **Grant case management access**.

2. Switch **Brand** to Demo empty team. The previous staff selection and reason are cleared, and the empty-brand roster appears. This switch does not submit the unsent grant.

3. Return to the original Demo case team brand and explicitly reselect Synthetic case colleague. **Assignment reason** is blank and the member remains **Unassigned**. No assignment command or recorded revision is created.

Switching brands clears the unsent reason and selected member. Reselecting the original member restores its unchanged **Unassigned** state without saving a grant.

No discard confirmation is offered by this checked brand-switch flow. It differs from unknown-save recovery and from the staff-domain editor’s Reload policy behavior.

## 4. Check a whitespace-only reason before granting case-management access

1. Select the intended Demo case team brand and Synthetic case colleague. Confirm **Unassigned** before testing the fictional invalid reason.

2. Enter five spaces under **Assignment reason**. The field appears blank; this intentionally whitespace-only example is not a meaningful change reason. It passes the field’s raw-length check but fails the app’s trimmed-reason validation.

3. Select **Grant case management access**. Read Enter an assignment reason between 5 and 500 characters. The member remains **Unassigned** and no assignment submission, recorded revision or grant is created.

The whitespace-only reason is rejected before an assignment submission. The colleague’s existing Coordinator staff access stays unchanged and no case-management assignment is recorded.

This checks the app’s inline trimmed-reason validation. Empty-field browser validation, other length boundaries, access rejection, conflicts and uncertain saves remain separate scenarios.

## 5. Grant operational case-management access to existing brand staff

1. Select the intended Demo case team brand and Synthetic case colleague. Confirm **Unassigned**. The colleague’s active verified Coordinator staff grant is a preconfigured prerequisite, not an outcome of this task.

2. Enter Demo grant under **Assignment reason**. Case-management access concerns operational case episodes; clinical note access is managed separately.

3. Select **Grant case management access** and read **Case management access granted.** Reload, explicitly reselect the same **Brand** and **Staff member**, and check **Assigned**. The reason field is blank again after the save.

The colleague remains **Assigned** after reload and reselection. One reasoned assignment revision is recorded. Their existing staff grant stays unchanged; the task creates no clinical qualification or clinical-note access.

This is a direct grant with no separate review confirmation. It verifies the administrator’s assignment workflow, not the colleague’s sign-in, operational episode actions or clinical workspace.

## 6. Revoke case-management access while retaining the staff role

1. Select the intended Demo case team brand and Synthetic case colleague. Confirm **Assigned** before proceeding. This task changes the separate operational assignment, not the underlying Coordinator staff role.

2. Enter Demo revoke under **Assignment reason**. The selected member and brand remain the intended fictional targets.

3. Select **Revoke case management access** and read **Case management access revoked.** Reload and explicitly reselect the same **Brand** and **Staff member**. Check **Revoked**.

The colleague remains **Revoked** after reload and reselection, with a second reasoned assignment revision retained. Their verified active Coordinator staff grant is unchanged, and no clinical or financial record is changed.

This checks revocation while the underlying staff access remains active. Revoking an assignment after staff access becomes inactive, session-expiry handling and concurrent changes need separate checked examples.

## 7. Restore a revoked case-management assignment with a new change

1. Select the intended Demo case team brand and Synthetic case colleague. Confirm **Revoked**. Their underlying verified Coordinator staff grant remains active and eligible for a separate case-management assignment.

2. Enter Demo restore under **Assignment reason**. This is a new intentional grant after revocation, not a retry of an unknown earlier save.

3. Select **Grant case management access** and read **Case management access granted.** Reload and explicitly reselect the same **Brand** and **Staff member**. Check **Assigned** again.

The colleague remains **Assigned** after the new grant and reload. Three reasoned assignment revisions are retained in order: grant, revoke and restore. The underlying staff grant and clinical/financial records remain unchanged.

The administrator interface shows the current status rather than an expanded revision history. Unknown-command replay and the colleague’s operational or clinical workspace are not exercised here.

## 8. Evidence limits and retained outcomes

The fictional administrator has one company-wide grant, native password/authenticator verification and no clinical qualification. The selected colleague has a separate verified active Coordinator staff grant in the populated fictional brand and no clinical qualification. A second fictional brand has an empty assignment roster. Brand and staff setup are operator prerequisites, not native creation or invitation steps.

Three direct native grant, revoke and restore submissions have matched sent fields, reasoned recorded revisions and canonical command digests, source-client verified-receipt notices, independent current-account reads and full reloads. The assignment events retain a command digest rather than a full command-document ledger. Submission response bodies are not inspected directly. No separate review confirmation is offered.

The selected colleague moves from **Unassigned** to **Assigned**, then **Revoked**, then **Assigned** again. All three reasoned assignment revisions remain recorded. Each page reload starts with **Select a brand**, so explicitly reselect the intended **Brand** and **Staff member**. The native interface shows the current status rather than an expanded revision-history view; raw account identifiers and command documents are not pictured.

The empty-brand read retains its disabled **Staff member** selector and empty message. Switching brands clears the unsent selected member and reason without submitting a grant. Five spaces are rejected by the app’s inline trimmed-reason validation before an assignment submission; the deliberately blank-looking field and native error are pictured. Other browser validation cases are separate.

The underlying staff grant, other brands/assignments, identities, domain eligibility, resources, schedules, operational policies, clinical records and financial snapshots remain unchanged during these tasks. Appointment, note, note-version, cancellation-financial-case, manual-payment, operational-case-episode and episode-event tables remain empty. Reads create access audits; normal signed-in session activity continues separately.

Restoration is a new intentional grant after revocation. It is not retrying an unknown original command. Target sign-in, operational episode actions, clinical-note access, inactive staff, access rejection, other validation boundaries, concurrent changes and unknown-save recovery or replay require separate checked examples. These seven tasks do not establish exhaustive Company administrator coverage.

The colleague’s separate operational workspace is now illustrated in [Case Manager Operational Episodes](36-case-manager-operational-episodes.md). Those examples use an existing active verified brand Coordinator staff grant and case designation. They do not grant clinical-note access.

## 9. Short task guides

- [Read an unassigned staff member for case-management access](../decks/persona-features/0799-company-administrator-read-an-unassigned-staff-member-for-case-management-access.md)
- [Read an empty brand case-management assignment roster](../decks/persona-features/0800-company-administrator-read-an-empty-brand-case-management-assignment-roster.md)
- [Clear an unsent case-management reason by switching brands](../decks/persona-features/0801-company-administrator-clear-an-unsent-case-management-reason-by-switching-brands.md)
- [Check a whitespace-only reason before granting case-management access](../decks/persona-features/0802-company-administrator-check-a-whitespace-only-reason-before-granting-case-management-access.md)
- [Grant operational case-management access to existing brand staff](../decks/persona-features/0803-company-administrator-grant-operational-case-management-access-to-existing-brand-staff.md)
- [Revoke case-management access while retaining the staff role](../decks/persona-features/0804-company-administrator-revoke-case-management-access-while-retaining-the-staff-role.md)
- [Restore a revoked case-management assignment with a new change](../decks/persona-features/0805-company-administrator-restore-a-revoked-case-management-assignment-with-a-new-change.md)

---

← Previous: [Company Administrator Staff-Domain Eligibility](34-company-staff-domain-eligibility.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
