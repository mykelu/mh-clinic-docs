# Allow a separate Professional rule for the same fictional domain — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/34-company-staff-domain-eligibility.md)
>
> **Doc ID:** `MHD-DCK-797` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/company-staff-domains` · **Path:** action

[HTML presentation](formats/0797-company-administrator-allow-a-separate-professional-rule-for-the-same-fictional-domain.html) · [PDF](formats/0797-company-administrator-allow-a-separate-professional-rule-for-the-same-fictional-domain.pdf) · [PowerPoint](formats/0797-company-administrator-allow-a-separate-professional-rule-for-the-same-fictional-domain.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Allow a separate Professional rule for the same fictional domain

Use this short guide as company administrator.

Use an existing **Company** administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and one company-wide grant. The domain example.test is fictional. Eligibility is separate from authentication-provider configuration, user creation and explicit staff or clinical grants. **Professional** eligibility does not create a staff grant, qualification, prescription authority or clinical access. Actual user selection and explicit grants are separate workflows.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Enter the same fictional domain in a new draft

After the page reload, enter example.test under **Exact email domain** for the intended **Company**. The existing **Coordinator** rule is **Not eligible** at version 2; it is not the **Professional** rule.

![The same fictional example.test domain is entered for a separate Professional rule.](../../assets/screenshots/short-guides/company-staff-domains-professional-domain-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Choose Professional and review its allowance

Choose **Professional** under **Eligible role**. The selected role has **New rule · version 0**. Keep **Allow this domain for the selected role** checked and enter Demo professional under **Change reason**.

![Professional is selected independently from the existing Coordinator rule.](../../assets/screenshots/short-guides/company-staff-domains-professional-role-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Save the separate role rule and compare retained states

Select **Save policy version** and read the recorded notice. Reload and find example.test · professional. Check **Eligible for explicit grants** · v1 · 0 active assignments and its single history entry. The **Coordinator** rule remains **Not eligible** at version 2.

![The native verified-receipt notice says domain eligibility is recorded and no user, role or clinical access was granted.](../../assets/screenshots/short-guides/company-staff-domains-professional-notice-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The company retains two separate role-specific rules for example.test: **Professional** allowed at version 1 and **Coordinator** not eligible at version 2. Saving one role does not overwrite the other.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Full-page reload retains eligible professional version 1 and zero active assignments.](../../assets/screenshots/short-guides/company-staff-domains-professional-reloaded-status-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Allow a separate **Professional** rule for the same fictional domain: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting fictional example.test eligibility for separate **Coordinator** and **Professional** grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/34-company-staff-domain-eligibility.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/34-company-staff-domain-eligibility.md) →
