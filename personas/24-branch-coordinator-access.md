# Persona Guide 24: Branch Coordinator Access

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Professional Rates and Hours](23-branch-professional-configuration.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-24` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and the intended explicit branch grant. Open `/branch-administration/team-access` and check **Coordinator access**. This fictional administrator has one assigned branch, no company-wide or professional role and no clinical qualification.

The fictional target’s existing company staff relationship and separate other-brand coordinator assignment are setup prerequisites. These tasks do not invite staff, grant another role or verify clinical credentials. The target is not MFA-enrolled; the native warning distinguishes granting an eligible role from actually using coordinator access.

## 1. Read coordinator access in an assigned branch

1. Open Coordinator access with your existing verified Branch administrator account. Choose the fictional Synthetic coordinator learner under Staff account. Check the intended company and the explicitly authorized brand; invitations and other roles have separate controls.

2. Read the warning that this fictional target has not enrolled in multi-factor authentication (MFA). Its existing staff relationship makes it eligible for a coordinator grant, but using coordinator access still requires enrollment and verification. Reading the directory does not grant a role.

3. Reload and check that Current coordinators still has no active assignment in this branch. No access command is sent. Reading creates scoped access-audit entries; it does not change a staff assignment.

The assigned branch still has no active coordinator assignment or recorded coordinator change after reload. The empty history notice is illustrated here; step 3 shows the retained empty assignment list. Existing other-role and other-branch assignments stay unchanged.

The target’s existing staff relationship and separate other-branch coordinator grant are fixture setup. This task does not create an invitation, verify a clinical qualification or demonstrate the target signing in or using coordinator access.

## 2. Cancel an unsent coordinator review and clear the selection

1. Choose Grant coordinator access and the existing fictional Synthetic coordinator learner. Check the one intended branch under Brands to grant. A checked box is a local selection, not an assignment.

2. Select Review coordinator change and read the account, company, Coordinator role, Grant access action and selected branch. Select Cancel unsent review. The brand remains checked so the local proposal can be revised; no access command is sent.

3. Select Reload current team access and accept the prompt to discard the unsent selection. Check that the brand box is now clear and the current assignment list remains empty. No grant, revoke or recorded access command occurs.

Cancelling review preserves the local checked branch until the separate reload/discard action clears it. The target receives no assignment in this branch. Directory reads create access-audit entries, while access-command history remains empty.

The observed native discard prompt is not pictured. This example cancels before submission; known rejection, an uncertain result and retrying a retained command require separate checked tasks.

## 3. Grant coordinator access to an existing eligible staff account

1. Choose Grant coordinator access, the existing fictional Synthetic coordinator learner and the intended Brands to grant checkbox. This target has an existing company staff relationship. Its multi-factor authentication (MFA) warning remains: enrollment and verification are required before using coordinator access.

2. Select Review coordinator change. Check the account, company, Coordinator role, Grant access action and exact branch. Leave other roles and branches to their separate controls. Select Confirm reviewed coordinator change only for the intended proposal.

3. Check The verified receipt matches current coordinator access. Reload and inspect Current coordinators. The same fictional target is listed for this branch with MFA not enrolled; Access history records granted. The grant does not enroll or sign in the target.

One confirmed command records a matching grant receipt and a newer access revision. A fresh directory read and reload retain the new scoped assignment and its granted history event. Other roles, other branches and the administrator’s grant stay unchanged.

This grants an eligible existing account in one active brand. It does not send an invitation, verify clinical credentials, enroll the target in MFA or demonstrate actual coordinator use. The illustrated contacts are anonymized fictional values.

## 4. Revoke coordinator access only in the selected branch

1. Choose Revoke coordinator access, then the fictional account currently assigned in this branch. Check only the intended Brands to revoke checkbox. This example can revoke access even though the target has not enrolled in multi-factor authentication (MFA).

2. Select Review coordinator change. Check the account, company, Coordinator role, Revoke access action and exact branch. Select Confirm reviewed coordinator change for that intended assignment.

3. Check the verified-current-access notice, then reload. Current coordinators is empty for this branch. Access history retains the earlier granted event and adds revoked. The target’s separate other-brand coordinator grant and existing other role remain unchanged.

A separate confirmed revoke records a matching receipt and newer revision. The same branch assignment remains stored as inactive; it is absent from the current coordinator list after reload. Its history remains visible, and other roles and branch assignments are preserved.

This is one active-brand assignment. Archived-brand cleanup, multiple brands, stale access, uncertain results and retry/recovery require separate checked tasks. No clinical record or appointment is changed.

## 5. Reactivate a previously revoked coordinator assignment

1. Choose Grant coordinator access, the same existing fictional account and the same intended brand. The earlier inactive assignment is retained from the revoke example. Rechecking its brand is still only a local proposal.

2. Select Review coordinator change. Check the same account, company, Coordinator role, Grant access action and exact branch. Select Confirm reviewed coordinator change. There is no separate Reactivate button in this interface.

3. Check the verified-current-access notice and reload. Current coordinators lists the account for this branch again. Access history shows reactivated above the earlier revoked and granted events. The target still has MFA not enrolled and has not signed in or used the role in this task.

The third confirmed command reuses the existing assignment rather than creating a second one. Its matching receipt and newer revision agree with the reloaded active assignment and reactivated history. Other roles, branches, existing clinical snapshots and the administrator’s grant stay unchanged.

The target’s multi-factor authentication (MFA) enrollment and actual coordinator use remain separate. Multiple or archived brands, rejection, conflict, uncertain outcomes and retained-command retry/recovery are not demonstrated here.

## 6. Evidence limits

The exact branch account uses real native password/authenticator verification. Three confirmed access commands occur: grant, revoke and grant again to reactivate the same retained assignment. The native client verifies each receipt against current access. Submitted fields, stored commands/receipts, newer revisions and fresh reads agree; page reload retains the intended assignments and history. The capture does not inspect submission response bodies directly.

Cancelling an unsent review keeps the local brand selection until a separate reload/discard clears it; neither action sends an access command. Reading creates scoped access-audit entries, so a read is not a claim of no database audit activity. The fictional target’s other role and other-brand coordinator grant, the administrator’s grant and existing clinical snapshots remain unchanged.

Note, note-version and appointment tables stay empty. Populated historical clinical records are not exercised. The target does not enroll in MFA, sign in or use coordinator access in these tasks. Invitations, other-role changes, real credential verification, multiple/archived brands, stale or invalid requests, known rejection, uncertain outcomes and retained-command retry/recovery require separate checked workflows. The observed unsent-discard prompt is not pictured. Contacts are fictional and anonymized; private authentication values are omitted.

Completing the initial Branch administrator source candidates does not establish exhaustive combinations or outcomes.

## 7. Short task guides

- [Read coordinator access in an assigned branch](../decks/persona-features/0728-branch-administrator-read-coordinator-access-in-an-assigned-branch.md)
- [Cancel an unsent coordinator review and clear the selection](../decks/persona-features/0729-branch-administrator-cancel-an-unsent-coordinator-review-and-clear-the-selection.md)
- [Grant coordinator access to an existing eligible staff account](../decks/persona-features/0730-branch-administrator-grant-coordinator-access-to-an-existing-eligible-staff-account.md)
- [Revoke coordinator access only in the selected branch](../decks/persona-features/0731-branch-administrator-revoke-coordinator-access-only-in-the-selected-branch.md)
- [Reactivate a previously revoked coordinator assignment](../decks/persona-features/0732-branch-administrator-reactivate-a-previously-revoked-coordinator-assignment.md)

---

← Previous: [Branch Professional Rates and Hours](23-branch-professional-configuration.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
