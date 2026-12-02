# Manual 01: Getting Started, Authentication & Mandatory MFA

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Admin Curriculum](../training/03-admin-training-curriculum.md)
>
> **Doc ID:** `MHD-MAN-01` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

## 1. Sign-In Paths
- **Staff & Clinician Sign-In (`/sign-in` & `/staff-password`):**
  - Supports verified Google Workspace SSO and invitation-based staff email/password login.
  - Account creation is separate from role activation: an administrator must grant active `staff_access` for a specific company/brand, and clinicians must complete 6-gate readiness after `/professional-invite` and confirm bookable hours at `/professional/schedule` before becoming bookable.
- **Client & Guardian Sign-In (`/client-access/[brand]`):**
  - Adult clients use Google SSO or clinic-issued one-time claim links.
  - Minors/dependents access care through an enrolled, verified guardian (`/staff/guardian-enrollment`).

### Staff sign-in screen

![Staff sign-in with Google and passkey buttons and empty email and password fields](../assets/screenshots/staff-sign-in.png)

*Synthetic operator-training capture, November 2026. Use the sign-in method assigned by your clinic. This screen shows sign-in choices, not role activation or MFA enrollment.*

### Guardian-assisted enrollment for minors

![Guardian-assisted enrollment workspace recording child and parent or guardian details separately under MindWell.PH](../assets/screenshots/guardian-enrollment-form.png)

*Synthetic operator-training capture, November 2026. Record child and adult details separately. Use the clinic’s safe-contact and authority review before linking the staff case to the child’s client record.*

### Checked professional invitations and brand activation

A new password user first completes the staff account invitation. Use the separate professional invitation with the invited account. For checked pre-approved invitations, completing the required identity check and selecting Accept professional invitation activated the exact brand grant. The planned professional type is the clinic’s onboarding entry. Credential verification, scheduling and signing retain their own requirements.

- Coach · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1523-coach-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Coach · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1524-coach-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Coach · [Review the planned professional type and the staff workspace link](../decks/persona-features/1525-coach-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Psychiatrist · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1526-psychiatrist-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Psychiatrist · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1527-psychiatrist-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Psychiatrist · [Review the planned professional type and the staff workspace link](../decks/persona-features/1528-psychiatrist-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Psychologist · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1529-psychologist-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Psychologist · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1530-psychologist-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Psychologist · [Review the planned professional type and the staff workspace link](../decks/persona-features/1531-psychologist-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Counselor · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1532-counselor-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Counselor · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1533-counselor-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Counselor · [Review the planned professional type and the staff workspace link](../decks/persona-features/1534-counselor-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Psychotherapist · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1535-psychotherapist-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Psychotherapist · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1536-psychotherapist-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Psychotherapist · [Review the planned professional type and the staff workspace link](../decks/persona-features/1537-psychotherapist-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Neurologist · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1538-neurologist-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Neurologist · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1539-neurologist-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Neurologist · [Review the planned professional type and the staff workspace link](../decks/persona-features/1540-neurologist-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Registered nutritionist-dietitian · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1541-dietitian-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Registered nutritionist-dietitian · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1542-dietitian-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Registered nutritionist-dietitian · [Review the planned professional type and the staff workspace link](../decks/persona-features/1543-dietitian-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Medical acupuncturist · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1544-acupuncturist-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Medical acupuncturist · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1545-acupuncturist-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Medical acupuncturist · [Review the planned professional type and the staff workspace link](../decks/persona-features/1546-acupuncturist-review-the-planned-professional-type-and-the-staff-workspace-link.md)
- Lifestyle medicine physician · [Find the invited-account sign-in on a professional invitation](../decks/persona-features/1547-lifestyle-medicine-physician-find-the-invited-account-sign-in-on-a-professional-invitation.md)
- Lifestyle medicine physician · [Accept a pre-approved professional invitation after MFA](../decks/persona-features/1548-lifestyle-medicine-physician-accept-a-pre-approved-professional-invitation-after-mfa.md)
- Lifestyle medicine physician · [Review the planned professional type and the staff workspace link](../decks/persona-features/1549-lifestyle-medicine-physician-review-the-planned-professional-type-and-the-staff-workspace-li.md)

### Checked authority, linking and consent for a guardian case

Review guardian authority for the exact case. In **Guardian consent evidence**, verify and link the child’s client record. Then record the reviewed consent decision. The checked administrator found the saved **Declined** decision after reopening the case.

- Company administrator · [Review guardian authority for the exact enrollment case](../decks/persona-features/1587-company-administrator-review-guardian-authority-for-the-exact-enrollment-case.md)
- Company administrator · [Link a reviewed guardian case to the child’s client record](../decks/persona-features/1588-company-administrator-link-a-reviewed-guardian-case-to-the-child-s-client-record.md)
- Company administrator · [Record and verify a declined guardian consent decision](../decks/persona-features/1589-company-administrator-record-and-verify-a-declined-guardian-consent-decision.md)

## 2. Mandatory Multi-Factor Authentication (MFA)
Privileged roles (**Company Administrator**, **Branch Administrator**, **Coordinator**, **Parent/Oversight Viewer**, **Platform Master Admin**) require MFA on every active session:
1. **Setup (`/mfa/setup`):** Follow the private authenticator-app setup instructions and keep one-time backup codes privately and offline.
2. **Passkeys (`/mfa/passkeys`):** Use the offered Staff passkeys page for a separate passkey-registration task.
3. **Verification:** Use the authenticator or other method offered by the current identity check. Password sign-in can present an inline **Verify your sign-in** form; the separate **Verify your identity** page is at `/mfa/verify`.

### Checked authenticator web flows

Four [short visual guides](../decks/04-persona-feature-library.md) independently capture **Company administrator** and **Coordinator**. Each has only its existing staff role: the administrator’s company scope or the coordinator’s assigned brand scope. No clinical qualification or other role is added. These examples apply when the account’s web flow requests multi-factor authentication (MFA).

| Distinct task for each account | Checked web controls and retained outcome |
| :--- | :--- |
| First-time authenticator enrollment | **Set up staff MFA**, **Set up authenticator**, **Authenticator code**, **Verify and continue**; accepted code returns to **Your workspace**, with the existing **Your active roles** list unchanged after reload. |
| Later password sign-in with an already enrolled account | Inline **Verify your sign-in**, **Verification method: Authenticator code**, **Verify code**; a fresh verified session opens **Your workspace** and remains available after reload. |

For enrollment, check the intended account on **Set up staff MFA**. Enter **Current password** if you use password sign-in, then select **Set up authenticator**. Follow the private QR or **Manual setup key** instructions in your authenticator app, and save the **One-time backup codes** as instructed. Enter the current **Authenticator code** and select **Verify and continue**. Check **Your workspace** and the intended **Your active roles** list, then reload. Enrollment does not add company, brand or clinical permissions.

For a later password sign-in, the second-factor challenge remains on the sign-in page. In **Verify your sign-in**, choose **Authenticator code** under **Verification method**, enter the current private code and select **Verify code**. Check the resulting workspace, existing role and retention after reload. **Backup code** and **Restart sign-in** are separate offered paths; these guides do not exercise them.

The public images show safe controls and instructions only. Setup keys, QR codes, backup-code values, passwords and entered verification codes are not pictured. The training web flow accepts a synthetic authenticator code; no external app/device screen or QR scan is claimed. Backup-code use, invalid-code outcomes, recovery and Google sign-in remain separate verification tasks. The passkey tasks below have their own virtual training-device scope. The purpose-specific identity recheck below has its own checked return path.

### Checked identity recheck for Staff passkeys

Two additional [short visual guides](../decks/04-persona-feature-library.md) independently check **Company administrator** and **Coordinator** with an existing authenticator and signed-in session. On **Staff passkeys**, select **Verify MFA again**. Check that **Verify your identity** opens; select **Authenticator code** under **Verification method**, enter your current private code and select **Verify and continue**.

Check the return to **Staff passkeys**. In these examples, **No passkeys added yet.** remains, and reload retains the same destination and a verified staff session. Existing company/brand grants remain unchanged. The link uses the passkeys purpose of `/mfa/verify`; other purposes and expired-session states are not inferred. No passkey is created, removed or used to sign in. Backup-code use, invalid-code outcomes and external device/app screens remain separate tasks; no entered code or other authentication value appears in the public images.

### Checked passkey tasks with a virtual training device

Six [short visual guides](../decks/04-persona-feature-library.md) independently capture **Company administrator** and **Coordinator** for three distinct passkey tasks. Each starts with an existing staff grant and enrolled authenticator. The fictional device is virtual: real phone, password-manager chooser, security-key, biometric and browser confirmation-dialog screens are not pictured.

| Task | Web steps and retained check |
| :--- | :--- |
| Register one training credential | On **Staff passkeys**, enter **Passkey label**, select **Add a passkey**, and follow your own device’s verification instructions. Check **Passkey added. You can use it on the staff sign-in page.** and the named **Synthetic training laptop** entry after reload. |
| Sign in with that registered credential | In a fresh signed-out browser state, select **Sign in with a passkey** on **Staff sign-in** and complete the device’s requested verification. The virtual training credential establishes a separately verified session; **Your workspace** and the existing **Your active roles** list remain after reload. |
| Remove that credential | On **Staff passkeys**, select **Remove** for the exact named entry and confirm the native request to remove the credential and end its created sessions. Check the return to **Staff sign-in**. The example then signs in with password and authenticator, reopens **Staff passkeys**, and retains **No passkeys added yet.** after reload. |

Registration, sign-in and removal do not add staff permissions. In these examples, removing the only training passkey ends its passkey-created session while retaining authenticator enrollment and password plus authenticator access. The native confirmation text was checked during the run; its browser dialog is not pictured. Multiple credentials, another account/device, cancellation, lost-credential recovery, synchronization and failure outcomes remain separate tasks. Never treat the virtual training-device example as a picture of a real device or biometric prompt.

### Checked Coach and Counselor identity paths

The synthetic Coach and Counselor each had one brand-scoped professional grant and their own verified qualification. Each signed in with a password and reached **My schedule** under the tested policy. Opening either generic authenticator link in that session returned to **My schedule** without an identity prompt. An account with additional duties or a pending verification can follow a different path.

**Staff passkeys** offered **Sign out and verify again**. Each account used its fresh session to add its own named passkey with a virtual training device, then verified that the name remained after reload. The images show the web UI. The operating-system prompt and a later sign-in or removal with that credential still need their own evidence.

| Persona | Short guide |
| :--- | :--- |
| Coach | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1024-coach-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Coach | [Add a staff passkey with a virtual training device](../decks/persona-features/1025-coach-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Coach | [Check where the generic authenticator setup link leads](../decks/persona-features/1026-coach-check-where-the-generic-authenticator-setup-link-leads.md) |
| Coach | [Check where the generic authenticator verification link leads](../decks/persona-features/1027-coach-check-where-the-generic-authenticator-verification-link-leads.md) |
| Counselor | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1028-counselor-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Counselor | [Add a staff passkey with a virtual training device](../decks/persona-features/1029-counselor-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Counselor | [Check where the generic authenticator setup link leads](../decks/persona-features/1030-counselor-check-where-the-generic-authenticator-setup-link-leads.md) |
| Counselor | [Check where the generic authenticator verification link leads](../decks/persona-features/1031-counselor-check-where-the-generic-authenticator-verification-link-leads.md) |

### Checked Case manager identity paths

The synthetic account had a Coordinator role for one brand and an active Case manager assignment in that brand. On the first password sign-in, it enrolled an authenticator. A later password sign-in prompted for a fresh authenticator code in **Verify your sign-in**. The workspace badge displayed **Coordinator**, and the verified account opened **Case episodes**.

**Verify MFA again** on **Staff passkeys** opened **Verify your identity**. This check accepted the current authenticator code and returned to **Staff passkeys**. Adding a named passkey was a separate action. The virtual training device demonstrated registration and the retained credential after reload. The run did not verify real-device screens, backup-code use, passkey sign-in or opening Case episodes from a passkey session.

- [Set up an authenticator for Case manager access](../decks/persona-features/1032-case-manager-set-up-an-authenticator-for-case-manager-access.md).
- [Verify a later Case manager password sign-in](../decks/persona-features/1033-case-manager-verify-a-later-case-manager-password-sign-in.md).
- [Review Staff passkeys as Case manager](../decks/persona-features/1034-case-manager-review-staff-passkeys-as-case-manager.md).
- [Reverify identity before managing Case manager passkeys](../decks/persona-features/1035-case-manager-reverify-identity-before-managing-case-manager-passkeys.md).
- [Add a Case manager passkey with a virtual training device](../decks/persona-features/1036-case-manager-add-a-case-manager-passkey-with-a-virtual-training-device.md).

### Checked Medical acupuncturist and dietitian identity paths

Each synthetic professional had a single verified specialty and a brand-scoped grant. Both accounts required first-time authenticator setup and a later password sign-in challenge before opening **My schedule**. On **Staff passkeys**, **Verify MFA again** prompted for a current authenticator code and returned to the passkey list. Each account registered a separate virtual training passkey and retained it after reload.

The images cover the web prompts and results. Physical device prompts, recovery, later passkey sign-in, and clinical chart entry from that session were outside this check.

| Persona | Short guide |
| :--- | :--- |
| Medical acupuncturist | [Set up an authenticator for Medical acupuncturist](../decks/persona-features/1037-acupuncturist-set-up-an-authenticator-for-medical-acupuncturist.md) |
| Medical acupuncturist | [Verify a later Medical acupuncturist password sign-in](../decks/persona-features/1038-acupuncturist-verify-a-later-medical-acupuncturist-password-sign-in.md) |
| Medical acupuncturist | [Review Staff passkeys for Medical acupuncturist](../decks/persona-features/1039-acupuncturist-review-staff-passkeys-for-medical-acupuncturist.md) |
| Medical acupuncturist | [Reverify identity before managing Medical acupuncturist passkeys](../decks/persona-features/1040-acupuncturist-reverify-identity-before-managing-medical-acupuncturist-passkeys.md) |
| Medical acupuncturist | [Add a virtual training passkey for Medical acupuncturist](../decks/persona-features/1041-acupuncturist-add-a-virtual-training-passkey-for-medical-acupuncturist.md) |
| Registered nutritionist-dietitian | [Set up an authenticator for Registered nutritionist-dietitian](../decks/persona-features/1042-dietitian-set-up-an-authenticator-for-registered-nutritionist-dietitian.md) |
| Registered nutritionist-dietitian | [Verify a later Registered nutritionist-dietitian password sign-in](../decks/persona-features/1043-dietitian-verify-a-later-registered-nutritionist-dietitian-password-sign-in.md) |
| Registered nutritionist-dietitian | [Review Staff passkeys for Registered nutritionist-dietitian](../decks/persona-features/1044-dietitian-review-staff-passkeys-for-registered-nutritionist-dietitian.md) |
| Registered nutritionist-dietitian | [Reverify identity before managing Registered nutritionist-dietitian passkeys](../decks/persona-features/1045-dietitian-reverify-identity-before-managing-registered-nutritionist-dietitian-passkeys.md) |
| Registered nutritionist-dietitian | [Add a virtual training passkey for Registered nutritionist-dietitian](../decks/persona-features/1046-dietitian-add-a-virtual-training-passkey-for-registered-nutritionist-dietitian.md) |

### Checked Psychologist, Psychotherapist, and Psychiatrist identity paths

Each synthetic account had one verified professional qualification and a brand-scoped grant. The test used accounts without additional duties such as supervision. Each signed in with a password and reached **My schedule**. Opening either generic authenticator link returned to **My schedule** without a verification prompt. An account with a different assignment or a pending check can follow a different path.

Each account saw **Sign out and verify again** on **Staff passkeys**. The capture identifies that control without selecting it. Each independently registered a virtual training passkey and retained its entry after reload. Device prompts, credential removal and later passkey sign-in need separate evidence.

| Persona | Short guide |
| :--- | :--- |
| Psychologist | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1047-psychologist-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Psychologist | [Add a staff passkey with a virtual training device](../decks/persona-features/1048-psychologist-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Psychologist | [Check where the generic authenticator setup link leads](../decks/persona-features/1049-psychologist-check-where-the-generic-authenticator-setup-link-leads.md) |
| Psychologist | [Check where the generic authenticator verification link leads](../decks/persona-features/1050-psychologist-check-where-the-generic-authenticator-verification-link-leads.md) |
| Psychotherapist | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1051-psychotherapist-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Psychotherapist | [Add a staff passkey with a virtual training device](../decks/persona-features/1052-psychotherapist-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Psychotherapist | [Check where the generic authenticator setup link leads](../decks/persona-features/1053-psychotherapist-check-where-the-generic-authenticator-setup-link-leads.md) |
| Psychotherapist | [Check where the generic authenticator verification link leads](../decks/persona-features/1054-psychotherapist-check-where-the-generic-authenticator-verification-link-leads.md) |
| Psychiatrist | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1055-psychiatrist-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Psychiatrist | [Add a staff passkey with a virtual training device](../decks/persona-features/1056-psychiatrist-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Psychiatrist | [Check where the generic authenticator setup link leads](../decks/persona-features/1057-psychiatrist-check-where-the-generic-authenticator-setup-link-leads.md) |
| Psychiatrist | [Check where the generic authenticator verification link leads](../decks/persona-features/1058-psychiatrist-check-where-the-generic-authenticator-verification-link-leads.md) |

### Checked Neurologist, Lifestyle medicine, and Institutional counselor identity paths

The synthetic Neurologist completed first-time authenticator setup and a later password sign-in challenge before reaching **My schedule**. The **Verify MFA again** control on **Staff passkeys** accepted the current authenticator code and returned to the list.

The independently verified Lifestyle medicine physician and Institutional counselor accounts reached **My schedule** without a pending authenticator requirement. Their generic setup and verification links returned to the same workspace. Their **Staff passkeys** pages showed **Sign out and verify again**. The same institutional account opened **IHC Today** in a separate navigation. [Supplementary institutional workspace capture](../assets/screenshots/short-guides/staff-identity-ihc-professional-institutional-workspace-2026-12-02.png).

Each account registered a separate virtual training passkey and retained it after reload. Physical device prompts, later passkey sign-in, and recovery are outside this evidence.

| Persona | Short guide |
| :--- | :--- |
| Lifestyle medicine physician | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1059-lifestyle-medicine-physician-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Lifestyle medicine physician | [Add a staff passkey with a virtual training device](../decks/persona-features/1060-lifestyle-medicine-physician-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Lifestyle medicine physician | [Check where the generic authenticator setup link leads](../decks/persona-features/1061-lifestyle-medicine-physician-check-where-the-generic-authenticator-setup-link-leads.md) |
| Lifestyle medicine physician | [Check where the generic authenticator verification link leads](../decks/persona-features/1062-lifestyle-medicine-physician-check-where-the-generic-authenticator-verification-link-leads.md) |
| Institutional counselor | [Review staff passkeys and the sign-in-again option](../decks/persona-features/1063-ihc-professional-review-staff-passkeys-and-the-sign-in-again-option.md) |
| Institutional counselor | [Add a staff passkey with a virtual training device](../decks/persona-features/1064-ihc-professional-add-a-staff-passkey-with-a-virtual-training-device.md) |
| Institutional counselor | [Check where the generic authenticator setup link leads](../decks/persona-features/1065-ihc-professional-check-where-the-generic-authenticator-setup-link-leads.md) |
| Institutional counselor | [Check where the generic authenticator verification link leads](../decks/persona-features/1066-ihc-professional-check-where-the-generic-authenticator-verification-link-leads.md) |
| Neurologist | [Set up an authenticator for Neurologist](../decks/persona-features/1067-neurologist-set-up-an-authenticator-for-neurologist.md) |
| Neurologist | [Verify a later Neurologist password sign-in](../decks/persona-features/1068-neurologist-verify-a-later-neurologist-password-sign-in.md) |
| Neurologist | [Review Staff passkeys for Neurologist](../decks/persona-features/1069-neurologist-review-staff-passkeys-for-neurologist.md) |
| Neurologist | [Reverify identity before managing Neurologist passkeys](../decks/persona-features/1070-neurologist-reverify-identity-before-managing-neurologist-passkeys.md) |
| Neurologist | [Add a virtual training passkey for Neurologist](../decks/persona-features/1071-neurologist-add-a-virtual-training-passkey-for-neurologist.md) |

### Checked Company oversight viewer authentication

Six additional [short visual guides](../decks/04-persona-feature-library.md) independently check a **Company oversight viewer** with only its existing company-wide oversight grant and no operations role or clinical qualification. First-time authenticator setup and the later inline password challenge are distinct tasks. Accepted native codes return to **Cross-brand oversight**, where **COMPANY OVERSIGHT / READ ONLY** remains after reload with a verified session.

The separate **Verify MFA again** link on **Staff passkeys** opens **Verify your identity** for the passkeys purpose. **Authenticator code** and **Verify and continue** return to **Staff passkeys**; the empty list remains after reload. Other identity purposes and verification methods remain separate tasks.

Three further guides separate virtual training passkey registration, sign-in and confirmed removal for this exact oversight account. Registration retains the owned named credential after reload. Actual passkey sign-in establishes a separately verified session and retains **Cross-brand oversight** and the read-only label after reload. Confirmed removal ends the passkey-created session and removes the training credential; a later password and authenticator sign-in still works, and **No passkeys added yet.** remains after reload.

Existing company-wide scope and authenticator enrollment stay unchanged. The public images omit keys, QR codes, backup-code values, passwords and entered codes. Real device, chooser, biometric and browser confirmation-dialog screens are not pictured; passkey examples use a virtual training device. Full oversight lists, client summaries, clinical actions, other company/role combinations, expired sessions, cancellation, recovery and failure states are separate tasks. These authentication checks do not establish completion of the full oversight workspace or client-record workflows.

## 3. Session Idle Timeouts & Role Isolation

![Role-Based Access Control, MFA, and Clinical Privacy Isolation Matrix across all MH-Clinic personas](../assets/visuals/role-rbac-isolation-matrix.svg)

| Role Group | Idle Timeout | Clinical Notes Access |
| :--- | :---: | :--- |
| **Company / Branch Administrator** | 15 min | **Denied (`403`)** unless granted explicit temporary break-the-glass / Two-Person approval |
| **Front-Desk Coordinator / HMO** | 15 min | **Denied (`403`)** — sees appointment status/completion booleans only |
| **Psychiatrist / Psychologist / Counselor / Specialty Clinician** | 30 min | **Assigned-care only** (or approved colleague access grant) |
| **AI Coordinator Agent (`WP-32`)** | Per-run | **Denied (`403`)** on all clinical notes, prescriptions, and certificates |

### Reviewing metadata-only staff read-access audits

![Staff read-access audit showing metadata-only read receipts by timestamp, actor, scope, read type, and record count](../assets/screenshots/admin-audit-log.png)

*Synthetic administrator-training capture, November 2026. Every protected operational and reporting screen logs a metadata-only read receipt without ever displaying clinical note bodies.*

### When no connected workspaces appear

![Connected workspaces screen stating that no destinations are available for the current Clinic access](../assets/screenshots/connected-workspaces-empty.png)

*Synthetic operator-training capture, November 2026. If you expect a connected workspace, ask your Clinic administrator to verify your role and access to that destination. Signing in alone does not grant access.*

## Checked HMO-only password and passkey access

These examples use one existing verified **[health maintenance organization (HMO)](../GLOSSARY.md) scheduler** identity with one assigned contract, no staff role and no clinical qualification. This exact account is not required to enroll an authenticator for **[multi-factor authentication (MFA)](../GLOSSARY.md)**. Its behavior differs from the privileged staff examples above; another account with additional roles can have different requirements.

1. At **HMO coordinator sign-in**, use **Sign in with email and password** privately. Check **Consultation requests** and the intended **HMO program**. Reload and check the same program. Opening `/mfa/setup` with this HMO return destination sends the authenticated account back to that workspace without a **Set up staff MFA** form. This direct-address boundary is not a pictured setup link or authenticator enrollment workflow.
2. On **Staff passkeys**, use the actually offered **Sign out and verify again** button. It ends the old session and opens **Staff sign-in** with a return to Staff passkeys. Sign in privately with your password and check the returned page and **No passkeys added yet.** after reload. This account is not shown the privileged staff **Verify MFA again** link, and no authenticator code or MFA verification receipt is created.
3. For registration, enter a recognizable **Passkey label**, select **Add a passkey** and complete your own device prompt. The checked synthetic example uses a virtual training authenticator labeled **Synthetic training laptop**. Check the native added message and saved list entry after reload.
4. At a later sign-in with the HMO destination, select **Sign in with a passkey**. Check the same assigned program and retention after reload. The native session is recorded as a passkey session; it does not change the contract assignment or add a clinical qualification.
5. To remove that saved training passkey, check the exact entry, select **Remove** and confirm the native prompt. This ends sessions created with that passkey and returns to sign-in. Sign in with your existing password, check **Staff passkeys** and **No passkeys added yet.**, then reload and check again. Password access and the existing HMO assignment remain.

Device prompts, biometric/chooser screens and the removal confirmation dialog are not pictured. The confirmation is observed and accepted in the synthetic test. Filled passwords, setup secrets, QR codes, backup codes and verification codes are omitted from all public images. These tasks create no consultation request and do not cover onboarding, request/booking/billing work, authenticator enrollment, recovery, invalid credentials or real-device variants.

- [Sign in to an assigned HMO workspace and check the setup boundary](../decks/persona-features/0676-hmo-scheduler-sign-in-to-an-assigned-hmo-workspace-and-check-the-setup-boundary.md)
- [Verify an HMO passkey-management session by signing in again](../decks/persona-features/0677-hmo-scheduler-verify-an-hmo-passkey-management-session-by-signing-in-again.md)
- [Add an HMO sign-in passkey](../decks/persona-features/0678-hmo-scheduler-add-an-hmo-sign-in-passkey.md)
- [Use an HMO passkey to open the assigned program](../decks/persona-features/0679-hmo-scheduler-use-an-hmo-passkey-to-open-the-assigned-program.md)
- [Remove an HMO passkey and confirm password access remains](../decks/persona-features/0680-hmo-scheduler-remove-an-hmo-passkey-and-confirm-password-access-remains.md)

## Checked Branch administrator authentication

The [Branch Administrator Authentication guide](../personas/15-branch-administrator-authentication.md) and its six short decks independently check an exact `branch_administrator` account with one explicit branch grant, no company-wide administrator role and no clinical qualification. Native authenticator enrollment, inline password verification and later passkey sign-in reach **Branch administration** and the same assigned branch after reload. The offered **Verify MFA again** link has its own passkeys-purpose identity check; registration and confirmed removal have separate guides. The grant and branch configuration stay unchanged. These authentication tasks do not demonstrate configuration saves or clinical work; real device/app screens and the observed removal dialog are not pictured.

---

[Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 02: Scheduling, Waitlist & 7-Step Aventus HMO Operations](02-scheduling-and-hmo-operations.md) →
