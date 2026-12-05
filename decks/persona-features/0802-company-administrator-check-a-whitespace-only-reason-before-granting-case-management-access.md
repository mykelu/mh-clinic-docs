# Check a whitespace-only reason before granting case-management access — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/35-company-case-management-assignments.md)
>
> **Doc ID:** `MHD-DCK-802` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/configuration/case-management` · **Path:** action

[HTML presentation](formats/0802-company-administrator-check-a-whitespace-only-reason-before-granting-case-management-access.html) · [PDF](formats/0802-company-administrator-check-a-whitespace-only-reason-before-granting-case-management-access.pdf) · [PowerPoint](formats/0802-company-administrator-check-a-whitespace-only-reason-before-granting-case-management-access.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Check a whitespace-only reason before granting case-management access

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)). Fictional brands and a verified active Coordinator staff grant are preconfigured operator setup. These tasks change separate operational case-management assignments, not the underlying staff role or clinical-note access. This checks the app’s inline trimmed-reason validation. Empty-field browser validation, other length boundaries, access rejection, conflicts and uncertain saves remain separate scenarios.

![Case management assignments is the Company administrator entry point for separate operational designations.](../../assets/screenshots/short-guides/company-case-assignments-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Confirm the intended unassigned member

Select the intended Demo case team brand and Synthetic case colleague. Confirm **Unassigned** before testing the fictional invalid reason.

![The selected staff member is Synthetic case colleague; private account identifiers and email are not shown.](../../assets/screenshots/short-guides/company-case-assignments-read-member-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Enter an intentionally whitespace-only reason

Enter five spaces under **Assignment reason**. The field appears blank; this intentionally whitespace-only example is not a meaningful change reason. It passes the field’s raw-length check but fails the app’s trimmed-reason validation.

![The blank-looking Assignment reason contains exactly five spaces in the intentional validation example.](../../assets/screenshots/short-guides/company-case-assignments-invalid-spaces-reason-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Select Grant and read the inline validation

Select **Grant case management access**. Read Enter an assignment reason between 5 and 500 characters. The member remains **Unassigned** and no assignment submission, recorded revision or grant is created.

![The native inline error requires an assignment reason between 5 and 500 characters after trimming.](../../assets/screenshots/short-guides/company-case-assignments-invalid-error-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The whitespace-only reason is rejected before an assignment submission. The colleague’s existing Coordinator staff access stays unchanged and no case-management assignment is recorded.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The colleague stays Unassigned after whitespace-only validation blocks the submission.](../../assets/screenshots/short-guides/company-case-assignments-invalid-retained-status-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Check a whitespace-only reason before granting case-management access: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting a preconfigured fictional brand and its eligible Coordinator staff member.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Case management assignments is the Company administrator entry point for separate operational designations.](../../assets/screenshots/short-guides/company-case-assignments-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional brand operational case-management assignments, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/35-company-case-management-assignments.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/35-company-case-management-assignments.md) →
