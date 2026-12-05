# Discard unsent company issuer fields — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/27-company-document-headers.md)
>
> **Doc ID:** `MHD-DCK-745` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/brand-portals` · **Path:** action

[HTML presentation](formats/0745-company-administrator-discard-unsent-company-issuer-fields.html) · [PDF](formats/0745-company-administrator-discard-unsent-company-issuer-fields.pdf) · [PowerPoint](formats/0745-company-administrator-discard-unsent-company-issuer-fields.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Discard unsent company issuer fields

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) for the intended company. These fictional private issuer defaults have separate company and brand scopes; payer-document proposals, approval and issuance have separate workflows. This closes before submission. It does not demonstrate cancellation during an active save, known rejection, a conflicting revision, an uncertain outcome or retrying a retained command.

![Brand portal profiles contains separate company and brand private document-header editors.](../../assets/screenshots/short-guides/company-document-header-read-heading-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Enter a fictional issuer draft

Select **Edit company document header** and type a fictional draft into **Legal issuer name**. This local field change has not been saved. Leave optional banking and signatory fields blank.

![The fictional issuer name is an unsent local draft.](../../assets/screenshots/short-guides/company-document-header-draft-name-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Close the company document-header editor

Select **Close company document header** before **Save private header**. The editor closes without submitting a header change or creating a header revision.

![Close company document header discards the editor before any submission.](../../assets/screenshots/short-guides/company-document-header-draft-close-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Reopen and check the saved fields

Select **Edit company document header** again. **Legal issuer name** and **Issuer address** return to their original empty values. The unsent draft is discarded; no payer proposal, approval or invoice is created.

![Reopening restores the original empty issuer-name field.](../../assets/screenshots/short-guides/company-document-header-draft-retained-empty-name-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Reopening shows the original empty issuer fields rather than the unsent draft. No header-save request or header revision occurs. Scoped read-audit entries are still recorded.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The issuer address also remains empty after the unsent draft is discarded.](../../assets/screenshots/short-guides/company-document-header-draft-retained-empty-address-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Discard unsent company issuer fields: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting private company defaults and one fictional brand override.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Brand portal profiles contains separate company and brand private document-header editors.](../../assets/screenshots/short-guides/company-document-header-read-heading-2026-12-01.png)

*Synthetic Company administrator with fictional private company and brand issuer defaults, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/27-company-document-headers.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/27-company-document-headers.md) →
