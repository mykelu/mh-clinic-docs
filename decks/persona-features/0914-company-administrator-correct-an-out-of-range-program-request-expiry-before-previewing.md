# Correct an out-of-range program request expiry before previewing — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/49-company-administrator-brand-programs.md)
>
> **Doc ID:** `MHD-DCK-914` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/brand-programs` · **Path:** action

[HTML presentation](formats/0914-company-administrator-correct-an-out-of-range-program-request-expiry-before-previewing.html) · [PDF](formats/0914-company-administrator-correct-an-out-of-range-program-request-expiry-before-previewing.pdf) · [PowerPoint](formats/0914-company-administrator-correct-an-out-of-range-program-request-expiry-before-previewing.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an out-of-range program request expiry before previewing

Use this short guide as company administrator.

Use your existing Company administrator account and complete its required sign-in checks. The fictional company display name, brand and one company-wide administrator grant are operator fixtures. No program revision is prepared for this brand. The exercise checks two later native publications, not real client or payer booking admission, pricing, staff grants or clinical approvals. Only 0 and 169 are exercised as unsupported values here. No server rejection, fractional-hour attempt, automatic clamping or existing-request expiry change is demonstrated.

![Business rules and workflow templates identifies the native administrator workspace for the fictional program exercise.](../../assets/screenshots/short-guides/company-brand-programs-read-heading-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the below-range expiry

With a valid fictional reason entered, set **Request expiry (hours)** to 0. Check **Preview changes** is disabled.

![Expiry 0 is entered for the below-range validation exercise, without publication.](../../assets/screenshots/short-guides/company-brand-programs-expiry-zero-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Check the above-range expiry

For the second validation exercise set the expiry to 169. **Preview changes** stays disabled; the editor supports whole hours from 1 through 168.

![Expiry 169 is entered for the above-range validation exercise.](../../assets/screenshots/short-guides/company-brand-programs-expiry-over-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Restore a supported whole-hour expiry

Replace the unsupported value with 48 and leave the corrected draft unsent.

![Request expiry is corrected to the supported whole-hour value 48.](../../assets/screenshots/short-guides/company-brand-programs-expiry-corrected-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

**Preview changes** becomes available again without creating a program version or sending a publication request.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Preview changes becomes available after the unsupported expiry is corrected.](../../assets/screenshots/short-guides/company-brand-programs-expiry-enabled-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct an out-of-range program request expiry before previewing: confirm the recorded outcome above before leaving your current company-wide administrator workspace and the intended fictional brand program.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Business rules and workflow templates identifies the native administrator workspace for the fictional program exercise.](../../assets/screenshots/short-guides/company-brand-programs-read-heading-2026-12-01.png)

*Synthetic Company administrator exercising synthetic brand-program draft review and publication, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/49-company-administrator-brand-programs.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/49-company-administrator-brand-programs.md) →
