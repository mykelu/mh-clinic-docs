# Identify an invalid booking horizon without saving — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/31-company-booking-policies.md)
>
> **Doc ID:** `MHD-DCK-768` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/booking-policies` · **Path:** action

[HTML presentation](formats/0768-company-administrator-identify-an-invalid-booking-horizon-without-saving.html) · [PDF](formats/0768-company-administrator-identify-an-invalid-booking-horizon-without-saving.pdf) · [PowerPoint](formats/0768-company-administrator-identify-an-invalid-booking-horizon-without-saving.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Identify an invalid booking horizon without saving

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)). Find the intended fictional brand among company policies. Your administrator grant remains company-wide. These examples read or save policy configuration; they do not book or cancel appointments, change service prices or transfer money. The native example checks zero days only. Other out-of-range values, decimals, currency errors, access rejection and server-side conflicts are separate cases. The correction itself is not pictured as a separate result.

![Booking policies is the Company administrator policy entry point.](../../assets/screenshots/short-guides/company-booking-policy-read-heading-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Read the current booking horizon

Find the intended brand and read **Maximum booking horizon (days)**. The fictional default is 30 days; the editor accepts whole days from 1 to 366.

![The unconfigured brand shows its initial 30-day maximum horizon.](../../assets/screenshots/short-guides/company-booking-policy-read-maximum-horizon-days-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Enter an invalid zero-day draft

For this deliberate validation example, enter 0 in **Maximum booking horizon (days)**. Keep the other saved defaults. This changes only the local draft.

![Zero days is a deliberately invalid unsaved horizon.](../../assets/screenshots/short-guides/company-booking-policy-invalid-horizon-value-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Review and inspect the retained error

Select **Review policy changes**. Read the field-error summary and linked maximum-horizon error. No review confirmation opens and the zero remains in the draft. Correct the invalid field before attempting another review.

![The linked field error requires whole days between 1 and 366 and retains the invalid draft.](../../assets/screenshots/short-guides/company-booking-policy-invalid-horizon-errors-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Validation retains the entered invalid value and blocks review without a policy submission or command. The empty-history illustration shows the unchanged saved baseline; the error itself is pictured in the walkthrough.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The unconfigured default policy has no recorded changes.](../../assets/screenshots/short-guides/company-booking-policy-read-history-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Identify an invalid booking horizon without saving: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting booking-policy configuration at one explicitly identified fictional brand.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Booking policies is the Company administrator policy entry point.](../../assets/screenshots/short-guides/company-booking-policy-read-heading-2026-12-01.png)

*Synthetic Company administrator reading and reviewing fictional brand booking policies, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/31-company-booking-policies.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/31-company-booking-policies.md) →
