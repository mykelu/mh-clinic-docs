# Refresh a care-gap summary and check its observed time without an episode save — Case manager

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/37-case-manager-care-gap-summary.md)
>
> **Doc ID:** `MHD-DCK-825` · **Type:** Explanation · **Audience:** Case manager · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/case-manager/episodes/care-gap` · **Path:** review

[HTML presentation](formats/0825-case-manager-refresh-a-care-gap-summary-and-check-its-observed-time-without-an-episode-save.html) · [PDF](formats/0825-case-manager-refresh-a-care-gap-summary-and-check-its-observed-time-without-an-episode-save.pdf) · [PowerPoint](formats/0825-case-manager-refresh-a-care-gap-summary-and-check-its-observed-time-without-an-episode-save.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Refresh a care-gap summary and check its observed time without an episode save

Use this short guide as case manager.

Use an existing account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)), active verified brand Coordinator staff grants and separate case-management assignments. The six fictional brands and their client/episode cohorts are operator setup. The summary counts active operational episodes; **Withheld for privacy** is not zero. This flow uses the real clock. It does not simulate populated **Due now** or **Overdue** states, claim elapsed follow-up care or offer an episode-save receipt. A loading or error screen is not demonstrated.

![Care-gap summary is the native Case manager aggregate workspace.](../../assets/screenshots/short-guides/case-manager-care-gap-common-heading-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Confirm the scoped reported cohort

Open the **Care-gap summary** for Demo B reported caseload. Check its scope sentence, **As of** time in Manila time and **Tier 2** **Upcoming** count of 5.

![The native scope sentence identifies Demo B reported caseload for the active episode summary.](../../assets/screenshots/short-guides/case-manager-care-gap-reported-scope-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Refresh the summary read

Select **Refresh summary**. When the table returns, read its **As of** time and the scoped cells again. This action loads a report; it does not save an episode or change its tier or status.

![Refresh summary starts the native read-only reload for Demo B reported caseload.](../../assets/screenshots/short-guides/case-manager-care-gap-refresh-button-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Check the observed time and retained counts

Check that **Tier 2** **Upcoming** still reports 5. Reload the page and confirm the same scoped result. The pictures show minute precision, so a rapid refresh can look like the same minute even though the independently checked underlying observed time advances.

![The refreshed report shows its observed time in Manila time; a rapid refresh can display the same minute.](../../assets/screenshots/short-guides/case-manager-care-gap-refresh-clock-after-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Refresh and full-page reload retain the report’s scope and cell values while using fresh actual observed times. All underlying episode, assignment, policy, client, clinical and financial snapshots stay unchanged.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Full-page reload retains the scoped Tier 2 Upcoming count of 5.](../../assets/screenshots/short-guides/case-manager-care-gap-refresh-reloaded-tier-2-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Refresh a care-gap summary and check its observed time without an episode save: confirm the displayed boundary or status above within your existing verified brand Coordinator staff grants and separate case-management assignments in six preconfigured fictional brands.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Care-gap summary is the native Case manager aggregate workspace.](../../assets/screenshots/short-guides/case-manager-care-gap-common-heading-2026-12-01.png)

*Synthetic Case manager reviewing assigned synthetic cohort summaries and their related episode queues, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/37-case-manager-care-gap-summary.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/37-case-manager-care-gap-summary.md) →
