# Read an audit-log-view event without treating its count as clients — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/39-company-administrator-read-audit.md)
>
> **Doc ID:** `MHD-DCK-841` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/audit` · **Path:** review

[HTML presentation](formats/0841-company-administrator-read-an-audit-log-view-event-without-treating-its-count-as-clients.html) · [PDF](formats/0841-company-administrator-read-an-audit-log-view-event-without-treating-its-count-as-clients.pdf) · [PowerPoint](formats/0841-company-administrator-read-an-audit-log-view-event-without-treating-its-count-as-clients.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read an audit-log-view event without treating its count as clients

Use this short guide as company administrator.

Use your existing **Company** administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)). The fictional account, its administrator grant and prior covered read activity are prepared for this example. The audit viewer adds read-audit metadata of its own. The pictured entry is an earlier checked viewer read, not a claim that every visible click produces exactly one record or that it is the newest request. Native navigation can prepare additional metadata reads. The new viewer audit is recorded after the page is assembled and appears on a later read; all database metadata is therefore not claimed unchanged.

![Staff read-access audit is the Company administrator viewer for covered read metadata.](../../assets/screenshots/short-guides/company-read-audit-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Note the newest-page shown count

On the newest page read **50 shown**. This is the number of metadata entries returned on that page in this prepared example.

![The newest page badge reads 50 shown before another viewer read.](../../assets/screenshots/short-guides/company-read-audit-self-before-count-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. View the company history again

Select **View audit history** again. The viewer records its own read after assembling a page, so a later view can include metadata from an earlier viewer read.

![View audit history requests another company-scoped page; the viewer records metadata for its own read.](../../assets/screenshots/short-guides/company-read-audit-self-view-button-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Identify the earlier audit-view entry

Find an earlier **audit log view** entry for Synthetic audit learner in the selected company. Its **Records / period** value is 50 for an earlier newest-page read. It is not a count of patients or completed care.

![A checked earlier viewer entry has Read type audit log view.](../../assets/screenshots/short-guides/company-read-audit-self-kind-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The checked **audit log view** entry records the 50 metadata rows returned by an earlier newest-page read. Audit viewing is itself audited, while the underlying staff, business and clinical snapshots remain unchanged.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The earlier newest-page audit-view entry records 50 returned metadata rows; this is not a client or care count.](../../assets/screenshots/short-guides/company-read-audit-self-count-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read an audit-log-view event without treating its count as clients: confirm the displayed boundary or status above within your existing verified **Company** administrator authority for the selected company and its covered synthetic read metadata.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Staff read-access audit is the Company administrator viewer for covered read metadata.](../../assets/screenshots/short-guides/company-read-audit-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing covered synthetic read metadata and audit pagination, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/39-company-administrator-read-audit.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/39-company-administrator-read-audit.md) →
