# Read collection and refund totals as separate receipt events — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-257` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0257-finance-approver-read-collection-and-refund-totals-as-separate-receipt-events.html) · [PDF](formats/0257-finance-approver-read-collection-and-refund-totals-as-separate-receipt-events.pdf) · [PowerPoint](formats/0257-finance-approver-read-collection-and-refund-totals-as-separate-receipt-events.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read collection and refund totals as separate receipt events

Use this short guide as accounting finance approver.

Use fictional records in the intended book. This example manually stages five events for QA-PERIOD / QA-RECON at Book level; it does not demonstrate external delivery or cash settlement. The period uses event dates with current receipt states, not a historical status snapshot. Comma-separated values ([CSV](../../GLOSSARY.md)) downloads require the grants shown in that guide. Native book dates use Coordinated Universal Time ([UTC](../../GLOSSARY.md)); revision and capture dates use Philippine Time.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Run the current-state period comparison

Reconcile the fictional event date in the intended book. Check the source company, brand, destination, event, currency and Current status for each group rather than treating every amount as cash already received.

![The independent reviewer selects the same fictional event date as the start and end of the period.](../../assets/screenshots/short-guides/accounting-receipt-period-period-form-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the collection group in minor units

Read the collection row: QA-PERIOD / QA-RECON, Book level, PHP, **Pending review**, 1 receipt and amount 400 minor units. This is the staged collection event’s amount, not a posted-cash confirmation.

![The Pending review PHP collection group has 1 receipt and 400 minor units.](../../assets/screenshots/short-guides/accounting-receipt-period-collection-row-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Read the refund group without netting the rows

Read the separate refund row with the same source, PHP and **Pending review**: 1 receipt and amount 150 minor units. Keep the two groups distinct; subtracting them into 250 does not demonstrate a cash balance or completed settlement.

![The separate Pending review PHP refund group has 1 receipt and 150 minor units.](../../assets/screenshots/short-guides/accounting-receipt-period-refund-row-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Collections and refunds remain separate event totals in the report. Currency, review state and event kind are part of each group; this example contains only PHP source events.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The separate Pending review PHP refund group has 1 receipt and 150 minor units.](../../assets/screenshots/short-guides/accounting-receipt-period-refund-row-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read collection and refund totals as separate receipt events: confirm the displayed boundary or status above within the selected fictional book, event-date range and captured grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
