# MH-Clinic Knowledge Base, Training Manuals & Architecture Decks

> **Navigation:** [Short Deck Library](decks/04-persona-feature-library.md) · [Master Index](INDEX.md) · [Getting Started](GETTING_STARTED.md)
>
> **Doc ID:** `MHD-HOM-01` · **Type:** Reference · **Audience:** Everyone · **Revised:** 2 December 2026 · All examples use synthetic data.

Welcome to the official public documentation, knowledge base, role-based training manuals, and presentation decks for **MH-Clinic** — an enterprise mental health, integrative medicine, and institutional counseling (`IHC`) scheduling, clinical documentation, billing, and BI platform.

> [!NOTE]
> **Scope & Privacy:** All examples, screenshots, and lab exercises in this repository use **synthetic data only** and contain zero real patient PHI, live credentials, or private infrastructure secrets.

Staff standard operating procedures live in the internal operator documentation.

> [!TIP]
> **New here?** Start with [**Getting Started**](GETTING_STARTED.md) ([Filipino / Taglish draft — needs native-speaker review](GETTING_STARTED_FIL.md)) to find your path by role, or read the [**FAQ**](FAQ.md).

---


## Find a guide

Start in the application where you do the work. Use the role shown in that application and choose the task and outcome you need.

| Application | Where to start |
| :--- | :--- |
| Clinic | [Find your Clinic role](GETTING_STARTED.md#1-pick-your-path). If staff reviewed a guardian case, start with [guardian appointment and verification handoffs](personas/09-client-patient-and-guardian.md#checked-guardian-appointment-and-verification-handoffs). |
| Accounting | [Check the grant for your selected Accounting book](manuals/08-accounting-invoicing-and-payouts.md#isolated-role-opening-journal-and-register-paths). Bookkeepers can start with [Preview an opening journal](decks/persona-features/0466-bookkeeper-preview-an-opening-journal-with-isolated-bookkeeper-access.md). |
| CRM | [Check your standalone CRM workspace role](manuals/09-crm-inquiries-and-outreach.md). Managers can start with [Import a reviewed contact CSV](decks/persona-features/0421-crm-manager-import-the-ready-contact-row-from-a-reviewed-csv.md). |

Use the [short deck library](decks/04-persona-feature-library.md) for any other checked path. Download and extract the repository to search the HTML library by application, role, task words, or document ID. Open `decks/persona-features/index.html` from the extracted folders.

The library has checked **1,968 / 1,968** paths in the current plan for Clinic, Accounting and CRM. [Process, flow and capture findings](PROCESS_FINDINGS.md) gives Engineering and Solutions the observed issues, evidence gaps and suggested follow-up. A [sortable CSV](decks/persona-features/process-findings.csv) contains the same register.

## Contents

- [Getting Started](GETTING_STARTED.md) · [Pagsisimula (Filipino / Taglish draft)](GETTING_STARTED_FIL.md)
- [Client, Patient & Guardian Guide (Filipino / Taglish draft)](personas/09-client-patient-and-guardian-fil.md)
- [FAQ](FAQ.md)
- [Quick Navigation](#quick-navigation)
  - [Presentation Decks](#1-presentation-decks-decks)
  - [System Manuals](#2-comprehensive-system-manuals-manuals)
  - [Persona Guides](#3-role-based-persona-guides-personas)
  - [Training Labs & Onboarding](#4-training-labs--onboarding-training)
- [Glossary](GLOSSARY.md)
- [Visual Guide Review](DECK_REVIEW.md)
- [Security](SECURITY.md)
- [Master Index](INDEX.md)
- [Visual Guide](VISUAL_GUIDE.md)
- [Document Register](DOCUMENT_REGISTER.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Standards](STANDARDS.md) · [Accessibility](ACCESSIBILITY.md)
- [Platform Architecture Overview](#platform-architecture-overview)
- [Visual Highlights](#visual-highlights-synthetic-training-captures)

---

## Quick Navigation

[**Start with the Visual Guide**](VISUAL_GUIDE.md) for screenshots organized by task. Each example comes from synthetic training.

### 1. Presentation Decks (`decks/`)

For one persona and one task, start with the [Persona and Feature Short Deck Library](decks/04-persona-feature-library.md). It provides browser presentations, PDFs, editable PowerPoint files and Markdown, and a tracker for current coverage and formats. New paths can show pending status while they are being prepared.

Clinic note guides separate saving a draft, saving changes, finalizing and appending a reasoned correction for six professional personas with authorized assignments. Each uses its own fictional appointment and saved version history; note finalization does not attest that a consultation occurred.

Specialty prerequisite guides distinguish a pending profile from reviewed credential evidence, a recent-verification stop and a retained revocation. These examples do not activate access, schedules or clinical signing.

Dietitian guides show the assigned nutrition chart, a saved unsigned draft and the incomplete-signing boundary. Their fictional values are record examples, not clinical advice.

Neurologist and medical acupuncturist decks distinguish dedicated chart entry, saved fictional drafts and incomplete-signing states. Recorded zero, count discrepancies and unresolved screening are shown as record states, without clinical interpretation or procedure instructions.

Protocol-reference decks separate administrator draft preparation, clinical publication and retirement, and current chart choices. They also show the preparation/review workspace boundaries and keep references separate from consent and procedure recording.

Accounting obligation guides distinguish owner and finance administrator record changes from five read-only grant combinations. Separate decks cover overdue filters, retained completion history and past calendar cutoffs; the calendar records team-entered evidence and does not submit filings or calculate legal deadlines.

Receivable/payable guides separate posted-document registration, unissued invoice review, cancelled numbering and a saved internal invoice number. Dated aging and empty-cutoff views have their own guides; settlement-type guidance does not demonstrate an allocation or external issuance.

Settlement decks separately show saved credit, offered receipt, supplier-payment and refund allocations, journal-availability and refundable-cash rejections, exhausted receipt choices and retained history. A further comparison keeps an original internal invoice total distinct from the changing open balance.

Finance Intake decks distinguish source mapping, manual staging, independent acceptance or rejection, exact-source searches, empty evidence matches and saved journal links. Native reversal preparation/posting, reversed-evidence review, reasoned replacement and a two-entry evidence history have separate guides; a staged receipt does not prove cash collection. Separate source-control guides show pause and resume receipts, retained earlier events, staging availability and a reviewer’s two-entry status history.

Opening-import guides separate unsaved row checks, header and formula recovery, invalidated save controls, retained drafts, missing posted batches, exact-source reconciliation, equal-total source mismatches, scoped downloads and independent signoff.

Receipt-period guides distinguish current review-state groups, separate collection/refund amounts, empty or reversed date ranges, review-only access and a checked export under combined grants. Event-date scope is separate from historical status, and staged amounts do not establish cash settlement.

Separate Finance Intake access guides verify owner-only, Finance administrator-only and Auditor-only cases. Existing source records remain readable, while source configuration, journal preparation and independent receipt review have distinct controls.

HMO settlement guides separate missing receivables, mismatched files, saved drafts, independent evidence review and posting with retained allocations. The example uses a matching synthetic fixture; it does not demonstrate a Clinic export or authenticate real deposit or certificate evidence.

Three separate no-withholding guides cover a blank withholding-account selection, independent reason-only review and posting with one payment allocation. This is a separate fictional record, not a change to the earlier withholding example.

Five HMO entrance guides distinguish public information, published branch navigation, alternative sign-in options, the assigned program and recovery from an unmatched branch. Reaching an entrance or selecting a program does not submit or confirm a consultation request.

Five request-preparation guides distinguish paste preview and application, incomplete-preference validation, a saved **Requested** record, empty-filter recovery and a missing statement link. A recorded request does not send invitations, reserve an appointment or establish **Confirmed** status.

Nine statement guides cover an empty completed-visit period, fictional invoice previews and downloads, review before saving, recovery of the same save, submission, and a separate assigned payer’s review, download and retained confirmation. The sample rates are fictional; payer confirmation is separate from invoice issuance or payment.

Seven invoice and remittance guides distinguish missing terms, review before issuance, one retained fictional invoice, its native download, and separate evidence preparation, recording and file downloads. The synthetic files illustrate retention; they do not authenticate financial documents or establish bank settlement or Accounting posting.

Eight terms guides distinguish service-rate and document-setting proposals, input validation, the preparer’s absent review controls and another administrator’s retained revision after review. Flat-rate values, issuer details, numbering and percentages are fictional. These guides do not establish real commercial or tax approval, issue invoices or post to Accounting.

Six case-coordination guides distinguish coordinator readiness review from explicitly assigned case episodes, saved tier updates, empty-filter recovery, a privacy-withheld care-gap snapshot and unavailable access after revocation. Fictional tier choices illustrate the controls and retained state; they do not teach clinical triage or grant clinical-note access.

Nine shared-plan and milestone guides distinguish unsaved preparation, persistent saved readback, a psychologist’s read-only recipient view, dated Completed/Voided history, dependent task unassignment and saved membership withdrawal. Plan membership, task assignment, milestone evidence and clinical-history access remain separate; all coordination examples and qualification records are fictional.

Twelve current integration-status guides distinguish collection, refund and referral outcomes from performing financial or referral actions. Separate examples show an invalid refund reference and recovery after a simulated destination read failure, with the same source retained.

Seven appointment-outreach guides distinguish missing appointment context, empty history, unsaved preparation, retained follow-up and other-contact requests, same-request recovery after a simulated lost response and unavailable scope rechecking. Recording a request in Clinic remains distinct from downstream delivery, attempted contact and client contact.

Nine separate outreach-status guides cover unconfirmed delivery, receipt, recorded contact outcomes, a held status read, simulated browser-read recovery, setup-required status and retained history on a separately closed appointment. Their combined administrator, coordinator and professional grants are explicit; current status reads remain distinct from recording requests, contact or clinical care.

Fourteen Accounting configuration guides separate unsaved settings, rejected time-zone feedback and retained saves from branches, numbering, reporting dimensions and declared filing profiles. Owner-only and Finance administrator-only selected-book scopes have distinct native examples, with fictional configuration values and no invoice issuance, posting or compliance-verification claims.

Twenty posting-rule guides separate unsaved proposals, saved drafts, below/at-threshold comparisons, author publication boundaries, reasoned withdrawal, independent publication, empty review queues and dated published-rule reads. Owner-only, Finance administrator-only and Finance approver-only grants have distinct checked examples; policy values are fictional.

The simplified remittance uploads demonstrate retention; readable PDF contents are not illustrated.

Three CRM Administrator controls reuse checked Manager-grant, reviewed-pair merge and declined-retention guides. The coverage map records these examples and their checked scope. Other combinations can be considered when a new workflow is identified.

Seventeen CRM directory guides now cover fictional organization/contact creation, matching searches, empty-result recovery, directory-owner changes and Read-only boundaries. Exact standalone membership states are checked; the same peer account is used sequentially for Manager, Member and Read-only examples.

Three standalone CRM workspace-creation guides distinguish Administrator, Manager and Member starting states in an existing workspace from Administrator access in a separately created workspace. Original membership remains unchanged.

Fourteen CRM pipeline and scope guides now cover an open stage, three explicit-date lead records, role-scoped Due today/Overdue queues, Read-only writer boundaries and separate workspace creation from a Read-only starting state. Team and owned-lead views remain distinct.

Eight CRM contact-data guides separate Manager CSV preview/import and reviewed-pair merge from unavailable Member import and Manager/Member retention recording. Read-only controls and retained contact ownership have their own illustrated boundary; previews remain distinct from committed changes.

Eighteen CRM reporting guides distinguish four exact roles’ current totals, earlier activity periods, empty-stage filters and actual scoped CSV downloads. Administrator and Manager selected-owner reports have separate guides. Current totals remain distinct from selected-period activity.

Eleven CRM connection and handoff guides now separate Active configuration, saved and removed received-status links, a retained default assignee and Disconnected history from exact-role control boundaries. Three writer roles have their own short-lived Accounting party-reference guides; reference creation remains separate from Accounting import.

Nine Accounting chart and access guides now distinguish isolated owner and Finance administrator setup from Bookkeeper, Finance approver and Auditor reading and control boundaries. Fictional account and period saves retain their own receipts and reopened results; journal lifecycle tasks remain separate.

Thirteen isolated-role journal and register guides now separate Bookkeeper preview/validation, changed-input review, draft saving and posting from another Finance approver’s recorded approval. Three roles have their own posted-register reads, with separate empty-range recovery, date-order validation and account-filter guides.

Twenty-two financial-report and preview guides now separate five report types across Bookkeeper, Finance approver and Auditor access. Explicit opening-only figures, earlier-period recovery and reader preparation boundaries remain distinct from an unsaved Bookkeeper capital-contribution preview and its changed-memo refresh.

Eight exact-reader guides add Auditor subledger balances, earlier-cutoff recovery and unavailable registration/allocation controls. Finance approvers and Auditors have separate unrecorded-draft and retained-internal-invoice paths; their reads do not record a number or issue an invoice.

Sixteen payroll-core guides distinguish an isolated Payroll operator, a reviewer with both required grants and unavailable Bookkeeper payroll access. Employee entry, inclusive end dates, draft overlap, discard/replacement, independent review, missing posted evidence, exact journal linking and scoped recovery remain separate from payment or remittance.

Twelve contribution and remittance guides separate supplied-schedule previews and JSON recovery, empty and posted comparisons, deduction allocation, agency and combined receipts, correction history and saved-receipt reconciliation. The isolated Finance approver has an unavailable Payroll guide; successful reconciliation explicitly uses both reviewer grants. Recording synthetic evidence does not send a payment or agency submission.

Twelve reviewed-contribution guides distinguish administrator preparation, independent Finance approver review, current owner-recorded reviewer designation and signoff, Payroll operator preview eligibility, date recovery, acceptance without activation, revocation and fresh-signoff renewal. The illustrated schedules and qualification references are synthetic; a usable reviewed preview does not make the statutory module active.

Twelve book-income, tax-review and certificate-prerequisite guides distinguish empty fiscal-year and quarterly reports, current setup warnings, temporary adjustment feedback and recalculation, period recovery, empty withholding summaries and different reviewer/Bookkeeper lookups. An empty report does not establish complete historical records or tax due; a temporary worksheet saves no journal.

Eight published-rule and organization-scope guides verify separate Bookkeeper and Auditor reads, date recovery and unavailable sample comparison. A standalone Finance administrator account has separate missing-name and successful organization-creation guides: ownership in the new organization leaves its original book grant unchanged.

Eighteen standalone Accounting recovery guides cover six separate personas: request a reset link, correct mismatched passwords, and explicitly save and sign in again with unchanged book access. Password values are concealed. The conditional request acknowledgement does not establish account existence or real inbox delivery; the captures use a synthetic email relay.

Seven book-invitation and explicit-grant guides distinguish an isolated Finance administrator’s Bookkeeper grant from sending invitations. Owner and Finance administrator each have separate send, duplicate-request and revocation guides. Synthetic-relay acceptance is separate from account setup, real inbox delivery and a book-role grant.

Fourteen Clinic connected-entry guides distinguish five successful explicit-role mappings, an owner-only Bookkeeper-mapping mismatch, six missing-handoff returns to standalone Accounting, and owner opt-in/disconnect. The synthetic evidence starts at the Accounting destination link; Clinic source launch, mapping approval and identity challenges are not pictured.

Two standalone Finance administrator setting guides independently enable approved Clinic mappings and disconnect Clinic access, with exact nonowner access and retained reload states. Original administrator and owner grants remain unchanged; these two setting walkthroughs do not open a connected viewer.

Five standalone invitation-recipient guides separate missing-link recovery, local password mismatch, successful identity setup, separate sign-in and member-ID reading, and rejection of an already-used link. The recipient has no book role or ownership. Six role-labeled setup candidates map to this shared identity step without implying future access.

Three exact-role reconciliation-entry guides independently show Bookkeeper, Finance approver and Auditor accounts in a fresh fictional book. Empty bank-statement and account lists, an unconfigured period selector and retained grants remain distinct from reconciliation, close readiness or export authority.

Five CRM party-reference guides distinguish an exact Bookkeeper’s selected-receivable link, cleared input after changing documents and rejected invalid input from an Auditor’s unlinked and retained-link reads. Synthetic references enter at Accounting; no CRM source launch is illustrated.

Five statement-review and closed-period guides distinguish Bookkeeper preparation from timing-review authority, known-record Owner/Finance administrator access limits, and an isolated Auditor’s successful encrypted close-pack download.

Six supplier-withholding guides separate single-bill and corrected multi-bill evidence links, an inconsistent-batch rejection, Bookkeeper Payables application, and an already-applied result that creates no duplicate allocation.

Four received-withholding guides distinguish Bookkeeper certificate recording, a duplicate refusal, an excessive credit-usage refusal and a separate independent reviewer’s valid link to an existing posted credit line.

Three specialist routing guides show the known assigned appointment in My schedule, an unavailable generic Session notes link, and the actual offered Neurological exam, Nutrition chart or Acupuncture chart destination. Each uses a separate fictional specialist and stops before clinical editing or signing.

Two Clinical history guides independently show a Counselor and a Coach opening the assigned client record, selecting its Session notes section and reading their own retained versions after reload. The reading task creates no clinical submission; the earlier basic-note saves are separate prerequisites.

Three specialist Clinical history guides separately show its unavailable page, the still-visible assigned appointment in My schedule and the actual offered Neurological exam, Nutrition chart or Acupuncture chart. The captured Professional plus reviewed-specialty booking setup has no additional general clinical qualification or broad client care access.

Four authenticator guides separately show Company administrator and Coordinator enrollment and the inline challenge during later password sign-in. Each account’s existing company or brand scope remains unchanged. Safe web-control images conceal private authentication values; external app screens and other verification methods remain separate.

Two separate identity-recheck guides show Company administrator and Coordinator following **Verify MFA again** from **Staff passkeys** through **Verify your identity** and back. The accepted authenticator code retains the destination after reload; existing staff scope and the empty passkey list stay unchanged. Passkey registration and other identity-check purposes remain separate tasks.

Six passkey guides separate registration, sign-in and confirmed removal for Company administrator and Coordinator. Each uses a virtual training device and checks native saved credentials, verified sessions and retained outcomes. Real device, chooser, biometric and browser confirmation-dialog screens are not pictured; existing staff scope and authenticator enrollment stay unchanged.

Six Company oversight viewer guides independently check authenticator setup, inline password verification, a separate identity recheck, and virtual training passkey registration, sign-in and removal. Native sign-in returns to **Cross-brand oversight** with **COMPANY OVERSIGHT / READ ONLY**, retaining the existing company-wide grant. These authentication guides do not cover the full oversight workspace or client-record tasks.

Five Company oversight viewer record guides check matching filters, empty-search recovery, structured client identity history, the exact-evidence disclosure and Next/Previous pagination. Brand and Search reset on reload; record-page offsets persist. The captured client has 27 fixture-generated identity-history records, which remain unchanged throughout the read-only tasks.

Three Platform administrator guides separate a saved plain training note and retained versions, native Reload notes and a known empty client history. The exact platform-only account has no additional clinical role. The original fictional wording and correction remain unchanged; the reader offers no editing or Request access workflow, and other note formats remain separate.

Four Platform administrator guides separate an unavailable initial grant, the actual reasoned revocation of a prepared fictional company grant, unavailable reactivation, and the native recent revocation-history record. The empty account picker prevents a pictured grant or reactivation; other grants stay unchanged. The company picker does not filter recent history.

Five HMO scheduler guides check password access to one assigned program, the authenticator-setup boundary, the actual offered sign-out/password recheck, and virtual passkey registration, sign-in and removal. This HMO-only account has no required authenticator enrollment or MFA verification receipt; its contract grant stays unchanged and no consultation request is created.

Six Branch administrator guides separate authenticator enrollment, the inline password challenge, the offered passkeys-purpose identity recheck, and virtual passkey registration, sign-in and removal. This exact account has one explicit branch grant; native verified sessions retain the same assigned branch and leave its grant and configuration unchanged.

Four Branch administrator configuration guides check current read/reload, returning a review to an unsaved draft and confirmed discard, and actual separately confirmed public-profile and booking-rule saves. Matched native receipts, retained reopened values and unchanged other branches, appointments and grant are checked for one explicitly assigned fictional branch.

Five Branch administrator service guides check an empty catalog read/reload, an unsaved review/back-to-draft/discard and actual separately confirmed create, edit and archive commands. Matched receipts and retained reload/reopened values are checked for one assigned fictional branch; existing appointments, professional rates, other branches’ services and the grant remain unchanged.

Five Branch administrator location guides check the default Online read/reload, an unsaved review/back-to-draft/discard and actual separately confirmed physical-location create, name/time-zone edit and archive. Matched receipts and retained reload/reopened values are checked for one assigned fictional branch; its default Online definition, other branches, existing appointments, availability rules, calendar blocks and grant stay unchanged.

Four Branch administrator consent guides distinguish initially unpublished read/reload, an unsent review/back-to-draft/discard, confirmed unpublished draft save and explicit publication of the same version. Native previews, matched receipts and retained content/reasons are checked for one assigned fictional branch; intake, existing client answers/decisions, appointments and grant remain unchanged.

Four Branch administrator Intake guides check explicit document selection/read, unsent review/back-to-draft/discard, a confirmed unpublished draft save and explicit publication with one optional preferred-name question. Native previews keep its answer empty and disabled; reload plus Intake reselection retains the definition. Separate Consent, existing client answers/decisions, appointments and grant remain unchanged.

Five Branch administrator consult-reason guides check inherited catalog read/reload, cancelling an unsent draft, and three direct saves: create, edit and retire. Native receipts and reload retain the same reason and availability; other scopes and grant stay unchanged; note/version/appointment tables stay empty. Actual clinician selection and clinical record writes are separate.

Seven Branch administrator formulary guides check preparation read/filter, unsent reload, single-item revisions, local worksheet preview, a two-row preparation batch and the separate clinical-publication boundary. Saved entries remain Awaiting review. All product names, references and classifications are fictional; no regulatory verification, clinical publication or prescription is demonstrated.

Seven Branch administrator professional-configuration guides check an already-assigned fictional counselor: unconfigured read, unsent review/back/discard, explicit rates and regular online hours, explicit zero payout, by-appointment hours and separate keep/replace copying. Copying stays local until review and confirmation; no appointment or actual payment is created.

Five Branch administrator coordinator-access guides check scoped read, unsent review cancellation and separate discard, confirmed grant/revoke and reactivation of the same assignment. Other roles and branches stay unchanged. The target remains not MFA-enrolled; granting an eligible existing staff account does not demonstrate using coordinator access.

Five Company administrator brand-profile guides check saved identity, unsent editor close/reopen, direct save, administrator-only preview and optional-contact removal. Company authority stays company-wide; the preview does not publish a visitor page. Company and other-brand profiles stay unchanged.

Six Company administrator theme guides check defaults, unsent low-contrast correction/discard and separate brand/company palette saves and resets. Editor contrast feedback does not establish visitor-page appearance, publication, inheritance or whole-page accessibility.

Seven Company administrator private-header guides check empty defaults, unsent discard, company save, brand inheritance/override and separate clear actions. Fictional issuer labels are defaults for later proposals, not legal verification, payer approval or invoice issuance.

Five Company administrator location guides check the default Online definition, unsent Cancel/reopen, direct physical-location create/edit and deactivation with retained history. The company editor has no separate review confirmation; location definitions remain separate from rooms, availability and appointments.

Five Company administrator room guides check an empty catalog, unsent Cancel/reopen, direct creation, rename and deactivation with retained history. The selected brand and preconfigured physical site are pictured; room configuration remains separate from appointment booking and overlap checks.

Six Company administrator equipment guides check an empty catalog, unsent Cancel/reopen, creation with a fictional tag, rename, separate tag removal and deactivation with retained history. The selected site is pictured; configuration remains separate from real inventory and appointment reservations.

Six Company administrator booking-policy guides distinguish default reads, invalid horizon and cross-field drafts, retained edits after review, reviewed window saves and a separate policy-currency save. Actual booking, cancellation and financial outcomes remain separate.

Seven Company administrator cancellation-policy guides check empty reads, unsent rule removal, brand recommendation saves, service inheritance, a separate override and clearing its rules while retaining the policy and history. Actual case decisions, funding and external financial actions remain separate.

Twelve Company administrator cancellation-case guides cover pending reads, an unsent draft, no-refund/refund decisions, positive and explicit-zero funding, retained external evidence, failed follow-up, resume, reconciliation, zero-action closure and read-only filters/refresh. All evidence is synthetic manual tracking; actual bank/provider settlement or money transfer is not demonstrated.

Seven Company administrator staff-domain guides check scoped reads, unsent reload choices, invalid input, Coordinator eligibility and unused-rule disabling, a separate Professional rule and read-only comparisons. Eligibility does not configure authentication or grant staff or clinical access.

Seven Company administrator case-management assignment guides check unassigned/empty rosters, unsent brand switching, whitespace-only reason validation and direct grant/revoke/restore changes. The underlying staff role stays unchanged and clinical note access remains separate.

Twelve Case manager operational episode guides cover empty reads, search, unsent/invalid reasons, four tier openings, hold/reopen/close changes and queue filtering/refresh. Existing staff access and a separate case-management assignment are required; the examples are not clinical recommendations or completed follow-up care.

Ten Case manager care-gap summary guides cover eligible reported counts, withheld small and complementary cohorts, repeated-client episodes, closed exclusion, refresh and scoped navigation. All examples are read-only synthetic fixtures. Withheld for privacy is not zero, and reported values count active episodes rather than unique clients.

Nine Company administrator branch-access guides cover unsent reviews and discard, a two-brand grant, selective revocation, reactivation, retained history and settled revalidation. Explicit confirmation, verified historical receipts and fresh current access are separate checks; other staff and clinical permissions stay separate.

Five Company administrator read-audit guides cover metadata interpretation, the latest company page, older entries and reload, return to latest entries and an earlier viewer self-audit. The page counts 50 and 15 metadata entries; the source directory count is 3 returned objects, not clients.

Eight Company administrator guides cover original inactive assessment drafts, unsent reload, item/scoring JSON syntax, same-version unreviewed revision, draft scoring and the pending-review gate. The fictional form remains v1 Draft; no real clinical instrument, rights/professional review, activation or retirement is demonstrated.

Seven Company administrator guides cover original-form rights fields, unsent reload, mismatched confirmation, whitespace-only references, a retained rights record, rejected reviewed-scoring changes and a separate unreviewed v2. Both versions remain inactive; professional reviews, real instrument rights, activation and retirement are separate.

Nine Psychiatrist guides cover exact original draft inspection, missing scoring, unsent reload, mismatched confirmation, whitespace references, separate clinical/scoring records and both safety choices. All practice versions remain inactive; real clinical validity, rights, response workflows and patient-result release remain separate.

Nine Psychologist guides cover exact original draft inspection, missing scoring, unsent reload, mismatched confirmation, whitespace references, separate clinical/scoring records and both safety choices. All practice versions remain inactive; real clinical validity, rights, response workflows and patient-result release remain separate.

Nine Psychotherapist guides cover exact original draft inspection, missing scoring, unsent reload, mismatched confirmation, whitespace references, separate clinical/scoring records and both safety choices. All practice versions remain inactive; real clinical validity, rights, response workflows and patient-result release remain separate.

Nine Psychometrician guides cover exact original draft inspection, missing scoring, unsent reload, mismatched confirmation, whitespace references, separate clinical/scoring records and both safety choices. All practice versions remain inactive; real clinical validity, rights, response workflows and patient-result release remain separate.

Two Counselor and Coach guides distinguish empty draft, progress and assigned-response sections. Each account is checked separately; absent recording controls are not counted as a successful review, and empty text is not a zero score or a global absence claim.

Nine Psychologist guides cover explicit patient-result release: visit and attestation safeguards, changing selection, unsent reload, release, current status, cancelled and confirmed revocation, and retained revoked status. Synthetic compatibility fixtures do not establish real clinical validity, actual feedback or patient downloads.

Eight Company administrator guides cover original assessment publication and retirement: exact-version controls, unsent reloads, corrected confirmation errors, first publication, newer-version replacement and explicit retirement. Prepared fictional reviews do not establish real clinical readiness; retired cards remain stored while excluded from the refreshed list.

Twelve Company administrator guides cover brand-program draft guards, in-app verification, frozen review, unsent editing/discard, two acknowledged publications and retained history. The examples distinguish defaults and local drafts from published versions; existing-request behavior and booking admission remain separate.

Fourteen Company administrator guides distinguish unsent self-pay drafts, duplicate-service correction, frozen review, saved bundle revisions, signed exact-revision late-credit policies, one monthly membership and retained retirement. Catalog terms remain separate from purchases, payments, client credits and issued helpline access.

Five additional Company administrator guides show unsent monthly limited-call, basic, unlimited-term and annual membership reviews, plus return to the retained annual draft. Complete review and learning-control close-ups distinguish chosen terms from a saved catalog plan or granted benefits.

Use the [reviewed screenshot index](decks/persona-features/screenshots.md) to find supporting close-ups and their related task guides. The searchable HTML gallery works offline with the extracted repository.

Accounting examples distinguish balanced previews, saved drafts, independent approval and posting. Separate payroll guides explain preparation, review and linking a matching posted journal; each guide identifies its required book access and the result to check. Bank guides cover CSV import and header recovery, offered-line matching, independent reconciliation, reopening and match removal. Period guides distinguish setup, current readiness blockers, closing, reopening and saved close checks. Statutory-preparation guides distinguish draft and schedule inputs, independent review, owner designation, accountant signoff and acceptance awaiting release. Separate access guides show the isolated book roles, payroll-only unavailable view and a current designation with missing signoff prerequisites.

| Audience | Document | What It Covers |
| :--- | :--- | :--- |
| **Executives, Sponsors & Clinical Directors** | [Executive Introduction Deck](decks/01-executive-introduction-deck.md) | Platform vision, 3-brand architecture (`MindWell.PH`, `Aventus`, `ABC Bank`), 6-wave capabilities (`WP-01`–`WP-32`), Philippine regulatory compliance, and ROI. |
| **Engineers & Developers** | [Engineering & Developer Deck](decks/02-engineering-and-developer-deck.md) | Next.js + PostgreSQL 15/16 RLS security model, `SECURITY DEFINER` RPCs, `expectedRevision` CAS, `AG-UI 1.0`, migration portability, and CI verification. |
| **Clinicians, Staff & Operations** | [Clinical & Operations User Deck](decks/03-clinical-and-operations-user-deck.md) | Visual end-to-end walkthrough from inquiry $\rightarrow$ booking $\rightarrow$ intake $\rightarrow$ `SOAP`/`5Ps`/`eRx` $\rightarrow$ billing/HMO $\rightarrow$ `R01`–`R30` analytics. |

### 2. Comprehensive System Manuals (`manuals/`)
| # | Manual | Key Topics |
| :---: | :--- | :--- |
| **01** | [Getting Started, Auth & Mandatory MFA](manuals/01-getting-started-and-mfa.md) | Google SSO, staff passwords, TOTP/Passkey MFA, idle timeouts, and RBAC boundaries. |
| **02** | [Scheduling, Waitlist & HMO Operations](manuals/02-scheduling-and-hmo-operations.md) | 8-Gate Booking Simulator, planned hours, waitlist backfill, and 7-step Aventus HMO SOA/SI/BIR 2307 flow. |
| **03** | [Clinical Workflows, MSE, `eRx` & Certificates](manuals/03-clinical-workflows-and-prescribing.md) | `MHCLINIC-SOAP/3`, 14-domain MSE, `ICD-10-CM`/`ICD-11`, `C-SSRS` Safety Plan, RA 6675 `eRx`, and QR `MedCerts`. |
| **04** | [Assessments (`DSM-5-TR`) & Specialty Tracks](manuals/04-assessments-and-specialty-tracks.md) | 68 `DSM-5-TR` Section III measures, dual `RPm`+`RPsy` evals, `Lifestyle Rx`, `Neuro`/`RND`/`CMA` tracks. |
| **05** | [ABC Bank In-House Counseling (`IHC`) & Case Mgmt](manuals/05-ihc-and-case-management.md) | `IHC Today`, client codes, roster/`.ics` import, `SOAP <-> 5Ps`, 27-subtopic taxonomy, and `MDT` hub. |
| **06** | [BI Dashboards, `R01`–`R30` Reports & Studio](manuals/06-reporting-and-analytics-guide.md) | Complete guide to all 30 turnkey reports (`R01`–`R30`), Report Studio, $k$-anonymity ($k \ge 5$), and exports. |
| **07** | [Anonymous Helpline, Learning Hub & AI Coordinator](manuals/07-helpline-learning-hub-and-ai-coordinator.md) | `WP-31` zero-PII helpline (`ANON-xxxx`, `L1`–`L4`), `/learn` hub, `WP-32` `AG-UI` Co-Pilot, and Telehealth Scribe. |
| **08** | [Accounting, Invoicing & Journal Mapping](manuals/08-accounting-invoicing-and-payouts.md) | HMO payer review, SOA/SI drafts, journal accounts, `BIR 2307` remittance, refunds, and `R28` payout reconciliation. |
| **09** | [CRM, Inquiries, Outreach & Corporate Events](manuals/09-crm-inquiries-and-outreach.md) | Inquiry pipeline, professional matching, proactive outreach queues, waitlist backfill, and corporate events. |
| **10** | [SaaS Clients, Multi-Tenancy & Brand Onboarding](manuals/10-saas-clients-and-tenant-onboarding.md) | `/admin/organization-structure`, `WP-20` entitlements, brand launch wizard, white-label portals, and RLS tenant isolation. |
| **11** | [System Configurations & Technical Reference](manuals/11-configurations-and-reference.md) | `/admin/configuration` sub-modules, 6-layer policy hierarchy, identifiers, clinical standards & PH laws. |

### 3. Role-Based Persona Guides (`personas/`)
- [01 · Company & Branch Administrator](personas/01-company-and-branch-administrator.md)
- [02 · Front-Desk Coordinator](personas/02-front-desk-coordinator.md)
- [03 · Psychiatrist & Prescriber](personas/03-psychiatrist-and-prescriber.md)
- [04 · Psychologist & Psychometrician (`RPsy` / `RPm`)](personas/04-psychologist-and-psychometrician.md)
- [05 · Counselor & Institutional (`IHC`) Specialist](personas/05-counselor-and-ihc-specialist.md)
- [06 · Specialty Clinicians (`MD` Neurologist, `RND` Dietitian, `CMA` Acupuncturist)](personas/06-specialty-clinicians-neuro-rnd-cma.md)
- [07 · Case Manager & Crisis Safety Responder](personas/07-case-manager-and-safety-responder.md)
- [08 · HMO Billing & Finance Officer](personas/08-hmo-billing-and-finance-officer.md)
- [09 · Client, Patient & Guardian](personas/09-client-patient-and-guardian.md)
- [10 · Corporate Sponsor & HR Viewer](personas/10-sponsor-and-hr-viewer.md)
- [12 · Company Oversight Viewer](personas/12-company-oversight-viewer.md)
- [13 · Platform Administrator Clinical Review](personas/13-platform-administrator-clinical-review.md)
- [14 · Platform Company Administrator Access](personas/14-platform-company-administrator-access.md)
- [15 · Branch Administrator Authentication](personas/15-branch-administrator-authentication.md)
- [16 · Branch Configuration](personas/16-branch-configuration.md)
- [17 · Branch Services](personas/17-branch-services.md)
- [18 · Branch Locations](personas/18-branch-locations.md)
- [19 · Branch Consent Drafts and Publication](personas/19-branch-consent.md)
- [20 · Branch Intake Definitions and Optional Questions](personas/20-branch-intake.md)
- [21 · Branch Consult-Reason Catalog](personas/21-branch-consult-reasons.md)
- [22 · Branch Formulary Preparation](personas/22-branch-formulary-preparation.md)
- [23 · Branch Professional Rates and Hours](personas/23-branch-professional-configuration.md)
- [24 · Branch Coordinator Access](personas/24-branch-coordinator-access.md)
- [25 · Company Administrator Brand Profiles](personas/25-company-brand-profiles.md)
- [26 · Company and Brand Color Themes](personas/26-company-brand-themes.md)
- [27 · Private Company and Brand Document Headers](personas/27-company-document-headers.md)
- [28 · Company Administrator Brand Locations](personas/28-company-locations.md)
- [29 · Company Administrator Location Rooms](personas/29-company-rooms.md)
- [30 · Company Administrator Location Equipment](personas/30-company-equipment.md)
- [31 · Company Administrator Booking Policies](personas/31-company-booking-policies.md)
- [32 · Company Administrator Cancellation Policies](personas/32-company-cancellation-policies.md)
- [33 · Company Administrator Cancellation Financial Cases](personas/33-company-cancellation-cases.md)
- [34 · Company Administrator Staff-Domain Eligibility](personas/34-company-staff-domain-eligibility.md)
- [35 · Company Administrator Case-Management Assignments](personas/35-company-case-management-assignments.md)
- [36 · Case Manager Operational Episodes](personas/36-case-manager-operational-episodes.md)
- [37 · Case Manager Care-Gap Summary](personas/37-case-manager-care-gap-summary.md)
- [38 · Company Administrator Branch Access](personas/38-company-administrator-branch-access.md)
- [39 · Company Administrator Read-Access Audit](personas/39-company-administrator-read-audit.md)
- [40 · Company Administrator Assessment Drafts](personas/40-company-administrator-assessment-drafts.md)
- [41 · Company Administrator Assessment Rights](personas/41-company-administrator-assessment-rights.md)
- [42 · Psychiatrist Assessment Draft Reviews](personas/42-psychiatrist-assessment-reviews.md)
- [43 · Psychologist Assessment Draft Reviews](personas/43-psychologist-assessment-reviews.md)
- [44 · Psychotherapist Assessment Draft Reviews](personas/44-psychotherapist-assessment-reviews.md)
- [45 · Psychometrician Assessment Draft Reviews](personas/45-psychometrician-assessment-reviews.md)
- [46 · Counselor and Coach Assessment Workspace Checks](personas/46-counselor-coach-assessment-workspaces.md)
- [47 · Psychologist Patient-Result Release](personas/47-psychologist-patient-result-release.md)
- [48 · Company Administrator Assessment Publication](personas/48-company-administrator-assessment-publication.md)
- [49 · Company Administrator Brand Programs](personas/49-company-administrator-brand-programs.md)
- [50 · Company Administrator Self-Pay Plans](personas/50-company-administrator-self-pay-plans.md)
- [51 · Company Administrator Membership Draft Reviews](personas/51-company-administrator-membership-draft-reviews.md)
- [52 · Company Administrator Institutional Workplan](personas/52-company-administrator-institutional-workplan.md)
- [53 · Company Administrator Institutional Workplan Registers](personas/53-company-administrator-institutional-workplan-registers.md)
- [54 · Company Administrator Institutional Workplan Print](personas/54-company-administrator-institutional-workplan-print.md)
- [55 · Company Administrator Institutional Roster and Training Evidence](personas/55-company-administrator-institutional-roster-training.md)
- [56 · Coach Intake Follow-up in Session Notes](personas/56-coach-intake-followup.md)
- [57 · Counselor Intake Follow-up in Session Notes](personas/57-counselor-intake-followup.md)
- [58 · Psychotherapist Intake Follow-up in Session Notes](personas/58-psychotherapist-intake-followup.md)
- [59 · Psychologist Intake Follow-up in Session Notes](personas/59-psychologist-intake-followup.md)
- [60 · Psychiatrist Intake Follow-up in Session Notes](personas/60-psychiatrist-intake-followup.md)
- [61 · Lifestyle Medicine Intake Follow-up Availability](personas/61-lifestyle-medicine-physician-intake-followup.md)
- [62 · Institutional Counselor Intake Follow-up](personas/62-ihc-professional-intake-followup.md)
- [63 · Invited Staff Password and Invitation Entry](personas/63-invited-staff-password-entry.md)
- [64 · Front Desk Coordinator Password Setup and Recovery](personas/64-coordinator-password-recovery.md)
- [65 · Event Attendee Check-in](personas/65-event-attendee-check-in.md)
- [66 · Sponsor Report Viewer](personas/66-sponsor-report-viewer.md)

### 4. Training Labs & Onboarding (`training/`)
- [Role Exercises & Hands-On Labs](training/01-role-exercises-and-labs.md)
- [Content & Data Onboarding Checklist](training/02-content-and-data-onboarding-checklist.md)
- [Company & Branch Administrator Training Curriculum](training/03-admin-training-curriculum.md)
- [Full Alphabetical & Route Knowledge Base Index](INDEX.md)
- [Glossary](GLOSSARY.md)
- [Security](SECURITY.md)

---

## Platform Architecture Overview

![MH-Clinic Enterprise Architecture Overview](assets/visuals/platform-architecture-overview.svg)

```mermaid
flowchart LR
  Public["Public Brand Portals\n/sites/[company]/[target], /learn, /helpline"] --> Auth["Verified Actor & MFA\nGoogle SSO / Passkeys / TOTP"]
  Auth --> Ops["Scheduling & HMO Desk\n/staff, /hmo, /staff/ai-coordinator"]
  Auth --> Clinical["Clinical & Specialty Workspaces\n/professional/schedule, /telehealth/[appointmentId], /case-manager"]
  Ops --> PG[("PostgreSQL 15/16\nRLS + SECURITY DEFINER\nImmutable Audit Trail")]
  Clinical --> PG
  PG --> BI["8 Dashboards & R01–R30 Reports\n+ Report Studio (k >= 5)"]
```

---

## Visual Highlights (Synthetic Training Captures)

| Administrator Home (`/admin`) | 6-Layer Policy Registry (`/admin/configuration`) |
| :---: | :---: |
| ![Administrator Home](assets/screenshots/admin-home-dashboard.png) | ![Policy Registry](assets/screenshots/config-policy-registry.png) |

| 68-Measure `DSM-5-TR` Catalog (`/staff/assessments/dsm5tr`) | ABC Bank `IHC` Annual Workplan (`/admin/ihc-workplan`) |
| :---: | :---: |
| ![DSM-5-TR Catalog](assets/screenshots/assessments-dsm5tr-catalog.png) | ![ABC Bank IHC Workplan](assets/screenshots/abc-bank-ihc-workplan.png) |

Browse the original **59 synthetic screenshots** and **8 architecture diagrams**, plus the new short-deck captures, in the [**Visual Guide**](VISUAL_GUIDE.md).

**License:** Copyright (c) 2026 CML and MindMatters.asia. All rights reserved. See [LICENSE](LICENSE).

---

← Previous: [Master Index](INDEX.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Getting Started](GETTING_STARTED.md) →
