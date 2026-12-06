# Recheck your identity with an authenticator and return to Staff passkeys — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/15-branch-administrator-authentication.md)
>
> **Doc ID:** `MHD-DCK-683` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/mfa/verify` · **Path:** action

[HTML presentation](formats/0683-branch-administrator-recheck-your-identity-with-an-authenticator-and-return-to-staff-passkey.html) · [PDF](formats/0683-branch-administrator-recheck-your-identity-with-an-authenticator-and-return-to-staff-passkey.pdf) · [PowerPoint](formats/0683-branch-administrator-recheck-your-identity-with-an-authenticator-and-return-to-staff-passkey.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Recheck your identity with an authenticator and return to Staff passkeys

Use this short guide as branch administrator.

This fictional Branch administrator has one explicit branch grant and no clinical qualification. The web flow requires multi-factor authentication ([MFA](../../GLOSSARY.md)). Existing access and branch configuration stay unchanged.

![Staff passkeys identifies the starting page for the already signed-in branch administrator account.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-entry-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Open the offered identity recheck

On **Staff passkeys** for your already signed-in, authenticator-enrolled account, select **Verify [MFA](../../GLOSSARY.md) again**. Check that the separate **Verify your identity** page opens. This example has no passkeys; opening the recheck does not add one.

![Verify MFA again is the actual offered link to the separate identity recheck.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-entry-link-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Choose the authenticator method and enter your current code

In **Verification method**, select **Authenticator code**. Enter the current private code from your authenticator. The example shows an empty concealed input; your own private code, setup key, QR and backup-code values are not pictured. **Backup code** is a separate offered method that is not exercised here.

![The separate identity-check form offers Authenticator code and Verify and continue; the private code field is empty and concealed.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-identity-form-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Verify and check the return to Staff passkeys

Select **Verify and continue**. Check that **Staff passkeys** opens again with **No passkeys added yet.** Reload and check the same page remains available. The web flow accepts the current training authenticator code and retains a verified session; existing grants and the empty passkey list stay unchanged.

![Staff passkeys reopens after the accepted purpose-specific identity recheck.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-result-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The offered **Verify [MFA](../../GLOSSARY.md) again** link opens **Verify your identity** and an accepted authenticator code returns to **Staff passkeys**. Reload retains the destination and verified session with the same staff scope. No passkey is added, removed or used to sign in. Other identity-check purposes, expired-session states, backup-code use, invalid codes, recovery, external device/app screens and passkey registration remain separate tasks. This exact identity has only branch_administrator access to one branch. These authentication tasks do not demonstrate editing configuration, granting access or clinical work.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Staff passkeys reopens after the accepted purpose-specific identity recheck.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-result-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Recheck your identity with an authenticator and return to **Staff passkeys**: confirm the recorded outcome above before leaving your existing branch_administrator grant for one explicit branch; no company-wide administrator or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Staff passkeys identifies the starting page for the already signed-in branch administrator account.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-identity-entry-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/15-branch-administrator-authentication.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/15-branch-administrator-authentication.md) →
