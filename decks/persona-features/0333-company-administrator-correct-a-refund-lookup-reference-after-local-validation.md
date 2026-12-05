# Correct a refund lookup reference after local validation — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/01-company-and-branch-administrator.md)
>
> **Doc ID:** `MHD-DCK-333` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/integration-status` · **Path:** review

[HTML presentation](formats/0333-company-administrator-correct-a-refund-lookup-reference-after-local-validation.html) · [PDF](formats/0333-company-administrator-correct-a-refund-lookup-reference-after-local-validation.pdf) · [PowerPoint](formats/0333-company-administrator-correct-a-refund-lookup-reference-after-local-validation.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct a refund lookup reference after local validation

Use this short guide as company administrator.

This synthetic lookup account has administrator, coordinator and professional staff grants. It is not an isolated-role example. Fictional Clinic records and connected Accounting and customer relationship management ([CRM](../../GLOSSARY.md)) evidence are already configured in a disposable training scenario. Checking status reads current evidence; it does not deliver a source, create or post a journal, reconcile a bank statement, record a [CRM](../../GLOSSARY.md) follow-up or perform a real transfer.

![The native lookup exposes Brand as a separate scope choice.](../../assets/screenshots/short-guides/clinic-integration-status-brand-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Choose the refund source type and inspect the entered prefix

Select Refund reconciliation event for the intended brand. The example first contains a collection reference beginning with manual-payment:, which does not identify this refund source.

![The refund lookup initially contains an incompatible fictional collection-reference prefix.](../../assets/screenshots/short-guides/clinic-integration-status-refund-invalid-input-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the validation message before changing the source

Select **Check current status** and read the instruction to enter a numeric ID or a reference beginning with manual-refund:. This local input check does not submit a status request or change financial evidence.

![The native refund validation requests a numeric ID or manual-refund: reference.](../../assets/screenshots/short-guides/clinic-integration-status-refund-invalid-error-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Enter the correct refund reference and check again

Replace the value with the intended fictional manual-refund: reference and select **Check current status**. This sequence reads **Reconciled** for its separately configured evidence; correcting a prefix alone does not guarantee that status.

![The corrected native refund input uses the intended fictional manual-refund: reference.](../../assets/screenshots/short-guides/clinic-integration-status-refund-corrected-input-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The corrected fictional refund reference returns its current **Reconciled** result. Validation and correction do not execute a refund, configure a mapping or reconcile a bank statement.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The exact fictional Refund reconciliation event native result reads Reconciled with its explanatory text.](../../assets/screenshots/short-guides/clinic-integration-status-refund-reconciled-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct a refund lookup reference after local validation: confirm the displayed boundary or status above within the selected training company, brand, source type and exact fictional source reference.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native lookup exposes Brand as a separate scope choice.](../../assets/screenshots/short-guides/clinic-integration-status-brand-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/01-company-and-branch-administrator.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/01-company-and-branch-administrator.md) →
