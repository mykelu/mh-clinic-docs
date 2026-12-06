# Stop when opening totals agree but source rows differ — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-253` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0253-finance-approver-stop-when-opening-totals-agree-but-source-rows-differ.html) · [PDF](formats/0253-finance-approver-stop-when-opening-totals-agree-but-source-rows-differ.pdf) · [PowerPoint](formats/0253-finance-approver-stop-when-opening-totals-agree-but-source-rows-differ.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Stop when opening totals agree but source rows differ

Use this short guide as accounting finance approver.

Use fictional rows in the intended configured book. Comma-separated values ([CSV](../../GLOSSARY.md)) is a text-table format; an Excel workbook uses the .xlsx extension. This example uses SYNTHETIC-OPENING with two PHP 1.00 sides, not live balances. Fictional event dates follow the book’s Coordinated Universal Time ([UTC](../../GLOSSARY.md)); capture and revision dates use Philippine Time. Checks, draft creation, independent approval, posting and reconciliation signoff are separate outcomes. Actual grants are stated in the capture captions.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Keep totals while changing one fictional line reference

For this distinct fictional check, change only source line L1 to L9 while retaining the two account codes, sides and amounts. Use the same **Original batch reference** SYNTHETIC-OPENING; do not use a changed source as evidence of the original batch.

![Only the fictional source line reference changes while account amounts remain the same.](../../assets/screenshots/short-guides/accounting-opening-import-different-rows-form-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Compare the changed source against the posted batch

Select **Reconcile posted opening balances**. Read Account totals agree. Review the changed source rows before accepting this reconciliation. The report also says Source rows differ from the saved batch, despite zero account differences.

![Equal account totals coexist with a changed-source-row warning and no independent signoff control.](../../assets/screenshots/short-guides/accounting-opening-import-different-rows-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Restore the original source before independent signoff

The **Sign off opening reconciliation** control is absent in this mismatched-source result. Resolve the source discrepancy and rerun the comparison with the verified original rows before considering a signoff.

![Equal account totals coexist with a changed-source-row warning and no independent signoff control.](../../assets/screenshots/short-guides/accounting-opening-import-different-rows-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Equal account totals do not establish that the source rows match the imported batch. The different-row report offers no independent signoff control and saves no signoff.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Equal account totals coexist with a changed-source-row warning and no independent signoff control.](../../assets/screenshots/short-guides/accounting-opening-import-different-rows-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Stop when opening totals agree but source rows differ: confirm the displayed boundary or status above within the selected import book, exact batch reference and original source rows.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native access card identifies the actual grants used for the opening-import or independent-review example.](../../assets/screenshots/short-guides/accounting-opening-import-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
