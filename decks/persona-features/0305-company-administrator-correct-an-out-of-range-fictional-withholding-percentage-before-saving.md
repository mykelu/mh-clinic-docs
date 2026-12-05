# Correct an out-of-range fictional withholding percentage before saving — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/01-company-and-branch-administrator.md)
>
> **Doc ID:** `MHD-DCK-305` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/hmo-payer-review` · **Path:** action

[HTML presentation](formats/0305-company-administrator-correct-an-out-of-range-fictional-withholding-percentage-before-saving.html) · [PDF](formats/0305-company-administrator-correct-an-out-of-range-fictional-withholding-percentage-before-saving.pdf) · [PowerPoint](formats/0305-company-administrator-correct-an-out-of-range-fictional-withholding-percentage-before-saving.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an out-of-range fictional withholding percentage before saving

Use this short guide as company administrator.

This health maintenance organization ([HMO](../../GLOSSARY.md)) example uses a preparer with combined administrator, coordinator and professional grants. Both accounts already have their training access configured. Amounts use Philippine pesos ([PHP](../../GLOSSARY.md)). Identities, rates, reasons, percentages and numbering are fictional. Service-rate terms and invoice-document terms have separate proposals and revisions. These guides do not establish real commercial approval, tax treatment, invoice issuance, payment or Accounting posting.

![The native invoice settings show the out-of-range 101 percent input before saving.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-invalid-withholding-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Inspect the invoice settings containing the invalid percentage

Open **Invoice and statement terms** for the intended **Payer contract**. The example supplies a fictional issuer and document reason but enters 101 in **Withholding (%)**. The displayed percentage is outside the form’s supported range.

![The native invoice settings show the out-of-range 101 percent input before saving.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-invalid-withholding-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the native validation without creating a draft

Select **Save document terms for review**. Read Check the issuer, numbering, payment terms, and reason. The native validation sends no save request; this message is not a saved draft or an independent-review receipt.

![The native document validation asks to check issuer, numbering, payment terms and reason without saving.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-validation-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Correct the fictional percentage and recheck the settings

Correct **Withholding (%)** to the fictional training value 10 and recheck the invoice prefix, digits, sequence and payment days. This is an input correction, not advice that a ten-percent rate applies to a real payer.

![The corrected fictional invoice proposal shows numbering, ten-percent withholding and seven-day payment settings.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-invoice-settings-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The out-of-range input is corrected without saving a document-terms proposal. The example does not determine legal withholding treatment or show independent review.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The corrected fictional invoice proposal shows numbering, ten-percent withholding and seven-day payment settings.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-invoice-settings-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct an out-of-range fictional withholding percentage before saving: confirm the recorded outcome above before leaving the selected fictional payer contract and exact proposed terms revision.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native invoice settings show the out-of-range 101 percent input before saving.](../../assets/screenshots/short-guides/clinic-hmo-terms-document-invalid-withholding-2026-11-30.png)

*Synthetic clinic preparer with administrator, coordinator and professional grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/01-company-and-branch-administrator.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/01-company-and-branch-administrator.md) →
