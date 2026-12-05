# Replace matching target-day regular hours with a copied interval — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/23-branch-professional-configuration.md)
>
> **Doc ID:** `MHD-DCK-727` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/branch-administration/professionals` · **Path:** action

[HTML presentation](formats/0727-branch-administrator-replace-matching-target-day-regular-hours-with-a-copied-interval.html) · [PDF](formats/0727-branch-administrator-replace-matching-target-day-regular-hours-with-a-copied-interval.pdf) · [PowerPoint](formats/0727-branch-administrator-replace-matching-target-day-regular-hours-with-a-copied-interval.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Replace matching target-day regular hours with a copied interval

Use this short guide as branch administrator.

Use an existing Branch administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and the intended explicit branch grant. This fictional account has one assigned branch, no company-wide role and no clinical qualification. The fictional professional’s assignment, profile, qualification, global schedule and calendar identity are setup prerequisites. Replace is scoped to the chosen schedule kind, mode, location and target day. This example does not exercise a conflicting save, uncertain-result retry, actual booking or physical-location schedule.

![Professional rates and hours identifies the branch configuration workspace.](../../assets/screenshots/short-guides/branch-professional-configuration-read-heading-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Choose the source and the matching target to replace

Open the current configuration. In **Copy weekly hours** choose Regular hours, Teleconsult / online, **Online** and Monday. Select Tuesday only and choose Replace matching target-day hours. Tuesday currently has 11:00–12:00.

![Copy weekly hours selects Monday as source, Tuesday only as target, and Replace matching target-day hours.](../../assets/screenshots/short-guides/branch-professional-configuration-replace-choices-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Copy and review the replacement draft

Select **Copy hours to draft**. Check that Tuesday’s regular interval changes to Monday’s 09:00–10:00. Monday, Wednesday and the separate Monday by-appointment interval remain. Enter a reason and select **Review professional change**; copying is still local.

![The review shows the replacement regular interval and preserved by-appointment schedule.](../../assets/screenshots/short-guides/branch-professional-configuration-replace-review-content-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Confirm and check the replaced interval

Select **Confirm reviewed professional change**. Check the verified-save notice and reload. The regular summary now shows Monday, Tuesday and Wednesday 09:00–10:00. By-appointment hours still show Monday 14:00–15:00.

![The native notice verifies the saved replacement configuration and current revision.](../../assets/screenshots/short-guides/branch-professional-configuration-replace-notice-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

A separate confirmed command replaces only the matching regular target-day interval. The retained by-appointment interval, rates, global settings, existing records and other brands stay unchanged.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After reload Monday, Tuesday and Wednesday each retain regular hours 09:00–10:00.](../../assets/screenshots/short-guides/branch-professional-configuration-replace-retained-hours-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Replace matching target-day regular hours with a copied interval: confirm the recorded outcome above before leaving your existing branch_administrator grant for the one explicitly assigned fictional branch; no company-wide or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Professional rates and hours identifies the branch configuration workspace.](../../assets/screenshots/short-guides/branch-professional-configuration-read-heading-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/23-branch-professional-configuration.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/23-branch-professional-configuration.md) →
