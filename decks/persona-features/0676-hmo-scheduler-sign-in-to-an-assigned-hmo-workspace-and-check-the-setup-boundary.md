# Sign in to an assigned HMO workspace and check the setup boundary — HMO scheduler

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/01-getting-started-and-mfa.md)
>
> **Doc ID:** `MHD-DCK-676` · **Type:** Explanation · **Audience:** HMO scheduler · **Revised:** 6 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/hmo` · **Path:** review

[HTML presentation](formats/0676-hmo-scheduler-sign-in-to-an-assigned-hmo-workspace-and-check-the-setup-boundary.html) · [PDF](formats/0676-hmo-scheduler-sign-in-to-an-assigned-hmo-workspace-and-check-the-setup-boundary.pdf) · [PowerPoint](formats/0676-hmo-scheduler-sign-in-to-an-assigned-hmo-workspace-and-check-the-setup-boundary.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Sign in to an assigned HMO workspace and check the setup boundary

Use this short guide as [HMO](../../GLOSSARY.md) scheduler.

This fictional health maintenance organization ([HMO](../../GLOSSARY.md)) scheduler has one assigned contract and no staff role or clinical qualification. This account is not required to enroll an authenticator for multi-factor authentication ([MFA](../../GLOSSARY.md)). The direct setup-address check is a boundary example. It does not instruct this [HMO](../../GLOSSARY.md)-only account to enroll an authenticator.

![HMO coordinator sign-in identifies the empty password-entry page; filled account details are omitted.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-signin-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 2: 1. Sign in with the existing HMO account

Open **[HMO](../../GLOSSARY.md) coordinator sign-in** with the intended [HMO](../../GLOSSARY.md) destination. Enter your own existing account details privately, then select **Sign in with email and password**. The pictures omit filled credentials. This example starts with an existing verified identity and assigned contract.

![HMO coordinator sign-in identifies the empty password-entry page; filled account details are omitted.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-signin-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 3: 2. Check the assigned HMO program

Check **Consultation requests** and the selected **[HMO](../../GLOSSARY.md) program**. The fictional payer and brand identify this account’s one assignment; the picker also has its placeholder. Reload and check the same workspace. No consultation request is created.

![HMO program shows the one fictional assigned payer and brand.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-program-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 4: 3. Check the authenticator setup boundary

In this checked example, opening /mfa/setup with the [HMO](../../GLOSSARY.md) return destination sends the authenticated account back to **Consultation requests** and its assigned program. No Set up staff [MFA](../../GLOSSARY.md) form is offered. This address check is not a setup link or authenticator enrollment workflow.

![Opening the setup address returns this exact HMO account to Consultation requests without a setup form.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-address-returned-workspace-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 5: Check the result

The native password sign-in reaches the assigned [HMO](../../GLOSSARY.md) workspace and survives reload. The setup address returns to that workspace without an authenticator setup form. This exact account has no authenticator enrollment or [MFA](../../GLOSSARY.md) verification receipt. Other account roles may have different requirements.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Opening the setup address returns this exact HMO account to Consultation requests without a setup form.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-address-returned-workspace-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 6: Continue from here

Summary — Sign in to an assigned [HMO](../../GLOSSARY.md) workspace and check the setup boundary: confirm the displayed boundary or status above within your own existing [HMO](../../GLOSSARY.md) scheduler identity, its one assigned contract and its saved training passkey where stated.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![HMO coordinator sign-in identifies the empty password-entry page; filled account details are omitted.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-setup-signin-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/01-getting-started-and-mfa.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/01-getting-started-and-mfa.md) →
