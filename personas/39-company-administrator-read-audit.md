# Persona Guide 39: Company Administrator Read-Access Audit

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Branch Access](38-company-administrator-branch-access.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-39` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/audit` with your existing Company administrator account and verified [multi-factor authentication (MFA)](../GLOSSARY.md). The fictional actor has one active company-wide administrator grant and no clinical qualification. The account and grant are operator setup. The prepared prior activity consists of 55 genuine signed-in directory reads; it does not create accounts, role grants, patients or clinical records.

**Staff read-access audit** shows metadata for covered operational reads. Reading the viewer creates an audit entry of its own after the page is assembled. A later view can include that earlier viewer read. Underlying staff, business and clinical data stay unchanged in these examples; audit metadata changes are expected.

## 1. Read the metadata columns

In the column labels, ID means identifier. **Actor ID** displays a friendly account name when available. The checked example uses Synthetic audit learner; private record and request identifiers are not pictured.

| Native field | Meaning in this checked example |
| :--- | :--- |
| **When** | Actual event date and minute in Philippine Time (PHT) |
| **Actor ID** | Friendly synthetic name for the account that made the read |
| **Scope** | The selected company for these company-level reads |
| **Read type** | **admin staff access** for the prepared directory activity, or **audit log view** for an earlier viewer read |
| **Subject ID** | An em dash for these company-level directory examples |
| **Records / period** | Returned directory objects for a source directory read, or returned metadata rows for an audit-view read |
| **50 shown** or 15 shown | Entries displayed on that page, separately from an earlier row’s returned-record count |

The directory-read count is 3 returned objects in this prepared dataset. It is not a unique staff or client total. The newest audit page shows 50 entries and the terminal older page shows 15. An earlier audit-view entry can record 15 or 50 returned metadata rows. Read each value with its column and read type; none of these counts establishes delivered care.

## 2. Read metadata for covered staff directory access

1. Open **Staff read-access audit** with your existing **Company** administrator account and verified multi-factor authentication. Confirm **Company** before interpreting **Recent staff reads**.

2. In this synthetic example the **Actor ID** column shows the friendly name Synthetic audit learner. Check that **Scope** names the selected company. **When** uses the actual event time in Philippine Time.

3. Read **admin staff access** under **Read type** for the prior covered directory activity. **Subject ID** is an em dash in these company-level examples. **Records / period** counts the directory objects returned by that read, not clients or delivered care.

The native metadata matches the checked actor, company, covered directory read type and its returned-object count. The viewer displays no clinical content.

The account and its existing **Company** administrator grant are operator setup. The prior activity consists of 55 genuine actor-pinned directory reads prepared for this example; it does not create accounts, access grants, patients or clinical records. The **Actor ID** heading can show a friendly name when available.

## 3. View a selected company’s latest audit history

1. In **Company** select the existing allowed company. The checked account has one company-wide administrator grant; selecting this option does not demonstrate a change between different companies.

2. Select **View audit history**. The native form loads the selected company’s latest metadata page.

3. Read **50 shown** in this prepared example. The newest page can now include **audit log view** from an earlier viewer read. The page badge is the number of entries currently shown, not every event in the company or a client total.

The selected company’s newest page displays 50 metadata entries and keeps the original verified administrator scope. Viewing the page records an audit entry of its own.

This is a read, not an access grant or clinical write. Audit metadata changes are expected. Other-company selection, empty-company history, denied access, malformed filters and errors are separate scenarios.

## 4. Read an older audit page and keep its entries when reloading

1. From the prepared 50-entry page select **Older entries →**. This keeps the selected company and loads an earlier bounded page.

2. Read the older **admin staff access** example. The actor and scope still belong to the checked fictional directory activity. The smaller shown count describes this page, not an overall event or client total.

3. Check the company **Scope**, then use your browser’s Reload on the current older page. The page keeps the same earlier entries and count. Reading and reloading still add newer audit metadata outside this older page.

The checked older page has fewer than 50 entries and is terminal, with no further Older entries link. Reload retains its earlier entries, visible values and shown count.

The page has no end-of-history confirmation banner. The smaller count and absence of another older link are checked for this prepared dataset. The browser’s standard Reload is used; no in-app reload control is implied. New viewer audit entries do not shift this retained older page.

## 5. Return from older audit entries to the latest company page

1. On the older page confirm the selected **Company**. Use the company form to request the newest entries for that same allowed scope.

2. Select **View audit history**. Submitting the form opens the latest entries for the selected company.

3. Read the latest page, including an **audit log view** entry for earlier viewer activity. The current badge returns to **50 shown** in this example. A row’s **Records / period** describes that earlier read, separately from the current page badge.

The company form returns to the newest 50-entry page and leaves the older page while retaining the same company and verified account.

This return path creates audit metadata for the new viewer read. It does not change staff roles, policy, business data or clinical records. Switching to another company is not exercised.

## 6. Read an audit-log-view event without treating its count as clients

1. On the newest page read **50 shown**. This is the number of metadata entries returned on that page in this prepared example.

2. Select **View audit history** again. The viewer records its own read after assembling a page, so a later view can include metadata from an earlier viewer read.

3. Find an earlier **audit log view** entry for Synthetic audit learner in the selected company. Its **Records / period** value is 50 for an earlier newest-page read. It is not a count of patients or completed care.

The checked **audit log view** entry records the 50 metadata rows returned by an earlier newest-page read. Audit viewing is itself audited, while the underlying staff, business and clinical snapshots remain unchanged.

The pictured entry is an earlier checked viewer read, not a claim that every visible click produces exactly one record or that it is the newest request. Native navigation can prepare additional metadata reads. The new viewer audit is recorded after the page is assembled and appears on a later read; all database metadata is therefore not claimed unchanged.

## 7. Evidence limits and expected audit activity

The exact Company administrator account uses native password and authenticator verification. Independent current-account checks bind the visible rows to the same actor and company, actual Philippine Time labels, read types, null subject identifiers and returned-object counts. The 55 prior covered directory reads are genuine signed-in requests prepared for this synthetic dataset, not native account or staff creation tasks.

The newest page is bounded at 50 entries. The checked terminal older page has 15 and no further **Older entries →** link. Reload preserves the same earlier record identities, visible values and count. The **Company** form and **View audit history** return to the latest entries for the same allowed company. Other-company selection is not exercised.

The viewer assembles a result and then records its own **audit log view** metadata. A later page can show that earlier read. The checked run records six viewer-read metadata entries; this is an observed example, not a promise of exactly one record per visible click. Native navigation can prepare additional reads. The pictured 50-count self-audit entry is an earlier checked newest-page read, not a claim that its request is the latest visible click.

Other staff grants/history, identities, configuration, resources/policies and business/clinical/financial snapshots remain unchanged. There are no business or clinical submissions. Appointment, clinical-note, note-version and operational-episode fixtures remain empty. Access-audit metadata changes are expected; normal signed-in session activity is classified separately. The whole database is not claimed unchanged.

The older page has no end-of-history confirmation banner. Standard browser Reload is used; the guide does not imply an in-app reload control. Field-level images keep the six column meanings readable without clipping the horizontally scrollable table. Raw record/request identifiers, private authentication and clinical content are not pictured.

Empty companies, additional companies, denied access, malformed filters, loading/errors, populated clinical subject references and report date ranges require separate checked examples. These guides cover the prepared read metadata and do not establish every platform read or an exhaustive compliance record. The source read count of 3 is a returned-object count, not a unique person total; audit-view counts of 15 or 50 are metadata rows, not patients.

Two raw Company administrator candidates map to the checked read and native form tasks. Three additional tasks cover older-page stability, return navigation and viewer self-auditing. The whole-repository official Elephant-Goldfish review remains after coverage completion.

The separate [Company Administrator Assessment Drafts](40-company-administrator-assessment-drafts.md) guide covers original inactive practice definitions, draft scoring and the pending-review gate.

## 8. Short task guides

- [Read metadata for covered staff directory access](../decks/persona-features/0837-company-administrator-read-metadata-for-covered-staff-directory-access.md)
- [View a selected company’s latest audit history](../decks/persona-features/0838-company-administrator-view-a-selected-company-s-latest-audit-history.md)
- [Read an older audit page and keep its entries when reloading](../decks/persona-features/0839-company-administrator-read-an-older-audit-page-and-keep-its-entries-when-reloading.md)
- [Return from older audit entries to the latest company page](../decks/persona-features/0840-company-administrator-return-from-older-audit-entries-to-the-latest-company-page.md)
- [Read an audit-log-view event without treating its count as clients](../decks/persona-features/0841-company-administrator-read-an-audit-log-view-event-without-treating-its-count-as-clients.md)

---

← Previous: [Company Administrator Branch Access](38-company-administrator-branch-access.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
