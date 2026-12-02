# Persona Guide 14: Platform Company Administrator Access

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Sign-In and Multi-Factor Authentication](../manuals/01-getting-started-and-mfa.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-14` · **Type:** How-to guide · **Audience:** Platform administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Account and company scope

Use an existing **Platform administrator** account at `/admin/company-admins`, the **Company administrator access** workspace. These examples explicitly select one company. A known fictional company administrator grant was prepared before capture; only its native reasoned revocation is demonstrated. Initial grant and reactivation are unavailable through the captured empty account picker.

These tasks do not demonstrate invitation, account setup, identity verification, recipient sign-in or a remedy for the empty candidate list. The separate [Platform Administrator Clinical Review guide](13-platform-administrator-clinical-review.md) covers read-only note-history tasks.

## 2. Recognize the unavailable initial grant

1. In **Company scope**, select the intended company. Check **Verified staff account**, which offers only **Choose an account** in this captured flow.
2. Read the native **No eligible verified accounts are available** message. The message alone does not establish why an account is absent or prove that signing in again will resolve it.
3. Enter a fictional **Reason for grant** and check that **Grant access** remains disabled. Reload, select the same company again, and check the same empty picker and message.

No initial grant is submitted or demonstrated. A reason entered in the form is not a saved grant reason. Successful account selection and a successful native grant need their own checked examples after an account is actually offered.

## 3. Revoke the known prepared grant

Select the intended company and check the exact known account card in its active administrator list. Enter **Reason for revocation**, then select **Revoke access** when it becomes available. Check the company-named revoked notice and that the account leaves this company’s active administrator list.

Reload and select the same company again. The grant remains inactive and the real revocation reason is recorded. Other staff grants and the Platform administrator’s existing grant stay unchanged. The identity is not deleted. The candidate picker remains empty, so this task does not illustrate regranting the account.

## 4. Recognize unavailable reactivation

After the actual revocation, select the same company and check the still-empty **Verified staff account** picker. Entering a new fictional **Reason for grant** does not enable **Grant access** while no account is offered.

No reactivation request or saved reactivation reason is demonstrated. Reload, select the company again, and check the same unavailable message and the earlier **revoked** history event. The grant stays inactive. A successful reactivation requires a separate checked task after the account becomes available.

## 5. Read the actual recent revocation event

Open **Recent company administrator access history**. Read the known account’s **revoked** event, checking its company, reason, actor and displayed time. This is recent history, not a complete history export. The company picker does not filter this recent-history list.

Reload collapses the disclosure in the checked flow. Open it again and check the same revoked event and reason. These reads preserve the inactive grant and recorded change. The prepared initial grant is not demonstrated as a native grant event here, and no reactivation event is pictured.

## 6. Short task guides

- [Check company administrator grant when no eligible account is offered](../decks/persona-features/0672-platform-administrator-check-company-administrator-grant-when-no-eligible-account-is-offered.md)
- [Revoke a known company administrator grant with a reason](../decks/persona-features/0673-platform-administrator-revoke-a-known-company-administrator-grant-with-a-reason.md)
- [Check reactivation unavailable when no eligible account is offered](../decks/persona-features/0674-platform-administrator-check-reactivation-unavailable-when-no-eligible-account-is-offered.md)
- [Read a recent company administrator revocation record](../decks/persona-features/0675-platform-administrator-read-a-recent-company-administrator-revocation-record.md)

---

← Previous: [Platform Administrator Clinical Review](13-platform-administrator-clinical-review.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
