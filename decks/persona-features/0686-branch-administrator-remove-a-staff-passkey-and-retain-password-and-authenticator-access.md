# Remove a staff passkey and retain password and authenticator access — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/15-branch-administrator-authentication.md)
>
> **Doc ID:** `MHD-DCK-686` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/mfa/passkeys` · **Path:** action

[HTML presentation](formats/0686-branch-administrator-remove-a-staff-passkey-and-retain-password-and-authenticator-access.html) · [PDF](formats/0686-branch-administrator-remove-a-staff-passkey-and-retain-password-and-authenticator-access.pdf) · [PowerPoint](formats/0686-branch-administrator-remove-a-staff-passkey-and-retain-password-and-authenticator-access.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Remove a staff passkey and retain password and authenticator access

Use this short guide as branch administrator.

This fictional Branch administrator has one explicit branch grant and no clinical qualification. The web flow requires multi-factor authentication (MFA). Existing access and branch configuration stay unchanged. This task uses a virtual training passkey; real device and confirmation-dialog screens are not pictured.

![The exact named Synthetic training laptop entry and Remove control identify the intended credential; the native browser confirmation dialog is not pictured.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-list-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Check the exact training credential to remove

On **Staff passkeys**, find the exact **Synthetic training laptop** entry you intend to remove. The example is signed in with that virtual training passkey. Removing a credential is a separate task from signing out.

![The exact named Synthetic training laptop entry and Remove control identify the intended credential; the native browser confirmation dialog is not pictured.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-list-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Remove the credential and confirm the request

Select **Remove** for that entry. The native confirmation asks **Remove** this Crew passkey and end sessions created with it? Confirm only for the intended credential. The browser confirmation dialog was checked during the training run but is not pictured; the image shows the actual **Remove** control.

![The exact named Synthetic training laptop entry and Remove control identify the intended credential; the native browser confirmation dialog is not pictured.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-list-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Check sign-in and the empty passkey list

Check the return to **Staff sign-in**. Use your permitted password and current authenticator code to sign in again, open **Staff passkeys** and check **No passkeys added yet.** Reload and check the empty list remains. This example removes its only passkey and ends its passkey-created session while retaining authenticator enrollment.

![Staff passkeys opens following a separate successful password and authenticator sign-in after removal.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-result-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The native confirmed removal deletes the owned training credential and ends its passkey-created session. Password plus authenticator sign-in still works; **Staff passkeys** retains No passkeys added yet after reload. Existing staff grants and authenticator enrollment remain unchanged. Multiple-credential removal, cancellation, recovery, other devices, real confirmation-dialog images and external device screens are separate tasks. This exact identity has only branch_administrator access to one branch. These authentication tasks do not demonstrate editing configuration, granting access or clinical work.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Staff passkeys opens following a separate successful password and authenticator sign-in after removal.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-result-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — **Remove** a staff passkey and retain password and authenticator access: confirm the recorded outcome above before leaving your existing branch_administrator grant for one explicit branch; no company-wide administrator or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The exact named Synthetic training laptop entry and Remove control identify the intended credential; the native browser confirmation dialog is not pictured.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-remove-list-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/15-branch-administrator-authentication.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/15-branch-administrator-authentication.md) →
