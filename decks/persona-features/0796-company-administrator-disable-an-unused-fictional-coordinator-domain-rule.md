# Disable an unused fictional Coordinator domain rule — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/34-company-staff-domain-eligibility.md)
>
> **Doc ID:** `MHD-DCK-796` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/company-staff-domains` · **Path:** action

[HTML presentation](formats/0796-company-administrator-disable-an-unused-fictional-coordinator-domain-rule.html) · [PDF](formats/0796-company-administrator-disable-an-unused-fictional-coordinator-domain-rule.pdf) · [PowerPoint](formats/0796-company-administrator-disable-an-unused-fictional-coordinator-domain-rule.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Disable an unused fictional Coordinator domain rule

Use this short guide as company administrator.

Use an existing **Company** administrator account with verified multi-factor authentication ([MFA](../../GLOSSARY.md)) and one company-wide grant. The domain example.test is fictional. Eligibility is separate from authentication-provider configuration, user creation and explicit staff or clinical grants. Only a rule with zero active assignments is exercised here. Disabling a domain that still has active assignments requires a separate checked rejection and access-management workflow.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Load the intended saved Coordinator rule

Find example.test · coordinator under **Current company rules**. Confirm **Eligible for explicit grants** · v1 · 0 active assignments, then select its **Edit this rule** button. Check that the editor identifies example.test and **Coordinator**.

![The saved card identifies example.test · coordinator.](../../assets/screenshots/short-guides/company-staff-domains-allow-card-header-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Uncheck its allowance after checking usage

With this fictional rule still showing zero active assignments, uncheck **Allow this domain for the selected role**. This initially changes only the local draft.

![The allowance is unchecked in a local draft for the fictional zero-assignment Coordinator rule.](../../assets/screenshots/short-guides/company-staff-domains-deny-allowed-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Record the reason and save the next version

Enter Demo deny under **Change reason** and select **Save policy version**. Read the recorded notice, then reload the page and find the same **Coordinator** rule. It now reads **Not eligible** · v2 · 0 active assignments.

![The native verified-receipt notice says domain eligibility is recorded and no user, role or clinical access was granted.](../../assets/screenshots/short-guides/company-staff-domains-deny-notice-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The unused fictional **Coordinator** rule retains version 2 with both reasoned history entries. Its previous allowed value is retained in history. No staff assignment is revoked or created.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Full-page reload retains not eligible coordinator version 2 and zero active assignments.](../../assets/screenshots/short-guides/company-staff-domains-deny-reloaded-status-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Disable an unused fictional **Coordinator** domain rule: confirm the recorded outcome above before leaving your existing company-wide administrator grant, targeting fictional example.test eligibility for separate **Coordinator** and **Professional** grants.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Company staff domains is the entry point for company-wide staff eligibility rules.](../../assets/screenshots/short-guides/company-staff-domains-read-heading-2026-12-01.png)

*Synthetic Company administrator reviewing fictional domain and role eligibility, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/34-company-staff-domain-eligibility.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/34-company-staff-domain-eligibility.md) →
