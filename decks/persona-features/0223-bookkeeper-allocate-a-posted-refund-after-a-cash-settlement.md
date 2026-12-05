# Allocate a posted refund after a cash settlement — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-223` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/subledgers` · **Path:** action

[HTML presentation](formats/0223-bookkeeper-allocate-a-posted-refund-after-a-cash-settlement.html) · [PDF](formats/0223-bookkeeper-allocate-a-posted-refund-after-a-cash-settlement.pdf) · [PowerPoint](formats/0223-bookkeeper-allocate-a-posted-refund-after-a-cash-settlement.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Allocate a posted refund after a cash settlement

Use this short guide as accounting bookkeeper.

Use fictional records and reviewed posted evidence. This sequence allocates a credit, receipt, supplier payment and refund to two existing documents. Posting a journal and allocating its evidence are separate actions. Current account grants are shown explicitly; these examples do not isolate a single role or establish external cash transfer, customer delivery or statutory issuance.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Confirm the prior cash settlement and posted refund

Inspect QA-SALE-HANDOFF after its PHP 2.00 credit and PHP 10.00 cash-payment allocation. PHP 5.00 remains open. This cash settlement is distinct from the credit and provides the refund context missing in the earlier rejected example.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Enter the reviewed fictional refund evidence

Choose **Refund a prior settlement**. Enter 300 in **Amount in minor units**, the reviewed already posted Synthetic customer refund for allocation journal and receivable line position 1. This fictional PHP 3.00 refund is within the recorded cash settlement remaining available.

![The refund allocation form contains the intended document, amount and posted-source relationship before saving.](../../assets/screenshots/short-guides/accounting-settlement-refund-form-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Save and verify the increased open receivable

Select **Allocate settlement** and read **Posted evidence recorded.** Reload and open **View settlements**. The PHP 3.00 refund remains alongside the credit and payment, and the open receivable increases from PHP 5.00 to PHP 8.00.

![The native refund allocation confirms Posted evidence recorded.](../../assets/screenshots/short-guides/accounting-settlement-refund-receipt-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The retained refund allocation increases the open receivable; it does not record another receipt or reduce that balance. The guide demonstrates allocation of posted evidence, not a new cash transfer.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After reload, the fictional refund allocation leaves the documented remaining balance.](../../assets/screenshots/short-guides/accounting-settlement-refund-readback-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Allocate a posted refund after a cash settlement: confirm the recorded outcome above before leaving the intended selected book, posted evidence and actual displayed grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
