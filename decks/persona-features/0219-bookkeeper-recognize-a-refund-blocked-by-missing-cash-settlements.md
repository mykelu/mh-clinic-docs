# Recognize a refund blocked by missing cash settlements — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-219` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/subledgers` · **Path:** review

[HTML presentation](formats/0219-bookkeeper-recognize-a-refund-blocked-by-missing-cash-settlements.html) · [PDF](formats/0219-bookkeeper-recognize-a-refund-blocked-by-missing-cash-settlements.pdf) · [PowerPoint](formats/0219-bookkeeper-recognize-a-refund-blocked-by-missing-cash-settlements.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recognize a refund blocked by missing cash settlements

Use this short guide as accounting bookkeeper.

Use fictional records and reviewed posted evidence. This sequence allocates a credit, receipt, supplier payment and refund to two existing documents. Posting a journal and allocating its evidence are separate actions. Current account grants are shown explicitly; these examples do not isolate a single role or establish external cash transfer, customer delivery or statutory issuance.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the current credit-only document history

Open QA-SALE-HANDOFF after the fictional PHP 2.00 credit. Its open balance is PHP 15.00, and no cash payment has yet been allocated to it. A credit is not a cash settlement available for refund.

![After rejection, the retained history still contains only the earlier PHP 2.00 credit.](../../assets/screenshots/short-guides/accounting-settlement-refund-no-cash-history-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Attempt the fictional refund against posted evidence

Choose **Refund a prior settlement**. The fictional attempt enters 100 in **Amount in minor units**, the already posted Synthetic customer refund for allocation journal and receivable line position 1. Its posted journal amount alone does not establish refundable cash on this document.

![The attempted PHP 1.00 refund uses posted refund evidence before any cash settlement has been allocated to this document.](../../assets/screenshots/short-guides/accounting-settlement-refund-no-cash-form-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Read the rejection and inspect the unchanged record

Select **Allocate settlement** and read **Check the posted control line, date and remaining document balance.** The interface uses a broad validation message; the checked example has no recorded cash settlement. Reload and inspect the same document: PHP 15.00 remains open and only the earlier credit is listed. A later valid receipt/refund sequence has its own guides.

![The native form gives the broad posted-control-line/date/remaining-balance validation message for this no-cash refund attempt.](../../assets/screenshots/short-guides/accounting-settlement-refund-no-cash-feedback-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The rejected PHP 1.00 refund attempt saves no new allocation. The posted refund journal remains a separate record; this guide does not reverse or amend it.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After the rejected refund and reload, the receivable remains open at PHP 15.00.](../../assets/screenshots/short-guides/accounting-settlement-refund-no-cash-readback-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recognize a refund blocked by missing cash settlements: confirm the displayed boundary or status above within the intended selected book, posted evidence and actual displayed grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The selected-book access card shows the actual grants for these fictional examples.](../../assets/screenshots/short-guides/accounting-settlement-operator-role-2026-11-29.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
