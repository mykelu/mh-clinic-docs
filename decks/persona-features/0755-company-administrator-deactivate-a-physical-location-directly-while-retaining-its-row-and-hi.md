# Deactivate a physical location directly while retaining its row and history — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/28-company-locations.md)
>
> **Doc ID:** `MHD-DCK-755` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/locations` · **Path:** action

[HTML presentation](formats/0755-company-administrator-deactivate-a-physical-location-directly-while-retaining-its-row-and-hi.html) · [PDF](formats/0755-company-administrator-deactivate-a-physical-location-directly-while-retaining-its-row-and-hi.pdf) · [PowerPoint](formats/0755-company-administrator-deactivate-a-physical-location-directly-while-retaining-its-row-and-hi.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Deactivate a physical location directly while retaining its row and history

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) for the intended company. Select the intended brand explicitly; your administrator grant remains company-wide. These examples configure location definitions, not appointments or physical rooms. The native page explains that deactivation removes future booking choices and preserves existing appointments. This example verifies the saved inactive definition and retained history; the fixture has no appointments, so populated-history preservation and actual booking-choice behavior are not exercised.

![Locations is the company administrator’s location-configuration entry point.](../../assets/screenshots/short-guides/company-locations-read-heading-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Open the saved active physical location

Find Demo revised room under the intended brand. Select **Edit** and read the **Saved location** summary. It shows the name, code and Coordinated Universal Time ([UTC](../../GLOSSARY.md)) timezone. Confirm the intended location before changing its active state.

![The physical location starts with Active for future setup selected.](../../assets/screenshots/short-guides/company-locations-deactivate-before-active-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Clear Active for future setup and save

Clear **Active for future setup**, then select **Save location** directly. Check **Location updated.** This changes the saved active flag; it does not delete the location.

![Clearing Active for future setup is an unsent local change until saved.](../../assets/screenshots/short-guides/company-locations-deactivate-draft-inactive-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Reload and inspect inactive state and history

Reload the page and find Demo revised room (Inactive). Reopen **Edit** to check its retained definition and cleared active checkbox. Close the editor and open **Recent history** to read the created and updated entries.

![Location updated follows native receipt matching for the inactive state.](../../assets/screenshots/short-guides/company-locations-deactivate-notice-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The same location remains as Inactive, with its code, name, [UTC](../../GLOSSARY.md) timezone and three configuration-history entries retained. The brand’s default Online location stays active and unchanged. No appointment is created or deleted.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Reopening retains the location code, UTC timezone and Inactive state.](../../assets/screenshots/short-guides/company-locations-deactivate-saved-summary-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Deactivate a physical location directly while retaining its row and history: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting one explicitly selected fictional brand’s location definitions.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Locations is the company administrator’s location-configuration entry point.](../../assets/screenshots/short-guides/company-locations-read-heading-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/28-company-locations.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/28-company-locations.md) →
