# Persona Guide 01: Company & Branch Administrator

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Getting Started & MFA](../manuals/01-getting-started-and-mfa.md) · [Reporting & Analytics](../manuals/06-reporting-and-analytics-guide.md) · [Onboarding Checklist](../training/02-content-and-data-onboarding-checklist.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-01` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Company & Branch Administrator** (`ADMIN` / `BRANCH_ADMIN`) governs tenant-wide configuration, multi-branch operations, role-based access control (`RBAC`), compliance auditing, and operational analytics across MH-Clinic.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/admin`, `/admin/staff-invitations`, `/admin/team-access`, `/admin/professional-credential-validity`, `/admin/locations`, `/admin/rooms`, `/admin/services`, `/admin/audit`, `/staff/reports`, `/admin/reports-studio` |
| **Core Work Packages** | `WP-01` Sign-in & MFA, `WP-14` Admin Hubs & Setup Wizard, `WP-20` Audit & Compliance Export, `WP-30` Report Studio |
| **MFA & Session Policy** | Mandatory TOTP or Passkey MFA (`WP-01`); 15-minute idle lock; 12-hour absolute session |
| **Data Visibility** | Full tenant or branch-scoped administrative configuration; masked clinical notes unless explicitly granted `break_glass` with audit justification |

---

## 2. Daily & Weekly Operational Cadence

```mermaid
flowchart LR
    A["1. Morning Audit<br/>(/admin/audit)"] --> B["2. Staff & License Check<br/>(/admin/team-access)"]
    B --> C["3. Branch Capacity & Rooms<br/>(/admin/locations)"]
    C --> D["4. Turnkey Reports R01-R30<br/>(/staff/reports)"]
    D --> E["5. Compliance & Backup Review<br/>(RA 10173 / k-Anonymity)"]
```

### Daily Checks
1. **Security & Audit Log Triage (`/admin/audit`)**
   - Review failed MFA attempts, role escalations, and any `break_glass` chart access events.
   - Confirm zero unauthorized cross-branch queries.
2. **Staff Provisioning & PRC License Validity**
   - Approve invitations at `/admin/staff-invitations` and confirm role grants at `/admin/team-access`.
   - Verify active `PRC` / `PTR` / `S2` numbers at `/admin/professional-credential-validity` for prescribing MDs (`WP-23`) and `RPsy` / `RPm` registrations (`WP-24`).

### Weekly Governance
1. **Service Catalog & Tariff Updates (`/admin/services`)**
   - Maintain consultation SKU pricing, HMO package mappings (`WP-15`), and Senior Citizen / PWD (`RA 9994` / `RA 10754`) 20% discount + VAT-exempt rules.
2. **Executive KPI Review (`/staff/reports`)**
   - Run `R01`–`R05` (Utilization, No-Show Rate, Clinician Load) and `R11`–`R15` (Revenue, HMO Aging, Discount Mix).
   - Verify `WP-23` $k$-anonymity thresholds ($k \ge 5$) remain enforced on all sponsor-facing and HR exports.

---

## 3. Core Workflows

### 3.1 Provisioning a New User & Assigning Least-Privilege Roles
1. Navigate to **`/admin/staff-invitations`** and invite the staff member, then confirm the role grant at **`/admin/team-access`**.
2. Enter synthetic/work email (`clinician@example.test`), full name, and assigned **Branch(es)**.
3. Select the exact functional role (`FRONT_DESK`, `PSYCHIATRIST`, `PSYCHOLOGIST`, `PSYCHOMETRICIAN`, `COUNSELOR`, `CASE_MANAGER`, `BILLING`, `BRANCH_ADMIN`).
4. For clinicians, attach **PRC License Number**, **Expiration Date**, and **Specialty Track** (`MD`, `RPsy`, `RPm`, `RND`, `CMA`).
5. Save; the user receives an onboarding link requiring **mandatory MFA enrollment** on first sign-in.

### 3.2 Configuring a New Clinic Branch & Telehealth Rooms
1. Open **`/admin/locations`** → **Add Branch**, then add rooms at **`/admin/rooms`**.
2. Configure timezone (`Asia/Manila`), operating hours, physical consultation rooms, and virtual telehealth room pools.
3. Map which service SKUs and HMO payors are active at the branch.
4. Run the **8-Gate Scheduling Simulator** ([Manual 02](../manuals/02-scheduling-and-hmo-operations.md)) to verify slot availability before opening booking.

### 3.3 Managing Break-Glass Access & RA 10173 Compliance
- Clinical records are protected by **RA 10173 (Data Privacy Act of 2012)**.
- Administrators **cannot** silently read psychotherapy or psychiatric notes; any emergency override requires a documented reason code (`EMERGENCY_SAFETY`, `LEGAL_SUBPOENA`, `QUALITY_AUDIT`) and triggers an immutable audit entry plus DPO notification.

### 3.4 Publishing Turnkey & Custom Reports
1. Open **`/staff/reports`** to run any of the **30 Turnkey Reports (`R01`–`R30`)** ([Manual 06](../manuals/06-reporting-and-analytics-guide.md)).
2. Open **`/admin/reports-studio`** to build custom cohort or operational queries using the **No-Code Report Studio** (`WP-23`).
3. When sharing aggregate outcomes with corporate sponsors or HR (`WP-20`), enforce **minimum cell size $k \ge 5$** so no individual client can be re-identified.

---

### Checked clinical administration and consult reasons

Check the intended company and brand before reviewing a supervisor designation. For **Consult reason catalog**, check **Catalog scope** before using **Save reason**. The **Guided MSE form** records an external clinical review. A clinician reviews an MSE narrative in the professional workspace.

- Company administrator · [Check the prerequisites for a clinical supervisor designation](../decks/persona-features/1647-company-administrator-check-the-prerequisites-for-a-clinical-supervisor-designation.md)
- Company administrator · [Save a consult reason to Company defaults](../decks/persona-features/1648-company-administrator-save-a-consult-reason-to-company-defaults.md)
- Company administrator · [Find the administrative Guided MSE configuration record](../decks/persona-features/1649-company-administrator-find-the-administrative-guided-mse-configuration-record.md)
- Company administrator · [Review and save a clinical supervisor designation](../decks/persona-features/1650-company-administrator-review-and-save-a-clinical-supervisor-designation.md)
- Company administrator · [Review and save a named supervision assignment](../decks/persona-features/1651-company-administrator-review-and-save-a-named-supervision-assignment.md)
- Company administrator · [Review and admit a served visit for internal payout preparation](../decks/persona-features/1652-company-administrator-review-and-admit-a-served-visit-for-internal-payout-preparation.md)
- Company administrator · [Review and prepare an internal payout packet](../decks/persona-features/1653-company-administrator-review-and-prepare-an-internal-payout-packet.md)
- Company administrator · [Release an internal payout packet after review](../decks/persona-features/1654-company-administrator-release-an-internal-payout-packet-after-review.md)
- Company administrator · [Review a proposed co-sign requirement for a named professional](../decks/persona-features/1655-company-administrator-review-a-proposed-co-sign-requirement-for-a-named-professional.md)
- Company administrator · [Save a reviewed co-sign requirement and verify the current setting](../decks/persona-features/1656-company-administrator-save-a-reviewed-co-sign-requirement-and-verify-the-current-setting.md)
- Psychologist · [Review a guided MSE narrative before inserting it](../decks/persona-features/1088-psychologist-review-a-guided-mse-narrative-before-inserting-it.md)

### Checked professional age ranges and record exports

Choose the professional and brand before updating **Accepted ages by brand**. In **Compliance exports**, patient record requests and tenant trust packs have separate scopes and actions.

- Company administrator · [Review and approve a patient record request for the selected branch](../decks/persona-features/1668-company-administrator-review-and-approve-a-patient-record-request-for-the-selected-branch.md)
- Company administrator · [Download the selected branch’s encrypted trust pack](../decks/persona-features/1670-company-administrator-download-the-selected-branch-s-encrypted-trust-pack.md)
- Company administrator · [Save a professional’s accepted age range for one brand](../decks/persona-features/1671-company-administrator-save-a-professional-s-accepted-age-range-for-one-brand.md)
- Company administrator · [Clear a professional’s saved age range for one brand](../decks/persona-features/1672-company-administrator-clear-a-professional-s-saved-age-range-for-one-brand.md)

### Checked booking policy, dated hours and biography

Check the company and brand before saving a policy draft. In Professional assignments, preview dates before publishing ready hours. In Professional profiles, save the reviewed biography for the exact professional.

- Company administrator · [Review and save a scoped billing policy override draft](../decks/persona-features/1673-company-administrator-review-and-save-a-scoped-billing-policy-override-draft.md)
- Company administrator · [Preview planned professional hours for a specific date range](../decks/persona-features/1674-company-administrator-preview-planned-professional-hours-for-a-specific-date-range.md)
- Company administrator · [Publish ready professional hours after previewing the dates](../decks/persona-features/1675-company-administrator-publish-ready-professional-hours-after-previewing-the-dates.md)
- Company administrator · [Save a reviewed private professional biography](../decks/persona-features/1676-company-administrator-save-a-reviewed-private-professional-biography.md)

### Checked booking channel policy and clinical governance

Check the intended company, brand and service before changing a booking policy. For clinical governance, use the brand selected in the administrator workspace and follow the review handoff described in the guide.

- Company administrator · [Prepare a headache score instrument draft for neurologist review](../decks/persona-features/1682-company-administrator-prepare-a-headache-score-instrument-draft-for-neurologist-review.md)
- Company administrator · [Publish a reviewed neurological diagnostic order set](../decks/persona-features/1687-company-administrator-publish-a-reviewed-neurological-diagnostic-order-set.md)
- Company administrator · [Pause new neurological diagnostic orders for one brand](../decks/persona-features/1688-company-administrator-pause-new-neurological-diagnostic-orders-for-one-brand.md)
- Company administrator · [Review booking channel changes and return to editing](../decks/persona-features/1693-company-administrator-review-booking-channel-changes-and-return-to-editing.md)
- Company administrator · [Publish reviewed settings for a service’s booking channels](../decks/persona-features/1694-company-administrator-publish-reviewed-settings-for-a-service-s-booking-channels.md)

### Checked formulary preparation and corporate events

Prepare product evidence in the selected brand and hand the prepared entry to the reviewing psychiatrist. Open **Manage corporate events** from Care pathways to work on the exact branch and sponsor program. Check the event, check-in link and reviewed charge states separately.

- Company administrator · [Save a single formulary entry for psychiatric review](../decks/persona-features/1695-company-administrator-save-a-single-formulary-entry-for-psychiatric-review.md)
- Company administrator · [Preview a formulary worksheet before preparing its entries](../decks/persona-features/1696-company-administrator-preview-a-formulary-worksheet-before-preparing-its-entries.md)
- Company administrator · [Prepare the checked formulary worksheet entries for review](../decks/persona-features/1697-company-administrator-prepare-the-checked-formulary-worksheet-entries-for-review.md)
- Company administrator · [Save a corporate event draft for the selected sponsor program](../decks/persona-features/1706-company-administrator-save-a-corporate-event-draft-for-the-selected-sponsor-program.md)
- Company administrator · [Publish a check-in link for a scheduled corporate event](../decks/persona-features/1707-company-administrator-publish-a-check-in-link-for-a-scheduled-corporate-event.md)
- Company administrator · [Revoke a published corporate event check-in link](../decks/persona-features/1708-company-administrator-revoke-a-published-corporate-event-check-in-link.md)
- Company administrator · [Cancel a corporate event and check its final status](../decks/persona-features/1709-company-administrator-cancel-a-corporate-event-and-check-its-final-status.md)
- Company administrator · [Save a reviewed charge for a completed corporate event](../decks/persona-features/1710-company-administrator-save-a-reviewed-charge-for-a-completed-corporate-event.md)
- Company administrator · [Withdraw an existing reviewed corporate event charge](../decks/persona-features/1711-company-administrator-withdraw-an-existing-reviewed-corporate-event-charge.md)

### Checked controlled prescription authority and external records

Check the exact brand and clinical scope before recording evidence from an already-issued external form. The authority revision controls new recording. Previously saved external evidence remains in history after the checked pause.

- Company administrator · [Pause ordinary prescription issuance for the selected brand](../decks/persona-features/1855-company-administrator-pause-ordinary-prescription-issuance-for-the-selected-brand.md)
- Company administrator · [Pause a clinician’s controlled-form recording authority](../decks/persona-features/1856-company-administrator-pause-a-clinician-s-controlled-form-recording-authority.md)

### Checked public brand directory in administrator preview

Confirm the draft preview label and the intended directory entries before publication. The published visitor page has its own heading and brand links.

- Company administrator · [Check the brand directory in the administrator draft preview](../decks/persona-features/1888-company-administrator-check-the-brand-directory-in-the-administrator-draft-preview.md)

### Checked issuer and clinical administration

Confirm the intended brand and current revision. Use the separate reviewed changes for anonymous helpline issuer decisions and prescription encoding support. A clinical follow-up reviewer designation requires a separate review and recorded version.

- Company administrator · [Sign the reviewed anonymous helpline issuer approval](../decks/persona-features/1889-company-administrator-sign-the-reviewed-anonymous-helpline-issuer-approval.md)
- Company administrator · [Sign the decision to disable anonymous helpline issuer approval](../decks/persona-features/1890-company-administrator-sign-the-decision-to-disable-anonymous-helpline-issuer-approval.md)
- Company administrator · [Grant case-manager prescription draft encoding support for one brand](../decks/persona-features/1891-company-administrator-grant-case-manager-prescription-draft-encoding-support-for-one-brand.md)
- Company administrator · [Revoke case-manager prescription draft encoding support for one brand](../decks/persona-features/1892-company-administrator-revoke-case-manager-prescription-draft-encoding-support-for-one-brand.md)
- Company administrator · [Review and save a clinical follow-up reviewer designation](../decks/persona-features/1893-company-administrator-review-and-save-a-clinical-follow-up-reviewer-designation.md)
- Company administrator · [Review and save revocation of a clinical follow-up reviewer designation](../decks/persona-features/1894-company-administrator-review-and-save-revocation-of-a-clinical-follow-up-reviewer-designatio.md)

### Checked brand publication, configuration and previews

Use the exact brand, service or professional in each workspace. Publishing a brand setup has a separate client-access handoff. Booking diagnostics and contract previews have their own review and save states.

- Company administrator · [Publish the reviewed setup for a direct self-pay brand](../decks/persona-features/1897-company-administrator-publish-the-reviewed-setup-for-a-direct-self-pay-brand.md)
- Company administrator · [Publish the reviewed setup for a corporate HMO and referral brand](../decks/persona-features/1898-company-administrator-publish-the-reviewed-setup-for-a-corporate-hmo-and-referral-brand.md)
- Company administrator · [Publish the reviewed setup for an in-house non-billable brand](../decks/persona-features/1899-company-administrator-publish-the-reviewed-setup-for-an-in-house-non-billable-brand.md)
- Company administrator · [Publish the reviewed setup for a sponsored no-charge brand](../decks/persona-features/1900-company-administrator-publish-the-reviewed-setup-for-a-sponsored-no-charge-brand.md)
- Company administrator · [Publish the reviewed setup for a hybrid care brand](../decks/persona-features/1901-company-administrator-publish-the-reviewed-setup-for-a-hybrid-care-brand.md)
- Company administrator · [Run booking diagnostics from administrator configuration](../decks/persona-features/1902-company-administrator-run-booking-diagnostics-from-administrator-configuration.md)
- Company administrator · [Save a clinical completion correction designation for one brand](../decks/persona-features/1903-company-administrator-save-a-clinical-completion-correction-designation-for-one-brand.md)
- Company administrator · [Preview a contract service mapping before saving it](../decks/persona-features/1904-company-administrator-preview-a-contract-service-mapping-before-saving-it.md)
- Company administrator · [Preview a contract volume pricing draft before saving it](../decks/persona-features/1905-company-administrator-preview-a-contract-volume-pricing-draft-before-saving-it.md)
- Company administrator · [Publish a public Learning Hub guide](../decks/persona-features/1906-company-administrator-publish-a-public-learning-hub-guide.md)
- Company administrator · [Publish an entitled-only Learning Hub guide](../decks/persona-features/1907-company-administrator-publish-an-entitled-only-learning-hub-guide.md)

### Checked statutory sale and nutrition rule handoffs

Review statutory evidence against the intended appointment. Use the separate clinical reviewer handoff for approved nutrition medication rules.

- Company administrator · [Save a nutrition medication rule draft for separate clinical review](../decks/persona-features/1919-company-administrator-save-a-nutrition-medication-rule-draft-for-separate-clinical-review.md)
- Company administrator · [Check the administrator handoff for nutrition medication rule retirement](../decks/persona-features/1920-company-administrator-check-the-administrator-handoff-for-nutrition-medication-rule-retireme.md)
- Company administrator · [Record issued statutory sale evidence for a settled appointment](../decks/persona-features/1923-company-administrator-record-issued-statutory-sale-evidence-for-a-settled-appointment.md)
- Company administrator · [Review recorded statutory sale evidence after a payment reversal](../decks/persona-features/1924-company-administrator-review-recorded-statutory-sale-evidence-after-a-payment-reversal.md)

### Checked administration previews and setup

Use the separate preview, save or lookup actions shown for each administrator task. Pending responder MFA preparation stands before roster activation.

- Company administrator · [Preview a qualification review reminder before saving](../decks/persona-features/1925-company-administrator-preview-a-qualification-review-reminder-before-saving.md)
- Company administrator · [Prepare responder MFA setup and confirm the saved version](../decks/persona-features/1926-company-administrator-prepare-responder-mfa-setup-and-confirm-the-saved-version.md)
- Company administrator · [Preview an Accounting workspace mapping](../decks/persona-features/1927-company-administrator-preview-an-accounting-workspace-mapping.md)
- Company administrator · [Find the mapping workspace from Integration status](../decks/persona-features/1928-company-administrator-find-the-mapping-workspace-from-integration-status.md)
- Company administrator · [Review the service options in a brand design preview](../decks/persona-features/1929-company-administrator-review-the-service-options-in-a-brand-design-preview.md)

### Checked scoped return from connected workspaces

The checked return kept the selected company and brand. Current Clinic mappings determine the available destinations.

- Company administrator · [Return to the scoped Clinic workspace without an active mapping](../decks/persona-features/1938-company-administrator-return-to-the-scoped-clinic-workspace-without-an-active-mapping.md)

### Checked prepaid professional fee delivery retry

Review the intended stopped fee and resolve the Accounting issue before signing a retry. Check the current delivery status after signing.

- Company administrator · [Sign and queue a reviewed professional fee delivery retry](../decks/persona-features/1949-company-administrator-sign-and-queue-a-reviewed-professional-fee-delivery-retry.md)

## 4. Visual Workspace Reference

![Company setup administrator home showing common readiness tasks across all managed clinic brands](../assets/screenshots/admin-home-dashboard.png)

*Synthetic administrator-training capture, November 2026. The task-oriented Administrator Home links directly to professional onboarding, service configuration, access grants, HMO review, and compliance audits.*

![Policy registry showing 6-layer inheritance, effective value, inherited value, and audit reason requirement](../assets/screenshots/config-policy-registry.png)

*Synthetic administrator-training capture, November 2026. Policy overrides track effective scope, revision, and required reason before review.*

![Staff read-access audit showing metadata-only read receipts logged for operational and configuration screens](../assets/screenshots/admin-audit-log.png)

*Synthetic administrator-training capture, November 2026. Read-access audits log actor, scope, and read type without exposing clinical note content.*

---

## 5. Guardrails & Escalation Matrix

| Scenario | Required Action | Reference |
| :--- | :--- | :--- |
| Clinician PRC license expired | System blocks eRx/signing; suspend prescribing privileges until renewed | [Manual 03](../manuals/03-clinical-workflows-and-prescribing.md) |
| Suspected unauthorized export | Revoke session tokens in `/admin/team-access`, export `/admin/audit` trail, notify DPO | [Manual 01](../manuals/01-getting-started-and-mfa.md) |
| Report cell count $< 5$ for sponsor | Suppress small cells automatically via $k$-anonymity policy | [Manual 06](../manuals/06-reporting-and-analytics-guide.md) |
| Helpline L1 crisis escalation | Coordinate with Case Manager & Safety Responder; do not alter raw helpline logs | [Manual 07](../manuals/07-helpline-learning-hub-and-ai-coordinator.md) |

---

## 6. Practice & Verification
- Complete the full [Company & Branch Administrator Training Curriculum](../training/03-admin-training-curriculum.md).
- Complete **Lab 01** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Verify go-live readiness using the [Content & Data Onboarding Checklist](../training/02-content-and-data-onboarding-checklist.md).

## 7. Specialty profile and credential examples

Use the [short deck library](../decks/04-persona-feature-library.md) to distinguish pending specialty types, reviewed neurologist credential references, a recent-verification stop and a retained revocation. Planned specialties do not activate permissions, verified qualifications or bookable hours. Credential review does not itself demonstrate scheduling, access grants or clinical signing; confirm professional requirements with a lawyer or the [Data Protection Officer](../GLOSSARY.md).

## Protocol draft preparation

Use the [protocol-reference decks](../decks/04-persona-feature-library.md) to prepare a fictional source-backed draft for separate clinical review. The administrator preparation view has a draft-save control; publication and retirement use the separate authorized clinical review workflow. These workspace examples do not infer every permission a dual-role account may have.

## Reading current connected-source status

Twelve [integration-status guides](../decks/04-persona-feature-library.md) distinguish exact collection, refund and referral outcomes on `/admin/integration-status`. Confirm the brand, source type and intended fictional reference before **Check current status**. The illustrated account has administrator, coordinator and professional staff grants; it is not an isolated-role example. Separate refund-reference validation and simulated destination-failure recovery preserve the distinction between reading evidence and performing delivery, posting, bank reconciliation or referral follow-up.

## Brand public identity and administrator preview

Use [Company Administrator Brand Profiles](25-company-brand-profiles.md) for exact-role read, unsent close/reopen, direct Save profile, administrator-only preview and optional-contact removal. The account has one company-wide grant; inspecting one brand does not narrow that grant. These tasks do not save company identity, upload a logo, change themes/document headers or publish a visitor page.

---

← Previous: [Getting Started](../GETTING_STARTED.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 02: Front Desk Coordinator](02-front-desk-coordinator.md) →
