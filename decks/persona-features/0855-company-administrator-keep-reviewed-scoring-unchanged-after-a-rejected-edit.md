# Keep reviewed scoring unchanged after a rejected edit — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/41-company-administrator-assessment-rights.md)
>
> **Doc ID:** `MHD-DCK-855` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/assessments` · **Path:** action

[HTML presentation](formats/0855-company-administrator-keep-reviewed-scoring-unchanged-after-a-rejected-edit.html) · [PDF](formats/0855-company-administrator-keep-reviewed-scoring-unchanged-after-a-rejected-edit.pdf) · [PowerPoint](formats/0855-company-administrator-keep-reviewed-scoring-unchanged-after-a-rejected-edit.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Keep reviewed scoring unchanged after a rejected edit

Use this short guide as company administrator.

Use your existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)). The fictional account, its grant, brand and original scored v1 **Draft** are prepared for this example. The practice form is original and nonclinical; no real instrument rights or clinical readiness is established. [JSON](../../GLOSSARY.md) means JavaScript Object Notation. This checked generic rejection enforces the reviewed-version restriction; the same administrator session and grant remain valid. The native editor and save control remain visible, so their presence does not guarantee that a reviewed change can be saved. This does not demonstrate every authorization failure.

![Assessment versions identifies the administrator page for the original fictional rights-record example.](../../assets/screenshots/short-guides/company-assessment-rights-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Identify the version with a rights record

Find the original v1 **Draft** after its rights record. It still has an editable **Scoring rules ([JSON](../../GLOSSARY.md))** field, although reviewed scoring changes are protected.

![The intended original v1 Draft is identified before the reviewed-scoring validation exercise.](../../assets/screenshots/short-guides/company-assessment-rights-locked-before-version-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Try changing the draft scoring definition

For this validation exercise change only definitionVersion from "1" to "2" in the matching original scoring [JSON](../../GLOSSARY.md) and select **Save scoring definition**.

![The beginning of the attempted original scoring JSON changes definitionVersion to the string 2 for this validation exercise.](../../assets/screenshots/short-guides/company-assessment-rights-locked-edited-definition-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Read the rejection and reload the original rules

Read **You are not authorized for this assessment action.** Use your browser’s Reload and check that the original version and stored scoring definition 1 remain. Create a separate draft version for intentional reviewed-content changes.

![The native generic authorization error rejects the checked reviewed-version scoring change while the same administrator scope remains valid.](../../assets/screenshots/short-guides/company-assessment-rights-locked-error-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The scoring change is rejected. The original scoring, rights record and v1 **Draft** remain unchanged after reload.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The end of the retained original scoring JSON shows definitionVersion 1 and Original demo 1 after the attempted change is rejected.](../../assets/screenshots/short-guides/company-assessment-rights-locked-retained-rules-end-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Keep reviewed scoring unchanged after a rejected edit: confirm the recorded outcome above before leaving your existing verified Company administrator authority for the selected brand and exact original fictional assessment version.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Assessment versions identifies the administrator page for the original fictional rights-record example.](../../assets/screenshots/short-guides/company-assessment-rights-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing original fictional assessment rights and exact-version preservation, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/41-company-administrator-assessment-rights.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/41-company-administrator-assessment-rights.md) →
