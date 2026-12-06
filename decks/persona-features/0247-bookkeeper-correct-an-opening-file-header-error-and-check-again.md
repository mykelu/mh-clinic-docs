# Correct an opening-file header error and check again — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-247` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** action

[HTML presentation](formats/0247-bookkeeper-correct-an-opening-file-header-error-and-check-again.html) · [PDF](formats/0247-bookkeeper-correct-an-opening-file-header-error-and-check-again.pdf) · [PowerPoint](formats/0247-bookkeeper-correct-an-opening-file-header-error-and-check-again.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an opening-file header error and check again

Use this short guide as accounting bookkeeper.

Use fictional rows in the intended configured book. Comma-separated values ([CSV](../../GLOSSARY.md)) is a text-table format; an Excel workbook uses the .xlsx extension. This example uses SYNTHETIC-OPENING with two PHP 1.00 sides, not live balances. Fictional event dates follow the book’s Coordinated Universal Time ([UTC](../../GLOSSARY.md)); capture and revision dates use Philippine Time. Checks, draft creation, independent approval, posting and reconciliation signoff are separate outcomes. Actual grants are stated in the capture captions.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Choose the malformed fictional file

In **Check opening import**, keep the intended **Batch reference** and clear pasted rows before choosing a file. The fictional broken-opening.csv uses wrong,headers instead of the template’s seven column names.

![The fictional malformed file is selected with pasted rows cleared.](../../assets/screenshots/short-guides/accounting-opening-import-bad-csv-form-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the exact header message

Select **Check opening import**. Read Use the seven column headers in the [CSV](../../GLOSSARY.md) template. Keep each header once. Any earlier displayed successful check is stale; its save control is disabled.

![The native check requires the seven CSV-template header names exactly once.](../../assets/screenshots/short-guides/accounting-opening-import-bad-csv-message-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Replace the file and rerun the check

Replace the file with synthetic-opening.csv using journalRef, lineRef, accountCode, side, amountMinor, currency and effectiveOn once each. Select **Check opening import** again and inspect the new two-row result.

![The corrected fictional CSV is selected for a new check.](../../assets/screenshots/short-guides/accounting-opening-import-corrected-csv-form-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The corrected file passes a new check with balanced totals and no journal saved. Selecting a replacement file alone does not revalidate it or create a draft.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The corrected file passes the two-row check without saving a journal.](../../assets/screenshots/short-guides/accounting-opening-import-corrected-csv-result-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct an opening-file header error and check again: confirm the recorded outcome above before leaving the selected import book, exact batch reference and original source rows.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
