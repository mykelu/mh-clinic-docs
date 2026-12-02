# MH-Clinic Knowledge Base Index (`A–Z` & Route Map)

> **Navigation:** [Knowledge Base Home](README.md) · [Short Deck Library](decks/04-persona-feature-library.md) · [Glossary](GLOSSARY.md)
>
> **Doc ID:** `MHD-REF-02` · **Type:** Reference · **Audience:** Everyone · **Revised:** 2 December 2026 · All examples use synthetic data.

This index maps every major **route**, **work package (`WP-01`–`WP-32`)**, **turnkey report (`R01`–`R30`)**, and **compliance control** to its manual and persona guide.


---

[Visual Guide](VISUAL_GUIDE.md): Find screenshots by task. [Glossary](GLOSSARY.md) defines the shared vocabulary used in the manuals and labs.


[Process, Flow and Capture Findings](PROCESS_FINDINGS.md) — triaged observations and the complete checked-deck process-note ledger.
## Start Here

| Document | Purpose |
| :--- | :--- |
| [Getting Started](GETTING_STARTED.md) | Reading paths by role and time available |
| [FAQ](FAQ.md) | Common questions about the platform, access, clinical work, billing and training |
| [Short Deck Library](decks/04-persona-feature-library.md) | Persona/task walkthroughs in four formats, with screenshot coverage |
| [Document Register](DOCUMENT_REGISTER.md) | Every document with its ID and type |
| [Visual Guide Review](DECK_REVIEW.md) | Elephant-Goldfish findings, fixes and release checks |
| [Accessibility](ACCESSIBILITY.md) | Accessibility statement and checklist |
| [Contributing](CONTRIBUTING.md) | Style guide and rules for changes |
| [Changelog](CHANGELOG.md) | What changed and when |

## 1. Work Package Index (`WP-01` – `WP-32`)

| Wave | Work Packages | Primary Documentation |
| :--- | :--- | :--- |
| **Wave 0** (`WP-01`–`WP-10`) | Core platform, policy alignment, Postgres CI, CAS, WCAG 2.2 AA | [Developer Deck](decks/02-engineering-and-developer-deck.md) · [Getting Started](manuals/01-getting-started-and-mfa.md) |
| **Wave 1** (`WP-11`–`WP-15`) | 6-layer Policy Engine, 8-Gate Simulator, Care Pathways, 5 Admin Hubs, 7-Step Aventus HMO | [Scheduling & HMO](manuals/02-scheduling-and-hmo-operations.md) · [Admin Guide](personas/01-company-and-branch-administrator.md) |
| **Wave 2** (`WP-16`–`WP-20`) | $k$-Anonymous Sponsor Portal, Longitudinal MBC, Brand CMS, Sandbox, SaaS Entitlements | [Sponsor Guide](personas/10-sponsor-and-hr-viewer.md) · [Admin Guide](personas/01-company-and-branch-administrator.md) |
| **Wave 3** (`WP-21`–`WP-25`) | 14-Domain MSE & `ICD-10-CM`/`ICD-11`, `C-SSRS` Safety Plan, RA 6675 `eRx`, Dual `RPm`+`RPsy`, Self-Pay & PH Senior/PWD | [Clinical Workflows](manuals/03-clinical-workflows-and-prescribing.md) · [Assessments](manuals/04-assessments-and-specialty-tracks.md) |
| **Wave 4** (`WP-26`–`WP-30`) | `Lifestyle Rx` & Metabolic/`QTc`/`AIMS`/`ANC`, QR `MedCerts`, `MD`/`RND`/`CMA` tracks, ABC Bank `IHC` OS, `R01`–`R30` + Report Studio | [ABC Bank IHC Manual](manuals/05-ihc-and-case-management.md) · [BI & Reports](manuals/06-reporting-and-analytics-guide.md) |
| **Wave 5** (`WP-31`–`WP-32`) | Anonymous Helpline, Psychoeducation/Learning Hub, `AG-UI` AI Coordinator, Native Telehealth + Ambient Scribe | [Helpline, Learn & AI](manuals/07-helpline-learning-hub-and-ai-coordinator.md) |

---

## 2. Application Route Directory

### Client, Public & Self-Service Routes
- `/helpline` — Entitlement-gated anonymous helpline & national crisis hotline deflection ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/learn` — Public psychoeducation library & self-reading blog hub ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/client-access/[brand]` — Client and guardian sign-in for a brand portal ([Client Guide](personas/09-client-patient-and-guardian.md))
- `/client/[brand]` — Client portal dashboard & assigned assessment tasks ([Client Guide](personas/09-client-patient-and-guardian.md))
- `/sponsor-access/[company]/[brand]` — Sponsor and HR aggregate dashboard with $k$-anonymity ([Sponsor Guide](personas/10-sponsor-and-hr-viewer.md))
- `/client/[brand]/evaluation-reports` — Feedback-gated dual-signed psychological evaluation PDFs ([Manual 04](manuals/04-assessments-and-specialty-tracks.md))
- `/client/[brand]/lifestyle-rx` & `/client/[brand]/nutrition-summary` — Client care plans & summaries ([Manual 04](manuals/04-assessments-and-specialty-tracks.md))
- `/verify/document/[token]` — Public QR verification for `eRx` and `MedCert`/`Fit-to-Work` ([Manual 03](manuals/03-clinical-workflows-and-prescribing.md))

### Staff, Coordinator & Clinical Routes
- `/staff` & `/staff/appointments` — Coordinator queue & 8-Gate booking ([Coordinator Guide](personas/02-front-desk-coordinator.md))
- `/staff/assessments/dsm5tr` — 68-measure APA DSM-5-TR Section III standard catalog ([Manual 04](manuals/04-assessments-and-specialty-tracks.md))
- `/staff/helpline-desk` — `L1`–`L4` crisis responder console & 15-minute post-`L1` cooldown ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/staff/ai-coordinator` — Omnichannel `AG-UI` AI Virtual Care Coordinator ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/telehealth/[appointmentId]` — Native telehealth room & dual-consent ambient scribe ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/professional/appointments/[appointmentId]/notes` — `MHCLINIC-SOAP/3` (`SOAP <-> 5Ps`), 14-domain MSE, `ICD-10-CM`/`ICD-11` ([Manual 03](manuals/03-clinical-workflows-and-prescribing.md))
- `/professional/evaluations/instruments` & `/professional/evaluations/report` — `RPm` + `RPsy` evaluation suite ([Psychologist Guide](personas/04-psychologist-and-psychometrician.md))
- `/case-manager/episodes` — Longitudinal MDT case management ([Case Manager Guide](personas/07-case-manager-and-safety-responder.md))

- `/staff/inquiries`, `/staff/professional-matching`, `/staff/outreach`, `/staff/corporate-events` — CRM inquiry pipeline, clinician matching, outreach & corporate events ([Manual 09](manuals/09-crm-inquiries-and-outreach.md))

### Company Oversight Routes
- `/oversight/overview` — Read-only company workspace with **Brand** and **Search** filters ([Company Oversight Viewer](personas/12-company-oversight-viewer.md)).
- `/oversight/clients/[clientId]` — Authorized client-record reader with structured evidence, exact-evidence disclosure and record pages ([Company Oversight Viewer](personas/12-company-oversight-viewer.md)).
- `/parent/clients/[clientId]` — Legacy address for the same client reader; the checked canonical links use the oversight address ([Company Oversight Viewer](personas/12-company-oversight-viewer.md)).

### Invited Staff Password and Invitation Entry

- [Read the checked staff entry paths](personas/63-invited-staff-password-entry.md).

### Front Desk Coordinator Password Setup and Recovery

- [Read the checked staff entry paths](personas/64-coordinator-password-recovery.md).

### Event Attendee Check-in

[Open the checked anonymous event walkthrough](personas/65-event-attendee-check-in.md).

### Sponsor Report Viewer

[Open the published report walkthroughs](personas/66-sponsor-report-viewer.md).

### Lifestyle Medicine Intake Follow-up Availability

Check entry-point availability for a physician with only the reviewed Lifestyle medicine specialty. [Walkthroughs](personas/61-lifestyle-medicine-physician-intake-followup.md).

### Institutional Counselor Intake Follow-up

Find confirmed and pending visits in **IHC Today**, and add intake follow-up to the assigned confirmed appointment. [Walkthroughs](personas/62-ihc-professional-intake-followup.md).

### Psychiatrist Intake Follow-up in Session Notes

- [The assigned appointment intake follow-up](personas/60-psychiatrist-intake-followup.md) from choosing a source through reopening a saved draft.

### Psychotherapist Intake Follow-up in Session Notes

- [The assigned appointment intake follow-up](personas/58-psychotherapist-intake-followup.md) from choosing a source through reopening a saved draft.

### Psychologist Intake Follow-up in Session Notes

- [The assigned appointment intake follow-up](personas/59-psychologist-intake-followup.md) from choosing a source through reopening a saved draft.

### Counselor Intake Follow-up in Session Notes

- [Review, add, clear and save intake follow-up](personas/57-counselor-intake-followup.md) for an assigned appointment.

### Coach Intake Follow-up in Session Notes

- [Add, clear, save and reopen intake follow-up](personas/56-coach-intake-followup.md) for an assigned appointment.

### Company Administrator Institutional Roster and Training Evidence
- `/admin/ihc-roster` and `/admin/ihc-workplan` — Review synthetic rosters and track roster-backed workshop evidence. [Task guide](personas/55-company-administrator-institutional-roster-training.md).

### Company Administrator Institutional Workplan Print
- `/admin/ihc-workplan` — Print current and future workplans from the quantitative preview. [Print task guide](personas/54-company-administrator-institutional-workplan-print.md).

### Company Administrator Institutional Workplan Registers
- `/admin/ihc-workplan` — Delivered field interventions, submitted monthly and quarterly reports, and workshop designations ([task guide](personas/53-company-administrator-institutional-workplan-registers.md)).

### Company Administrator Institutional Workplan
- `/admin/ihc-workplan` — Brand and year, annual targets, saved quantitative preview, refresh and target clearing ([task guide](personas/52-company-administrator-institutional-workplan.md)).

### Company Administrator Membership Draft Reviews
- `/admin/configuration/self-pay-plans` — Unsent monthly limited-call, basic, unlimited-term and annual reviews, and return to editing ([Membership Draft Reviews](personas/51-company-administrator-membership-draft-reviews.md)).

### Company Administrator Self-Pay Plans
- `/admin/configuration/self-pay-plans` — Empty catalog, prepaid draft/review, saved revisions, exact-revision late-credit choices, monthly membership and retirement ([Company Administrator Self-Pay Plans](personas/50-company-administrator-self-pay-plans.md)).

### Company Administrator Brand Programs
- `/admin/brand-programs` — Draft validation, verification reload, frozen review, acknowledged publication and retained version history ([Company Administrator Brand Programs](personas/49-company-administrator-brand-programs.md)).

### Company Administrator Assessment Publication
- `/admin/assessments` — Original practice version publication, confirmation errors, automatic same-code replacement and retirement ([Company Administrator Assessment Publication](personas/48-company-administrator-assessment-publication.md)).

### Psychologist Patient-Result Release
- `/professional/assessments` — Feedback-attested release, local selection safeguards, cancellation and retained revocation ([Psychologist Patient-Result Release](personas/47-psychologist-patient-result-release.md)). Patient download authorization and delivery remain separate.

### Counselor and Coach Assessment Workspace Checks
- `/professional/assessments` — Empty draft, progress and assigned-response sections with absent recording controls ([Counselor and Coach Assessment Workspace Checks](personas/46-counselor-coach-assessment-workspaces.md)).

### Psychometrician Assessment Draft Reviews Route
- `/professional/assessments` — Exact original drafts, missing scoring, unsent/invalid entries and separate clinical/scoring/safety records ([Psychometrician Assessment Draft Reviews](personas/45-psychometrician-assessment-reviews.md)). Patient-result release and revocation remain separate.

### Psychotherapist Assessment Draft Reviews Route
- `/professional/assessments` — Exact original drafts, missing scoring, unsent/invalid entries and separate clinical/scoring/safety records ([Psychotherapist Assessment Draft Reviews](personas/44-psychotherapist-assessment-reviews.md)). Patient-result release and revocation remain separate.

### Psychologist Assessment Draft Reviews Route
- `/professional/assessments` — Exact original drafts, missing scoring, unsent/invalid entries and separate clinical/scoring/safety records ([Psychologist Assessment Draft Reviews](personas/43-psychologist-assessment-reviews.md)). Patient-result release and revocation remain separate.

### Psychiatrist Assessment Draft Reviews Route
- `/professional/assessments` — Exact original drafts, missing scoring, unsent/invalid entries and separate clinical/scoring/safety records ([Psychiatrist Assessment Draft Reviews](personas/42-psychiatrist-assessment-reviews.md)). Patient-result release and revocation remain separate.

### Company Administrator Assessment Rights Route
- `/admin/assessments` — Original-form rights records, validation, reviewed scoring protection and retained v1/new unreviewed v2 ([Company Administrator Assessment Rights](personas/41-company-administrator-assessment-rights.md)). Native rights text with a private approver identifier is checked without being pictured; real instrument rights and professional review remain separate.

### Company Administrator Assessment Drafts Route
- `/admin/assessments` — Original inactive drafts, unsent reload, item/scoring syntax checks, unreviewed revision, saved draft scoring and the exact-version pending-review gate ([Company Administrator Assessment Drafts](personas/40-company-administrator-assessment-drafts.md)). Real instrument licensing, professional review and activation remain separate.

### Company Administrator Read-Access Audit Route
- `/admin/audit` — Company-scoped covered-read metadata, bounded latest/older pages, return navigation and viewer self-auditing ([Company Administrator Read-Access Audit](personas/39-company-administrator-read-audit.md)). Row counts and page badges describe metadata rather than clients.

### Company Administrator Branch Access Route
- `/admin/branch-administrators` — Reviewed brand-scoped grants, selective revocation, reactivation, unsent review/discard, history and revalidation ([Company Administrator Branch Access](personas/38-company-administrator-branch-access.md)). A historical receipt alone does not establish current authority.

### Case Manager Care-Gap Summary Route
- `/case-manager/episodes/care-gap` — Selected assigned-brand active episode matrix, cohort withholding, reported counts, refresh and return navigation ([Case Manager Care-Gap Summary](personas/37-case-manager-care-gap-summary.md)). Withheld is not zero; these examples do not perform clinical care or episode changes.

### Case Manager Operational Episodes Route
- `/case-manager/episodes` — Assigned-brand operational queue, scoped client search, unsent/invalid reasons, tier openings, hold/reopen/close and status filtering/refresh ([Case Manager Operational Episodes](personas/36-case-manager-operational-episodes.md)). Clinical notes and actual follow-up care are separate.

### Company Administrator Case-Management Assignments Route
- `/admin/configuration/case-management` — Selected-brand operational assignments, scoped roster reads, unsent/invalid reasons and direct grant/revoke/restore changes ([Company Administrator Case-Management Assignments](personas/35-company-case-management-assignments.md)). Staff roles and clinical note access remain separate.

### Company Administrator Staff-Domain Eligibility Route
- `/admin/company-staff-domains` — Company-scoped domain eligibility for separate Coordinator/Professional grants, versioned direct saves, unused-rule disabling and read-only comparisons ([Company Administrator Staff-Domain Eligibility](personas/34-company-staff-domain-eligibility.md)). Eligibility does not create access.

### Company Administrator Cancellation Financial Cases Route
- `/admin/cancellation-refunds` — Company-wide case decisions, external-total funding findings and retained manual execution tracking ([Company Administrator Cancellation Financial Cases](personas/33-company-cancellation-cases.md)). The policy Brand/Service scope controls do not filter case queues.

### Company Administrator Cancellation Policies Route
- `/admin/cancellation-refunds` — Empty rules, unsent removal, versioned brand/service recommendations, inheritance and retained empty overrides ([Company Administrator Cancellation Policies](personas/32-company-cancellation-policies.md)). Individual financial decisions and funding/execution evidence remain separate.

### Company Administrator Booking Policies Route
- `/admin/booking-policies` — Defaults, validation, retained review drafts and separately reviewed window/currency saves ([Company Administrator Booking Policies](personas/31-company-booking-policies.md)). Staff confirmation is fixed; configuration does not establish appointment or financial outcomes.

### Company Administrator Equipment Route
- `/admin/equipment` — Empty catalog, unsent Cancel/reopen, direct tagged creation, rename, optional-tag removal and deactivation ([Company Administrator Location Equipment](personas/30-company-equipment.md)). The physical location is a prerequisite; saved configuration does not establish real inventory, booking or reservation outcomes.

### Company Administrator Rooms Route
- `/admin/rooms` — Empty catalog, unsent Cancel/reopen, direct room create/rename and deactivation ([Company Administrator Location Rooms](personas/29-company-rooms.md)). The active physical location is a prerequisite; saved configuration does not establish a booking or overlap result.

### Company Administrator Locations Route
- `/admin/locations` — Company directory read, unsent Cancel/reopen, direct physical-location save/update and deactivation ([Company Administrator Brand Locations](personas/28-company-locations.md)). Brand selection targets a definition while administrator authority remains company-wide.

### Private Company and Brand Header Route
- `/admin/brand-portals` — Private issuer defaults: read, unsent close/reopen, company save, brand inheritance/override and separate clear actions ([Private Company and Brand Document Headers](personas/27-company-document-headers.md)). Optional banking/signatory fields remain blank; payer proposals, approval and issuance are separate.

### Company and Brand Theme Route
- `/admin/brand-portals` — Separate company/brand palette editors, default-color read, unsent contrast correction/discard, direct saves and default restoration ([Company and Brand Color Themes](personas/26-company-brand-themes.md)). Editor swatches do not establish visitor delivery or publication.

### Company Brand Profile Routes
- `/admin/brand-portals` — Read a brand identity, close an unsent editor, directly save fictional public fields and clear optional contacts ([Company Administrator Brand Profiles](personas/25-company-brand-profiles.md)). Company profiles, themes and document headers are separate.
- `/admin/brand-portals/preview/[companyId]/[brandId]` — Inspect the saved name, address and phone in an administrator-only preview; it omits email and does not publish a visitor page.

### Branch Coordinator Access Route
- `/branch-administration/team-access` — Scoped existing-staff read, unsent review/discard, grant/revoke and same-assignment reactivation ([Branch Coordinator Access](personas/24-branch-coordinator-access.md)). Invitations and other roles remain separate; target MFA enrollment and actual use are not demonstrated.

### Branch Professional Configuration Route
- `/branch-administration/professionals` — Assigned-professional read, unsent review/discard, explicit rates, regular/by-appointment online hours and keep/replace copying ([Branch Professional Rates and Hours](personas/23-branch-professional-configuration.md)). Credentials, assignment and global account settings remain company-controlled prerequisites.

### Branch Formulary Preparation Route
- `/branch-administration/formulary` — Preparation read/filter, unsent reload, single revisions, worksheet preview/batch and a read-only clinical-publication boundary ([Branch Formulary Preparation](personas/22-branch-formulary-preparation.md)). The Branch administrator prepares evidence; the separately qualified psychiatrist reviewer workflow remains distinct.

### Branch Consult-Reason Route
- `/branch-administration/clinical-catalog` — Inherited read, unsent Cancel, direct create/edit/retire ([Branch Consult-Reason Catalog](personas/21-branch-consult-reasons.md)). Actual clinician selection, inherited overrides and uncertain outcomes remain separate.

### Branch Intake Route
- `/branch-administration/client-forms` — Explicit Intake selection/read, unsent draft/discard, confirmed draft save and publication with one optional question ([Branch Intake](personas/20-branch-intake.md)). Client answers/submission, other field combinations and uncertain outcomes remain separate.

### Branch Consent Route
- `/branch-administration/client-forms` — Consent read/reload, unsent draft/discard, confirmed draft save and explicit publication ([Branch Consent](personas/19-branch-consent.md)). Intake, client delivery/acceptance and legal/clinical review remain separate.

### Branch Location Route
- `/branch-administration/locations` — Default Online read/reload, unsaved draft/discard and confirmed physical-location create/edit/archive ([Branch Locations](personas/18-branch-locations.md)). Linked-record behavior, resources, actual booking and uncertain saves remain separate.

### Branch Service Route
- `/branch-administration/services` — Empty catalog read/reload, unsaved review/back-to-draft/discard and confirmed create/edit/archive ([Branch Services](personas/17-branch-services.md)). Actual booking/cancellation outcomes, other billing policies and uncertain saves remain separate tasks.

### Branch Configuration Route
- `/branch-administration` — Current read/reload, unsaved profile review/back-to-draft/discard and separately confirmed profile/booking-rule saves ([Branch Configuration](personas/16-branch-configuration.md)). Logo/contact edits, other branch modules and uncertain outcomes remain separate tasks.

### Branch Administrator Authentication Route
- `/branch-administration` — Checked sign-in destination for one explicit Branch administrator grant; see [Branch Administrator Authentication](personas/15-branch-administrator-authentication.md). Configuration saves and delegation are separate tasks.

### Platform Company Access Route
- `/admin/company-admins` — Unavailable grant/reactivation picker, native reasoned revocation of a prepared company grant and recent revocation history ([Platform Company Administrator Access](personas/14-platform-company-administrator-access.md)).

### Platform Clinical Review Route
- `/platform/clients/[clientId]/notes` — Read-only plain training note and retained versions, native refresh and known empty history for the captured platform account; other note formats remain separate ([Platform Administrator Clinical Review](personas/13-platform-administrator-clinical-review.md)).

### Administration, Accounting, IHC & BI Reporting Routes
- `/admin/configuration/formulary` & `/admin/configuration/prescription-authority` — 1-click PH Psychiatric Starter Formulary & clinical approval ([Manual 03](manuals/03-clinical-workflows-and-prescribing.md))
- `/admin/hmo-payer-review`, `/admin/cancellation-refunds`, `/staff/payments`, `/staff/reports/ar-payout-reconciliation` — HMO invoicing, journal accounts, refunds & `R28` reconciliation ([Manual 08](manuals/08-accounting-invoicing-and-payouts.md))
- `/admin/learning-hub` — Psychoeducation & blog publisher ([Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md))
- `/admin/ihc-workplan` & `/admin/ihc-roster` — ABC Bank IHC OS & `R14`–`R21` reports ([Manual 05](manuals/05-ihc-and-case-management.md))
- `/staff/reports` & `/admin/reports-studio` — Executive/Clinical/Commercial reports (`R01`–`R30`) & No-Code Report Studio ([Manual 06](manuals/06-reporting-and-analytics-guide.md))
- `/admin/organization-structure`, `/admin/brands/new-wizard`, `/admin/brand-portals`, `/sites/[company]/[target]` — SaaS tenant provisioning, entitlements (`WP-20`) & white-label brand launch ([Manual 10](manuals/10-saas-clients-and-tenant-onboarding.md))
- `/admin/configuration/*` — 6-layer policy registry, specialty track protocols, statutory sales & technical reference ([Manual 11](manuals/11-configurations-and-reference.md))

---

## 3. Compliance & Regulatory Reference Map

| Regulation / Standard | Where Enforced | Documentation |
| :--- | :--- | :--- |
| **RA 10173 (PH Data Privacy Act)** | PostgreSQL RLS, Zero-PII helpline, $k \ge 5$ anonymity | [Developer Deck](decks/02-engineering-and-developer-deck.md) · [Manual 06](manuals/06-reporting-and-analytics-guide.md) |
| **RA 6675 (PH Generics Act) & DDB S2** | Generic-first `eRx` + controlled substance safeguards | [Manual 03](manuals/03-clinical-workflows-and-prescribing.md) · [Psychiatrist Guide](personas/03-psychiatrist-and-prescriber.md) |
| **RA 10029 (PH Psychology Act)** | Dual `RPm` + `RPsy` PRC/PTR signatures & feedback lock | [Manual 04](manuals/04-assessments-and-specialty-tracks.md) · [Psychologist Guide](personas/04-psychologist-and-psychometrician.md) |
| **RA 9994 / RA 10754 (Senior & PWD)** | 20% discount + 12% VAT exemption calculator | [Manual 02](manuals/02-scheduling-and-hmo-operations.md) · [Finance Guide](personas/08-hmo-billing-and-finance-officer.md) |


---

← Previous: [Glossary](GLOSSARY.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Visual Guide](VISUAL_GUIDE.md) →
