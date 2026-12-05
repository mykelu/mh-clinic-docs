# Read opening-adjustment cash flow as isolated Bookkeeper — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-483` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/reports` · **Path:** review

[HTML presentation](formats/0483-bookkeeper-read-opening-adjustment-cash-flow-as-isolated-bookkeeper.html) · [PDF](formats/0483-bookkeeper-read-opening-adjustment-cash-flow-as-isolated-bookkeeper.pdf) · [PowerPoint](formats/0483-bookkeeper-read-opening-adjustment-cash-flow-as-isolated-bookkeeper.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read opening-adjustment cash flow as isolated Bookkeeper

Use this short guide as accounting bookkeeper.

This example uses Synthetic Financial Reports Training with only Bookkeeper access and no ownership. PHP settings, two chart accounts, an open period and an independently published fictional posting policy are prerequisites. One existing opening journal records fictional cash debit and opening-equity credit of PHP 100.00 each; no income or expense journals exist. The cash account already has the CASH semantic alias. Dates refer to 30 November 2026. Its prepared-field screenshot comes from a separate native replay of the same fictional setup; the result images retain the original verified run.

![The native selected-book access card identifies the single named role; the synthetic member ID is hidden.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-access-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the selected book and exact role

Check Bookkeeper in **Your access to this book** for the intended book. Open **Transactions and reports** for that same book. This actor has only the named book role, without ownership or another grant.

![The native selected-book access card identifies the single named role; the synthetic member ID is hidden.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-access-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Prepare the explicit cash-flow period

Choose **Cash flow**. Set **From** and **Through** to 30 November 2026 and leave **All branches** selected. The existing fictional cash account already has the CASH semantic alias.

![The native report fields select the exact report type, training dates and all-branch scope before running it.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-cash-prepared-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Run and distinguish opening adjustments from operating activity

Select **Run report** and read **Report ready.** **Opening cash** is PHP 0.00, **Opening adjustments** and **Net change** are PHP 100.00, and **Ending cash** is PHP 100.00. The operating, investing, financing, unclassified and internal-transfer amounts are zero.

![The native cash result displays the checked fictional opening-journal figures for the selected scope.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-cash-result-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

**Opening cash** and net change reconcile to ending cash for this opening-only fixture. The PHP 100.00 is an opening adjustment, not a demonstrated sale, customer payment or bank-reconciliation result.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native cash result displays the checked fictional opening-journal figures for the selected scope.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-cash-result-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read opening-adjustment cash flow as isolated Bookkeeper: confirm the displayed boundary or status above within the selected fictional accounting book and isolated named role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single named role; the synthetic member ID is hidden.](../../assets/screenshots/short-guides/accounting-financial-reports-bookkeeper-access-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
