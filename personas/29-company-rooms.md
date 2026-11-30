# Persona Guide 29: Company Administrator Location Rooms

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Brand Locations](28-company-locations.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-29` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/rooms` and check **Rooms**. Start with an active physical location in the intended brand; the parent location is preconfigured synthetic setup in these examples. Use the separate [location guide](28-company-locations.md) when you need to create that prerequisite.

The company directory includes multiple locations. Select the intended brand and site explicitly; your administrator grant remains company-wide. These tasks configure room definitions. They do not book an appointment or test room assignment, appointment buffers or overlap enforcement. The company room editor saves directly, without a separate review confirmation or reason field.

## 1. Read an empty room catalog for an active physical location

1. Open **Rooms** with your existing verified Company administrator account. Find the intended brand and its active physical location. The company directory includes other locations; your administrator authority remains company-wide.

2. Read the note that in-person booking requires a room when at least one active room is configured, while teleconsults do not reserve rooms. The fictional location shows **No rooms configured**. This is a configuration read, not an appointment-booking test.

3. Reload the page and find the same brand and physical location. Its room catalog remains empty without a room submission or configuration-history entry. Reading records scoped access-audit entries.

The intended physical location still has no configured rooms after reload. No room is saved and no appointment is created. The room-rule note is illustrated here; the walkthrough and original gallery show the retained empty catalog. This is a configuration read, not a demonstrated booking outcome.

Start with an active physical location in the intended brand. That location is preconfigured synthetic setup in this example; creating the parent location is a separate guide. Booking requirements, room reservations and overlap checks are not exercised here.

## 2. Cancel an unsent room draft and reopen a blank editor

1. Select **+ Add room** for the company and explicitly choose the intended **Location**. Type Demo unsent room under **Room name**. A new editor initially selects a company location, so check the intended brand and site before working.

2. Select **Cancel** before **Save room**. The dialog closes without submitting a room change. The company room editor has no separate review confirmation or reason field.

3. Select **+ Add room** again and select the intended **Location**. **Room name** is empty and **Active for booking** is selected. The unsent name is discarded, while the saved catalog stays empty.

Reopening shows a blank **Room name** and a selected **Active for booking** checkbox. No room submission or command occurs. The saved catalog stays empty.

**Cancel** is checked before submission. Cancelling an active save, rejected drafts, revision conflicts, uncertain outcomes and retrying an original retained command require separate checked tasks.

## 3. Add an active room to a preconfigured physical location

1. Select **+ Add room** for the company. Explicitly choose the intended **Location** and check its brand and site name. This active physical location is a prerequisite; it is not created by the room save.

2. Enter Demo consulting room under **Room name**. Keep **Active for booking** selected. Check the intended location before saving; selecting one location does not narrow your company-wide administrator grant.

3. Select **Save room** directly and check **Room added.** Reload the page, find the room at the same location and select **Edit**. The saved name and selected **Active for booking** checkbox remain. No separate review confirmation or reason field appears.

The active room definition remains under the intended physical location after reload and reopening. Its saved details and created history entry are retained. This configuration save does not create an appointment or demonstrate a room reservation.

The synthetic fixture has no appointments. It does not exercise rejection when an existing unassigned in-person appointment prevents adding an active room, nor booking assignment, buffers or overlap enforcement.

## 4. Rename an active room and check the saved name

1. Find Demo consulting room under the intended brand and physical location, then select **Edit**. Read the **Saved room** summary. **Location** is disabled for an existing room in this editor.

2. Change **Room name** to Demo revised room. Keep **Active for booking** selected. This changes the room’s display name at the same location; it does not move the room or change the parent location.

3. Select **Save room** directly and check **Room updated.** Reload the page and reopen **Edit** for Demo revised room. The revised name and selected **Active for booking** checkbox remain.

The same saved room keeps its revised fictional name and active state after reload and reopening. Its parent location remains unchanged and both the created and updated history entries are retained.

Existing note, note-version and appointment tables are empty in this example. Renaming is checked as configuration; populated historical appointments, room assignments and booking behavior are not exercised.

## 5. Deactivate an unused room and retain its saved details and history

1. Find Demo revised room at the intended physical location. Select **Edit** and read the **Saved room** summary. This fictional room has no appointments; confirm the intended room before changing its active state.

2. Clear **Active for booking** and select **Save room**. Check **Room updated.** The saved room becomes inactive. Its definition and active parent location remain.

3. Reload the page and find Demo revised room · Inactive. Reopen **Edit** to check its retained name and cleared **Active for booking** checkbox. Close the editor and open **Recent history** to read the created and two updated entries.

The same room remains as Inactive with its name, location and three configuration-history entries retained. The active parent location, other rooms and equipment remain unchanged. No appointment is created, changed or deleted.

This room has no appointments. Rejection when active appointments that have not ended prevent deactivation, actual booking choices, room assignment, overlap enforcement and populated historical preservation require separate checked workflows.

## 6. Evidence limits

The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Its directory includes multiple locations. The native **Location** selector is checked and pictured after explicitly selecting the intended fictional brand and physical site. Selecting one site does not narrow the account’s company-wide authority.

One room creation and two updates have native receipt-matched notices, matched full stored commands/receipts, newer opaque revisions, independent fresh directory reads, full reloads and retained reopened fields. The native client matches receipts before showing **Room added.** or **Room updated.** Submission response bodies are not inspected directly by the capture. The company editor has no separate review confirmation or reason field.

Cancelling an unsent draft and reopening restores a blank **Room name** and selected **Active for booking** checkbox without a room submission or command. Existing-room editors disable **Location**. Renaming and deactivating retain the same room, its parent location and its created/updated history; deactivation does not delete the definition.

Parent locations/history, other rooms/history, equipment/history, grants, schedules, existing clinical snapshots and landing publications stay unchanged. Note, note-version and appointment tables remain empty. Parent-location creation is fixture setup, not a demonstrated action in these room guides. No appointment, room reservation or clinical note is created or changed.

The native page describes conditional room requirements for in-person appointments and states that teleconsults do not reserve rooms. These configuration-only examples do not exercise actual booking choices, room assignment, buffers, overlap enforcement or preservation of populated historical appointments. The source also blocks adding an active room when unassigned active in-person appointments have not ended, and blocks deactivation when active appointments assigned to that room have not ended. Those rejection paths are not demonstrated here.

Other locations, reactivation, rejected or conflicting saves and retained uncertain-command recovery require separate checked workflows. Authentication setup values are omitted. These examples do not establish exhaustive Company administrator coverage.

For a separate location configuration area, use [Company Administrator Location Equipment](30-company-equipment.md). Equipment definitions and tags remain separate from rooms and actual appointment reservations.

## 7. Short task guides

- [Read an empty room catalog for an active physical location](../decks/persona-features/0756-company-administrator-read-an-empty-room-catalog-for-an-active-physical-location.md)
- [Cancel an unsent room draft and reopen a blank editor](../decks/persona-features/0757-company-administrator-cancel-an-unsent-room-draft-and-reopen-a-blank-editor.md)
- [Add an active room to a preconfigured physical location](../decks/persona-features/0758-company-administrator-add-an-active-room-to-a-preconfigured-physical-location.md)
- [Rename an active room and check the saved name](../decks/persona-features/0759-company-administrator-rename-an-active-room-and-check-the-saved-name.md)
- [Deactivate an unused room and retain its saved details and history](../decks/persona-features/0760-company-administrator-deactivate-an-unused-room-and-retain-its-saved-details-and-history.md)

---

← Previous: [Company Administrator Brand Locations](28-company-locations.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Location Equipment](30-company-equipment.md) →
