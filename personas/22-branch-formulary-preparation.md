# Persona Guide 22: Branch Formulary Preparation and Clinical Review Boundary

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Consult-Reason Catalog](21-branch-consult-reasons.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-22` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Open the assigned preparation catalog

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and one explicit branch grant. This fictional identity has no company-wide role, professional role or clinical qualification. Open `/branch-administration/formulary` and check **Prepare formulary entries** and the intended **Brand catalog**.

[Food and Drug Administration (FDA)](../GLOSSARY.md) references and [over-the-counter (OTC)](../GLOSSARY.md) classifications in these examples are fictional. The product-reference field uses a web address, also called a [uniform resource locator (URL)](../GLOSSARY.md); worksheets use [tab-separated values (TSV)](../GLOSSARY.md). These examples do not verify a real product, classification, regulatory record or clinical decision.

The initial **Prepared entry** selection offers only **Create a new entry**. Enter the fictional `training-no-entry` filter under **Filter by name or item key**, select **Find entries**, and check that no saved entry appears. Reload and check the same empty catalog; the search resets and no save occurs.

## 2. Clear an unsent product example

Enter a fictional item key and product details in the new-entry editor, including the intended training classification and evidence. These local fields alone do not create a preparation.

Leave **Save for review** unselected and reload the page. In this unsent example, the native run observes no discard prompt. Check that **Item key** and **Generic name** are empty again and that no prepared entry exists. No preparation request or row is recorded.

This task reloads before any submission. Recovery after an attempted save or uncertain result needs a separate checked task.

## 3. Save one preparation for review

With the intended **Brand catalog** and **Create a new entry** selected, enter:

- **Item key:** `training-product-a`.
- **Generic name:** `Training product A`.
- **Brand detail:** blank in this first example.
- **Strength:** `Training strength`.
- **Dosage form:** `Training form`.
- **FDA product reference URL** and **Classification evidence:** explicitly fictional training values; the evidence text says it is not regulatory verification.
- **Classification:** the fictional **OTC or supplement** example.
- **Available after publication:** checked as intended future availability.

Select **Save for review** for the intended fields and check **Saved for clinical review.** This is a direct preparation save, not publication.

Reload, then reselect **Training product A · training-product-a · Awaiting review** under **Prepared entry**. Check the retained fields and checked future-availability box. **Item key** is read-only for the selected saved entry. The preparation is at revision 1 and no published item version exists.

A full page reload starts on **Create a new entry**. Reselect the saved item before inspecting its fields; do not infer that an empty new-entry form means the saved preparation disappeared.

## 4. Revise the same awaiting-review item

Select `training-product-a`. Keep its key and generic name unchanged, enter **Brand detail** `Training brand A` and **Strength** `Revised training strength`, and clear **Available after publication**.

Select **Save for review** and check **Saved for clinical review.** The same item key receives preparation revision 2. Reload, reselect it, and check the retained brand detail, revised strength and unchecked future-availability box.

This changes a preparation’s intended availability. It does not publish a retirement, release a product or record a clinical decision.

## 5. Preview a worksheet locally

Open **Prepare several products** for the intended branch. Select **Download worksheet header**; its tab-separated header matches the native worksheet columns. Enter the header and two fictional new-product rows in **Worksheet cells**, using distinct `training-product-b` and `training-product-c` keys with revision `0`.

Select **Preview worksheet**. Check **2 product rows ready for preparation.**, the two fictional product names, their distinct keys and revision zero. This local preview creates no save request or preparation row.

Edit **Worksheet cells**. The earlier preview list and **Prepare worksheet entries** control disappear. The cells remain local, and **Preview worksheet** must be used again before an intended preparation. The previously saved single-item revision stays unchanged.

This does not demonstrate the built-in starter worksheet, a larger batch, invalid rows, repeated keys or a conflicting revision.

## 6. Prepare the two reviewed worksheet rows

Preview the two fictional rows again and check the intended names, keys, revision zero and fictional evidence. Then select **Prepare worksheet entries**.

Check **2 product entries prepared for clinical review.** The worksheet cells clear and the preview closes. One recorded batch receipt matches two new preparation rows at revision 1; this does not publish either product.

Reload and select `training-product-b` and `training-product-c` in turn under **Prepared entry**. Check each retained fictional generic name and its remaining **Awaiting review** state. The original `training-product-a` preparation remains at revision 2 with its revised fields.

## 7. Recognize the separate clinical publication step

This branch account stays in **Prepare formulary entries**. Its offered action is **Save for review**; this page has no **Publish reviewed version** control or **Review formulary entries** heading. The checked branch-only identity also has no available clinical-review catalog scope.

Reload and reselect `training-product-a`. It still awaits review, with its unchecked **Available after publication** box retained. No extra save is needed to inspect this boundary, and no publication version or receipt is created.

Source checks identify a separate qualified psychiatrist reviewer workflow. These branch tasks do not demonstrate that person signing a review, verifying regulatory evidence, publishing a product or prescribing it.

## 8. Evidence limits

The native account has one explicit branch grant and real password/authenticator verification. Three actual preparation submissions occur: first single preparation, its second revision, and a two-row batch. Submitted fields, recorded preparations, the stored batch receipt, native success notices and fresh catalog reads match. The capture does not directly inspect submission response bodies.

Local edits, filtering and worksheet preview do not submit preparations. Native reload plus entry reselection retains the saved fields, revisions and awaiting-review state. No published item version or clinical publication receipt is created. Other scopes, the existing published catalog and grant remain unchanged.

The fixture’s note, note-version and appointment tables start empty and stay empty. Populated clinical-record preservation, prescription behavior and treatment decisions are not exercised. All product names, strengths, forms, addresses, classification values and evidence are fictional and do not establish regulatory or clinical approval.

Starter data, more products or batches, actual evidence verification, clinical review/publication, prescribing, invalid or conflicting submissions, uncertain outcomes, retries and recovery require separate checked tasks. Completing the initial source-derived branch formulary candidates does not establish exhaustive variants. Private authentication values are not pictured.

The separate [Branch Professional Rates and Hours guide](23-branch-professional-configuration.md) covers local configuration for an already-assigned fictional professional; it does not grant access or verify credentials.

## 9. Short task guides

- [Read and filter an empty branch preparation catalog](../decks/persona-features/0714-branch-administrator-read-and-filter-an-empty-branch-preparation-catalog.md)
- [Discard an unsaved product preparation by reloading](../decks/persona-features/0715-branch-administrator-discard-an-unsaved-product-preparation-by-reloading.md)
- [Prepare one fictional product for clinical review](../decks/persona-features/0716-branch-administrator-prepare-one-fictional-product-for-clinical-review.md)
- [Revise an awaiting-review product preparation](../decks/persona-features/0717-branch-administrator-revise-an-awaiting-review-product-preparation.md)
- [Preview a fictional formulary worksheet without saving](../decks/persona-features/0718-branch-administrator-preview-a-fictional-formulary-worksheet-without-saving.md)
- [Prepare two fictional worksheet rows for clinical review](../decks/persona-features/0719-branch-administrator-prepare-two-fictional-worksheet-rows-for-clinical-review.md)
- [Distinguish branch preparation from clinical publication](../decks/persona-features/0720-branch-administrator-distinguish-branch-preparation-from-clinical-publication.md)

---

← Previous: [Branch Consult-Reason Catalog](21-branch-consult-reasons.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Professional Rates and Hours](23-branch-professional-configuration.md) →
