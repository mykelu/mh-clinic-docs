# Review current receipt states for one event-date period — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-256` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0256-finance-approver-review-current-receipt-states-for-one-event-date-period.html) · [PDF](formats/0256-finance-approver-review-current-receipt-states-for-one-event-date-period.pdf) · [PowerPoint](formats/0256-finance-approver-review-current-receipt-states-for-one-event-date-period.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Review current receipt states for one event-date period

Use this short guide as accounting finance approver.

Use fictional records in the intended book. This example manually stages five events for QA-PERIOD / QA-RECON at Book level; it does not demonstrate external delivery or cash settlement. The period uses event dates with current receipt states, not a historical status snapshot. Comma-separated values ([CSV](../../GLOSSARY.md)) downloads require the grants shown in that guide. Native book dates use Coordinated Universal Time ([UTC](../../GLOSSARY.md)); revision and capture dates use Philippine Time.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Choose the intended book and event-date range

With the captured Finance approver grant, open **Finance intake** and expand **Reconcile Crew receipts by period**. Enter the fictional event date in both **Receipt period from** and **Receipt period through**, then run the comparison.

![The independent reviewer selects the same fictional event date as the start and end of the period.](../../assets/screenshots/short-guides/accounting-receipt-period-period-form-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the initial pending groups

Read **Current receipt status**. Initially the three fictional sale events are grouped as **Pending review**: 3 receipts and 600 minor units. Collection and refund events have their own rows; these are staged source records, not demonstrated cash movements.

![Before the separate reviews, all three sale events appear together as Pending review, 3 receipts and 600 minor units.](../../assets/screenshots/short-guides/accounting-receipt-period-before-review-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Rerun after separate authorized receipt reviews

After separate authorized reviews accept one sale and reject another, rerun the same dates. Sale rows now show **Pending review** 100, **Awaiting journal evidence** 200 and **Rejected** 300 minor units, each with one receipt. The event-date period is unchanged.

![The unchanged event-date period now shows distinct pending, awaiting-journal and rejected sale groups, with collection and refund still separate.](../../assets/screenshots/short-guides/accounting-receipt-period-current-state-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The same date period reflects current review states. Running this report does not accept, reject, post or link a receipt; it is not an as-of status snapshot.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The unchanged event-date period now shows distinct pending, awaiting-journal and rejected sale groups, with collection and refund still separate.](../../assets/screenshots/short-guides/accounting-receipt-period-current-state-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Review current receipt states for one event-date period: confirm the displayed boundary or status above within the selected fictional book, event-date range and captured grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
