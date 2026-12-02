# Persona Guide 18: Branch Locations

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Services](17-branch-services.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-18` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Check the assigned branch and default Online location

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and an explicit branch grant. This fictional identity has one assigned branch, no company-wide role and no clinical qualification. At `/branch-administration/locations`, check **Branch locations**, the branch heading and **Brand** selection.

This starting branch has an active default **Online** definition: **Teleconsult**, code `online`, time zone `Asia/Manila` and no staff definition history. It is not a newly created physical site. Select **Reload current locations** and check the same retained definition. No location submission or recorded save command occurs during this read.

## 2. Return to an unsaved draft

1. Select **Add location** and enter a fictional **Location name**, a non-`online` **Location code**, `Asia/Manila` **Time zone**, active status and **Change reason**.
2. Select **Review location change** and check the branch, name, code/use, time zone, status and reason. Select **Back to draft**. The exact entered fields remain without a save request.
3. To discard this unsent draft, select **Reload current locations** and confirm its native discard prompt. That prompt is observed but not pictured. Check that the original Online-only catalog remains; no save command is recorded.

## 3. Confirm a physical location

Select **Add location** for the intended branch. The fictional example enters **Synthetic training room**, code `synthetic-training-room`, time zone `Asia/Manila`, active status and a reason. A non-`online` code identifies **In clinic**. Keep the existing virtual Online definition separate.

Select **Review location change**, check every intended value and select **Confirm reviewed location change**. A form or review alone does not create the location. Check **Save receipt verified; the current catalog revision matches** and the new location heading.

Reload and check the retained In clinic/code/time-zone summary. Reopen **Edit** and check the saved name, code and time zone; **Change reason** is empty for a new edit. A matched native receipt records a changed catalog revision, and the submitted reason remains in its recorded command. This does not demonstrate an on-screen reason-history view.

## 4. Edit name and time zone with code unchanged

Open **Edit** for the intended physical location. This example changes the name to **Synthetic reviewed room** and its time zone from `Asia/Manila` to [Coordinated Universal Time (UTC)](../GLOSSARY.md), while retaining code `synthetic-training-room` and active status. Enter a new reason.

Select **Review location change**, check the branch and definition, then select **Confirm reviewed location change**. Check the verified receipt notice and revised name. Reload and reopen the editor to check that the revised name and `UTC` remain, the code is unchanged and the new-edit reason is empty.

The checked location has no linked appointments. Existing appointment rows, availability rules and calendar blocks remain unchanged in this synthetic check. It does not demonstrate linked-location rescheduling, time-zone alias validation or an incompatible code change.

## 5. Archive the physical location

Open **Edit** for the intended physical location. Clear **Active for future selection** and enter a reason. Select **Review location change** and check the branch, name, In clinic code, time zone and **Archived** status. Select **Confirm reviewed location change** for the intended definition.

Check the verified receipt notice and the heading marked **(archived)**. Reload and check that the archived heading remains. The location stays listed with its name, code and time zone; it is not deleted. The default Online definition stays unchanged.

## 6. Evidence limits

The five tasks use one actual assigned-branch identity with native password/authenticator verification. Only three location submissions and recorded commands occur: physical-location create, name/time-zone edit and archive. Their native receipts match the actor, branch, command, location and opaque catalog revisions. The unsent draft creates no submission or recorded command.

The default Online definition, other branches’ locations, existing appointment rows, availability rules, calendar blocks and grant remain unchanged. The owned branch has no linked appointments; no appointment is created or rescheduled. Rooms, equipment, professional assignments, resource-booking effects, actual booking/future-selection exclusion, reactivation, incompatible code changes, invalid/rejected/conflicting saves and uncertain-save recovery require separate checked tasks. The observed discard prompt and private authentication values are not pictured.

The separate [Branch Consent guide](19-branch-consent.md) checks consent drafts and explicit publication; it does not change location definitions or grant clinical access.

## 7. Short task guides

- [Read and reload the default Online location for your assigned branch](../decks/persona-features/0696-branch-administrator-read-and-reload-the-default-online-location-for-your-assigned-branch.md)
- [Return a reviewed location to an unsaved draft and discard it](../decks/persona-features/0697-branch-administrator-return-a-reviewed-location-to-an-unsaved-draft-and-discard-it.md)
- [Create a reviewed physical branch location and check retained values](../decks/persona-features/0698-branch-administrator-create-a-reviewed-physical-branch-location-and-check-retained-values.md)
- [Update a physical location name and time zone without changing its code](../decks/persona-features/0699-branch-administrator-update-a-physical-location-name-and-time-zone-without-changing-its-code.md)
- [Archive a physical branch location through a reviewed status change](../decks/persona-features/0700-branch-administrator-archive-a-physical-branch-location-through-a-reviewed-status-change.md)

---

← Previous: [Branch Services](17-branch-services.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Consent](19-branch-consent.md) →
