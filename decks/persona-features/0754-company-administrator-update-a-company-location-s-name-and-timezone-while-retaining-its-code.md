# Update a company location’s name and timezone while retaining its code — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/28-company-locations.md)
>
> **Doc ID:** `MHD-DCK-754` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/locations` · **Path:** action

[HTML presentation](formats/0754-company-administrator-update-a-company-location-s-name-and-timezone-while-retaining-its-code.html) · [PDF](formats/0754-company-administrator-update-a-company-location-s-name-and-timezone-while-retaining-its-code.pdf) · [PowerPoint](formats/0754-company-administrator-update-a-company-location-s-name-and-timezone-while-retaining-its-code.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Update a company location’s name and timezone while retaining its code

Use this short guide as company administrator.

Use an existing Company administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) for the intended company. Select the intended brand explicitly; your administrator grant remains company-wide. These examples configure location definitions, not appointments or physical rooms. Existing note, version and appointment tables are empty in the synthetic fixture, so this does not demonstrate preservation of populated historical appointments or verify scheduling across timezones.

![Locations is the company administrator’s location-configuration entry point.](../../assets/screenshots/short-guides/company-locations-read-heading-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Open the existing physical location

Find Demo clinic room under the intended brand and select **Edit**. Read the **Saved location** summary. **Brand** is disabled for an existing location in this editor.

![The existing saved summary identifies the intended physical location.](../../assets/screenshots/short-guides/company-locations-edit-before-summary-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Change its fictional name and timezone

Change **Location name** to Demo revised room and **Timezone** to Coordinated Universal Time ([UTC](../../GLOSSARY.md)). Leave **Location code** at demo-clinic-room and **Active for future setup** selected. The code is left unchanged in this example; this does not establish that it is immutable.

![The physical-location timezone changes from Asia/Manila to UTC.](../../assets/screenshots/short-guides/company-locations-edit-timezone-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Save and reopen the retained definition

Select **Save location** directly and check **Location updated.** Reload the page and reopen **Edit** for the same location. Its revised name and [UTC](../../GLOSSARY.md) timezone remain, together with the original code and active state.

![Location updated follows native receipt matching for the edit.](../../assets/screenshots/short-guides/company-locations-edit-notice-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The same physical location retains its revised fictional name and [UTC](../../GLOSSARY.md) timezone after reload and reopening. Its code remains unchanged in this workflow, and the separate Online definition remains Asia/Manila. This checks saved configuration, not how appointment times render.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Reopening the edited location retains UTC.](../../assets/screenshots/short-guides/company-locations-edit-reopened-timezone-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Update a company location’s name and timezone while retaining its code: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting one explicitly selected fictional brand’s location definitions.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Locations is the company administrator’s location-configuration entry point.](../../assets/screenshots/short-guides/company-locations-read-heading-2026-12-01.png)

*Synthetic Company administrator targeting one fictional brand’s location definitions, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/28-company-locations.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/28-company-locations.md) →
