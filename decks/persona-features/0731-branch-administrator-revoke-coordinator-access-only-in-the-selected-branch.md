# Revoke coordinator access only in the selected branch — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/24-branch-coordinator-access.md)
>
> **Doc ID:** `MHD-DCK-731` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/branch-administration/team-access` · **Path:** action

[HTML presentation](formats/0731-branch-administrator-revoke-coordinator-access-only-in-the-selected-branch.html) · [PDF](formats/0731-branch-administrator-revoke-coordinator-access-only-in-the-selected-branch.pdf) · [PowerPoint](formats/0731-branch-administrator-revoke-coordinator-access-only-in-the-selected-branch.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Revoke coordinator access only in the selected branch

Use this short guide as branch administrator.

Use an existing Branch administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and the intended explicit branch grant. This fictional administrator has one assigned branch, no company-wide or professional role and no clinical qualification. This is one active-brand assignment. Archived-brand cleanup, multiple brands, stale access, uncertain results and retry/recovery require separate checked tasks. No clinical record or appointment is changed.

![Action is explicitly set to Revoke coordinator access.](../../assets/screenshots/short-guides/branch-team-access-revoke-action-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Choose Revoke and the currently assigned account

Choose **Revoke coordinator access**, then the fictional account currently assigned in this branch. Check only the intended **Brands to revoke** checkbox. This example can revoke access even though the target has not enrolled in multi-factor authentication ([MFA](../../GLOSSARY.md)).

![Action is explicitly set to Revoke coordinator access.](../../assets/screenshots/short-guides/branch-team-access-revoke-action-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Review the exact branch assignment to revoke

Select **Review coordinator change**. Check the account, company, Coordinator role, Revoke access action and exact branch. Select **Confirm reviewed coordinator change** for that intended assignment.

![The review identifies Revoke access for the exact coordinator account and branch.](../../assets/screenshots/short-guides/branch-team-access-revoke-review-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Confirm, reload and check the retained history

Check the verified-current-access notice, then reload. **Current coordinators** is empty for this branch. **Access history** retains the earlier **granted** event and adds **revoked**. The target’s separate other-brand coordinator grant and existing other role remain unchanged.

![The native client verifies the revoke receipt against current coordinator access.](../../assets/screenshots/short-guides/branch-team-access-revoke-notice-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

A separate confirmed revoke records a matching receipt and newer revision. The same branch assignment remains stored as inactive; it is absent from the current coordinator list after reload. Its history remains visible, and other roles and branch assignments are preserved.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After revoke and reload this authorized branch has no active coordinator assignment.](../../assets/screenshots/short-guides/branch-team-access-revoke-retained-empty-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — **Revoke coordinator access** only in the selected branch: confirm the recorded outcome above before leaving your existing branch_administrator grant for the one explicitly assigned fictional branch; no company-wide or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Action is explicitly set to Revoke coordinator access.](../../assets/screenshots/short-guides/branch-team-access-revoke-action-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/24-branch-coordinator-access.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/24-branch-coordinator-access.md) →
