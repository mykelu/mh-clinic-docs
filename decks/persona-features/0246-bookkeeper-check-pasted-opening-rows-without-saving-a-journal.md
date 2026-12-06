# Check pasted opening rows without saving a journal — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-246` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0246-bookkeeper-check-pasted-opening-rows-without-saving-a-journal.html) · [PDF](formats/0246-bookkeeper-check-pasted-opening-rows-without-saving-a-journal.pdf) · [PowerPoint](formats/0246-bookkeeper-check-pasted-opening-rows-without-saving-a-journal.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Check pasted opening rows without saving a journal

Use this short guide as accounting bookkeeper.

Use fictional rows in the intended configured book. Comma-separated values ([CSV](../../GLOSSARY.md)) is a text-table format; an Excel workbook uses the .xlsx extension. This example uses SYNTHETIC-OPENING with two PHP 1.00 sides, not live balances. Fictional event dates follow the book’s Coordinated Universal Time ([UTC](../../GLOSSARY.md)); capture and revision dates use Philippine Time. Checks, draft creation, independent approval, posting and reconciliation signoff are separate outcomes. Actual grants are stated in the capture captions.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Open the configured import workspace

Open **Finance intake** in the intended configured book and expand **Check opening import**. The capture account has organization ownership and a Bookkeeper grant; the chart and posting policy are already configured.

![Check opening import offers a batch reference, file input, pasted rows and the template download.](../../assets/screenshots/short-guides/accounting-opening-import-import-empty-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Enter the original batch and two fictional rows

Enter **Batch reference** SYNTHETIC-OPENING. Paste two tab-separated rows in template order: journalRef, lineRef, accountCode, side, amountMinor, currency, effectiveOn. Use QA / L1 / 1000 / debit / 100 / PHP and QA / L2 / 3000 / credit / 100 / PHP with the same fictional date; slashes here describe columns, not separators to paste.

![The original batch and two fictional tab-separated source rows are entered before checking.](../../assets/screenshots/short-guides/accounting-opening-import-paste-form-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Read row checks and balanced totals

Select **Check opening import**. Read 2 accepted rows, 0 with issues and debit 100 / credit 100 minor units. Row checks identify both source lines, and the message explicitly says **No journal was saved.**

![The two pasted rows pass with balanced totals and No journal was saved; draft saving remains separate.](../../assets/screenshots/short-guides/accounting-opening-import-paste-checked-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The source rows pass the check and are balanced. The save control is a separate next step; this preview does not create, approve or post a journal.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The two pasted rows pass with balanced totals and No journal was saved; draft saving remains separate.](../../assets/screenshots/short-guides/accounting-opening-import-paste-checked-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Check pasted opening rows without saving a journal: confirm the displayed boundary or status above within the selected import book, exact batch reference and original source rows.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
