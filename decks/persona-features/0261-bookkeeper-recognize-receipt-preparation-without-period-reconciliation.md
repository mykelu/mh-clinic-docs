# Recognize receipt preparation without period reconciliation — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-261` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/finance-intake` · **Path:** review

[HTML presentation](formats/0261-bookkeeper-recognize-receipt-preparation-without-period-reconciliation.html) · [PDF](formats/0261-bookkeeper-recognize-receipt-preparation-without-period-reconciliation.pdf) · [PowerPoint](formats/0261-bookkeeper-recognize-receipt-preparation-without-period-reconciliation.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recognize receipt preparation without period reconciliation

Use this short guide as accounting bookkeeper.

Use fictional records in the intended book. This example manually stages five events for QA-PERIOD / QA-RECON at Book level; it does not demonstrate external delivery or cash settlement. The period uses event dates with current receipt states, not a historical status snapshot. Comma-separated values ([CSV](../../GLOSSARY.md)) downloads require the grants shown in that guide. Native book dates use Coordinated Universal Time ([UTC](../../GLOSSARY.md)); revision and capture dates use Philippine Time.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the preparation account’s grants

Inspect the intended book’s access card. This case has organization ownership plus a Bookkeeper grant, without Finance approver access; it does not isolate Bookkeeper permissions from ownership.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Inspect the available Finance Intake controls

Open **Finance intake** and inspect **Operator actions**. Source mapping and manual staging are offered in this preparation case, while **Reconcile Crew receipts by period** is absent.

![The preparation account’s actions offer mapping and staging but omit period reconciliation.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-actions-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Keep the retained receipt distinct from period-review access

The fictional SYNTHETIC-RECON-PENDING receipt remains Pending and readable. Use an independently authorized review account for the period comparison; a visible receipt or ownership does not establish this captured review capability.

![The earlier manually staged fictional sale remains Pending and readable to the preparer.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-pending-receipt-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The preparation workspace retains its receipt without offering period reconciliation. This is an unavailable-control example, not a failed submission or evidence that no receipt exists.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The earlier manually staged fictional sale remains Pending and readable to the preparer.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-pending-receipt-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recognize receipt preparation without period reconciliation: confirm the displayed boundary or status above within the selected fictional book, event-date range and captured grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The access card identifies the actual preparation, review or combined review/export grants used for this case.](../../assets/screenshots/short-guides/accounting-receipt-period-operator-role-2026-11-30.png)

*Synthetic account with Bookkeeper grant plus organization ownership for the fictional import book capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
