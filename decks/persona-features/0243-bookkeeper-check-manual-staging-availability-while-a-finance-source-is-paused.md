# Check manual-staging availability while a finance source is paused — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-243` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0243-bookkeeper-check-manual-staging-availability-while-a-finance-source-is-paused.html) · [PDF](formats/0243-bookkeeper-check-manual-staging-availability-while-a-finance-source-is-paused.pdf) · [PowerPoint](formats/0243-bookkeeper-check-manual-staging-availability-while-a-finance-source-is-paused.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Check manual-staging availability while a finance source is paused

Use this short guide as accounting bookkeeper.

Use the intended book and an authorized source mapping. These examples use a fictional QA-PAUSE / QA-CONTROL mapping at Book level and a previously staged SYNTHETIC-PAUSE-RECEIPT event. The capture account has the grants stated in each caption. No external delivery or receiver status lookup is demonstrated. Resuming requires the responsible owner to clear the issue first.

![The native book access card identifies the actual grants used to operate or review source intake.](../../assets/screenshots/short-guides/accounting-intake-controls-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Identify the paused source

**Open** **Finance intake** and locate the fictional QA-PAUSE / QA-CONTROL mapping with Intake **Paused**. Other open source mappings remain in this synthetic book.

![After reload, the same source is Paused with its saved audit reason.](../../assets/screenshots/short-guides/accounting-intake-controls-paused-readback-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Inspect the changed preparation controls

Inspect **Operator actions** and expand **Stage a finance event**. Its **Source** choices exclude the paused QA-PAUSE / QA-CONTROL mapping; another open source remains selectable. **Resume Crew intake** is available for the paused source. This example checks available choices, not a failed submission.

![Operator actions offers separate pause and resume forms when different mappings have different intake states.](../../assets/screenshots/short-guides/accounting-intake-controls-paused-actions-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Confirm the earlier receipt remains available

Locate SYNTHETIC-PAUSE-RECEIPT in the recent receipts. Its prior **Pending** state remains visible while the mapping is paused; the pause has not deleted, accepted or rejected the receipt.

![The earlier fictional source receipt remains Pending while its mapping is paused.](../../assets/screenshots/short-guides/accounting-intake-controls-paused-existing-receipt-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The current preparation workspace excludes the paused source from manual staging, and the existing fictional receipt is retained. A pause and a receipt-review decision are separate outcomes.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The earlier fictional source receipt remains Pending while its mapping is paused.](../../assets/screenshots/short-guides/accounting-intake-controls-paused-existing-receipt-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Check manual-staging availability while a finance source is paused: confirm the displayed boundary or status above within the selected book, captured grants and exact fictional source mapping.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native book access card identifies the actual grants used to operate or review source intake.](../../assets/screenshots/short-guides/accounting-intake-controls-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper and Payroll operator grants plus organization ownership for the fictional selected book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
