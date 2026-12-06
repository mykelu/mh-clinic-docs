# Verify an HMO passkey-management session by signing in again — HMO scheduler

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/01-getting-started-and-mfa.md)
>
> **Doc ID:** `MHD-DCK-677` · **Type:** Explanation · **Audience:** HMO scheduler · **Revised:** 6 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/mfa/passkeys` · **Path:** action

[HTML presentation](formats/0677-hmo-scheduler-verify-an-hmo-passkey-management-session-by-signing-in-again.html) · [PDF](formats/0677-hmo-scheduler-verify-an-hmo-passkey-management-session-by-signing-in-again.pdf) · [PowerPoint](formats/0677-hmo-scheduler-verify-an-hmo-passkey-management-session-by-signing-in-again.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Verify an HMO passkey-management session by signing in again

Use this short guide as [HMO](../../GLOSSARY.md) scheduler.

This fictional health maintenance organization ([HMO](../../GLOSSARY.md)) scheduler has one assigned contract and no staff role or clinical qualification. This account is not required to enroll an authenticator for multi-factor authentication ([MFA](../../GLOSSARY.md)). Use the actual button offered to this account. Other staff accounts can offer a different identity-check flow.

![Staff passkeys identifies the starting management page.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-entry-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 2: 1. Choose the offered sign-out check

Open **Staff passkeys** and select its offered **Sign out and verify again** button. This account is shown that button rather than Verify [MFA](../../GLOSSARY.md) again. The checked action ends its current session.

![Sign out and verify again is the actual fresh-session check offered to this HMO account.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-entry-action-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 3: 2. Sign in again with your own password

At **Staff sign-in**, enter your own email and password privately and select **Sign in with email and password**. Use the offered return destination. The pictures show only the empty sign-in page and action, never the filled password.

![The native password action signs in again privately using the offered return destination.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-password-button-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 4: 3. Check the returned Staff passkeys page

Check that **Staff passkeys** opens again and shows No passkeys added yet in this starting example. Reload and check the same page. This is a fresh password session, not an authenticator-code check or a passkey-registration action.

![Native password sign-in returns to Staff passkeys with a new session.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-result-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 5: Check the result

The actual offered sign-out action ends the old session. Native password sign-in creates a different session and returns to **Staff passkeys**; the empty list remains after reload. No authenticator form or [MFA](../../GLOSSARY.md) verification receipt is created.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Native password sign-in returns to Staff passkeys with a new session.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-result-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Slide 6: Continue from here

Summary — Verify an [HMO](../../GLOSSARY.md) passkey-management session by signing in again: confirm the recorded outcome above within your own existing [HMO](../../GLOSSARY.md) scheduler identity, its one assigned contract and its saved training passkey where stated.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Staff passkeys identifies the starting management page.](../../assets/screenshots/short-guides/hmo-auth-lifecycle-identity-entry-heading-2026-12-01.png)

*Synthetic HMO-only scheduler with one fictional assigned contract, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden.*

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/01-getting-started-and-mfa.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/01-getting-started-and-mfa.md) →
