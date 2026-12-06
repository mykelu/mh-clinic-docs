# Read a retained internal sales invoice as isolated Finance approver — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-508` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/invoice-preview` · **Path:** review

[HTML presentation](formats/0508-finance-approver-read-a-retained-internal-sales-invoice-as-isolated-finance-approver.html) · [PDF](formats/0508-finance-approver-read-a-retained-internal-sales-invoice-as-isolated-finance-approver.pdf) · [PowerPoint](formats/0508-finance-approver-read-a-retained-internal-sales-invoice-as-isolated-finance-approver.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read a retained internal sales invoice as isolated Finance approver

Use this short guide as accounting finance approver.

This example uses Synthetic Subledger Reader Training with only Finance approver access and no ownership. PHP settings, current numbering, accounts receivable and accounts payable control accounts, an open period and a published fictional posting policy are prerequisites. A separate Bookkeeper has posted and registered one fictional PHP 17.00 receivable and one PHP 15.00 payable on 30 November 2026; both are due that day and have no settlements. The invoice-number example additionally requires that Bookkeeper to record the internal copy before the reader reloads. These reader steps do not perform those prerequisite writes.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the exact book role and prerequisite

Check Finance approver access for the intended book. A separate Bookkeeper has already recorded this fictional receivable’s internal invoice number. The reader does not perform that recording step.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Inspect the recorded internal copy

Reload the same receivable’s invoice view. Check **Internal sales invoice**, Internal number INV-0001 and Original total PHP 17.00. The purpose remains an internal accounting copy; **Record internal invoice** is absent.

![The native invoice fields show the fictional customer, original PHP 17.00 total and retained internal number INV-0001.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-retained-fields-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Return to the unchanged receivable

Select **Back to receivables and payables**. Set **As of** to 30 November 2026, then select **Refresh balances**. SYN-SALE-READER still has original PHP 17.00, open PHP 17.00 and No settlements.

![The native returned receivable retains its original and open PHP 17.00 amounts with no settlements.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-unchanged-receivable-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The retained internal number leaves the original receivable amount and settlement state unchanged. An internal accounting copy remains distinct from a customer-issued statutory invoice. The offered print control is not used.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native returned receivable retains its original and open PHP 17.00 amounts with no settlements.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-unchanged-receivable-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read a retained internal sales invoice as isolated Finance approver: confirm the displayed boundary or status above within the selected fictional accounting book and isolated named reader role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
