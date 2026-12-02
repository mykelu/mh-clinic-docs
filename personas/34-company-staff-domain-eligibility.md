# Persona Guide 34: Company Administrator Staff-Domain Eligibility

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Cancellation Financial Cases](33-company-cancellation-cases.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-34` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/company-staff-domains` and confirm the intended **Company**. The fictional actor has one company-wide administrator grant and no clinical qualification.

These rules govern domain eligibility for separate explicit **Coordinator** and **Professional** grants. They do not configure an authentication provider, create a user, assign a role or grant clinical access. The fictional domain `example.test` starts without a rule; other existing company rules remain present.

## 1. Read company staff-domain eligibility without changing a rule

1. Open **Company staff domains** with your verified **Company** administrator account. Confirm the intended **Company**. This example account has one company-wide grant, so only its company appears.

2. Read **Exact email domain**, **Eligible role** and **Allow this domain for the selected role**. The blank editor initially selects **Coordinator** with the allowance checked and **New rule · version 0**. These are draft defaults, not a saved new rule. Other existing company rules remain in the catalog.

3. With no unsent fields, select **Reload policy**. The current policy reloads and the editor remains a new version-0 draft. No **Save policy version** submission occurs. Reads create access-audit entries.

The intended company remains selected. No rule for the fictional example.test domain exists yet; the other existing rules are unchanged. Reading eligibility does not grant staff or clinical access.

Domain eligibility controls which verified accounts may be selected for a separate explicit grant. It does not configure an authentication provider, create a user or assign a role.

## 2. Keep or clear an unsent staff-domain change reason

1. Enter example.test under **Exact email domain** and Demo draft under **Change reason**. Keep **Coordinator** selected and the allowance checked. This is an unsent local draft.

2. Select **Reload policy** and decline its discard confirmation. The local Demo draft reason and example.test domain remain. No policy submission occurs.

3. Select **Reload policy** again and accept its discard confirmation. The current policy reloads and **Change reason** clears, but example.test and the checked allowance remain in the editor. **New rule · version 0** still means no saved rule.

Declining the confirmation keeps the draft. Accepting clears its reason while retaining the unsaved domain and allowance; it does not save a rule. A separate full-page reload restores the blank initial editor in the checked example.

The native confirmation choices are checked, but the browser dialog itself is not pictured. **Reload policy** does not clear every field. Uncertain-save recovery and retrying an original command are separate workflows.

## 3. Check an invalid staff domain before saving a rule

1. Start from the blank editor for the intended **Company**. Enter invalid under **Exact email domain**. This intentionally omits the dotted domain format and is not a valid eligibility rule.

2. Keep **Coordinator** selected and enter Demo invalid under **Change reason**. Adding a reason does not make an invalid domain acceptable.

3. Select **Save policy version**. Read the native validation asking for an exact domain and a 5–500 character reason. The editor remains **New rule · version 0**, with no policy submission, stored rule, command receipt or history entry.

The invalid value is rejected locally before a policy submission. The fictional domain remains unconfigured and the other existing rules stay unchanged.

This checks one invalid-domain input, not every validation boundary, reserved-domain rule, access rejection, conflict or uncertain-save outcome.

## 4. Allow a fictional domain for explicit Coordinator grants

1. Confirm the intended **Company**. Enter example.test under **Exact email domain** and read **New rule · version 0**. This fictional domain has no saved rule or active assignment in this company.

2. Choose **Coordinator** under **Eligible role** and keep **Allow this domain for the selected role** checked. Eligibility is a prerequisite for a separate explicit grant; it does not create that grant.

3. Enter Demo allow under **Change reason** and select **Save policy version**. Read Domain eligibility recorded. No user, role or clinical access was granted. Reload the page and find example.test · coordinator under **Current company rules**.

The fictional **Coordinator** rule retains **Eligible for explicit grants** · v1 · 0 active assignments, with one reasoned history entry. Its stored command and receipt match the intended company, domain, role, allowance and version.

This is a direct save with no separate review confirmation. No user, staff assignment, qualification, authentication-provider setting or clinical access is created.

## 5. Disable an unused fictional Coordinator domain rule

1. Find example.test · coordinator under **Current company rules**. Confirm **Eligible for explicit grants** · v1 · 0 active assignments, then select its **Edit this rule** button. Check that the editor identifies example.test and **Coordinator**.

2. With this fictional rule still showing zero active assignments, uncheck **Allow this domain for the selected role**. This initially changes only the local draft.

3. Enter Demo deny under **Change reason** and select **Save policy version**. Read the recorded notice, then reload the page and find the same **Coordinator** rule. It now reads **Not eligible** · v2 · 0 active assignments.

The unused fictional **Coordinator** rule retains version 2 with both reasoned history entries. Its previous allowed value is retained in history. No staff assignment is revoked or created.

Only a rule with zero active assignments is exercised here. Disabling a domain that still has active assignments requires a separate checked rejection and access-management workflow.

## 6. Allow a separate Professional rule for the same fictional domain

1. After the page reload, enter example.test under **Exact email domain** for the intended **Company**. The existing **Coordinator** rule is **Not eligible** at version 2; it is not the **Professional** rule.

2. Choose **Professional** under **Eligible role**. The selected role has **New rule · version 0**. Keep **Allow this domain for the selected role** checked and enter Demo professional under **Change reason**.

3. Select **Save policy version** and read the recorded notice. Reload and find example.test · professional. Check **Eligible for explicit grants** · v1 · 0 active assignments and its single history entry. The **Coordinator** rule remains **Not eligible** at version 2.

The company retains two separate role-specific rules for example.test: **Professional** allowed at version 1 and **Coordinator** not eligible at version 2. Saving one role does not overwrite the other.

**Professional** eligibility does not create a staff grant, qualification, prescription authority or clinical access. Actual user selection and explicit grants are separate workflows.

## 7. Read separate Coordinator and Professional domain rules without saving

1. Find example.test · coordinator and select its **Edit this rule** button. Check **Exact email domain** and **Eligible role** so you know which saved rule is loaded.

2. Read the unchecked **Allow this domain for the selected role** and **Rule v2 · 0 active assignments**. Loading the saved rule does not submit a policy change.

3. Select **Edit this rule** on example.test · professional. Its editor loads **Professional** with the allowance checked and **Rule v1 · 0 active assignments**. Do not select **Save policy version** during this comparison.

The same fictional domain retains separate role rules: **Coordinator** not eligible at version 2 and **Professional** eligible at version 1. Reading or loading them leaves all three saved history entries and command receipts unchanged.

Use each card’s **Edit this rule** button to load its saved allowance. Merely choosing another role is not a save, and this read-only example does not exercise an access grant or an uncertain command.

## 8. Evidence limits

Three direct **Save policy version** submissions have matched complete stored commands, receipts and reasoned histories, native verified-receipt notices, independent current-account reads and full page reloads. There is no separate review confirmation. Submission response bodies are not inspected directly; raw account identifiers and command documents are not pictured.

The fictional **Coordinator** rule is saved as eligible at version 1, then disabled with zero active assignments at version 2. Both history entries remain. The separate **Professional** rule starts at version 1 and remains eligible while **Coordinator** stays not eligible at version 2. All target assignment counts stay zero. **Edit this rule** loads each saved allowance without saving another version.

The unsent example checks both native confirmation choices. Declining **Reload policy** retains the reason; accepting clears the reason while retaining the unsaved domain and allowance. A full-page reload then restores the blank editor. The browser confirmation dialog itself is not pictured; the button and resulting native field states are captured. Do not assume **Reload policy** clears every field.

One invalid-domain example is blocked locally before a domain-policy submission. Reads, reload choices and saved-rule comparisons create no domain-policy command. Reads create access audits. Normal signed-in session activity continues separately.

Other domain rules and histories, identities, staff grants, privileged eligibility settings, resources, schedules, operational policies, clinical records and financial snapshots remain unchanged during these tasks. The fixture has zero appointments, notes, note versions, cancellation financial cases and manual-payment events. No user, staff assignment, qualification, clinical authority or authentication-provider setting is created or changed.

Disabling rules with active assignments, reserved-domain rules, other validation boundaries, access rejections, conflicts and uncertain-result recovery or replay require separate checked examples. These seven tasks do not establish exhaustive Company administrator coverage.

For a separate designation that requires existing active brand staff access, use [Company Administrator Case-Management Assignments](35-company-case-management-assignments.md). Those examples use preconfigured verified staff and do not demonstrate creating the underlying role grant.

## 9. Short task guides

- [Read company staff-domain eligibility without changing a rule](../decks/persona-features/0792-company-administrator-read-company-staff-domain-eligibility-without-changing-a-rule.md)
- [Keep or clear an unsent staff-domain change reason](../decks/persona-features/0793-company-administrator-keep-or-clear-an-unsent-staff-domain-change-reason.md)
- [Check an invalid staff domain before saving a rule](../decks/persona-features/0794-company-administrator-check-an-invalid-staff-domain-before-saving-a-rule.md)
- [Allow a fictional domain for explicit Coordinator grants](../decks/persona-features/0795-company-administrator-allow-a-fictional-domain-for-explicit-coordinator-grants.md)
- [Disable an unused fictional Coordinator domain rule](../decks/persona-features/0796-company-administrator-disable-an-unused-fictional-coordinator-domain-rule.md)
- [Allow a separate Professional rule for the same fictional domain](../decks/persona-features/0797-company-administrator-allow-a-separate-professional-rule-for-the-same-fictional-domain.md)
- [Read separate Coordinator and Professional domain rules without saving](../decks/persona-features/0798-company-administrator-read-separate-coordinator-and-professional-domain-rules-without-saving.md)

---

← Previous: [Company Administrator Cancellation Financial Cases](33-company-cancellation-cases.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Case-Management Assignments](35-company-case-management-assignments.md) →
