# Read company staff-domain eligibility without changing a rule — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/34-company-staff-domain-eligibility.md)
>
> **Doc ID:** `MHD-DCK-792` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/company-staff-domains` · **Path:** review

[HTML presentation](formats/0792-company-administrator-read-company-staff-domain-eligibility-without-changing-a-rule.html) · [PDF](formats/0792-company-administrator-read-company-staff-domain-eligibility-without-changing-a-rule.pdf) · [PowerPoint](formats/0792-company-administrator-read-company-staff-domain-eligibility-without-changing-a-rule.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Read company staff-domain eligibility without changing a rule

Use this short guide as company administrator.

Use an existing **Company** administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and one company-wide grant. The domain example.test is fictional. Eligibility is separate from authentication-provider configuration, user creation and explicit staff or clinical grants. Domain eligibility controls which verified accounts may be selected for a separate explicit grant. It does not configure an authentication provider, create a user or assign a role.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Confirm the intended company

Open **Company staff domains** with your verified **Company** administrator account. Confirm the intended **Company**. This example account has one company-wide grant, so only its company appears.

![The Company selector identifies the one company in the fictional administrator’s grant.](../../assets/screenshots/short-guides/company-staff-domains-read-company-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the blank rule editor and selected role

Read **Exact email domain**, **Eligible role** and **Allow this domain for the selected role**. The blank editor initially selects **Coordinator** with the allowance checked and **New rule · version 0**. These are draft defaults, not a saved new rule. Other existing company rules remain in the catalog.

![The initial unsaved editor selects Coordinator.](../../assets/screenshots/short-guides/company-staff-domains-read-role-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Reload the current policy without submitting

With no unsent fields, select **Reload policy**. The current policy reloads and the editor remains a new version-0 draft. No **Save policy version** submission occurs. Reads create access-audit entries.

![Reload policy reads the current company rules without a save when no unsent fields exist.](../../assets/screenshots/short-guides/company-staff-domains-read-reload-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The intended company remains selected. No rule for the fictional example.test domain exists yet; the other existing rules are unchanged. Reading eligibility does not grant staff or clinical access.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The editor remains New rule · version 0 after the read-only policy reload.](../../assets/screenshots/short-guides/company-staff-domains-read-retained-new-rule-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Read company staff-domain eligibility without changing a rule: confirm the displayed boundary or status above within your existing company-wide administrator grant, targeting fictional example.test eligibility for separate **Coordinator** and **Professional** grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/34-company-staff-domain-eligibility.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/34-company-staff-domain-eligibility.md) →
