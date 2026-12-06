# Recheck changed opening inputs before saving a draft — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-249` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0249-bookkeeper-recheck-changed-opening-inputs-before-saving-a-draft.html) · [PDF](formats/0249-bookkeeper-recheck-changed-opening-inputs-before-saving-a-draft.pdf) · [PowerPoint](formats/0249-bookkeeper-recheck-changed-opening-inputs-before-saving-a-draft.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recheck changed opening inputs before saving a draft

Use this short guide as accounting bookkeeper.

Use fictional rows in the intended configured book. Comma-separated values ([CSV](../../GLOSSARY.md)) is a text-table format; an Excel workbook uses the .xlsx extension. This example uses SYNTHETIC-OPENING with two PHP 1.00 sides, not live balances. Fictional event dates follow the book’s Coordinated Universal Time ([UTC](../../GLOSSARY.md)); capture and revision dates use Philippine Time. Checks, draft creation, independent approval, posting and reconciliation signoff are separate outcomes. Actual grants are stated in the capture captions.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Start with a successful unsaved check

Run **Check opening import** for the intended SYNTHETIC-OPENING batch and the two fictional pasted rows. Confirm the balanced result and the separate **Save checked rows as opening draft** control.

![The two pasted rows pass with balanced totals and No journal was saved; draft saving remains separate.](../../assets/screenshots/short-guides/accounting-opening-import-paste-checked-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Change the batch input and inspect the disabled save

Change **Batch reference** to SYNTHETIC-OPENING-EDIT. The existing save control becomes disabled while the old result can remain visible. Do not treat the old result as a check of the changed input.

![The batch reference is changed after the earlier successful check.](../../assets/screenshots/short-guides/accounting-opening-import-changed-source-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Restore the intended input and check again

Restore the intended batch reference and select **Check opening import** again. Read the refreshed result and verify that the save control is available again. This example stops before saving.

![After restoring the intended batch and running a fresh check, the save control is enabled again.](../../assets/screenshots/short-guides/accounting-opening-import-save-enabled-after-check-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Changing the checked input invalidates the prior save opportunity. A new successful check is needed; restoring text alone does not establish a fresh result.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After restoring the intended batch and running a fresh check, the save control is enabled again.](../../assets/screenshots/short-guides/accounting-opening-import-save-enabled-after-check-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recheck changed opening inputs before saving a draft: confirm the displayed boundary or status above within the selected import book, exact batch reference and original source rows.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
