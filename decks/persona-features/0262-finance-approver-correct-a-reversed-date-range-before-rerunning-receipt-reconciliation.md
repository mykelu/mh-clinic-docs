# Correct a reversed date range before rerunning receipt reconciliation — Accounting finance approver

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-262` · **Type:** Explanation · **Audience:** Accounting finance approver · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** action

[HTML presentation](formats/0262-finance-approver-correct-a-reversed-date-range-before-rerunning-receipt-reconciliation.html) · [PDF](formats/0262-finance-approver-correct-a-reversed-date-range-before-rerunning-receipt-reconciliation.pdf) · [PowerPoint](formats/0262-finance-approver-correct-a-reversed-date-range-before-rerunning-receipt-reconciliation.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct a reversed date range before rerunning receipt reconciliation

Use this short guide as accounting finance approver.

Use fictional records in the intended book. This example manually stages five events for QA-PERIOD / QA-RECON at Book level; it does not demonstrate external delivery or cash settlement. The period uses event dates with current receipt states, not a historical status snapshot. Comma-separated values ([CSV](../../GLOSSARY.md)) downloads require the grants shown in that guide. Native book dates use Coordinated Universal Time ([UTC](../../GLOSSARY.md)); revision and capture dates use Philippine Time.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Enter an end date earlier than the start date

In **Reconcile Crew receipts by period**, set **Receipt period from** to the fictional event date and **Receipt period through** to the preceding day. This example intentionally reverses the date range; no receipt values are changed.

![The intentionally reversed range has its end date before its start date.](../../assets/screenshots/short-guides/accounting-receipt-period-invalid-form-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the broad native validation message

Run the comparison. Read Check the submitted fields, current status, and review requirements. This is a broad message; the checked cause here is the reversed range, not a demonstrated change to access or receipt review state.

![The rejected reversed range produces the broad native submitted-fields, status and review-requirements message.](../../assets/screenshots/short-guides/accounting-receipt-period-invalid-message-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Correct the range and rerun the comparison

Set both fields to the intended fictional event date and run the comparison again. Read **Crew receipt reconciliation ready.** and inspect the current-state groups for that corrected scope.

![After correcting the dates and rerunning, the report returns the intended current-state groups.](../../assets/screenshots/short-guides/accounting-receipt-period-recovered-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The corrected range produces the intended comparison. The rejected attempt does not create, review or post receipts; a prior displayed report should not be treated as the failed range’s result.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After correcting the dates and rerunning, the report returns the intended current-state groups.](../../assets/screenshots/short-guides/accounting-receipt-period-recovered-report-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct a reversed date range before rerunning receipt reconciliation: confirm the recorded outcome above before leaving the selected fictional book, event-date range and captured grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-reviewer-role-2026-11-30.png)

*Synthetic account with Finance approver grant without ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
