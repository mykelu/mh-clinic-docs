# Persona Guide 21: Branch Consult-Reason Catalog

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Intake](20-branch-intake.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-21` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Read the intended branch catalog

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and an explicit branch grant. This fictional identity has one assigned branch, no company-wide role and no clinical qualification. Open `/branch-administration/clinical-catalog` and check **Consult reason catalog** and **Catalog scope**.

This starting catalog contains twenty inherited default reasons. The illustrated first row is **Depressive Symptoms / Low Mood**, category **Mood & Affect**, order **10**, marked **Available**. These are catalog definitions, not patient records or a clinician selecting a reason. Reload the page and check the same scope and row; no save occurs. The normal catalog view has no separate reload button.

## 2. Cancel a local unsaved draft

1. Select **Add reason**. Enter a fictional **Reason label**, **Category** and **Display order**. Keep **Available for new notes** checked. **Catalog scope** is disabled while editing.
2. Select **Cancel**. The unsent form closes and the scope becomes available again. No save request or recorded command occurs; this normal draft has no review or discard-confirmation screen.
3. Check that **Add reason** is available and the unsent reason is absent. Reload and check the unchanged inherited catalog.

This example cancels before any save is attempted. Retry, conflicting revisions and uncertain outcomes have different controls and need separate checked examples.

## 3. Save a new branch reason directly

Select **Add reason** at the intended scope. Enter **Synthetic training reason**, **Category** `Synthetic training category` and **Display order** `1200`. Keep **Available for new notes** checked.

Check the intended fields, then select **Save reason**. This catalog sends the save directly; there is no separate review-and-confirm screen. Check **Reason saved.** after the matched native receipt.

Reload and check the new row: **Synthetic training reason**, **Synthetic training category**, **1200** and **Available**. This branch now has its one new reason alongside twenty unchanged inherited defaults. The actual native receipt and recorded command match its scope, reason key, availability and newer revision.

## 4. Edit the same existing reason

Select **Edit** on the saved row. Change **Reason label** to `Revised training reason`, **Category** to `Synthetic revised category` and **Display order** to `1250`. Keep **Available for new notes** checked.

Select **Save reason** for the intended revised fields and check **Reason saved.** after the matched receipt. The same reason key receives a newer revision; no second reason is created.

Reload and check the revised row, category, **1250** and **Available**. Select its **Edit** button and check the retained fields and checked availability box. Select **Cancel** to close this inspection without another save.

## 5. Retire the reason and keep its definition

Select **Edit** on **Revised training reason**. Keep the label, category and order unchanged, and clear **Available for new notes**. Select **Save reason** for those intended values, then check **Reason retired.** after the matched receipt.

Reload and check that the same row remains listed with **Retired** in **Availability**. Reopen **Edit** and check that **Available for new notes** remains unchecked. Select **Cancel** to close the inspection without a further save.

Retirement keeps this definition listed. The fixture’s note and version tables stay empty; populated historical-note behavior is not exercised. This example does not demonstrate a real clinician opening a new note and selecting or excluding this reason.

## 6. Evidence limits

The exact account has one explicit branch grant and real native password/authenticator verification. Three direct catalog saves occur: create, edit and retire. Their native receipts match the commands, scope, same reason key, availability and newer revisions. Cancelling the unsent draft creates no save or recorded command.

The global/default and other-scope catalogs and grant remain unchanged. The fixture’s note, version and appointment tables start empty and stay empty; populated historical records are not exercised. No clinical record is written. These fictional labels and categories are training examples, not clinical recommendations.

Actual clinician selection, inherited-default overrides, company-wide administration, reactivation, invalid fields, conflicting revisions, uncertain results and retry/recovery require separate checked tasks. Finishing the initial source-derived catalog candidates does not establish exhaustive variant coverage. Private authentication values are not pictured.

The separate [Branch Formulary Preparation guide](22-branch-formulary-preparation.md) covers awaiting-review product evidence, local worksheets and the clinical-publication boundary. It does not demonstrate regulatory verification or prescribing.

## 7. Short task guides

- [Read the assigned branch consult-reason catalog](../decks/persona-features/0709-branch-administrator-read-the-assigned-branch-consult-reason-catalog.md)
- [Cancel an unsaved consult-reason draft](../decks/persona-features/0710-branch-administrator-cancel-an-unsaved-consult-reason-draft.md)
- [Save a new branch consult reason directly](../decks/persona-features/0711-branch-administrator-save-a-new-branch-consult-reason-directly.md)
- [Edit a saved branch consult reason](../decks/persona-features/0712-branch-administrator-edit-a-saved-branch-consult-reason.md)
- [Retire a branch consult reason while keeping it listed](../decks/persona-features/0713-branch-administrator-retire-a-branch-consult-reason-while-keeping-it-listed.md)

---

← Previous: [Branch Intake](20-branch-intake.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Formulary Preparation](22-branch-formulary-preparation.md) →
