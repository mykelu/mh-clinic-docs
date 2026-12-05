# Complete an authenticator challenge during staff password sign-in — Branch administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/15-branch-administrator-authentication.md)
>
> **Doc ID:** `MHD-DCK-682` · **Type:** Explanation · **Audience:** Branch administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/sign-in` · **Path:** action

[HTML presentation](formats/0682-branch-administrator-complete-an-authenticator-challenge-during-staff-password-sign-in.html) · [PDF](formats/0682-branch-administrator-complete-an-authenticator-challenge-during-staff-password-sign-in.pdf) · [PowerPoint](formats/0682-branch-administrator-complete-an-authenticator-challenge-during-staff-password-sign-in.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Complete an authenticator challenge during staff password sign-in

Use this short guide as branch administrator.

This fictional Branch administrator has one explicit branch grant and no clinical qualification. The web flow requires multi-factor authentication ([MFA](../../GLOSSARY.md)). Existing access and branch configuration stay unchanged.

![Verify your sign-in identifies the inline staff password challenge.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Recognize the inline sign-in challenge

Use the permitted email and password sign-in method for your already enrolled account. When **Verify your sign-in** appears, remain on that form. This example uses a fresh browser session for the same intended account. The password step is a prerequisite; it does not complete the second-factor challenge.

![Verification method selects Authenticator code for the inline password challenge.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-method-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Choose the authenticator method and enter your code

In **Verification method**, select **Authenticator code**. Enter the current code from your authenticator app. The example image shows an empty private code field; use your own current code. Backup code and **Restart sign-in** are separate offered paths that are not exercised here.

![The actual inline challenge offers Authenticator code and Verify code; its private code input is empty and concealed.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-code-form-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Verify the code and check your workspace

Select **Verify code**. Check **Branch administration** and the heading for your assigned branch, then reload and check the same branch. The accepted inline authenticator challenge creates a different verified session with the exact branch grant and configuration unchanged.

![Branch administration opens after accepted inline authenticator verification.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-workspace-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The current training authenticator code is accepted through **Verify code**, and a fresh verified session opens **Branch administration**. Reload retains access with the same role and scope. This is the inline password sign-in challenge. The separate Verify your identity page, Google sign-in, backup-code use, invalid-code outcomes, restart, passkeys and recovery are not verified by this guide. This exact identity has only branch_administrator access to one branch. These authentication tasks do not demonstrate editing configuration, granting access or clinical work.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Branch administration opens after accepted inline authenticator verification.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-workspace-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Complete an authenticator challenge during staff password sign-in: confirm the recorded outcome above before leaving your existing branch_administrator grant for one explicit branch; no company-wide administrator or clinical role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Verify your sign-in identifies the inline staff password challenge.](../../assets/screenshots/short-guides/branch-auth-lifecycle-branch-administrator-verify-heading-2026-12-01.png)

*Synthetic Branch administrator with one explicit fictional branch grant; independently captured authenticator/virtual training passkey web flow, Philippine Time capture, 1 December 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/15-branch-administrator-authentication.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/15-branch-administrator-authentication.md) →
