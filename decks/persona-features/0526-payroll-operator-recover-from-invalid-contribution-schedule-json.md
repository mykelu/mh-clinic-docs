# Recover from invalid contribution schedule JSON — Payroll operator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-526` · **Type:** Explanation · **Audience:** Payroll operator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/payroll` · **Path:** action

[HTML presentation](formats/0526-payroll-operator-recover-from-invalid-contribution-schedule-json.html) · [PDF](formats/0526-payroll-operator-recover-from-invalid-contribution-schedule-json.pdf) · [PowerPoint](formats/0526-payroll-operator-recover-from-invalid-contribution-schedule-json.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recover from invalid contribution schedule JSON

Use this short guide as payroll operator.

This actor has only **Payroll** operator access and no ownership. Use the intended fictional PHP book and explicit 30 November 2026 cutoff. Names, schedules, receipt references and amounts are synthetic. This example sends no payment or agency submission. The recovery uses exactly the supplied synthetic schedule from the separate contribution-preview guide.

![The native access card identifies only Payroll operator with no ownership.](../../assets/screenshots/short-guides/accounting-payroll-remittance-operator-access-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Keep the fictional preview inputs and inspect the invalid JSON

Check only **Payroll** operator in **Your access to this book**, with no ownership. Open **Payroll** for the same fictional PHP book and 30 November 2026 cutoff. In **Preview contributions**, retain earnings 5000 and PHP, then enter {invalid in **Schedule JSON**.

![The native access card identifies only Payroll operator with no ownership.](../../assets/screenshots/short-guides/accounting-payroll-remittance-operator-access-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the validation feedback before a preview request

Select **Preview contributions**. Read Enter a valid schedule JSON object. This parsing failure sends no contribution-preview request.

![The native parsing feedback reads Enter a valid schedule JSON object; no preview request is sent.](../../assets/screenshots/short-guides/accounting-payroll-remittance-contribution-invalid-feedback-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Correct the JSON and verify the new preview

Replace the invalid JSON with the fictional rate schedule, floor 10000, cap 50000 and 250 basis points on each side. Select **Preview contributions** again and check 250 employee, 250 employer and 500 total minor units.

![The successful native recovery returns 250, 250 and 500 minor units without saved payroll changes.](../../assets/screenshots/short-guides/accounting-payroll-remittance-contribution-recovered-result-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Correcting the supplied JSON recovers the preview without changing saved payroll records. A previously displayed result does not make the failed input valid.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The successful native recovery returns 250, 250 and 500 minor units without saved payroll changes.](../../assets/screenshots/short-guides/accounting-payroll-remittance-contribution-recovered-result-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recover from invalid contribution schedule JSON: confirm the recorded outcome above before leaving the selected fictional accounting book with only **Payroll** operator access and no ownership.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native access card identifies only Payroll operator with no ownership.](../../assets/screenshots/short-guides/accounting-payroll-remittance-operator-access-2026-11-30.png)

*Synthetic standalone Accounting Payroll operator only; no ownership; original exact-grant sequence capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
