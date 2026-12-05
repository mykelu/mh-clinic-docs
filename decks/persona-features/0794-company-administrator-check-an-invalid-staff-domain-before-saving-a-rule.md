# Check an invalid staff domain before saving a rule — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/34-company-staff-domain-eligibility.md)
>
> **Doc ID:** `MHD-DCK-794` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/company-staff-domains` · **Path:** action

[HTML presentation](formats/0794-company-administrator-check-an-invalid-staff-domain-before-saving-a-rule.html) · [PDF](formats/0794-company-administrator-check-an-invalid-staff-domain-before-saving-a-rule.pdf) · [PowerPoint](formats/0794-company-administrator-check-an-invalid-staff-domain-before-saving-a-rule.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Check an invalid staff domain before saving a rule

Use this short guide as company administrator.

Use an existing **Company** administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and one company-wide grant. The domain example.test is fictional. Eligibility is separate from authentication-provider configuration, user creation and explicit staff or clinical grants. This checks one invalid-domain input, not every validation boundary, reserved-domain rule, access rejection, conflict or uncertain-save outcome.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Enter an invalid domain example

Start from the blank editor for the intended **Company**. Enter invalid under **Exact email domain**. This intentionally omits the dotted domain format and is not a valid eligibility rule.

![invalid intentionally lacks the dotted exact-domain format.](../../assets/screenshots/short-guides/company-staff-domains-invalid-domain-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Add a fictional change reason

Keep **Coordinator** selected and enter Demo invalid under **Change reason**. Adding a reason does not make an invalid domain acceptable.

![Demo invalid is entered before checking local domain validation.](../../assets/screenshots/short-guides/company-staff-domains-invalid-reason-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Select Save policy version and read validation

Select **Save policy version**. Read the native validation asking for an exact domain and a 5–500 character reason. The editor remains **New rule · version 0**, with no policy submission, stored rule, command receipt or history entry.

![Native validation asks for an exact domain and a 5–500 character reason before any policy submission.](../../assets/screenshots/short-guides/company-staff-domains-invalid-error-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The invalid value is rejected locally before a policy submission. The fictional domain remains unconfigured and the other existing rules stay unchanged.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Local validation leaves the editor at version 0 without a stored rule or history.](../../assets/screenshots/short-guides/company-staff-domains-invalid-unsaved-new-rule-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Check an invalid staff domain before saving a rule: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting fictional example.test eligibility for separate **Coordinator** and **Professional** grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/34-company-staff-domain-eligibility.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/34-company-staff-domain-eligibility.md) →
