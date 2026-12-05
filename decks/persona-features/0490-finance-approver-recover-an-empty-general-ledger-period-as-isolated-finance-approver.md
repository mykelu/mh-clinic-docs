# Recover an empty general-ledger period as isolated Finance approver — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-490` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/reports` · **Path:** review

[HTML presentation](formats/0490-finance-approver-recover-an-empty-general-ledger-period-as-isolated-finance-approver.html) · [PDF](formats/0490-finance-approver-recover-an-empty-general-ledger-period-as-isolated-finance-approver.pdf) · [PowerPoint](formats/0490-finance-approver-recover-an-empty-general-ledger-period-as-isolated-finance-approver.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recover an empty general-ledger period as isolated Finance approver

Use this short guide as accounting finance approver.

This example uses Synthetic Financial Reports Training with only Finance approver access and no ownership. PHP settings, two chart accounts, an open period and an independently published fictional posting policy are prerequisites. One existing opening journal records fictional cash debit and opening-equity credit of PHP 100.00 each; no income or expense journals exist. The cash account already has the CASH semantic alias. Dates refer to 30 November 2026.

![The native selected-book access card identifies the single named role; the synthetic member ID is hidden.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Run the intentionally earlier period

In the intended book’s **Financial reports**, choose **General ledger**. Set **From** to 1 January 2001 and **Through** to 2 January 2001, with **All branches** and **All accounts**. Select **Run report**.

![The native general-ledger form selects the intentionally earlier 1–2 January 2001 dates.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-empty-prepared-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the scoped empty posted-line result

In **Posted journal lines**, read **No posted activity for these filters.** The existing opening journal is dated 30 November 2026 and is outside this earlier selected range.

![The native posted-line table reports no posted activity for the selected earlier dates.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-empty-result-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Restore the opening journal’s date range

Set **From** and **Through** to 30 November 2026, then select **Run report** again. Inspect the same fictional opening journal’s cash debit and opening-equity credit of PHP 100.00 each.

![The restored native ledger returns the same two posted fictional opening lines.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-restored-result-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The restored date range returns the existing posted lines without changing the journal. A filtered empty result does not mean that the book has no posted records or perform a data restore.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The restored native ledger returns the same two posted fictional opening lines.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-restored-result-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recover an empty general-ledger period as isolated Finance approver: confirm the displayed boundary or status above within the selected fictional accounting book and isolated named role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single named role; the synthetic member ID is hidden.](../../assets/screenshots/short-guides/accounting-financial-reports-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
