# Manual 11: System Configurations & Technical Reference

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Developer Deck](../decks/02-engineering-and-developer-deck.md) · [Admin Training](../training/03-admin-training-curriculum.md) · [Go-Live Checklist](../training/02-content-and-data-onboarding-checklist.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-MAN-11` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Configuration Hub (`/admin/configuration`)

The **Configuration Hub** (`/admin/configuration`) centralizes tenant-level policy registries, clinical catalogs, specialty protocols, and commercial/statutory rules without requiring code deployments.

![Configuration and permissions hub listing policy registry, business rules, Report Studio, formulary, prescription authority, specialty tracks, and statutory sales register](../assets/screenshots/admin-configuration-hub.png)

*Synthetic administrator-training capture, November 2026. The Configuration and permissions hub organizes company-level and branch-level governance controls in one audited index.*

### Checked company administrator review paths

These GCP walkthroughs use a synthetic company-scoped administrator with native verified MFA. They cover the exact screens and outcomes reached from the existing administration menu links. They include two read-only refresh controls and the consultation follow-up report. The reported paths made zero business writes.

- [Review the background job monitor with an empty company queue](../decks/persona-features/1175-company-administrator-review-the-background-job-monitor-with-an-empty-company-queue.md)
- [Review the rules for clinical note approver designations](../decks/persona-features/1176-company-administrator-review-the-rules-for-clinical-note-approver-designations.md)
- [Review an unconfigured cognitive instrument release](../decks/persona-features/1177-company-administrator-review-an-unconfigured-cognitive-instrument-release.md)
- [Review an empty Clinic mapping list](../decks/persona-features/1178-company-administrator-review-an-empty-clinic-mapping-list.md)
- [Review an empty prescription encoding support list](../decks/persona-features/1179-company-administrator-review-an-empty-prescription-encoding-support-list.md)
- [Review completion correction approvers when no professional profiles are available](../decks/persona-features/1180-company-administrator-review-completion-correction-approvers-when-no-professional-profiles-a.md)
- [Review the separate HMO contract and coordinator areas](../decks/persona-features/1181-company-administrator-review-the-separate-hmo-contract-and-coordinator-areas.md)
- [Review HMO service mapping before a payer contract exists](../decks/persona-features/1182-company-administrator-review-hmo-service-mapping-before-a-payer-contract-exists.md)
- [Review the initial assessment risk monitoring policy](../decks/persona-features/1183-company-administrator-review-the-initial-assessment-risk-monitoring-policy.md)
- [Review a brand with no eligible clinical follow-up reviewers](../decks/persona-features/1184-company-administrator-review-a-brand-with-no-eligible-clinical-follow-up-reviewers.md)
- [Review the current timers for a brand](../decks/persona-features/1185-company-administrator-review-the-current-timers-for-a-brand.md)
- [Review the consultation follow-up report scope](../decks/persona-features/1186-company-administrator-review-the-consultation-follow-up-report-scope.md)
- [Run the consultation follow-up report and check a withheld result](../decks/persona-features/1187-company-administrator-run-the-consultation-follow-up-report-and-check-a-withheld-result.md)

The consultation follow-up report uses first-consultation months in Manila time. It compares a recorded second consultation within 30 elapsed days against no recorded second consultation in that window. The checked synthetic month showed **Withheld for privacy** across both outcome columns. [Report scope](../assets/screenshots/short-guides/company-admin-operational-review-edges-consultation-retention-scope-2026-12-02.png) · [Withheld report row](../assets/screenshots/short-guides/company-admin-operational-review-edges-consultation-retention-result-2026-12-02.png).

Four tested menu labels use shorter or different wording than their destination titles. [HMO service mapping menu](../assets/screenshots/short-guides/company-admin-operational-review-service-mapping-menu-2026-12-02.png) · [Contract service mapping heading](../assets/screenshots/short-guides/company-admin-operational-review-service-mapping-heading-2026-12-02.png) · [Risk response configuration menu](../assets/screenshots/short-guides/company-admin-operational-review-risk-policy-menu-2026-12-02.png) · [Assessment response policy and team heading](../assets/screenshots/short-guides/company-admin-operational-review-risk-policy-heading-2026-12-02.png).

### Checked company administrator configuration front doors

These GCP walkthroughs follow the administration links with a synthetic company-scoped administrator. Each guide identifies the tested entry, required selection or visible result. The checked paths had zero business writes.

- [Review booking channels when the selected brand has no active services](../decks/persona-features/1188-company-administrator-review-booking-channels-when-the-selected-brand-has-no-active-services.md)
- [Review the starting template in the brand launch wizard](../decks/persona-features/1189-company-administrator-review-the-starting-template-in-the-brand-launch-wizard.md)
- [Review an empty Learning Hub published library](../decks/persona-features/1190-company-administrator-review-an-empty-learning-hub-published-library.md)
- [Review the separate intake and consent document controls](../decks/persona-features/1191-company-administrator-review-the-separate-intake-and-consent-document-controls.md)
- [Review the administrator’s formulary preparation workspace](../decks/persona-features/1192-company-administrator-review-the-administrator-s-formulary-preparation-workspace.md)
- [Review the ordinary prescription issuance policy section](../decks/persona-features/1193-company-administrator-review-the-ordinary-prescription-issuance-policy-section.md)
- [Review the neurological diagnostic order set entry screen](../decks/persona-features/1194-company-administrator-review-the-neurological-diagnostic-order-set-entry-screen.md)
- [Review an empty prepaid Accounting delivery history](../decks/persona-features/1195-company-administrator-review-an-empty-prepaid-accounting-delivery-history.md)
- [Review the statutory sales register filter screen](../decks/persona-features/1196-company-administrator-review-the-statutory-sales-register-filter-screen.md)
- [Review monthly usage and access configuration](../decks/persona-features/1197-company-administrator-review-monthly-usage-and-access-configuration.md)
- [Review the no-show grace settings and policy history](../decks/persona-features/1198-company-administrator-review-the-no-show-grace-settings-and-policy-history.md)
- [Review compliance exports when no patient requests are listed](../decks/persona-features/1199-company-administrator-review-compliance-exports-when-no-patient-requests-are-listed.md)
- [Review the administration roles and access guide](../decks/persona-features/1200-company-administrator-review-the-administration-roles-and-access-guide.md)
- [Review the Google Workspace sender status](../decks/persona-features/1201-company-administrator-review-the-google-workspace-sender-status.md)
- [Review the administrator headache score capture preparation](../decks/persona-features/1202-company-administrator-review-the-administrator-headache-score-capture-preparation.md)
- [Review the administrator nutrition medication rule preparation](../decks/persona-features/1203-company-administrator-review-the-administrator-nutrition-medication-rule-preparation.md)

In Service and booking channels, choose the brand before checking the service area. The selected scope reset after a full reload. [Initial selector](../assets/screenshots/short-guides/company-admin-booking-channels-review-booking-channels-brand-before-selection-2026-12-02.png) · [Authorized brand selected](../assets/screenshots/short-guides/company-admin-booking-channels-review-booking-channels-brand-selected-2026-12-02.png) · [Empty result after reselection](../assets/screenshots/short-guides/company-admin-booking-channels-review-booking-channels-reloaded-2026-12-02.png).

The administrator prepares the formulary, neurological instrument and nutrition medication rule evidence. Credentialed review is a separate stage. [Formulary preparation](../assets/screenshots/short-guides/company-admin-configuration-review-formulary-heading-2026-12-02.png) · [Headache preparation](../assets/screenshots/short-guides/company-admin-configuration-review-retake-headache-instruments-heading-2026-12-02.png) · [Nutrition rules preparation](../assets/screenshots/short-guides/company-admin-configuration-review-retake-nutrition-medication-rules-heading-2026-12-02.png).

In the checked statutory sales register entry state, the branch prompt is visible and Review invoices is inactive before scope selection. [Branch selector](../assets/screenshots/short-guides/company-admin-configuration-review-statutory-sales-register-control-2026-12-02.png) · [Initial review control](../assets/screenshots/short-guides/company-admin-configuration-review-statutory-sales-register-result-2026-12-02.png).

The isolated GCP Notification sender workspace displayed its unavailable message after Refresh status. [Refresh status](../assets/screenshots/short-guides/company-admin-notification-sender-review-notification-senders-refresh-2026-12-02.png) · [Sender status after refresh](../assets/screenshots/short-guides/company-admin-notification-sender-review-notification-senders-reloaded-2026-12-02.png).

### Checked company administrator settings actions

These synthetic GCP guides cover native scope selection, loading a report and saving two versions of a disposable training policy. The appointment policy snapshots stayed unchanged.

- [Open the current neurological order set for a brand](../decks/persona-features/1204-company-administrator-open-the-current-neurological-order-set-for-a-brand.md)
- [Run a branch-scoped statutory invoice review](../decks/persona-features/1205-company-administrator-run-a-branch-scoped-statutory-invoice-review.md)
- [Save a new no-show grace version from Attendance policies](../decks/persona-features/1206-company-administrator-save-a-new-no-show-grace-version-from-attendance-policies.md)
- [Save a no-show grace change from the SLA timer studio](../decks/persona-features/1207-company-administrator-save-a-no-show-grace-change-from-the-sla-timer-studio.md)
- [Restore the selected booking channel scope after a full reload](../decks/persona-features/1208-company-administrator-restore-the-selected-booking-channel-scope-after-a-full-reload.md)

The booking channels run captured the blank selector immediately after full reload. Reselecting the same brand restored its scoped result. [Selected before reload](../assets/screenshots/short-guides/company-admin-settings-action-retake-booking-selected-before-reload-2026-12-02.png) · [Selector after reload](../assets/screenshots/short-guides/company-admin-settings-action-retake-booking-reset-after-reload-2026-12-02.png) · [Result after reselecting](../assets/screenshots/short-guides/company-admin-settings-action-retake-booking-empty-after-reselect-2026-12-02.png).

Selecting the branch enabled Review invoices. The collapsed field clipped the branch name in the checked view. The scoped read returned no invoices. [Initial action](../assets/screenshots/short-guides/company-admin-settings-action-statutory-disabled-review-2026-12-02.png) · [Selected branch field](../assets/screenshots/short-guides/company-admin-settings-action-statutory-selected-scope-2026-12-02.png) · [Enabled action](../assets/screenshots/short-guides/company-admin-settings-action-statutory-enabled-review-2026-12-02.png) · [Empty query result](../assets/screenshots/short-guides/company-admin-settings-action-statutory-reloaded-2026-12-02.png).

The full attendance policy saved 65 minutes in the synthetic scope. The compact timer form would only accept values from 5 to 60, so it blocked submitting 65 before sending a request. [Attendance confirmation](../assets/screenshots/short-guides/company-admin-settings-action-retake-attendance-receipt-2026-12-02.png) · [Compact timer with existing 65-minute value](../assets/screenshots/short-guides/company-admin-settings-action-retake-timers-outside-compact-range-2026-12-02.png) · [Retained 30-minute revision](../assets/screenshots/short-guides/company-admin-settings-action-retake-timers-reloaded-2026-12-02.png).

### 1.1 Policy & Governance Configurations
| Sub-Module | Route | Purpose |
| :--- | :--- | :--- |
| **Policy Registry Editor** | `/admin/configuration` (`policy-registry-editor`) | Manages the 6-layer policy engine (booking windows, idle locks, `k`-anonymity thresholds, feature flags) |
| **Case Management** | `/admin/configuration/case-management` | Configures `MDT` escalation SLAs, `C-SSRS` follow-up intervals, and outreach rules |
| **Consultation follow-up retention** | `/admin/configuration/consultation-retention` | Reports whether a second individual consultation was recorded within 30 elapsed days of the first verified individual consultation, with small groups withheld |

### 1.2 Clinical, Formulary & Specialty Track Configurations
| Sub-Module | Route | Purpose |
| :--- | :--- | :--- |
| **Clinical Catalog** | `/admin/configuration/clinical-catalog` | Maps clinical service SKUs, durations, and credential gates |
| **Formulary** | `/admin/configuration/formulary` | Configures the 1-click PH Psychiatric Starter Formulary (`RA 6675` generic-first) |
| **Prescription Authority** | `/admin/configuration/prescription-authority` | Governs `PRC` / `PTR` / `S2` prescribing gates and clinical approval |
| **Neuro Diagnostics** | `/admin/configuration/neuro-diagnostics` | Neurology workup templates and diagnostic order sets (`MD`) |
| **Headache Instruments** | `/admin/configuration/headache-instruments` | Standardized headache/neurology screening instruments |
| **Nutrition-Medication Rules** | `/admin/configuration/nutrition-medication-rules` | Metabolic & drug-nutrient interaction alerts (`RND` + `MD`) |
| **Acupuncture Protocols** | `/admin/configuration/acupuncture-protocols` | Integrative `CMA` acupuncture protocol templates and safety checks |

### 1.3 Commercial, Statutory & Subscription Configurations
| Sub-Module | Route | Purpose |
| :--- | :--- | :--- |
| **Self-Pay Plans** | `/admin/configuration/self-pay-plans` | Cash/card installment and package pricing rules |
| **Prepaid Delivery** | `/admin/configuration/prepaid-delivery` | Session bundle tracking and redemption rules |
| **Statutory Sales** | `/admin/configuration/statutory-sales` | `RA 9994` (Senior Citizen) & `RA 10754` (PWD) 20% discount + 12% VAT-exempt rules |
| **Subscription** | `/admin/configuration/subscription` | Tenant SaaS subscription tier & `WP-20` entitlement bindings |

---

### Checked care pathway draft and review

These Company administrator workflows cover the brand’s rule list, a new draft, validation and independent review. The sample tester uses the booking requirements available at the time of the test.

- [Review the Care pathways workspace](../decks/persona-features/1285-company-administrator-review-the-care-pathways-workspace.md)
- [Save a care pathway rule draft](../decks/persona-features/1286-company-administrator-save-a-care-pathway-rule-draft.md)
- [Confirm validation for a care pathway rule draft](../decks/persona-features/1287-company-administrator-confirm-validation-for-a-care-pathway-rule-draft.md)
- [Submit a validated care pathway for independent review](../decks/persona-features/1288-company-administrator-submit-a-validated-care-pathway-for-independent-review.md)
- [Check the care pathway author approval boundary](../decks/persona-features/1289-company-administrator-check-the-care-pathway-author-approval-boundary.md)
- [Test a sample booking against current care pathways](../decks/persona-features/1290-company-administrator-test-a-sample-booking-against-current-care-pathways.md)

[Confirm validation](../assets/screenshots/short-guides/company-admin-care-pathways-rules-rule-confirm-validation-2026-12-02.png) · [Confirm submission](../assets/screenshots/short-guides/company-admin-care-pathways-rules-rule-confirm-submission-2026-12-02.png) · [Independent review requirement](../assets/screenshots/short-guides/company-admin-care-pathways-rules-rule-independent-review-2026-12-02.png) · [Sample default requirements](../assets/screenshots/short-guides/company-admin-care-pathways-rules-match-default-2026-12-02.png) · [Clipped selected brand](../assets/screenshots/short-guides/company-admin-care-pathways-rules-workspace-brand-2026-12-02.png).

### Checked Care pathway approval, publication and retirement

The independent Company administrator approved the submitted rule. Approval made the publication action available. The sample matched the rule after publication and returned to the default requirements after retirement.

- [Approve a submitted care pathway rule independently](../decks/persona-features/1361-company-administrator-approve-a-submitted-care-pathway-rule-independently.md)
- [Test a sample with an approved and unpublished pathway rule](../decks/persona-features/1362-company-administrator-test-a-sample-with-an-approved-and-unpublished-pathway-rule.md)
- [Publish an approved care pathway rule](../decks/persona-features/1363-company-administrator-publish-an-approved-care-pathway-rule.md)
- [Test a sample that matches a published care pathway rule](../decks/persona-features/1364-company-administrator-test-a-sample-that-matches-a-published-care-pathway-rule.md)
- [Retire a published care pathway rule](../decks/persona-features/1365-company-administrator-retire-a-published-care-pathway-rule.md)
- [Test a sample after retiring a care pathway rule](../decks/persona-features/1366-company-administrator-test-a-sample-after-retiring-a-care-pathway-rule.md)

### Checked sponsor program and paid equivalent

The administrator saved a contract-term sponsor program and an eligible paid equivalent. The unmatched service example showed the eligibility message and disabled mapping control.

- [Save a contract-term sponsor program with discounted self-pay](../decks/persona-features/1367-company-administrator-save-a-contract-term-sponsor-program-with-discounted-self-pay.md)
- [Save a paid equivalent for a sponsored service](../decks/persona-features/1368-company-administrator-save-a-paid-equivalent-for-a-sponsored-service.md)
- [Check a sponsored service with no eligible paid equivalent](../decks/persona-features/1369-company-administrator-check-a-sponsored-service-with-no-eligible-paid-equivalent.md)

### Checked sponsor periods and exhausted balance settings

Four separate programs retained their chosen period or fallback after reopening. The Calendar year and Rolling 12 months examples reused Review discounted self-pay. The coordinator-hold and renewal examples used Contract term. The walkthroughs checked configuration and reload. Booking, balance consumption and renewal notifications are separate workflows.

- [Save a sponsor program with a calendar-year benefit period](../decks/persona-features/1382-company-administrator-save-a-sponsor-program-with-a-calendar-year-benefit-period.md)
- [Save a sponsor program with a rolling 12-month benefit period](../decks/persona-features/1383-company-administrator-save-a-sponsor-program-with-a-rolling-12-month-benefit-period.md)
- [Save a sponsor program with coordinator hold at zero balance](../decks/persona-features/1384-company-administrator-save-a-sponsor-program-with-coordinator-hold-at-zero-balance.md)
- [Set sponsor renewal for an exhausted sponsor balance](../decks/persona-features/1385-company-administrator-set-sponsor-renewal-for-an-exhausted-sponsor-balance.md)

### Checked Short HMO intake draft and publication

The tested Company administrator saved and reloaded the Short HMO intake draft, then provided the publication reason and typed PUBLISH. Submitting with the confirmation field empty kept the draft. The published version was visible after correction and reload.

- [Save a Short HMO intake draft](../decks/persona-features/1331-company-administrator-save-a-short-hmo-intake-draft.md)
- [Publish a Short HMO intake version](../decks/persona-features/1332-company-administrator-publish-a-short-hmo-intake-version.md)
- [Correct missing confirmation before publishing Short HMO intake](../decks/persona-features/1333-company-administrator-correct-missing-confirmation-before-publishing-short-hmo-intake.md)

### Checked other intake types and question recovery

The Company administrator saved and reopened drafts for Full intake, Returning client check-in and Teen intake. Each published version was visible after reopening. Full intake blocked publication with no selected questions and published after the name question was selected.

- [Save a draft for Full intake](../decks/persona-features/1334-company-administrator-save-a-draft-for-full-intake.md)
- [Publish Full intake](../decks/persona-features/1335-company-administrator-publish-full-intake.md)
- [Save a draft for Returning client check-in](../decks/persona-features/1336-company-administrator-save-a-draft-for-returning-client-check-in.md)
- [Publish Returning client check-in](../decks/persona-features/1337-company-administrator-publish-returning-client-check-in.md)
- [Save a draft for Teen intake](../decks/persona-features/1338-company-administrator-save-a-draft-for-teen-intake.md)
- [Publish Teen intake](../decks/persona-features/1339-company-administrator-publish-teen-intake.md)
- [Select a question before publishing an intake version](../decks/persona-features/1340-company-administrator-select-a-question-before-publishing-an-intake-version.md)

### Checked Company administrator setup and access

Use these guides to find company setup controls and read the checked account’s scope. Sandbox scenario setup needs the approved sandbox installation. Workspace previews require Platform Master access.

- [Choose the next administration task](../decks/persona-features/1484-company-administrator-choose-the-next-administration-task.md)
- [Find organization and brand administration tools](../decks/persona-features/1485-company-administrator-find-organization-and-brand-administration-tools.md)
- [Find configuration settings and role permissions](../decks/persona-features/1486-company-administrator-find-configuration-settings-and-role-permissions.md)
- [Open the Consult reason catalog and read its scope](../decks/persona-features/1487-company-administrator-open-the-consult-reason-catalog-and-read-its-scope.md)
- [Find the registered identity review for physical calendars](../decks/persona-features/1488-company-administrator-find-the-registered-identity-review-for-physical-calendars.md)
- [Check Professional assignments when no eligible accounts appear](../decks/persona-features/1489-company-administrator-check-professional-assignments-when-no-eligible-accounts-appear.md)
- [Review where coordinator brand access is configured](../decks/persona-features/1490-company-administrator-review-where-coordinator-brand-access-is-configured.md)
- [Find where to prepare a company-scoped staff invitation](../decks/persona-features/1491-company-administrator-find-where-to-prepare-a-company-scoped-staff-invitation.md)
- [Locate child branch setup in Organization structure](../decks/persona-features/1492-company-administrator-locate-child-branch-setup-in-organization-structure.md)
- [Recognize when Sandbox training needs a separate installation](../decks/persona-features/1493-company-administrator-recognize-when-sandbox-training-needs-a-separate-installation.md)
- [Recognize the Platform Master requirement for workspace previews](../decks/persona-features/1494-company-administrator-recognize-the-platform-master-requirement-for-workspace-previews.md)
- [Review credential limits and reminders before changing validity](../decks/persona-features/1495-company-administrator-review-credential-limits-and-reminders-before-changing-validity.md)
- [Find professional profiles and the link to assignments](../decks/persona-features/1496-company-administrator-find-professional-profiles-and-the-link-to-assignments.md)
- [Open statutory sales evidence before selecting a checkout](../decks/persona-features/1497-company-administrator-open-statutory-sales-evidence-before-selecting-a-checkout.md)
- [Find landing-page settings and read the domain scope](../decks/persona-features/1498-company-administrator-find-landing-page-settings-and-read-the-domain-scope.md)
- [Find the read-only company oversight grant settings](../decks/persona-features/1499-company-administrator-find-the-read-only-company-oversight-grant-settings.md)

### Checked guardian role in Administration

In **Roles and access**, the **Parents and guardians** section marks the role **Staff-assisted**. The checked card states that minor intake and acknowledgement are handled with clinic staff.

- Company administrator · [Check the staff-assisted status for guardian access](../decks/persona-features/1582-company-administrator-check-the-staff-assisted-status-for-guardian-access.md)

## 2. 6-Layer Policy Resolution Hierarchy

When evaluating any operational or clinical rule (such as booking lead time, telehealth eligibility, or cancellation fee), MH-Clinic resolves settings from most general to most specific:

![6-Layer Policy Resolution Engine and Embedded Philippine Regulatory Controls](../assets/visuals/six-layer-policy-hierarchy.svg)

```mermaid
flowchart LR
    L1["1. Platform Default"] --> L2["2. Brand / Tenant"]
    L2 --> L3["3. Branch / Location"]
    L3 --> L4["4. Brand Program"]
    L4 --> L5["5. Service SKU"]
    L5 --> L6["6. Clinician / Resource"]
```

- **Override Rule:** Lower-numbered layers provide safe defaults; higher-numbered layers override only explicitly declared keys, preserving auditability in `/admin/audit`.

### Reviewing effective scope, inherited value, and revision in the Policy Registry

![Policy registry showing billing.operating_mode with all six inheritance layers, Effective value, Latest revision in this scope, Release default, Inherited value, Override value, and required Reason for change](../assets/screenshots/config-policy-registry.png)

*Synthetic administrator-training capture, November 2026. Before drafting a policy override, inspect the active layer badge, Effective value, Inherited value, and revision number, then enter an audit reason before clicking **Review change**.*

---

## 3. Identifiers, Standards & Compliance Reference

### 3.1 Standardized Identifiers
| Identifier | Format / Mechanism | Where Used |
| :--- | :--- | :--- |
| **Anonymous Helpline ID** | `ANON-xxxx` (ephemeral, zero-PII) | `/helpline`, `/staff/helpline-desk` (`WP-31`) |
| **ABC Bank IHC Case Key** | `MMDDYYYY+Initials+MMDDYYYY` | `/professional/ihc`, `/admin/ihc-roster` (`WP-26`) |
| **Concurrency Token** | `expectedRevision` (Optimistic CAS) | Appointment, encounter, and policy mutations |
| **Verification Token** | Cryptographic QR URL (`/verify/document/[token]`) | `RA 6675` `eRx` and `MedCert` / `Fit-to-Work` |

### 3.2 Clinical & Technical Standards
| Standard | Scope | Reference Manual |
| :--- | :--- | :--- |
| **`MHCLINIC-SOAP/3`** | Structured clinical note with `SOAP <-> 5Ps` mapping | [Manual 03](03-clinical-workflows-and-prescribing.md) · [Manual 05](05-ihc-and-case-management.md) |
| **14-Domain MSE** | Standardized Mental Status Examination | [Manual 03](03-clinical-workflows-and-prescribing.md) |
| **68 `DSM-5-TR` Measures** | APA Section III Cross-Cutting, Severity, WHODAS, PID-5, Pediatric | [Manual 04](04-assessments-and-specialty-tracks.md) |
| **`ICD-10-CM` & `ICD-11`** | Dual diagnostic coding | [Manual 03](03-clinical-workflows-and-prescribing.md) |
| **`C-SSRS` + 6-Step Safety Plan** | Suicide risk stratification & Stanley-Brown safety planning | [Manual 03](03-clinical-workflows-and-prescribing.md) |
| **`ADIME` + 6-Pillar Lifestyle Rx** | Nutrition Care Process & whole-person lifestyle medicine | [Manual 04](04-assessments-and-specialty-tracks.md) |
| **`AG-UI 1.0`** | Streaming protocol for AI Virtual Care Coordinator (`WP-32`) | [Manual 07](07-helpline-learning-hub-and-ai-coordinator.md) |

### 3.3 Philippine Regulatory Reference
| Law / Regulation | Core Mandate in MH-Clinic |
| :--- | :--- |
| **`RA 10173` (Data Privacy Act of 2012)** | DPIA alignment, PostgreSQL `RLS`, masked psychotherapy notes, `break_glass` audit, zero-PII helpline, $k \ge 5$ anonymity |
| **`RA 6675` (Generics Act of 1988) & DDB `S2`** | Mandatory generic-first `eRx` display + `PRC` / `PTR` / `S2` license gating |
| **`RA 10029` (Philippine Psychology Act of 2009)** | Dual `RPm` administration/scoring + `RPsy` interpretation/co-signature enforcement |
| **`RA 9994` & `RA 10754` (Senior Citizen & PWD)** | Automated 12% VAT exemption + 20% statutory discount on eligible services |
| **`BIR Form 2307`** | Creditable withholding tax evidence tracking on HMO/corporate remittances |

---

## 4. Glossary of Key Terms
- **8-Gate Simulator:** Pre-booking validator checking hours, shift, room, credential match, buffer, double-booking, HMO eligibility, and age/consent.
- **Break-Glass Access:** Audited emergency override for viewing restricted clinical records with mandatory reason code and DPO alert.
- **$k$-Anonymity ($k \ge 5$):** Automated suppression of any aggregate report cell representing fewer than 5 individuals.
- **`MDT` Hub:** Multidisciplinary Team coordination workspace connecting `MD`, `RPsy`, `RPm`, `IHC`, `RND`, and `CMA`.
- **`SOA` / `SI`:** Statement of Account and Sales Invoice generated during HMO/sponsor billing cutoffs.

---

← Previous: [Manual 10: SaaS Clients, Multi-Tenancy & Brand Onboarding](10-saas-clients-and-tenant-onboarding.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md)
