# Persona Guide 28: Company Administrator Brand Locations

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Private Company and Brand Document Headers](27-company-document-headers.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-28` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/locations` and check **Locations**. This company directory includes multiple brands. Select the intended brand explicitly for a new location; selecting one brand does not narrow your company-wide grant.

These tasks configure location definitions. The `online` code identifies a virtual teleconsult location; other codes identify physical in-clinic locations. A saved location is separate from a physical room, equipment assignment, professional availability or appointment. This company editor saves directly and records a fixed reason; it has no separate review/confirmation screen or editable reason field.

## 1. Read and reload a brand’s default Online location as Company administrator

1. Open **Locations** with your existing verified Company administrator account. Find Online under the intended brand. The directory includes other company brands; the illustrated card identifies the fictional target. Your grant remains company-wide.

2. Check the brand, online code and Asia/Manila timezone. Open **Recent history**. This newly created fictional brand has an automatically supplied Online location and shows **No changes recorded.**

3. Reload the page and find the same brand’s Online location again. Its code, timezone and active state remain unchanged. Reading records scoped access-audit entries; it does not save a location.

The intended brand’s default Online definition remains after reload without a location submission or configuration-history entry. This reads a teleconsult location definition; it does not create an appointment or demonstrate booking availability.

The example starts with a new fictional brand. Its automatically supplied Online location has no staff change history. Other starting states and changing the virtual location require separate checked tasks.

## 2. Cancel an unsent company location draft and reopen a blank editor

1. Select **+ Add location** for the intended company, then explicitly select the intended **Brand**. Enter a fictional **Location name** and **Location code**. The editor initially chooses a company brand, so check that selection before working.

2. Select **Cancel** before **Save location**. The dialog closes and no location command is submitted. There is no separate review or confirmation screen in this company editor.

3. Select **+ Add location** again and select the intended **Brand**. **Location name** and **Location code** are empty, **Timezone** is Asia/Manila and **Active for future setup** is selected. The earlier unsent values are discarded.

Reopening starts a fresh draft with an empty location name and code and the default Asia/Manila timezone. The saved catalog has not changed. No location submission or command is recorded.

**Cancel** is checked before submission. **Cancel**lation during an active save, retained uncertain outcomes, rejected drafts, revision conflicts and original-command retry are separate workflows.

## 3. Create a physical brand location directly as Company administrator

1. Select **+ Add location** for the company and explicitly choose the intended **Brand**. Check that you are creating a location for that brand. Selecting a brand does not narrow your company-wide administrator authority.

2. Enter Demo clinic room as **Location name** and demo-clinic-room as **Location code**. Keep **Timezone** at Asia/Manila and **Active for future setup** selected. A code other than online defines an in-clinic location.

3. Select **Save location** directly and check **Location added.** Reload the page, find the new card and select **Edit**. The saved name, code, timezone and active state remain. This editor records a fixed configuration reason rather than asking you to type one.

The new physical-location definition remains after reload and reopening. The brand’s separate Online location stays unchanged. Creating a location definition does not create a physical room, equipment assignment, professional availability or appointment.

This is one new active physical location under one selected fictional brand. No separate review/confirmation screen appears; rooms, equipment, actual bookings and invalid or uncertain saves remain separate.

## 4. Update a company location’s name and timezone while retaining its code

1. Find Demo clinic room under the intended brand and select **Edit**. Read the **Saved location** summary. **Brand** is disabled for an existing location in this editor.

2. Change **Location name** to Demo revised room and **Timezone** to [Coordinated Universal Time (UTC)](../GLOSSARY.md). Leave **Location code** at demo-clinic-room and **Active for future setup** selected. The code is left unchanged in this example; this does not establish that it is immutable.

3. Select **Save location** directly and check **Location updated.** Reload the page and reopen **Edit** for the same location. Its revised name and UTC timezone remain, together with the original code and active state.

The same physical location retains its revised fictional name and UTC timezone after reload and reopening. Its code remains unchanged in this workflow, and the separate Online definition remains Asia/Manila. This checks saved configuration, not how appointment times render.

Existing note, version and appointment tables are empty in the synthetic fixture, so this does not demonstrate preservation of populated historical appointments or verify scheduling across timezones.

## 5. Deactivate a physical location directly while retaining its row and history

1. Find Demo revised room under the intended brand. Select **Edit** and read the **Saved location** summary. It shows the name, code and UTC timezone. Confirm the intended location before changing its active state.

2. Clear **Active for future setup**, then select **Save location** directly. Check **Location updated.** This changes the saved active flag; it does not delete the location.

3. Reload the page and find Demo revised room (Inactive). Reopen **Edit** to check its retained definition and cleared active checkbox. Close the editor and open **Recent history** to read the created and updated entries.

The same location remains as Inactive, with its code, name, UTC timezone and three configuration-history entries retained. The brand’s default Online location stays active and unchanged. No appointment is created or deleted.

The native page explains that deactivation removes future booking choices and preserves existing appointments. This example verifies the saved inactive definition and retained history; the fixture has no appointments, so populated-history preservation and actual booking-choice behavior are not exercised.

## 6. Evidence limits

The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. The company directory contains multiple brands, while the captures focus on one explicitly selected fictional brand. New active brands receive an automatic **Online** definition without staff change history; this task checks that initial state and its retention after reload.

One new-location save and two updates create matched stored full commands/receipts and newer opaque revisions. The native client matches receipts before showing **Location added.** or **Location updated.** Independent fresh directory reads, full reloads and reopened fields agree with the stored revisions. Submission response bodies are not inspected directly by the capture. The company client does not use the Branch administrator’s separate review screen or its current-catalog confirmation notice.

Cancelling an unsent new draft and reopening restores blank name/code fields and the default **Asia/Manila** timezone without a location submission or command. New editors initially choose a company brand; the target brand is explicitly selected. Existing-location editors disable **Brand**. The code is left unchanged during the checked edit; it is not claimed to be immutable.

Deactivation retains the same row and three created/updated history entries. The target brand’s **Online** definition, other locations/history, grants, schedules, existing clinical snapshots and landing publications stay unchanged. Note, note-version and appointment tables are empty. The native page describes removing future booking choices and preserving existing appointments, but these examples do not exercise actual booking-choice behavior or populated historical appointments.

All pictured names are fictional. No physical room, equipment, professional schedule, appointment or clinical note is created. Other brands, timezone rendering, virtual-location edits, reactivation, invalid/rejected/conflicting saves and retained uncertain-command recovery require separate checked tasks. Authentication setup values are omitted. These examples do not establish exhaustive Company administrator coverage.

After configuring an active physical location, use [Company Administrator Location Rooms](29-company-rooms.md) to configure its rooms. Room configuration is separate from the parent location and actual appointment booking.

## 7. Short task guides

- [Read and reload a brand’s default Online location as Company administrator](../decks/persona-features/0751-company-administrator-read-and-reload-a-brand-s-default-online-location-as-company-administr.md)
- [Cancel an unsent company location draft and reopen a blank editor](../decks/persona-features/0752-company-administrator-cancel-an-unsent-company-location-draft-and-reopen-a-blank-editor.md)
- [Create a physical brand location directly as Company administrator](../decks/persona-features/0753-company-administrator-create-a-physical-brand-location-directly-as-company-administrator.md)
- [Update a company location’s name and timezone while retaining its code](../decks/persona-features/0754-company-administrator-update-a-company-location-s-name-and-timezone-while-retaining-its-code.md)
- [Deactivate a physical location directly while retaining its row and history](../decks/persona-features/0755-company-administrator-deactivate-a-physical-location-directly-while-retaining-its-row-and-hi.md)

---

← Previous: [Private Company and Brand Document Headers](27-company-document-headers.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Location Rooms](29-company-rooms.md) →
