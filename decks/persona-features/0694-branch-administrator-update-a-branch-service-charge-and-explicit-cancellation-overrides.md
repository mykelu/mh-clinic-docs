# Update a branch service charge and explicit cancellation overrides — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/17-branch-services.md)
>
> **Doc ID:** `MHD-DCK-694` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/branch-administration/services` · **Path:** action

[HTML presentation](formats/0694-branch-administrator-update-a-branch-service-charge-and-explicit-cancellation-overrides.html) · [PDF](formats/0694-branch-administrator-update-a-branch-service-charge-and-explicit-cancellation-overrides.pdf) · [PowerPoint](formats/0694-branch-administrator-update-a-branch-service-charge-and-explicit-cancellation-overrides.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Update a branch service charge and explicit cancellation overrides

Use this short guide as branch administrator.

Use an existing Branch administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and the intended explicit branch grant. This fictional account has one assigned branch, no company-wide role and no clinical qualification. This example changes a service definition only. It does not reprice or cancel an appointment, verify a new booking or exercise a revision conflict/rejected/unknown save.

![The fictional Client charge draft changes to PHP 125.00.](../../assets/screenshots/short-guides/branch-services-core-edit-price-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Edit the current service values

Select Edit for the intended service after reloading current services. This fictional example changes **Client charge** from [PHP](../../GLOSSARY.md) 100.00 to [PHP](../../GLOSSARY.md) 125.00 and Duration from 45 to 50 minutes. Enter Online cancellation notice override 0, In-clinic cancellation notice override 6 and a new **Change reason**. A zero override is explicit; a blank field inherits the brand rule.

![The fictional Client charge draft changes to PHP 125.00.](../../assets/screenshots/short-guides/branch-services-core-edit-price-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Review the exact changes and confirm

Select **Review service change**. Check the intended branch and before/after values, including Inherit brand rule changing to 0 hours and 6 hours. Select **Confirm reviewed service change** for those intended changes.

![The native review shows charge, duration and inherited-to-explicit cancellation-override changes.](../../assets/screenshots/short-guides/branch-services-core-edit-review-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Reload and reopen to check the retained values

Check the verified receipt notice. Reload the page, check the [PHP](../../GLOSSARY.md) 125.00 and 50-minute summary, then reopen Edit. Check retained charge and both overrides, including the explicit zero. **Change reason** is empty for a new edit.

![After page reload, the service summary retains PHP 125.00 charge and 50-minute duration.](../../assets/screenshots/short-guides/branch-services-core-edit-retained-summary-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The native receipt matches the existing service and a newer catalog revision. Reload and reopening retain [PHP](../../GLOSSARY.md) 125.00, 50 minutes, explicit 0-hour online and 6-hour in-clinic overrides. Other service selections remain; existing appointments, professional rates, other branches and the grant stay unchanged. No cancellation outcome is demonstrated.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Reopening the editor retains the explicit zero-hour online cancellation override.](../../assets/screenshots/short-guides/branch-services-core-edit-reopened-zero-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Update a branch service charge and explicit cancellation overrides: confirm the recorded outcome above before leaving your existing branch_administrator grant for the one explicitly assigned fictional branch; no company-wide or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The fictional Client charge draft changes to PHP 125.00.](../../assets/screenshots/short-guides/branch-services-core-edit-price-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/17-branch-services.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/17-branch-services.md) →
