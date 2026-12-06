# Import a bank statement from CSV — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-107` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/controls` · **Path:** action

[HTML presentation](formats/0107-bookkeeper-import-a-bank-statement-from-csv.html) · [PDF](formats/0107-bookkeeper-import-a-bank-statement-from-csv.pdf) · [PowerPoint](formats/0107-bookkeeper-import-a-bank-statement-from-csv.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Import a bank statement from CSV

Use this short guide as accounting bookkeeper.

Work within the accounting book and permissions granted to you. The page and action must already be available to your account.

![Selected Bank account 1010, fictional statement dates and minor-unit opening 0 and closing 2500 with PHP 25.00 conversion.](../../assets/screenshots/short-guides/accounting-guide-bank-import-period-balances-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check account, period and minor-unit balances

Open **Reconciliation and close** for the intended book with Bookkeeper access. Expand **Import a bank statement**. Select the **Bank account** and statement **First day** and **Last day**; enter the opening and closing balances in minor units. The fictional closing value 2500 means PHP 25.00.

![Selected Bank account 1010, fictional statement dates and minor-unit opening 0 and closing 2500 with PHP 25.00 conversion.](../../assets/screenshots/short-guides/accounting-guide-bank-import-period-balances-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Prepare and select the bank-template CSV

Use the bank template with headers sourceRef, valueOn, amountMinor in that order. Give each movement its stable reference, ISO value date and signed amount in minor units; deposits are positive. Choose your prepared comma-separated values (CSV) file in **Bank statement CSV**. The pictured file control shows a filename only, not its contents.

![Bank statement CSV file input shows statement.csv; this filename example does not reveal whether its contents are valid.](../../assets/screenshots/short-guides/accounting-guide-bank-import-file-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Import and verify the saved statement

Select **Import statement** and wait for **Statement imported.** Check the saved statement’s account, period, opening and closing balances, movement reference, date and amount before matching.

![Saved fictional statement has PHP 0.00 opening, PHP 25.00 closing and one QA,BANK-1 deposit marked Unmatched.](../../assets/screenshots/short-guides/accounting-guide-bank-imported-statement-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The fictional one-deposit statement is imported with opening PHP 0.00, closing PHP 25.00 and one unmatched movement. Importing does not match or reconcile it. This example covers the CSV route and a positive deposit; other input paths need their own review.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Saved fictional statement has PHP 0.00 opening, PHP 25.00 closing and one QA,BANK-1 deposit marked Unmatched.](../../assets/screenshots/short-guides/accounting-guide-bank-imported-statement-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — **Import a bank statement** from CSV: confirm the recorded outcome above before leaving the accounting book and permissions granted to you.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Selected Bank account 1010, fictional statement dates and minor-unit opening 0 and closing 2500 with PHP 25.00 conversion.](../../assets/screenshots/short-guides/accounting-guide-bank-import-period-balances-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
