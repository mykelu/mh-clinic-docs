# Correct an unsent low-contrast brand color and discard it — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/26-company-brand-themes.md)
>
> **Doc ID:** `MHD-DCK-739` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/brand-portals` · **Path:** action

[HTML presentation](formats/0739-company-administrator-correct-an-unsent-low-contrast-brand-color-and-discard-it.html) · [PDF](formats/0739-company-administrator-correct-an-unsent-low-contrast-brand-color-and-discard-it.pdf) · [PowerPoint](formats/0739-company-administrator-correct-an-unsent-low-contrast-brand-color-and-discard-it.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an unsent low-contrast brand color and discard it

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) for the intended company. The fictional account has one company-wide administrator grant and no clinical qualification. Company theme and individual brand themes are separate editor scopes. This checks one low-contrast light-primary draft and its normal close/reopen. It does not establish whole-page accessibility, server rejection, a saved invalid theme, conflicts or uncertain-result recovery.

![Brand portal profiles contains separate company and brand theme controls.](../../assets/screenshots/short-guides/company-brand-theme-read-heading-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Create an unsent low-contrast light primary color

In **Edit brand theme**, use **Light background** and **Primary**. Set **Chroma** to 0, **Hue** to 0 and **Lightness** to 100. The chosen values show 1.00:1 contrast, below the editor’s 4.5:1 minimum. The sample uses an **Accessible alternative preview**, while **Save theme** stays disabled; no save request is sent.

![The unsent light Primary values yield 1.00:1 contrast; the sample uses an accessible alternative preview.](../../assets/screenshots/short-guides/company-brand-theme-draft-invalid-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Use the native accessible-color suggestion

Select **Use accessible primary color**. The native suggestion changes this example to **Lightness** 40, **Chroma** 0 and **Hue** 0. Its contrast passes the editor’s check and **Save theme** is enabled, but the correction is still an unsent draft.

![The native correction produces a valid local light Primary color before any save.](../../assets/screenshots/short-guides/company-brand-theme-draft-corrected-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Close and reopen without saving

Select **Close brand theme** and reopen **Edit brand theme**. The original built-in values return because the suggested correction was not saved. No theme request or theme-history entry is created.

![Close brand theme discards the still-unsaved palette edits.](../../assets/screenshots/short-guides/company-brand-theme-draft-close-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

Reopening restores the initial default primary color rather than the unsent correction. The low-contrast state blocked Save; using the suggestion only corrected local fields. Read audits still occur, while theme-save history remains empty.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Reopening restores the original built-in default color rather than the discarded suggestion.](../../assets/screenshots/short-guides/company-brand-theme-draft-reopened-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct an unsent low-contrast brand color and discard it: confirm the recorded outcome above before leaving your existing company-wide administrator grant, with separate company-level and intended fictional-brand theme targets.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Brand portal profiles contains separate company and brand theme controls.](../../assets/screenshots/short-guides/company-brand-theme-read-heading-2026-12-01.png)

*Synthetic Company administrator with separate fictional company and brand theme targets, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/26-company-brand-themes.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/26-company-brand-themes.md) →
