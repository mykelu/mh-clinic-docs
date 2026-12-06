# Read an unrecorded sales invoice draft as isolated Finance approver — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-507` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/invoice-preview` · **Path:** review

[HTML presentation](formats/0507-finance-approver-read-an-unrecorded-sales-invoice-draft-as-isolated-finance-approver.html) · [PDF](formats/0507-finance-approver-read-an-unrecorded-sales-invoice-draft-as-isolated-finance-approver.pdf) · [PowerPoint](formats/0507-finance-approver-read-an-unrecorded-sales-invoice-draft-as-isolated-finance-approver.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read an unrecorded sales invoice draft as isolated Finance approver

Use this short guide as accounting finance approver.

This example uses Synthetic Subledger Reader Training with only Finance approver access and no ownership. PHP settings, current numbering, accounts receivable and accounts payable control accounts, an open period and a published fictional posting policy are prerequisites. A separate Bookkeeper has posted and registered one fictional PHP 17.00 receivable and one PHP 15.00 payable on 30 November 2026; both are due that day and have no settlements. The invoice-number example additionally requires that Bookkeeper to record the internal copy before the reader reloads. These reader steps do not perform those prerequisite writes.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the exact book role

Check Finance approver in **Your access to this book** for the intended book, then open **Receivables and payables**. The actor has only that grant and no ownership.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Open the intended receivable’s draft

Select **View invoice draft SYN-SALE-READER**. Check **Sales invoice draft**, the fictional seller and Synthetic customer, journal and due dates of 30 November 2026, and Original total PHP 17.00.

![The native invoice fields show the fictional customer, original PHP 17.00 total and no internal number before recording.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-draft-fields-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Distinguish review from recording or issuance

Read For review only. This document has not been issued. **Record internal invoice** is absent for this exact role. **Print draft** is visible but is not used in this sequence.

![The native purpose text keeps the unissued review draft separate from customer issuance.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-draft-purpose-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

This exact reader can inspect the existing unrecorded draft without creating a number, downloading a file, printing, posting a journal or issuing a customer invoice.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native purpose text keeps the unissued review draft separate from customer issuance.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-draft-purpose-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read an unrecorded sales invoice draft as isolated Finance approver: confirm the displayed boundary or status above within the selected fictional accounting book and isolated named reader role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-finance-approver-access-2026-11-30.png)

*Synthetic standalone Accounting Finance approver only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
