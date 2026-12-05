# Return a reviewed service to an unsaved draft and discard it — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/17-branch-services.md)
>
> **Doc ID:** `MHD-DCK-692` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/branch-administration/services` · **Path:** action

[HTML presentation](formats/0692-branch-administrator-return-a-reviewed-service-to-an-unsaved-draft-and-discard-it.html) · [PDF](formats/0692-branch-administrator-return-a-reviewed-service-to-an-unsaved-draft-and-discard-it.pdf) · [PowerPoint](formats/0692-branch-administrator-return-a-reviewed-service-to-an-unsaved-draft-and-discard-it.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Return a reviewed service to an unsaved draft and discard it

Use this short guide as branch administrator.

Use an existing Branch administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and the intended explicit branch grant. This fictional account has one assigned branch, no company-wide role and no clinical qualification. Returning to an unsaved draft and discarding it do not create a service. The observed discard dialog is not pictured.

![The fictional service name is entered as an unsent draft.](../../assets/screenshots/short-guides/branch-services-core-draft-name-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Enter a fictional service draft

Select **Add service** on the intended branch. Enter a fictional service name and code, a 45-minute duration, 5/10-minute before/after buffers, Philippine peso ([PHP](../../GLOSSARY.md)) 100.00 client charge and a **Change reason**. Keep **Full payment** and **Teleconsult**, select **Counselor** and leave cancellation overrides blank in this example.

![The fictional service name is entered as an unsent draft.](../../assets/screenshots/short-guides/branch-services-core-draft-name-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Review and choose Back to draft

Select **Review service change**. Check the target branch and intended values. Select **Back to draft** instead of **Confirm reviewed service change**. No save request is sent.

![Review service change identifies the review stage before any confirmed save.](../../assets/screenshots/short-guides/branch-services-core-draft-review-heading-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Check retained fields and discard if intended

Check that the entered name, client charge, reason and **Counselor** selection remain. If you intend to discard the unsent draft, select **Reload current services** and confirm its native discard prompt. The prompt is observed but not pictured. Check that the original empty catalog remains.

![The fictional service name remains after Back to draft.](../../assets/screenshots/short-guides/branch-services-core-draft-retained-name-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

**Back to draft** retains the unsent service fields. The later confirmed discard/reload removes that draft and keeps the original empty catalog. No service submission or recorded save command is created; the branch grant stays unchanged.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![After confirmed discard and reload, the original empty service catalog remains.](../../assets/screenshots/short-guides/branch-services-core-draft-discard-retained-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Return a reviewed service to an unsaved draft and discard it: confirm the recorded outcome above before leaving your existing branch_administrator grant for the one explicitly assigned fictional branch; no company-wide or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The fictional service name is entered as an unsent draft.](../../assets/screenshots/short-guides/branch-services-core-draft-name-2026-12-01.png)

*Synthetic Branch administrator with one fictional assigned branch, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/17-branch-services.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/17-branch-services.md) →
