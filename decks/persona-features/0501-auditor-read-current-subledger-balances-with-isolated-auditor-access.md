# Read current subledger balances with isolated Auditor access — Accounting auditor

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-501` · **Type:** Explanation · **Audience:** Accounting auditor · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/subledgers` · **Path:** review

[HTML presentation](formats/0501-auditor-read-current-subledger-balances-with-isolated-auditor-access.html) · [PDF](formats/0501-auditor-read-current-subledger-balances-with-isolated-auditor-access.pdf) · [PowerPoint](formats/0501-auditor-read-current-subledger-balances-with-isolated-auditor-access.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read current subledger balances with isolated Auditor access

Use this short guide as accounting auditor.

This example uses Synthetic Subledger Reader Training with only Auditor access and no ownership. PHP settings, current numbering, accounts receivable and accounts payable control accounts, an open period and a published fictional posting policy are prerequisites. A separate Bookkeeper has posted and registered one fictional PHP 17.00 receivable and one PHP 15.00 payable on 30 November 2026; both are due that day and have no settlements. The invoice-number example additionally requires that Bookkeeper to record the internal copy before the reader reloads. These reader steps do not perform those prerequisite writes.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-access-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the exact role and intended book

Check Auditor in **Your access to this book** for the intended book. This actor has only the Auditor grant, without ownership or another role. Open **Receivables and payables** for that same book.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-access-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Keep the explicit training cutoff

Set **As of** to 30 November 2026 and select **Refresh balances**. The document dates and due dates are the same day in this fictional example.

![The native cutoff form selects 30 November 2026 before the current balance read.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-current-cutoff-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Read matching balances and their supporting documents

Read **Receivables** PHP 17.00 and **Payables** PHP 15.00 with equal general-ledger control totals and zero differences. The message says **Subledger balances agree with the general ledger.** Aging places both amounts in Current, and the document rows identify the fictional customer and supplier.

![The native current totals show PHP 17.00 receivables and PHP 15.00 payables with equal control balances and zero differences.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-totals-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The registered documents and posted control lines agree for this selected cutoff. Their unchanged open balances and No settlements entries do not establish payment, bank reconciliation or customer issuance.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native current totals show PHP 17.00 receivables and PHP 15.00 payables with equal control balances and zero differences.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-totals-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read current subledger balances with isolated Auditor access: confirm the displayed boundary or status above within the selected fictional accounting book and isolated named reader role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single reader grant; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-subledger-readers-auditor-access-2026-11-30.png)

*Synthetic standalone Accounting Auditor only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
