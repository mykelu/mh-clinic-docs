# Correct an allocation above the available posted receipt — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-221` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/subledgers` · **Path:** action

[HTML presentation](formats/0221-bookkeeper-correct-an-allocation-above-the-available-posted-receipt.html) · [PDF](formats/0221-bookkeeper-correct-an-allocation-above-the-available-posted-receipt.pdf) · [PowerPoint](formats/0221-bookkeeper-correct-an-allocation-above-the-available-posted-receipt.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an allocation above the available posted receipt

Use this short guide as accounting bookkeeper.

Use fictional records and reviewed posted evidence. This sequence allocates a credit, receipt, supplier payment and refund to two existing documents. Posting a journal and allocating its evidence are separate actions. Current account grants are shown explicitly; these examples do not isolate a single role or establish external cash transfer, customer delivery or statutory issuance.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Keep document balance and receipt availability distinct

Select the offered fictional receipt for QA-SALE-HANDOFF. It offers 1000 minor units, or PHP 10.00, while the current document balance is PHP 15.00. Those are different limits.

![The offered fictional posted receipt fills its source relationship and 1000 minor units, meaning PHP 10.00.](../../assets/screenshots/short-guides/accounting-settlement-receipt-offered-form-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the available-line rejection

The example changes **Amount in minor units** to 1100 and selects **Allocate settlement**. Read **Check the posted control line, date and remaining document balance.** The interface uses the same broad validation message as other invalid evidence; this example exceeds the selected journal line’s availability. The rejected attempt does not change the PHP 15.00 document balance.

![The attempted 1100 minor-unit allocation exceeds the offered PHP 10.00 receipt.](../../assets/screenshots/short-guides/accounting-settlement-receipt-excess-form-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Correct the amount and verify the saved allocation

Restore 1000 in **Amount in minor units** and select **Allocate settlement**. Read Posted evidence recorded, reload and inspect the payment history and PHP 5.00 open balance. This is the same corrected save demonstrated by the separate offered-receipt guide.

![The receipt allocation form contains the intended document, amount and posted-source relationship before saving.](../../assets/screenshots/short-guides/accounting-settlement-receipt-form-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The corrected PHP 10.00 allocation persists; the rejected PHP 11.00 attempt adds no allocation. Review the intended posted evidence rather than treating an amount below the document balance as automatically valid.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After reload, the fictional receipt allocation leaves the documented remaining balance.](../../assets/screenshots/short-guides/accounting-settlement-receipt-readback-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct an allocation above the available posted receipt: confirm the recorded outcome above before leaving the intended selected book, posted evidence and actual displayed grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
