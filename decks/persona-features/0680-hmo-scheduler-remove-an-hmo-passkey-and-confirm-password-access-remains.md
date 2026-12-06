# Remove an HMO passkey and confirm password access remains — HMO scheduler

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/01-getting-started-and-mfa.md)
>
> **Doc ID:** `MHD-DCK-680` · **Type:** Explanation · **Audience:** HMO scheduler · **Revised:** 6 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/mfa/passkeys` · **Path:** action

[HTML presentation](formats/0680-hmo-scheduler-remove-an-hmo-passkey-and-confirm-password-access-remains.html) · [PDF](formats/0680-hmo-scheduler-remove-an-hmo-passkey-and-confirm-password-access-remains.pdf) · [PowerPoint](formats/0680-hmo-scheduler-remove-an-hmo-passkey-and-confirm-password-access-remains.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Remove an HMO passkey and confirm password access remains

Use this short guide as [HMO](../../GLOSSARY.md) scheduler.

This fictional health maintenance organization ([HMO](../../GLOSSARY.md)) scheduler has one assigned contract and no staff role or clinical qualification. This account is not required to enroll an authenticator for multi-factor authentication ([MFA](../../GLOSSARY.md)). The native confirmation dialog is observed but not pictured. Device-side credential cleanup, recovery and other saved credentials are not demonstrated.

![Check the exact Synthetic training laptop entry and its Remove button before confirming removal.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-list-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 2: 1. Check the intended saved passkey

While signed in with the training passkey, open **Staff passkeys** and check the exact Synthetic training laptop entry. Select its **Remove** button.

![Check the exact Synthetic training laptop entry and its Remove button before confirming removal.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-list-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 3: 2. Confirm removal and the ended passkey session

Confirm the native removal prompt only after checking the intended passkey. This example observes and accepts that prompt but does not picture it. Removal ends sessions created with that passkey and returns this account to **Staff sign-in**.

![Confirmed native removal ends this passkey session and returns to Staff sign-in; the confirmation dialog is not pictured.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-signin-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 4: 3. Sign in with your password and check the empty list

Sign in privately with your existing password and open **Staff passkeys**. Check No passkeys added yet, reload, and check the empty list again. The password sign-in also retains the same assigned **[HMO](../../GLOSSARY.md) program**.

![The native No passkeys added yet status confirms the saved list is empty.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-empty-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 5: Check the result

The account’s passkey is deleted and the session created with it is revoked. Native password access remains, and the empty passkey list survives reload. The [HMO](../../GLOSSARY.md) contract and grant remain unchanged; this is passkey removal, not deletion of the account or its assignment.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The native No passkeys added yet status confirms the saved list is empty.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-empty-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 6: Continue from here

Summary — **Remove** an [HMO](../../GLOSSARY.md) passkey and confirm password access remains: confirm the recorded outcome above within your own existing [HMO](../../GLOSSARY.md) scheduler identity, its one assigned contract and its saved training passkey where stated.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Check the exact Synthetic training laptop entry and its Remove button before confirming removal.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-remove-list-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/01-getting-started-and-mfa.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/01-getting-started-and-mfa.md) →
