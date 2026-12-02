# Persona Guide 12: Company Oversight Viewer

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Sign-In and Multi-Factor Authentication](../manuals/01-getting-started-and-mfa.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-12` · **Type:** How-to guide · **Audience:** Company oversight viewer · **Revised:** 30 November 2026 · All examples use synthetic data.

## 1. Role and scope

Use this guide for an existing **Company oversight viewer** account with its assigned company-wide grant. The native workspace is **Cross-brand oversight** at `/oversight/overview`, with **COMPANY OVERSIGHT / READ ONLY**. Authentication keeps that existing scope; it does not assign operations or clinical permissions. The [Sponsor and Human Resources (HR) Viewer guide](10-sponsor-and-hr-viewer.md) documents the separate aggregate-reporting persona.

The checked examples use one fictional client in one assigned brand, with no operations role or clinical qualification added to the oversight account. Use the [authenticator and virtual training passkey guides](../manuals/01-getting-started-and-mfa.md#checked-company-oversight-viewer-authentication) for the distinct sign-in tasks.

## 2. Find the intended client

1. On **Cross-brand oversight**, check the read-only notice and choose the intended **Brand**.
2. In **Search**, enter the known fictional client name. Check the **clients shown** count and the named **Read client records** link.
3. If **No client records match this filter.** appears, clear or replace **Search** with the known name and check the result again. An empty filter result does not delete or restore a client.

In the captured flow, reload sets **Brand** back to **All brands** and clears **Search**. Reapply the intended filters to find the same unchanged client. Counts describe the current filtered view; the example does not establish access to another company or role.

## 3. Read structured identity-history evidence

Select the intended **Read client records** link. Check the client heading and **COMPANY OVERSIGHT · READ ONLY**. The canonical reader is `/oversight/clients/[clientId]`; the legacy `/parent/clients/[clientId]` address was independently checked for this same authorized client, and native reader links use the canonical address.

Read the **client history** record and its **After** fields, including **Full name** and **Status**. Reload and check the same client and record page. The checked fixture contains 27 identity-history records; the first page shows **Records 1–25, newest first.** The client and stored history stay unchanged. The native reader states that page reads are audited, and the captured page reads have matching metadata receipts.

## 4. Open the exact stored evidence

The disclosure uses [JavaScript Object Notation (JSON)](../GLOSSARY.md), a structured text representation of that record’s evidence. Select **Exact stored evidence (JSON)** to open it. Compare its **After** values with the structured fields. The visual guide uses a native crop of the **After** object for readability; the whole stored object is not pictured.

The disclosure opens and closes without editing the record. Reload collapses it in the checked flow. Reopen it and check that the same fictional **After** name and status remain.

## 5. Move between record pages

1. Check **Records 1–25, newest first.** on the first page.
2. Select **Next 25 records** and check **Records 26–27, newest first.** Reload and check that this second-page range remains.
3. Select **Previous 25 records** to return to **Records 1–25, newest first.** Reload and check the same first-page range.

The captured record-page address retains its offset after reload. Overview filters have their own reset behavior described above. Page navigation leaves the client, history versions and existing company grant unchanged.

## 6. Training evidence and limits

The fictional history was prepared before the read-only run using ordinary database history triggers. The five guides demonstrate reading those 27 identity-history records and preserve them unchanged. They do not show an oversight-user editing workflow.

Intake, consent, assessment, financial and clinical-document record examples, other company/role combinations, and unavailable or expired access need their own captured task guides. The native reader notice excludes session notes. These examples do not establish completed care, professional interpretation, settlement or money movement.

## 7. Short task guides

- [Find a known client with company oversight filters](../decks/persona-features/0664-oversight-viewer-find-a-known-client-with-company-oversight-filters.md)
- [Recover from an empty company oversight client search](../decks/persona-features/0665-oversight-viewer-recover-from-an-empty-company-oversight-client-search.md)
- [Read a known client identity-history record in company oversight](../decks/persona-features/0666-oversight-viewer-read-a-known-client-identity-history-record-in-company-oversight.md)
- [Read exact stored client-history evidence](../decks/persona-features/0667-oversight-viewer-read-exact-stored-client-history-evidence.md)
- [Move between pages of client-history records](../decks/persona-features/0668-oversight-viewer-move-between-pages-of-client-history-records.md)

---

← Previous: [Corporate Sponsor and HR Viewer](10-sponsor-and-hr-viewer.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
