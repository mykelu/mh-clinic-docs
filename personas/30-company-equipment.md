# Persona Guide 30: Company Administrator Location Equipment

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Location Rooms](29-company-rooms.md) · [Brand Locations](28-company-locations.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-30` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/equipment` and check **Equipment**. Start with an active physical location in the intended brand. That parent location is preconfigured synthetic setup here; the separate [location guide](28-company-locations.md) shows its creation.

Select the intended brand and physical site explicitly. The directory includes other company locations and your administrator grant remains company-wide. These examples configure fictional device definitions and optional tags. They do not verify a real inventory, book appointments or reserve equipment. The company editor saves directly, without a separate review confirmation or reason field.

## 1. Read an empty equipment catalog at a physical location

1. Open **Equipment** with your existing verified Company administrator account. Find the intended brand and its active physical location. Other company locations also appear; your administrator authority remains company-wide.

2. Read the note that equipment selection is optional for in-person appointments. The fictional site shows **No equipment items configured**. This reads configuration; it does not reserve a device or test overlapping appointments.

3. Reload the page and find the same brand and physical site. Its equipment catalog remains empty without a configuration submission. Reads record scoped access-audit entries.

The intended site still has no equipment configured after reload. The native equipment note is illustrated here; the walkthrough and original gallery show the retained empty catalog. No equipment or appointment is saved.

The active physical location is preconfigured synthetic setup. Creating it is a separate guide. Optional reservation, service buffers, overlap enforcement and populated historical bookings are not exercised.

## 2. Cancel unsent equipment and asset-tag fields

1. Select **+ Add item** for the company and explicitly choose the intended **Location**. Type Demo unsent device under **Equipment name** and DEMO-UNSENT under **Asset tag (optional)**. These are unsaved fictional values.

2. Select **Cancel** before **Save equipment**. The dialog closes without an equipment submission or command. This editor has no separate review confirmation or reason field.

3. Select **+ Add item** again and select the intended **Location**. **Equipment name** and **Asset tag (optional)** are empty, while **Active for booking** is selected. The unsent fields are discarded and the saved catalog stays empty.

Reopening restores blank equipment-name and optional-tag fields with **Active for booking** selected. No equipment save or command occurs. The illustration shows the restored empty tag; the walkthrough shows the blank name.

**Cancel** is checked before submission. Stopping an active save, rejected drafts, revision conflicts and original-command recovery require separate checked workflows.

## 3. Add an active equipment item with a fictional asset tag

1. Select **+ Add item** for the company. Explicitly choose the intended **Location** and check its brand and physical site. The location is an existing prerequisite; an equipment save does not create that parent location.

2. Enter Demo training device under **Equipment name** and DEMO-001 under **Asset tag (optional)**. Keep **Active for booking** selected. The tag is fictional; it does not verify a real device, ownership or reservation.

3. Select **Save equipment** directly and check **Equipment added.** Reload, find the item at the same location and select **Edit**. Its name, fictional tag and selected **Active for booking** checkbox remain.

The active equipment definition retains its fictional name and DEMO-001 tag after reload and reopening. Its created history entry is retained. No room, appointment or equipment reservation is created.

The physical site is preconfigured synthetic setup and all device values are fictional. Untagged creation, duplicate-name/tag rejection and actual inventory or booking use are separate workflows.

## 4. Rename equipment while retaining its fictional asset tag

1. Find Demo training device at the intended physical location and select **Edit**. Read the **Saved equipment item** summary. **Location** is disabled for an existing item in this editor.

2. Change **Equipment name** to Demo revised device. Leave **Asset tag (optional)** as DEMO-001 and keep **Active for booking** selected. This changes the display name at the same site.

3. Select **Save equipment** and check **Equipment updated.** Reload and reopen **Edit** for Demo revised device. The new name, original fictional tag and selected active checkbox remain.

The same active equipment item retains its revised name and DEMO-001 tag after reload and reopening. Its location is unchanged, with created and updated history retained.

No real device identity or stock availability is verified. Existing appointments and reservation tables are empty, so historical booking preservation and actual equipment use are not exercised.

## 5. Remove an optional asset tag while keeping equipment active

1. Find Demo revised device at the intended physical site and select **Edit**. Confirm that **Asset tag (optional)** contains DEMO-001 and **Active for booking** is selected.

2. Clear **Asset tag (optional)**, leaving **Equipment name** and **Active for booking** unchanged. Select **Save equipment** directly and check **Equipment updated.**

3. Reload the page. The item remains active and its current **Asset tag** label is no longer shown. Reopen **Edit**: **Asset tag (optional)** is blank, while its name and selected active checkbox remain.

The same active equipment definition has no current optional tag after reload and reopening. Its saved name and location remain, and its configuration history is retained. Removing the tag does not delete the equipment item.

This checks removing a tag from one active fictional item. It does not erase prior history, remove a reservation, verify a real inventory change or demonstrate conflicting and uncertain saves.

## 6. Deactivate unused equipment and retain its saved history

1. Find Demo revised device at the intended physical site. Select **Edit** and read the **Saved equipment item** summary. This fictional item has no appointments or equipment reservations.

2. Clear **Active for booking** and select **Save equipment**. Check **Equipment updated.** The saved equipment becomes inactive; its definition and active parent location remain.

3. Reload and find Demo revised device · Inactive. Reopen **Edit** to check the saved name, blank optional tag and cleared active checkbox. Close the editor and open **Recent history** to read one created and three updated entries.

The same equipment item remains as Inactive with its name, location and four history entries retained. Its optional tag stays absent. Parent locations, rooms and other equipment remain unchanged; no appointment or reservation is changed.

The fixture has no appointments or reservations. Rejection when an active reservation is linked to an appointment that has not ended, actual booking choices, overlap enforcement and populated historical preservation require separate checked workflows.

## 7. Evidence limits

The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Its directory includes multiple locations. The native **Location** selector is checked and pictured for the intended fictional brand and preconfigured physical site. Existing-item editors disable **Location**.

One creation and three updates have native receipt-matched notices, matched full stored commands/receipts, newer opaque revisions, independent fresh directory reads, full reloads and retained reopened fields. The native client matches receipts before showing **Equipment added.** or **Equipment updated.** Submission response bodies are not inspected directly by the capture. The company editor has no separate review confirmation or reason field.

Unsent cancellation discards the local name/tag draft. Reopening restores blank fields and a selected **Active for booking** checkbox without a save or command. Creation saves the explicit fictional tag `DEMO-001`; renaming retains it. A separate save removes the current tag as an empty optional value. Fresh reads retain no tag, its current label disappears, and reopening shows a blank field while the item stays active. Prior configuration history remains. Deactivation then retains the same item and four created/updated history entries.

Parent locations/history, rooms/history, other equipment/history, grants, schedules, existing clinical snapshots and landing publications stay unchanged. Note, note-version, appointment, equipment-reservation and reservation-history tables remain empty. Parent-location creation is fixture setup, not a demonstrated action here. No actual appointment, reservation, room or clinical note is created or changed.

The native page describes optional equipment selection and service-buffer overlap policy. These configuration-only examples do not exercise actual inventory verification, booking choices, reservations, buffers, overlap enforcement or preservation of populated historical bookings. The source blocks deactivation when an active reservation is linked to an active appointment that has not ended; that rejection is not demonstrated.

Other sites, untagged creation, reactivation, duplicate-name/tag rejection, conflicting saves and retained uncertain-command recovery require separate checked workflows. Authentication setup values are omitted. These examples do not establish exhaustive Company administrator coverage.

For separate reviewed configuration, see [Company Administrator Booking Policies](31-company-booking-policies.md). Saved windows and policy currency do not demonstrate appointment or financial outcomes.

## 8. Short task guides

- [Read an empty equipment catalog at a physical location](../decks/persona-features/0761-company-administrator-read-an-empty-equipment-catalog-at-a-physical-location.md)
- [Cancel unsent equipment and asset-tag fields](../decks/persona-features/0762-company-administrator-cancel-unsent-equipment-and-asset-tag-fields.md)
- [Add an active equipment item with a fictional asset tag](../decks/persona-features/0763-company-administrator-add-an-active-equipment-item-with-a-fictional-asset-tag.md)
- [Rename equipment while retaining its fictional asset tag](../decks/persona-features/0764-company-administrator-rename-equipment-while-retaining-its-fictional-asset-tag.md)
- [Remove an optional asset tag while keeping equipment active](../decks/persona-features/0765-company-administrator-remove-an-optional-asset-tag-while-keeping-equipment-active.md)
- [Deactivate unused equipment and retain its saved history](../decks/persona-features/0766-company-administrator-deactivate-unused-equipment-and-retain-its-saved-history.md)

---

← Previous: [Company Administrator Location Rooms](29-company-rooms.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Booking Policies](31-company-booking-policies.md) →
