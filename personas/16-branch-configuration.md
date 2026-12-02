# Persona Guide 16: Branch Configuration

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Administrator Authentication](15-branch-administrator-authentication.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-16` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Check the intended branch and current values

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and an explicit branch grant. These examples have one assigned fictional branch and no company-wide or clinical role. At `/branch-administration`, check **Branch administration** and the exact assigned branch heading before reading or editing its card.

Read the public profile name and current booking summary. Select **Reload current configuration** and check the same branch and values. This read does not create a save command or change access. The fictional starting booking summary uses 24-hour minimum notice, a 30-day horizon and [Philippine peso (PHP)](../GLOSSARY.md) currency; those example values are not instructions to change your own branch.

## 2. Return a reviewed profile to an unsaved draft

1. Select **Edit profile** on the intended branch. Enter a fictional **Public name**, **Public address** and **Change reason**, then select **Review change**. The example leaves phone empty and the logo unchanged.
2. On **Review profile change**, check the branch and reviewed revision. Select **Back to draft**. The entered name, address and reason remain in the editor; no save is submitted or recorded.
3. If you intend to discard this unsent draft, select **Reload current configuration** and confirm the native discard prompt. That prompt is observed but not pictured. Check that the original profile remains. Discarding this draft does not save it.

## 3. Confirm a public profile save

Select **Edit profile**, enter the intended public name, address and reason, then select **Review change**. Check **Review profile change**, its branch and reviewed revision. Select **Confirm reviewed save** only for those intended values.

Check **Save receipt verified; current branch revision matches** and the current public name. Reload the page, reopen **Edit profile** and check the retained name and address. The internal branch heading stays the same. **Change reason** is empty for a new edit; the submitted reason is retained in the recorded command, not demonstrated as an on-screen history view.

This checked example uses the keep-logo action with no existing logo, leaves phone empty and submits no public email field. It does not demonstrate logo upload/removal, phone/email changes or public-portal rendering. Booking rules, other branches and the existing grant stay unchanged.

## 4. Confirm a booking-rule save

On the intended branch card, select **Edit booking rules**. The fictional example enters **Minimum notice** 1 hour, **Booking horizon** 14 days, **Online cancellation notice** 2 hours and **In-clinic cancellation notice** 3 hours, keeps PHP currency and enters **Change reason**. Use the values intended for your own branch.

Select **Review change**, check **Review booking rules change**, its branch and revision, then select **Confirm reviewed save**. Check the verified-save notice and current summary. Reload and reopen the editor to check all four retained values and currency; the new-edit reason is empty.

The native receipt matches the submitted branch change and a newer policy revision. The recorded command retains the reason. The profile, other branches, existing grant and existing appointments stay unchanged in this synthetic check. No appointment is created, confirmed or cancelled. The form states that every appointment still requires confirmation; these guides do not verify booking eligibility or cancellation outcomes.

## 5. Evidence limits and separate tasks

The four guides distinguish current reads, retained unsent drafts, confirmed discard and actual confirmed saves. Only two configuration submissions and two real recorded commands occur: one profile change and one booking-rule change. No clinical submission occurs, and no clinical permission is added.

Rejected saves, invalid fields, revision conflicts, account changes, uncertain outcomes, revalidation and retained-command retry need separate checked examples. The separate [Branch Services guide](17-branch-services.md) checks service reads, unsaved drafts and confirmed create/edit/archive. Logo/contact changes, locations, consent/intake, professional rates/hours, formulary and coordinator delegation remain separate workflows. The observed discard dialog is not pictured, and private authentication values are omitted from public images.

## 6. Short task guides

- [Read and reload the current configuration for your assigned branch](../decks/persona-features/0687-branch-administrator-read-and-reload-the-current-configuration-for-your-assigned-branch.md)
- [Return from profile review to an unsaved draft](../decks/persona-features/0688-branch-administrator-return-from-profile-review-to-an-unsaved-draft.md)
- [Save a reviewed branch public profile without replacing a logo](../decks/persona-features/0689-branch-administrator-save-a-reviewed-branch-public-profile-without-replacing-a-logo.md)
- [Save reviewed branch booking rules and check retained values](../decks/persona-features/0690-branch-administrator-save-reviewed-branch-booking-rules-and-check-retained-values.md)

---

← Previous: [Branch Administrator Authentication](15-branch-administrator-authentication.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Services](17-branch-services.md) →
