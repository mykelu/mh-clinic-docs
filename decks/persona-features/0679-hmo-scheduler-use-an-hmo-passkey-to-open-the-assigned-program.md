# Use an HMO passkey to open the assigned program — HMO scheduler

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/01-getting-started-and-mfa.md)
>
> **Doc ID:** `MHD-DCK-679` · **Type:** Explanation · **Audience:** HMO scheduler · **Revised:** 6 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/sign-in` · **Path:** action

[HTML presentation](formats/0679-hmo-scheduler-use-an-hmo-passkey-to-open-the-assigned-program.html) · [PDF](formats/0679-hmo-scheduler-use-an-hmo-passkey-to-open-the-assigned-program.pdf) · [PowerPoint](formats/0679-hmo-scheduler-use-an-hmo-passkey-to-open-the-assigned-program.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Use an HMO passkey to open the assigned program

Use this short guide as [HMO](../../GLOSSARY.md) scheduler.

This fictional health maintenance organization ([HMO](../../GLOSSARY.md)) scheduler has one assigned contract and no staff role or clinical qualification. This account is not required to enroll an authenticator for multi-factor authentication ([MFA](../../GLOSSARY.md)). This example checks one saved virtual passkey and one assigned contract. Real-device selection, biometric screens and failed sign-in variants remain separate tasks.

![Sign in with a passkey is the native action; the virtual device prompt is not pictured.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-button-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 2: 1. Choose passkey sign-in

At **[HMO](../../GLOSSARY.md) coordinator sign-in** with the [HMO](../../GLOSSARY.md) return destination, select **Sign in with a passkey**. Complete your device or browser prompt. This example reuses the saved virtual training passkey; no device prompt is pictured.

![Sign in with a passkey is the native action; the virtual device prompt is not pictured.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-button-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 3: 2. Check the assigned HMO destination

Check **Consultation requests** and the selected **[HMO](../../GLOSSARY.md) program**. Confirm the fictional payer and brand match the same assigned contract used before passkey registration.

![The same one assigned HMO program is selected after passkey sign-in.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-program-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 4: 3. Reload and check the same workspace

Reload and check the same [HMO](../../GLOSSARY.md) workspace. A successful sign-in does not create a consultation request, change the contract assignment or add a clinical qualification.

![The assigned workspace remains after reload of the recorded passkey session.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-retained-workspace-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 5: Check the result

Native passkey sign-in creates a distinct recorded passkey session for this account and opens the same assigned **[HMO](../../GLOSSARY.md) program**. The workspace remains after reload. This exact account has no authenticator enrollment or [MFA](../../GLOSSARY.md) verification receipt.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The assigned workspace remains after reload of the recorded passkey session.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-retained-workspace-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 6: Continue from here

Summary — Use an [HMO](../../GLOSSARY.md) passkey to open the assigned program: confirm the recorded outcome above within your own existing [HMO](../../GLOSSARY.md) scheduler identity, its one assigned contract and its saved training passkey where stated.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Sign in with a passkey is the native action; the virtual device prompt is not pictured.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-signin-button-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/01-getting-started-and-mfa.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/01-getting-started-and-mfa.md) →
