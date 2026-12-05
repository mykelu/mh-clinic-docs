# Correct rejected bank CSV headers — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-108` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/controls` · **Path:** action

[HTML presentation](formats/0108-bookkeeper-correct-rejected-bank-csv-headers.html) · [PDF](formats/0108-bookkeeper-correct-rejected-bank-csv-headers.pdf) · [PowerPoint](formats/0108-bookkeeper-correct-rejected-bank-csv-headers.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct rejected bank CSV headers

Use this short guide as accounting bookkeeper.

Work within the accounting book and permissions granted to you. The page and action must already be available to your account.

![Bank statement CSV file input shows statement.csv; this filename example does not reveal whether its contents are valid.](../../assets/screenshots/short-guides/accounting-guide-bank-import-file-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Read the exact header feedback

If **Import statement** reports Use the bank CSV headers sourceRef, valueOn, amountMinor in template order., read the exact feedback before trying again. The fictional rejected file used date,amount.

![Rejected import reports required sourceRef, valueOn, amountMinor bank CSV headers in template order.](../../assets/screenshots/short-guides/accounting-guide-bank-import-header-feedback-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Correct the template and reselect the file

Correct the file headers to sourceRef,valueOn,amountMinor in that exact order. Retain reviewed movement references, ISO value dates and minor-unit amounts. Choose the corrected file again; a filename alone does not establish its contents.

![Bank statement CSV file input shows statement.csv; this filename example does not reveal whether its contents are valid.](../../assets/screenshots/short-guides/accounting-guide-bank-import-file-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Retry and check the saved import

Select **Import statement** again and wait for **Statement imported.** Check the resulting statement and movement values before matching anything.

![Saved fictional statement has PHP 0.00 opening, PHP 25.00 closing and one QA,BANK-1 deposit marked Unmatched.](../../assets/screenshots/short-guides/accounting-guide-bank-imported-statement-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The corrected fictional file imports successfully with one unmatched PHP 25.00 deposit. The header feedback was a rejected attempt; the successful receipt and saved statement establish the later import. This example demonstrates header recovery, not every possible file error.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Saved fictional statement has PHP 0.00 opening, PHP 25.00 closing and one QA,BANK-1 deposit marked Unmatched.](../../assets/screenshots/short-guides/accounting-guide-bank-imported-statement-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct rejected bank CSV headers: confirm the recorded outcome above before leaving the accounting book and permissions granted to you.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Bank statement CSV file input shows statement.csv; this filename example does not reveal whether its contents are valid.](../../assets/screenshots/short-guides/accounting-guide-bank-import-file-2026-11-29.png)

*Synthetic Accounting bookkeeper training example capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
