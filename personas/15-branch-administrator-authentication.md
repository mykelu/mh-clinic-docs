# Persona Guide 15: Branch Administrator Authentication

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Authentication Manual](../manuals/01-getting-started-and-mfa.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-15` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Check your existing branch assignment

These examples use a distinct **Branch administrator** account with one existing `branch_administrator` grant for an explicit branch. They add no company-wide administrator role or clinical qualification. The signed-in destination is **Branch administration** at `/branch-administration`, where the heading for the assigned branch is checked after sign-in and reload.

The web flow requires [multi-factor authentication (MFA)](../GLOSSARY.md) for this account. Authentication does not create its branch grant, edit configuration, delegate access or establish clinical authority. The separate [Branch Configuration guide](16-branch-configuration.md) checks current reads, unsaved profile drafts and confirmed profile/booking-rule saves. Services, locations, intake, formulary and team-access workflows remain separate.

## 2. Enroll an authenticator when setup is requested

On **Set up staff MFA**, check the intended account. Enter **Current password** if using password sign-in, then select **Set up authenticator**. Follow the private authenticator-app instructions and save **One-time backup codes** privately and offline. Enter the current **Authenticator code** and select **Verify and continue**.

Check **Branch administration** and the heading for the intended assigned branch. Reload and check the same branch. The native enrollment enables the authenticator and verifies the actual session; it leaves the existing grant and configuration unchanged. Setup values, QR codes, backup-code values, entered codes and external app screens are not pictured. Backup-code use and recovery are separate tasks.

## 3. Complete a later password sign-in challenge

Use your own permitted email and password privately. When inline **Verify your sign-in** appears, choose **Authenticator code** under **Verification method**, enter the current private code and select **Verify code**. Check **Branch administration**, the assigned branch heading and retention after reload.

This creates a different verified session for the same branch account. It is the inline password challenge, separate from **Verify your identity**. Invalid-code, restart, backup-code and Google sign-in variants are not demonstrated.

## 4. Recheck identity for Staff passkeys

From **Staff passkeys**, follow its actual **Verify MFA again** link. At **Verify your identity**, choose **Authenticator code**, enter your current private code and select **Verify and continue**. Check the return to **Staff passkeys** and **No passkeys added yet.**, then reload.

This follows the passkeys purpose of `/mfa/verify`; no passkey is created by the recheck. Other purposes, expired sessions and recovery need separate checks.

## 5. Register, use or remove a passkey

Each passkey task has its own short deck. The synthetic run uses a virtual training authenticator labeled **Synthetic training laptop**. Registration checks the native added message and retained entry after reload. Later native passkey sign-in creates a distinct recorded and verified session and opens the same assigned branch.

Removal checks the exact credential, selects **Remove** and accepts the native confirmation. It deletes that credential and revokes its passkey-created session. A later password plus authenticator sign-in still works; **Staff passkeys** shows **No passkeys added yet.** after reload. The enrolled authenticator, branch grant and configuration stay unchanged.

Real device/chooser/biometric screens and the observed removal confirmation dialog are not pictured. These examples do not demonstrate device-side cleanup, synchronization, cancellation, recovery, another account or multiple saved passkeys. There are no clinical or branch-configuration submissions in these authentication tasks.

## 6. Short task guides

- [Set up staff multi-factor authentication with an authenticator](../decks/persona-features/0681-branch-administrator-set-up-staff-multi-factor-authentication-with-an-authenticator.md)
- [Complete an authenticator challenge during staff password sign-in](../decks/persona-features/0682-branch-administrator-complete-an-authenticator-challenge-during-staff-password-sign-in.md)
- [Recheck your identity with an authenticator and return to Staff passkeys](../decks/persona-features/0683-branch-administrator-recheck-your-identity-with-an-authenticator-and-return-to-staff-passkey.md)
- [Add a staff passkey with a virtual training device](../decks/persona-features/0684-branch-administrator-add-a-staff-passkey-with-a-virtual-training-device.md)
- [Sign in with a registered staff passkey on a virtual training device](../decks/persona-features/0685-branch-administrator-sign-in-with-a-registered-staff-passkey-on-a-virtual-training-device.md)
- [Remove a staff passkey and retain password and authenticator access](../decks/persona-features/0686-branch-administrator-remove-a-staff-passkey-and-retain-password-and-authenticator-access.md)

---

← Previous: [Platform Company Administrator Access](14-platform-company-administrator-access.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Configuration](16-branch-configuration.md) →
