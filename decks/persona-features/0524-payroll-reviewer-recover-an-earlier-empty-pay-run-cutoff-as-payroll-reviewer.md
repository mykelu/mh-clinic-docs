# Recover an earlier empty pay-run cutoff as Payroll reviewer — Payroll reviewer

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-524` · **Type:** Explanation · **Audience:** Payroll reviewer · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/payroll` · **Path:** review

[HTML presentation](formats/0524-payroll-reviewer-recover-an-earlier-empty-pay-run-cutoff-as-payroll-reviewer.html) · [PDF](formats/0524-payroll-reviewer-recover-an-earlier-empty-pay-run-cutoff-as-payroll-reviewer.pdf) · [PowerPoint](formats/0524-payroll-reviewer-recover-an-earlier-empty-pay-run-cutoff-as-payroll-reviewer.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recover an earlier empty pay-run cutoff as Payroll reviewer

Use this short guide as payroll reviewer.

This actor has both Finance approver and **Payroll** operator grants and no ownership. Use the intended fictional PHP book and explicit 30 November 2026 cutoff. Current settings, chart accounts, an open period and a separately published training policy are prerequisites. These steps use only the stated grants; names and amounts are fictional. The sample pay line uses salary 1000, allowance 250 and deduction 0: gross and net 1250 PHP minor units, or PHP 12.50. These manually entered amounts do not calculate real tax or contributions.

![The native selected-book access card identifies both Finance approver and Payroll operator grants; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-access-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Prepare the earlier payroll cutoff

In the intended **Payroll** book, set **Payroll as of** to 1 January 2001 and select **Apply cutoff**.

![The native payroll cutoff prepares 1 January 2001 before applying the scoped read.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-earlier-cutoff-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the scoped empty pay-run result

Read **No pay runs recorded.** The fictional employee remains listed, while no runs or year-to-date posted amounts fall within that earlier cutoff. This is a scoped read, not employee deletion.

![The native earlier-period pay-run list is empty; the separate employee record remains available.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-earlier-empty-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Restore the linked run’s date

Set **Payroll as of** to 30 November 2026 and select **Apply cutoff**. The same discarded and linked runs return; the linked row retains gross 1250, deductions 0 and net 1250 minor units.

![The native restored pay-run list returns the same linked run and original fictional minor-unit totals.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-restored-linked-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Cutoff navigation sends no payroll recording command and preserves both runs. An empty earlier pay-run list does not mean that the employee record disappeared or that payroll needs to be recreated.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native restored pay-run list returns the same linked run and original fictional minor-unit totals.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-restored-linked-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recover an earlier empty pay-run cutoff as **Payroll** reviewer: confirm the displayed boundary or status above within the selected fictional accounting book with both Finance approver and **Payroll** operator grants and no ownership.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies both Finance approver and Payroll operator grants; the synthetic member reference is hidden.](../../assets/screenshots/short-guides/accounting-payroll-core-reviewer-access-2026-11-30.png)

*Synthetic combined Finance approver and Payroll operator grants; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
