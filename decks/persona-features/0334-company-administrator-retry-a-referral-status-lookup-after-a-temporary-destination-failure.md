# Retry a referral status lookup after a temporary destination failure — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/01-company-and-branch-administrator.md)
>
> **Doc ID:** `MHD-DCK-334` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/integration-status` · **Path:** review

[HTML presentation](formats/0334-company-administrator-retry-a-referral-status-lookup-after-a-temporary-destination-failure.html) · [PDF](formats/0334-company-administrator-retry-a-referral-status-lookup-after-a-temporary-destination-failure.pdf) · [PowerPoint](formats/0334-company-administrator-retry-a-referral-status-lookup-after-a-temporary-destination-failure.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Retry a referral status lookup after a temporary destination failure

Use this short guide as company administrator.

This synthetic lookup account has administrator, coordinator and professional staff grants. It is not an isolated-role example. Fictional Clinic records and connected Accounting and customer relationship management ([CRM](../../GLOSSARY.md)) evidence are already configured in a disposable training scenario. Checking status reads current evidence; it does not deliver a source, create or post a journal, reconcile a bank statement, record a [CRM](../../GLOSSARY.md) follow-up or perform a real transfer. Exported images minimize the opaque referral reference; do not copy the placeholder.

![The native lookup exposes Brand as a separate scope choice.](../../assets/screenshots/short-guides/clinic-integration-status-brand-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Start with the intended source already entered

Use the intended brand and referral source reference. The example already has readable fictional connected evidence; the native scenario then simulates a temporary destination failure.

![The native referral lookup contains its source type, fictional reference and separate Check current status action.](../../assets/screenshots/short-guides/clinic-integration-status-source-referral-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the temporary verification failure

Select **Check current status**. Read The destination could not verify the current status. Try again. The earlier result is cleared while the entered source remains available; this is a failed read, not a changed financial or referral record.

![A simulated temporary destination failure clears the previous referral result and asks the user to try again.](../../assets/screenshots/short-guides/clinic-integration-status-referral-retry-error-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Retry the same source and inspect the recovered result

Keep the same source and select **Check current status** again after the simulated fault clears. The native check recovers **Received** with its verified [CRM](../../GLOSSARY.md) referral reference. Do not interpret that outcome as automatic repair of every unavailable connection.

![Retrying the same fictional referral source recovers its current native result. Its opaque training reference is minimized.](../../assets/screenshots/short-guides/clinic-integration-status-referral-retry-result-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The same fictional source is retained and its current result is readable after retry: **Received** with its verified [CRM](../../GLOSSARY.md) referral reference. No source delivery, financial correction or [CRM](../../GLOSSARY.md) outcome is performed by this lookup.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Retrying the same fictional referral source recovers its current native result. Its opaque training reference is minimized.](../../assets/screenshots/short-guides/clinic-integration-status-referral-retry-result-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Retry a referral status lookup after a temporary destination failure: confirm the displayed boundary or status above within the selected training company, brand, source type and exact fictional source reference.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native lookup exposes Brand as a separate scope choice.](../../assets/screenshots/short-guides/clinic-integration-status-brand-2026-11-30.png)

*Synthetic company administrator with coordinator and professional staff grants capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/01-company-and-branch-administrator.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/01-company-and-branch-administrator.md) →
