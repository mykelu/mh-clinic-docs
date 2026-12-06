# Frequently Asked Questions

> **Navigation:** [Knowledge Base Home](README.md) · [Short Deck Library](decks/04-persona-feature-library.md) · [Getting Started](GETTING_STARTED.md)
>
> **Doc ID:** `MHD-REF-03` · **Type:** Reference · **Audience:** Everyone · **Revised:** 7 December 2026 · All examples use synthetic data.


## Role & domain FAQ index

Jump directly to questions grouped by role or product area:

- [Platform Scope & Verification Examples](#platform-scope--verification-examples) (1)
- [Client Portal & Consent](#client-portal--consent) (7)
- [Staff Sign-In, MFA & Front Desk Coordination](#staff-sign-in-mfa--front-desk-coordination) (15)
- [Clinicians, Specialists & Front Desk Coordinators](#clinicians-specialists--front-desk-coordinators) (19)
- [Case Management, Oversight & Institutional Reporting](#case-management-oversight--institutional-reporting) (21)
- [HMO Coordinators, Payers & Statements](#hmo-coordinators-payers--statements) (11)
- [Company & Branch Administrators](#company--branch-administrators) (71)
- [Accounting & Payroll](#accounting--payroll) (91)
- [CRM (Standalone & Connected)](#crm-standalone--connected) (25)
## About the platform

**What is MH-Clinic?**
A multi-tenant platform for mental health, integrative medicine and institutional counseling. It covers scheduling, clinical documentation, billing and HMO operations, and reporting. See the [Executive Deck](decks/01-executive-introduction-deck.md).

**Can one company run several brands?**
Yes. Brands sit under a governed company tree with separate client records, consent and intake. The example brands in these docs are MindWell.PH (self-pay/hybrid), Aventus (HMO-backed) and ABC Bank (in-house counseling). See [Manual 10](manuals/10-saas-clients-and-tenant-onboarding.md).

**Is the data in these docs real?**
No. Every screenshot, persona and lab uses synthetic data, such as `@example.test` addresses.

**Are Filipino or Taglish guides available?**
Yes. Filipino / Taglish editions of [Getting Started](GETTING_STARTED_FIL.md) and the [Client, Patient & Guardian Guide](personas/09-client-patient-and-guardian-fil.md) were reviewed on 7 December 2026 PHT (legal/privacy notes on `RA 10173` remain marked for confirmation with a lawyer or the DPO).

## Access and security

**How do staff sign in?**
Use your offered staff sign-in method, such as verified Google Workspace, an invitation-based password or a registered passkey. Complete any verification requested for your account. [Manual 01](manuals/01-getting-started-and-mfa.md) explains when an authenticator prompt applies.

**Does signing in give me access to clinic data?**
No. An administrator must grant an explicit role for a specific company and brand. Clinicians also complete readiness steps before they can be booked.

**Can administrators or coordinators read clinical notes?**
No. Administrative, coordinator, HMO and AI roles are blocked from clinical notes, prescriptions and diagnoses at the database layer. See [Persona 01](personas/01-company-and-branch-administrator.md) and the [Engineering Deck](decks/02-engineering-and-developer-deck.md).

**How do I report a security vulnerability?**
Privately, as described in [SECURITY.md](SECURITY.md). Never open a public issue with real data or credentials.

**Who handles privacy requests?**
The Data Protection Officer: see [SECURITY.md](SECURITY.md#privacy-and-data-protection-officer).

## Clinical work

**Who can sign a prescription?**
Only a verified psychiatrist. Coordinators can prepare drafts for review. See [Manual 03](manuals/03-clinical-workflows-and-prescribing.md).

**How are suicide-risk screens handled?**
`C-SSRS` positive screens flow to risk triage and the professional follow-up worklist, alongside a collaborative safety plan. See [Manual 03](manuals/03-clinical-workflows-and-prescribing.md) and [Persona 07](personas/07-case-manager-and-safety-responder.md).

**Which assessments are available?**
The catalog includes 68 `DSM-5-TR` Section III measures, plus dual `RPm` + `RPsy` evaluation reports. See [Manual 04](manuals/04-assessments-and-specialty-tracks.md).

**How does a client verify a certificate?**
Issued certificates carry a QR code that opens a public verification page without exposing clinical text. See [Manual 03](manuals/03-clinical-workflows-and-prescribing.md).

## Billing and reporting

**Does it support HMO billing?**
Yes. The Aventus workflow covers referral, LOA hold, encounter, SOA, sales invoice and BIR 2307 settlement. See [Manual 02](manuals/02-scheduling-and-hmo-operations.md) and [Manual 08](manuals/08-accounting-invoicing-and-payouts.md).

**What reports are included?**
Thirty turnkey reports (`R01`–`R30`), role-scoped dashboards and a no-code Report Studio. Aggregates below a cohort floor (`k ≥ 5`) are suppressed. See [Manual 06](manuals/06-reporting-and-analytics-guide.md).

## Training

**Can I choose a short guide for my persona and task?**
Yes. Open the [Short Deck Library](decks/04-persona-feature-library.md), then select a persona and task. Exported guides have HTML, PDF, editable PowerPoint and Markdown versions.

**How do I use the browser decks offline?**
Download and extract the repository, then open `decks/persona-features/index.html`. Keep the extracted folders together so the presentation can load its screenshots.

**Does every path in the current plan have a finished deck?**
Yes. The current plan has 1,968 checked paths across Clinic, Accounting and CRM. The [coverage tracker](decks/persona-features/coverage.csv) shows each task and its formats. Additional cases can be added to the plan as they are identified.

**Why does a guide show a preview or an unavailable screen?**
It documents the boundary shown by the application. Do not treat a preview as a live clinical service or an unavailable metric as zero; see the [Short Deck Library](decks/04-persona-feature-library.md).

**Where do I practise?**
In a synthetic training tenant, using the [Role Exercises & Labs](training/01-role-exercises-and-labs.md). Administrators have their own [curriculum](training/03-admin-training-curriculum.md).

**Do these docs replace my clinic's procedures?**
No. Your clinic's own standard operating procedures take precedence.

**Is there a Filipino or Taglish version?**
Yes. Reviewed Filipino / Taglish editions are available for [Getting Started](GETTING_STARTED_FIL.md) and the [Client and Guardian Guide](personas/09-client-patient-and-guardian-fil.md) (reviewed 7 December 2026 PHT; `RA 10173` legal/privacy notices remain marked for confirmation with a lawyer or the DPO).

## Platform Scope & Verification Examples

### What do the new report and responder examples demonstrate?

The [short deck library](decks/04-persona-feature-library.md) includes a privacy-withheld headache-report example and separate L1–L4 responder closeouts. **Withheld for privacy** is not zero. An empty queue applies only to the selected brand and refresh time. Responder guides require actual desk access and your organization’s clinical protocol; they do not enable the public helpline. Telehealth guides show the current pilot limitation.

## Client Portal & Consent

### Does Continue save my intake?

No. **Continue**, **Back** and section navigation keep answers in the current tab. Review your intake, then use **Submit intake** or **Save updated intake** and wait for **Submitted for professional review.** with its timestamp. Questions are optional, and saving does not mean professional review is complete. The short deck library has separate guides for each intake section and submission outcome.

### Does accepting booking conditions confirm my appointment?

No. Check **Awaiting clinic confirmation** after accepting and reserving a selected time. A recorded decline reserves no time. Clinic confirmation is separate; if an appointment changes before confirmation, review its current date and time. The [short deck library](decks/04-persona-feature-library.md) separates these outcomes.

### How do assessment assignment, submission and review differ?

The coordinator assigns an approved form version, the client submits the assigned task, and the assigned professional saves review observations. **Submitted for professional review** and **Reviewed by your professional** are different states. The guides use an invented training exercise with no clinical meaning and show the coordinator’s status-only view separately from professional observations.

### Does an unavailable specialist Clinical history page mean the client or appointment is missing?

No. The [specialist history-access guides](decks/04-persona-feature-library.md) show an existing client and confirmed appointment. In the captured Professional plus reviewed-specialty booking setup, without additional general clinical qualification or broad client care access, the existing **Clinical history** link opens **PAGE NOT FOUND / This page isn’t available**, including after reload. Its document and note controls are absent. Return to **My schedule**, match the known appointment and select its actual **Neurological exam**, **Nutrition chart** or **Acupuncture chart** link. Other qualification/care-grant combinations and chart editing/signing remain unverified in these examples.

### How do I read a client’s exact evidence and the next record page?

The [Company oversight viewer guide](personas/12-company-oversight-viewer.md) separates structured identity-history fields, the **Exact stored evidence (JSON)** disclosure and **Next/Previous 25 records**. The disclosure collapses on reload; the selected record-page offset remains, while the underlying fictional client/history stay unchanged.

### Does Reload notes save a change or create a note for an empty client?

No. The [checked refresh and empty-history tasks](personas/13-platform-administrator-clinical-review.md) show **Notes reloaded.** while preserving the saved versions or the known client’s no-notes message. They create no note, version or permission.

### Does revoking a patient-result release delete an existing download?

The checked [Psychologist revocation examples](personas/47-psychologist-patient-result-release.md) remove the fixture result from eligibility for future approved exports while retaining the original release history. The exercise creates no patient download and does not demonstrate deleting any existing file; export authorization and delivery are separate workflows.

## Staff Sign-In, MFA & Front Desk Coordination

### Front desk coordinators: should I put contact details or clinical notes in Operational reason?

The native form asks for a short operational reason and keeps contact details and clinical notes in their own records. The [preparation and record guides](decks/04-persona-feature-library.md) use fictional coordination text and do not return that reason in the Recent requests history.

### Front desk coordinators: does Client reached mean a consultation was completed?

No. The [current outreach-status guides](decks/04-persona-feature-library.md) show a fictional recorded CRM outcome and CRM task closure. That read does not establish treatment, consultation completion, discharge or appointment closure.

### Front desk coordinators: can I use the earlier outcome while a new status check is pending?

The [pending-read guide](decks/04-persona-feature-library.md) shows **Checking CRM status** replacing the earlier outcome and follow-up date until the new response arrives. The held response is simulated; the pending view does not establish the eventual result.

### Front desk coordinators: is a failed status read the same as an uncertain request save?

No. The [status retry guide](decks/04-persona-feature-library.md) simulates a failed browser read and retries **Check CRM status** on the same existing request. The separate record-recovery guide uses **Retry same request** after an uncertain save; neither action proves real-world contact.

### What should I do when the reset screen says the passwords must match?

In **Confirm new password**, re-enter the same value as **New password**, using at least **15 characters**. The [mismatch guides](decks/04-persona-feature-library.md) show that the mismatch sends no reset request, and correcting a field does not save it. Select **Save new password** separately, then check its result.

### Why did a staff authenticator link return me to My schedule?

In the [checked Coach and Counselor examples](manuals/01-getting-started-and-mfa.md#checked-coach-and-counselor-identity-paths), the signed-in accounts had no pending authenticator requirement. The generic setup and verification links returned to **My schedule**. Follow the prompts for your own account, since additional duties or a pending identity check can change the flow.

### Is authenticator setup the same as a later sign-in challenge?

No. The [authenticator guides](manuals/01-getting-started-and-mfa.md#checked-authenticator-web-flows) separate first-time enrollment from an already enrolled account’s later password sign-in. Each independently captured Company administrator and Coordinator reaches **Your workspace** after the current authenticator code is accepted; existing role and scope stay unchanged.

### Why does password sign-in ask for a code on the same page?

The checked password flow offers **Verify your sign-in** inline. Select **Authenticator code** in **Verification method**, enter your current private code and select **Verify code**; the [four short guides](decks/04-persona-feature-library.md) keep this distinct from the separate identity-verification page.

### Why are setup keys, QR codes and backup codes absent from the public images?

The [safe web-flow examples](manuals/01-getting-started-and-mfa.md#checked-authenticator-web-flows) show the controls and instructions while concealing authentication values. Follow the private setup instructions on your own account and keep backup codes privately and offline; external app screens, QR scanning and backup-code use are not verified by these examples.

### Does Verify MFA again add a passkey?

No. Two [identity-recheck guides](manuals/01-getting-started-and-mfa.md#checked-identity-recheck-for-staff-passkeys) follow the offered link through **Verify your identity** and back to **Staff passkeys**, where **No passkeys added yet.** remains after reload. They check the Company administrator and Coordinator authenticator path; passkey registration and other identity-check purposes are separate tasks.

### Do the passkey guides show my phone or security-key screens?

No. The [six passkey guides](manuals/01-getting-started-and-mfa.md#checked-passkey-tasks-with-a-virtual-training-device) check the native web flow with a virtual training device, then label the device screens that are not pictured. Registration, passkey sign-in and removal are distinct tasks for Company administrator and Coordinator.

### What happens when I remove the training passkey?

In the [checked removal example](manuals/01-getting-started-and-mfa.md#checked-passkey-tasks-with-a-virtual-training-device), confirming **Remove** deletes the intended credential and ends its passkey-created session. A later password and authenticator sign-in still works, and **No passkeys added yet.** remains after reload; other credentials, devices and recovery states are separate tasks.

### Can a branch grant coordinator access before the target enrolls in MFA?

The [checked eligible-existing-staff example](personas/24-branch-coordinator-access.md) records the grant while the target is not enrolled in multi-factor authentication (MFA). The native warning still requires enrollment and verification before using coordinator access; the grant does not enroll or sign in the target.

### Does revoking one branch remove coordinator access everywhere?

The [checked revoke](personas/24-branch-coordinator-access.md) changes only the selected branch assignment and retains its history. The fictional target’s separate other-brand coordinator grant and existing other role stay unchanged; granting the same branch again reactivates the retained assignment.

### How do staff set up or reset a password?

Use the private setup or reset link sent to the invited or staff mailbox. Password setup and staff access review have separate results. [Invited staff guide](personas/63-invited-staff-password-entry.md) · [Coordinator guide](personas/64-coordinator-password-recovery.md).

## Clinicians, Specialists & Front Desk Coordinators

### Professionals: does saving a session note finalize it?

No. **Save current draft** and **Save changes** retain draft versions; **Finalize and lock** is a separate action after the reviews required for your pathway. The [persona-specific note decks](decks/04-persona-feature-library.md) show the saved state after reload and distinguish finalization from a signed document or consultation attestation.

### Professionals: how do I correct my finalized note?

Use **Add correction** on your own finalized note, enter **New addendum** and a specific **Correction reason**, then select **Append addendum**. Reload and inspect the new **Amended · addendum** version; earlier versions remain in history. See the [separate correction decks](decks/04-persona-feature-library.md).

### Psychometricians: does a note control establish interpretation or report-release authority?

No. The [basic note examples](decks/04-persona-feature-library.md) show record states for an authorized assignment; they do not demonstrate psychotherapy, diagnostic interpretation, evaluation signoff or report release. Read the [combined role guide](personas/04-psychologist-and-psychometrician.md) for the separate evaluation workflow and confirm professional scope with a lawyer or the [Data Protection Officer](GLOSSARY.md).

### Dietitians: does saving a nutrition draft sign it or share it with the client?

No. The [nutrition chart examples](decks/04-persona-feature-library.md) show an unsigned saved draft with recall and weight retained after reload, while incomplete signing remains disabled. They do not demonstrate consultation completion or portal summary sharing.

### Specialty clinicians: does a saved chart draft mean the chart is ready to sign?

No. The [neurology and acupuncture draft examples](decks/04-persona-feature-library.md) retain fictional entries after reload while incomplete-signing limits remain visible. Matching count values alone do not establish a reviewed screening decision, and these examples do not demonstrate clinical interpretation, chart signing or consultation completion.

### Front desk coordinators: what if Clinic cannot confirm an outreach save?

The [same-request recovery guide](decks/04-persona-feature-library.md) simulates losing the response after a request was recorded. **Retry same request** reuses that command and leaves one **Rescheduling** entry after reload; an uncertain response is not proof that nothing was saved.

### Front desk coordinators: does Check current access restore unavailable outreach?

The [unavailable-scope guide](decks/04-persona-feature-library.md) shows the same general unavailable message after the native recheck remains denied. Review the intended appointment and current assignment with the responsible administrator; the example does not demonstrate restored access or deleted requests.

### Front desk coordinators: does a closed appointment lose its earlier outreach history?

The [closed-appointment guides](decks/04-persona-feature-library.md) show a separately cancelled training appointment retaining its earlier request without a new-record control. Its existing request’s **Check CRM status** read remains available and returns unconfirmed delivery in the example; the lookup does not reopen the appointment or deliver the request.

### Why can I see my specialist appointment but not generic Session notes?

The [specialist routing guides](decks/04-persona-feature-library.md) show one scoped configuration: Professional staff access, a current reviewed specialty and a matching confirmed staff booking, without additional general clinical qualification or broad care access. **My schedule** offers **Neurological exam**, **Nutrition chart** or **Acupuncture chart**, depending on the specialist. **Session notes** is absent from the row. A saved generic notes URL returns **PAGE NOT FOUND / This page isn’t available**, including after reload. That general message does not prove the known appointment is missing. Return to **My schedule**, select the offered chart and match the client, service and time. Other grant combinations and chart editing or signing are separate, unverified tasks in these examples.

### Does opening Session notes in Clinical history change the record?

The [two own-note reading guides](decks/04-persona-feature-library.md) show a Counselor and a Coach selecting **Session notes** within **Client history sections**. Each reads an already saved original version and a later reasoned addendum, then reloads the unchanged record. The four prerequisite note saves are separate existing tasks. Opening this section does not save, finalize, correct or sign anything. Another professional’s record requires separate approved, time-limited access; these examples read only the captured author’s own note.

### Does the professional client-rate reference set the client charge?

The [checked branch configuration](personas/23-branch-professional-configuration.md) keeps the reference amount and professional payout separate from the service’s client charge. The illustrated amounts are fictional; saving them creates no charge or payment.

### Can the same domain have different Coordinator and Professional eligibility?

The [checked separate-role example](personas/34-company-staff-domain-eligibility.md) retains Coordinator as not eligible at version 2 while Professional is eligible at version 1. Saving or reading one rule does not overwrite the other.

### Why does my assessment workspace show no drafts or recording controls?

The checked [Counselor and Coach examples](personas/46-counselor-coach-assessment-workspaces.md) show empty draft, progress and assigned-response sections for two separate accounts with only their own verified qualification. A prepared original draft remains stored, so the empty text does not prove global absence; additional qualifications, assignments and account scope can change availability.

### Where should a Lifestyle medicine physician check intake follow-up?

Check entry-point availability for a physician with only the reviewed Lifestyle medicine specialty. [Walkthroughs](personas/61-lifestyle-medicine-physician-intake-followup.md).

### Where should a Institutional counselor check intake follow-up?

Find confirmed and pending visits in **IHC Today**, and add intake follow-up to the assigned confirmed appointment. [Walkthroughs](personas/62-ihc-professional-intake-followup.md).

### Where can a Psychiatrist add intake follow-up?

Open **Session notes** for the assigned appointment from **Schedule**. **Clinical history** shows the read-only intake record. Use **Save current draft** after adding and reviewing the follow-up. [Walkthroughs](personas/60-psychiatrist-intake-followup.md).

### Where can a Psychotherapist add intake follow-up?

Open **Session notes** for the assigned appointment from **Schedule**. **Clinical history** shows the read-only intake record. Use **Save current draft** after adding and reviewing the follow-up. [Walkthroughs](personas/58-psychotherapist-intake-followup.md).

### Where can a Counselor add intake follow-up?

Open **Session notes** for the assigned appointment from **Schedule**. **Clinical history** provides the read-only intake record. Use **Save current draft** after adding and reviewing the follow-up. [Counselor walkthroughs](personas/57-counselor-intake-followup.md).

### Where can a Coach add intake follow-up?

Open **Session notes** for the assigned appointment from **Schedule**. **Clinical history** provides the read-only intake record. Use **Save current draft** after adding and reviewing the follow-up. [Coach walkthroughs](personas/56-coach-intake-followup.md).

## Case Management, Oversight & Institutional Reporting

### Case managers: are client preparation and case episodes the same workspace?

No. The [case-coordination guides](decks/04-persona-feature-library.md) use a coordinator account for brand-scoped readiness and a different professional staff account with an explicit brand assignment for case episodes. The captured episode account has no clinical case-note access.

### Case managers: does an empty filter or withheld summary mean no cases exist?

No. The [queue and care-gap guides](decks/04-persona-feature-library.md) separately recover an existing episode through its matching follow-up filter and show a summary with counts **Withheld for privacy**. A withheld value is not zero, and a current summary is not a historical snapshot.

### Case managers: what does the unavailable page show after revocation?

In the [revoked-assignment example](decks/04-persona-feature-library.md), reload removes case-record readback and offers **Go to home page**. The general page wording can have other causes; review the account and assignment with the responsible administrator, and do not treat this guide as restored access or deleted records.

### Case managers: does editing or unchecking a plan member save the change?

No. The [shared-plan guides](decks/04-persona-feature-library.md) separate unsaved fields from **Save care plan**, the persistent **Last saved** check and reloaded values. Clearing a member also clears that person’s task assignee in the draft; saved withdrawal is a separate action.

### Psychologists: can a shared-plan recipient edit the plan or its milestone evidence?

The [recipient guides](decks/04-persona-feature-library.md) show the selected treating psychologist reading coordination stages and a task without a **Save care plan** control or milestone-evidence panel. That view is separate from the person’s existing clinical-history access and does not establish a real licence.

### Case managers: does voiding a milestone delete it or complete a task?

No. The [milestone guides](decks/04-persona-feature-library.md) retain the original date and stage in history marked **Voided** after explicit confirmation. A support milestone and a coordination task are separate records, and the fictional example does not verify real-world care delivery.

### Psychologists: what changes after a case manager saves withdrawn membership?

In the [withdrawal example](decks/04-persona-feature-library.md), the recipient’s refreshed page shows no shared plan for that client. The manager retains the changed plan and an unassigned task; this does not demonstrate revoked clinical-history access, deleted tasks or restored sharing.

### Why does my workspace show Coordinator when I am assigned as Case manager?

The verified synthetic account displayed **Coordinator** in **Your workspace** and could open **Case episodes** for its assigned brand. [Case manager identity guides](manuals/01-getting-started-and-mfa.md#checked-case-manager-identity-paths) show the verification flow and where to check that access. Ask your administrator to confirm the case assignment if Case episodes is missing.

### Why does the oversight account open a different page after sign-in?

The [Company oversight viewer authentication guides](manuals/01-getting-started-and-mfa.md#checked-company-oversight-viewer-authentication) return to **Cross-brand oversight** with **COMPANY OVERSIGHT / READ ONLY**, retaining the account’s existing company-wide oversight grant. They separately check authenticator setup, inline verification, the Staff passkeys identity recheck and virtual-device passkey tasks; signing in adds no operations or clinical permissions.

### Why did the company oversight filters clear after reload?

In the [checked filter guide](personas/12-company-oversight-viewer.md#2-find-the-intended-client), reload resets **Brand** to **All brands** and clears **Search**. Reapply the intended filters; a zero-result search describes the current view and does not delete a client.

### Which role guide covers company oversight client records?

Use [Persona Guide 12: Company Oversight Viewer](personas/12-company-oversight-viewer.md) for the captured company-scoped read-only reader. [Persona Guide 10](personas/10-sponsor-and-hr-viewer.md) covers the separate Sponsor and HR aggregate-reporting persona.

### What does the checked platform note reader show?

The [checked platform-only account](personas/13-platform-administrator-clinical-review.md#2-read-the-plain-training-note-and-retained-versions) retains the original plain fictional wording, four saved versions, addendum and correction reason. The reader offers no editing or **Request access** action; this example does not establish access to other structured or institutional note formats.

### Does case-management assignment create a staff role or clinical-note access?

The [checked assignment tasks](personas/35-company-case-management-assignments.md) use a colleague whose active verified brand staff grant is already configured. Grant, revoke and restore change a separate operational designation while leaving that staff role and clinical-note access unchanged.

### Is restoring a revoked case-management assignment the same as retrying a save?

The [checked restoration task](personas/35-company-case-management-assignments.md) records a new intentional grant after revocation. It does not demonstrate replaying an unknown earlier command; the interface shows the current assignment status.

### Do the operational episode tiers prove clinical care or a completed follow-up?

No. The [checked Case manager examples](personas/36-case-manager-operational-episodes.md) track fictional operational episodes and their recorded review windows. A separate case-management assignment is required in addition to existing eligible brand staff access. Clinical tier recommendations, actual care, elapsed follow-up and notifications are not demonstrated. Reopening starts a new window; On hold and Closed have no review scheduled.

### Does Withheld for privacy in the Case manager summary mean zero?

No. The [checked care-gap summary examples](personas/37-case-manager-care-gap-summary.md) show that empty, small and complementary cohorts can be withheld. Displayed numbers count active operational episodes that passed the distinct-client privacy gate. Held episodes are included; Closed episodes are excluded. Refresh and brand navigation read existing data without saving an episode. These are synthetic operational examples, not clinical recommendations or completed care.

### Why does a saved workplan record still show Withheld for privacy?

The register can retain an individual record while the annual total remains withheld. A released total depends on the applicable evidence and privacy conditions. [Workplan register walkthroughs](personas/53-company-administrator-institutional-workplan-registers.md).

### Where can a Psychologist add intake follow-up?

Open **Session notes** for the assigned appointment from **Schedule**. **Clinical history** shows the read-only intake record. Use **Save current draft** after adding and reviewing the follow-up. [Walkthroughs](personas/59-psychologist-intake-followup.md).

### Does Preview roster replace the current roster?

**Preview roster** shows the proposed replacement. **Apply reviewed roster** is the separate action that saves the replacement for the selected brand. [Roster walkthroughs](personas/55-company-administrator-institutional-roster-training.md).

### What does Print workplan include?

It uses the saved quantitative preview for the selected brand and Manila year. The checked print output includes annual deliverables and actual states. The editor, unsent target values and evidence registers stay out of the printout. [Workplan print examples](personas/54-company-administrator-institutional-workplan-print.md).

### Which annual targets appear in the institutional workplan preview?

The preview reads the saved targets for the selected brand and year. Close it to return to any unsent edit still in the editor. [Workplan walkthrough](personas/52-company-administrator-institutional-workplan.md).

## HMO Coordinators, Payers & Statements

### HMO coordinators: does signing in select any available contract?

No. The [entry and program-selection guides](decks/04-persona-feature-library.md) distinguish a branch-bound assigned program from an unmatched branch that leaves the program empty. Check the clinic-provided branch link and displayed program before entering patient details; sign-in alone does not grant contract access or confirm a consultation.

### HMO coordinators: does applying pasted referral text submit it?

No. The [request-preparation guides](decks/04-persona-feature-library.md) separate reviewing pasted fields, applying them to the unsent form and the explicit submit action. A date-and-time scheduling preference must be complete; it does not reserve a time.

### HMO coordinators: is Requested the same as Confirmed?

No. The synthetic submission reloads as **Requested** with no scheduled appointment; the clinic still needs to review it. An empty search result can also hide that existing request, so clear the filter and refresh before treating it as missing.

### HMO coordinators: why does the statement page ask for a link?

Open the exact statement review link provided by the clinic. The [missing-link guide](decks/04-persona-feature-library.md) returns to the request board without loading or confirming a statement.

### Clinic administrators: does reviewing a statement draft save it?

No. The [statement guides](decks/04-persona-feature-library.md) separate the completed-visit preview, **Review statement draft**, explicit save, same-save recovery and submission. The example uses fictional rates and combined administrator, coordinator and professional grants; it does not establish isolated-role access.

### HMO coordinators: how do I review and confirm a submitted statement?

Open the clinic-provided statement link with the account assigned to its contract, then check the period, revision and charges. Downloading the native browser-viewable statement and selecting **Confirm statement** are separate actions; the [confirmation guide](decks/04-persona-feature-library.md) verifies the retained confirmed revision after reload, which does not issue an invoice or record payment.

### Clinic administrators: does payer confirmation issue an invoice?

No. The [invoice guides](decks/04-persona-feature-library.md) show the missing-terms boundary, a separate amount review, explicit **Issue invoice**, saved-state refresh and the native issued-invoice download. Fictional terms are a prerequisite in these examples; their setup and independent approval are not illustrated.

### Why is the agency remittance difference Unavailable?

The [allocation and comparison guides](decks/04-persona-feature-library.md) distinguish a linked run’s unallocated deductions from a calculated agency difference. The sample linked run has 100 deduction minor units. After a separate 40/30/20/10 allocation, its SSS comparison reads 40 allocated, 35 entered, zero unallocated and difference 5. Those fictional inputs do not calculate statutory obligations or send money.

### Does saving or correcting a remittance receipt move money?

The [receipt and correction guides](decks/04-persona-feature-library.md) record synthetic evidence and retained history. A Combined receipt originally records 90 against 100 posted deduction minor units; correcting its amount to 95 retains the original 90 and a reason, with difference 5. The original linked run and journal remain unchanged. The separately illustrated SSS receipt has a different scope; the two records must not be added together as separate payments. Neither action creates or corrects a bank or agency transaction.

### Why does the HMO scheduler use Sign out and verify again instead of an authenticator check?

The [checked HMO-only account](manuals/01-getting-started-and-mfa.md#checked-hmo-only-password-and-passkey-access) has one assigned contract and no privileged staff role. Its actual **Staff passkeys** page offers **Sign out and verify again**: it ends the current session and uses a fresh native password sign-in to return. No authenticator setup form or MFA verification receipt is demonstrated. Accounts with additional roles can differ. Passkey registration, sign-in and removal have separate short guides and a virtual training-device scope.

### Does saving Legal issuer name approve a payer document?

The [checked private-header workflow](personas/27-company-document-headers.md) saves defaults for later billing proposals. It does not verify a legal entity or signature, approve an exact payer proposal or issue an invoice; those remain separate workflows.

## Company & Branch Administrators

### Does reviewing a service draft save it?

No. **Review service change** prepares a comparison. Saving requires **Confirm reviewed service change** and a successful notice/catalog readback. Editing invalidates the earlier review. A duplicate brand-and-code conflict retains the draft; it does not create another service. Separate short decks illustrate each outcome.

### Administrators: does saving a specialty profile make the professional bookable?

No. The [specialty prerequisite decks](decks/04-persona-feature-library.md) separate pending profile preparation, reviewed neurologist credential evidence, a recent-verification stop and revocation. Access, scheduling and signing are configured separately; the verification-stop example does not show a completed identity challenge.

### Administrators and specialty reviewers: does saving a protocol draft make it available in charts?

No. The [protocol-reference decks](decks/04-persona-feature-library.md) separate draft preparation from clinical publication and retirement; each workspace has its own controls. Selecting a published reference does not record consent or a procedure, and the retirement example checks future choices without demonstrating historical signed-chart behavior.

### Clinic administrators: can I review my own rate or document-terms draft?

The captured preparer’s drafts ask another company administrator to review and offer no exact-review control to their author. The [terms guides](decks/04-persona-feature-library.md) show separate proposal and reviewer steps for service rates and invoice-document settings, with retained revisions after reload.

### Company administrators: does checking integration status deliver or post a source?

No. The [current-status guides](decks/04-persona-feature-library.md) read separately configured fictional evidence for the selected brand and exact collection, refund or referral source. They do not deliver the source, post a journal, reconcile a bank statement or record customer relationship management (CRM) follow-up.

### Company administrators: are No receipt, Posted and Reconciled equivalent?

No. **No receipt** means the destination has no receipt for this source, while **Posted** means a current posted journal is linked and bank reconciliation is pending. **Reconciled** concerns the linked journal’s bank lines, as explained in the [separate outcome guides](decks/04-persona-feature-library.md); none independently authenticates a real bank transfer.

### Company administrators: should I change the source after a temporary lookup failure?

The [retry guides](decks/04-persona-feature-library.md) retain the same fictional source while the earlier result clears, then recover its current result after a simulated temporary fault. Read the message and check the intended scope before retrying; a failed lookup does not establish a changed financial record or an unreceived referral.

### Company administrators: can I use a collection reference for a refund lookup?

The [refund validation guide](decks/04-persona-feature-library.md) shows the instruction to enter a numeric ID or a **manual-refund:** reference. Correcting the input does not execute a refund or guarantee any particular current status.

### Why is Grant access still disabled after I enter a reason?

In the [checked unavailable-grant example](personas/14-platform-company-administrator-access.md#2-recognize-the-unavailable-initial-grant), **Verified staff account** offers no recipient, so a reason alone does not enable **Grant access**. The native message does not by itself establish why the list is empty or prove an onboarding remedy; no successful grant is demonstrated.

### Can I reactivate the revoked account in this captured example?

The [checked reactivation boundary](personas/14-platform-company-administrator-access.md#4-recognize-unavailable-reactivation) still has an empty account picker after the known native revocation. **Grant access** remains disabled, no reactivation request or saved reactivation reason is demonstrated, and the existing grant stays inactive.

### Does the company picker filter recent administrator-access history?

No. The [recent revocation-history guide](personas/14-platform-company-administrator-access.md#5-read-the-actual-recent-revocation-event) checks the event’s own account, company, action and reason; this is recent history, not a complete history export. Reload collapses the disclosure, and reopening leaves the inactive grant and recorded revocation unchanged.

### Does Branch administrator sign-in grant company-wide or clinical access?

No. The [checked Branch administrator account](personas/15-branch-administrator-authentication.md) has one existing explicit branch grant, and the native authentication tasks preserve that grant and branch configuration. The six guides distinguish authenticator setup, inline password verification, the passkeys-purpose identity recheck and virtual passkey registration/sign-in/removal; configuration edits, delegation and clinical work are separate tasks.

### Is Review change or Back to draft a saved branch configuration?

No. In the [checked branch configuration tasks](personas/16-branch-configuration.md), **Back to draft** retains entered fields without a save request, and a confirmed discard/reload leaves the original profile. The separate confirmed-save tasks use **Confirm reviewed save**, check the native verified receipt notice and reopen retained values after reload.

### Do the booking-rule examples demonstrate a new booking or cancellation?

The [booking-rule task](personas/16-branch-configuration.md#4-confirm-a-booking-rule-save) checks saved configuration and unchanged existing appointments in the synthetic example. No appointment is created, confirmed or cancelled; booking eligibility, cancellation outcomes and uncertain-save recovery need separate checks.

### Does a zero service cancellation override inherit the branch rule?

No. The [checked service edit](personas/17-branch-services.md#4-edit-charge-duration-and-cancellation-overrides) retains an explicit zero-hour online override; a blank field inherits the brand rule. This task checks saved definition values, without creating or cancelling an appointment.

### Does archiving a service delete it or change existing appointments?

The [checked archive task](personas/17-branch-services.md#5-archive-the-service) retains the service with **(archived)** in its heading after reload, while existing appointments stay unchanged. The example does not attempt a new booking or demonstrate reactivation.

### Is Online a physical clinic location?

The [checked default location](personas/18-branch-locations.md#1-check-the-assigned-branch-and-default-online-location) uses code `online` and **Teleconsult**. The separate physical-location example uses a non-`online` code and **In clinic**, while retaining the existing Online definition.

### Does the location time-zone example reschedule appointments?

The [checked name/time-zone edit](personas/18-branch-locations.md#4-edit-name-and-time-zone-with-code-unchanged) retains its new `UTC` value after reload and reopening, while existing appointment rows, availability rules and calendar blocks stay unchanged. Its synthetic location has no linked appointments, so linked-location rescheduling and incompatible code changes need separate evidence.

### Is a saved consent draft already published?

No. The [checked draft save](personas/19-branch-consent.md#3-confirm-an-unpublished-draft-save) retains **Draft version 1**, marked **not published**, after reload. Publication is a separate review with `PUBLISH` confirmation and **Confirm publication**.

### Does publishing a consent definition prove client acceptance?

The [checked publication](personas/19-branch-consent.md#4-explicitly-publish-the-reviewed-version) retains the fictional version and content after reload, while existing client consent decisions stay unchanged. Client delivery/acceptance and legal or clinical review are separate; confirm real wording with the clinic’s responsible reviewers, a lawyer or the Data Protection Officer (DPO).

### Why does a full document-page reload show Consent instead of Intake?

The [checked Intake tasks](personas/20-branch-intake.md#1-select-intake-for-the-intended-branch) reselect **Intake** after a full page reload before inspecting its saved or published version. Check the branch and selected document; **Reload current document** reloads the current selection.

### Does the selected optional Intake field contain a client answer?

The [checked definition preview](personas/20-branch-intake.md#3-confirm-an-unpublished-intake-draft-save) shows one optional question with an empty disabled answer field. The checkbox configures that question; no client response is filled or submitted, and existing client answers stay unchanged.

### Does the consult-reason catalog have a separate review-and-confirm step?

The [checked Branch catalog tasks](personas/21-branch-consult-reasons.md#3-save-a-new-branch-reason-directly) use **Save reason** to submit the intended fields directly. **Cancel** closes a normal unsent draft without saving it; retry, conflicting revisions and uncertain outcomes need separate checked examples.

### Does retiring a consult reason delete it or rewrite existing notes?

The [checked retirement](personas/21-branch-consult-reasons.md#5-retire-the-reason-and-keep-its-definition) retains the listed definition with **Retired** availability and an unchecked **Available for new notes** box after reload. The fixture’s note/version tables remain empty, so populated historical notes are not exercised; an actual clinician selecting a reason in a new note is outside this example.

### Does Save for review publish a formulary product?

The [checked branch preparation](personas/22-branch-formulary-preparation.md#3-save-one-preparation-for-review) retains an **Awaiting review** item and creates no published version. **Available after publication** is intended future availability; the separately qualified psychiatrist reviewer workflow is not demonstrated by the branch-only account.

### Why is the product editor empty after a full page reload?

The page starts on **Create a new entry**. [Reselect the saved preparation](personas/22-branch-formulary-preparation.md#3-save-one-preparation-for-review) under **Prepared entry** before checking its retained fields; the illustrated single item remains at its saved revision.

### Does Preview worksheet save formulary entries?

The [checked local preview](personas/22-branch-formulary-preparation.md#5-preview-a-worksheet-locally) creates no preparation request. Editing the cells clears the preview; preview again and deliberately select **Prepare worksheet entries** for an intended preparation batch, which still requires clinical review.

### Does Copy hours to draft save the copied schedule?

No. The [checked keep and replace tasks](personas/23-branch-professional-configuration.md) copy only local draft intervals; review and **Confirm reviewed professional change** are still required. Keep skips occupied target days, while Replace changes matching target-day hours in the chosen schedule kind, mode and location.

### Do by-appointment hours reserve an appointment?

The [checked by-appointment configuration](personas/23-branch-professional-configuration.md) retains the weekly interval without creating an appointment or reservation. The native explanation requires professional confirmation before reserving requested times; actual requesting and acceptance remain separate workflows.

### Does Cancel unsent review clear the selected coordinator brands?

The [checked branch workflow](personas/24-branch-coordinator-access.md) returns to the local selection with the brand still checked. **Reload current team access**, with its discard prompt accepted, clears that selection; neither step sends an access command.

### Does Save profile require a separate confirmation screen?

The [checked Company administrator brand-profile workflow](personas/25-company-brand-profiles.md) submits directly through **Save profile**. Fill the intended public fields and required reason, then check the saved notice, retained card and **Recent changes**; company identity, themes and document headers are separate.

### Does Profile preview publish a visitor page or show every contact field?

The [administrator-only preview](personas/25-company-brand-profiles.md) does not publish a visitor page or change access. It shows the current public name, address and phone, while omitting configured public contact email; the directory and editor show that email separately.

### How do I hide optional brand contact details?

[Clear the optional fields and save](personas/25-company-brand-profiles.md), then reload and check the retained card and preview explanation. Closing an unsent editor instead discards the local draft; reopening restores saved values.

### Does the accessible-color suggestion save my palette?

The [checked theme example](personas/26-company-brand-themes.md) corrects an unsent low-contrast color without saving it. **Close brand theme** and reopening restore the original defaults; **Save theme** is a separate direct submission with a required reason.

### Why does the sample remain readable while the chosen color fails contrast?

The [checked low-contrast example](personas/26-company-brand-themes.md) uses an **Accessible alternative preview** while the selected values remain invalid and **Save theme** is disabled. **Use accessible primary color** replaces those local values; the editor’s four checks do not establish whole-page accessibility.

### Does restoring company colors reset the brand palette too?

The [checked company and brand workflows](personas/26-company-brand-themes.md) save and reset separate theme records; each preserves the other scope’s state. **Restore default colors** saves an empty palette configuration, and reopening shows built-in defaults; visitor appearance and inheritance are not demonstrated by these editor checks.

### Does a brand save a new header when it uses the company default?

The [checked inheritance read](personas/27-company-document-headers.md) shows **Using the company header by default** without creating a local override or brand revision. A separate **Save private header** can create the brand’s own override.

### Does Clear company header clear every brand header?

The [checked sequence](personas/27-company-document-headers.md) first clears the fictional brand’s own override, then clears the company default. That already-cleared brand loses its fallback without a new brand revision; this is not evidence that all brand overrides were cleared.

### What happens when I close an unsent private-header editor?

The [checked close/reopen task](personas/27-company-document-headers.md) discards the local draft and restores saved fields. No header revision, payer proposal, approval or invoice is created by closing before submission.

### Does a Company administrator review a location on a separate confirmation screen?

The [checked company location editor](personas/28-company-locations.md) uses **Save location** directly and records a fixed configuration reason. It differs from the separate Branch administrator review/confirmation workflow.

### Does selecting a brand limit my Company administrator grant?

The [checked location tasks](personas/28-company-locations.md) explicitly select one brand for a new location definition, while the account’s administrator authority remains company-wide. Check the intended brand before saving.

### Does deactivating a location delete it or prove old appointments are preserved?

The [checked deactivation](personas/28-company-locations.md) retains the same inactive definition and its created/updated history. The fixture has no appointments, so actual booking-choice behavior and populated historical preservation are not exercised.

### What must exist before I configure a room?

The [room guides](personas/29-company-rooms.md) start with an active physical location in the intended brand. That prerequisite is preconfigured synthetic setup in the examples; the separate [location guide](personas/28-company-locations.md) shows location creation.

### Does saving a room book an appointment or test overlapping reservations?

The [checked room tasks](personas/29-company-rooms.md) save configuration and verify retained fields/history. They do not create an appointment or exercise room assignment, buffers or overlap enforcement.

### Can I deactivate a room that has active appointments?

The [room guide](personas/29-company-rooms.md) documents the source restriction when assigned active appointments have not ended. The captured example deactivates an unused room; the rejection path and populated historical preservation are not demonstrated.

### Can I remove an asset tag without disabling the equipment item?

The [checked tag-removal task](personas/30-company-equipment.md) clears the current optional tag while keeping the item active. Its current label disappears, reopening shows a blank field and prior configuration history remains.

### Does a fictional asset tag verify real device inventory or a reservation?

The [equipment guides](personas/30-company-equipment.md) use explicit fictional names and tags to demonstrate saved configuration. They do not verify real device ownership, stock availability or actual equipment reservations.

### Can equipment with active appointments be deactivated?

The [equipment guide](personas/30-company-equipment.md) documents the source restriction when an active reservation is linked to an active appointment that has not ended. The captured example deactivates unused equipment; the rejection path and populated booking-history preservation are not demonstrated.

### Does Keep editing discard my booking-policy draft?

No. The [checked review-return task](personas/31-company-booking-policies.md) closes the review panel while retaining the entered windows. No submission or policy command occurs.

### Can a valid lead-time number still fail booking-policy review?

Yes. The [cross-field example](personas/31-company-booking-policies.md) retains a 49-hour lead time and one-day horizon with linked errors because the horizon cannot contain that lead time. No confirmation or save occurs.

### Does saving a policy currency convert charges or transfer money?

The [currency task](personas/31-company-booking-policies.md) saves a fictional three-letter policy value while retaining booking windows. It does not verify exchange rates, service-price conversion, payment support or any financial transfer.

### Does clearing a service cancellation rule restore brand inheritance?

The [checked empty-override task](personas/32-company-cancellation-policies.md) saves an empty rule list while retaining the service policy and its version history. It does not delete the override or return it to inherited brand rules.

### Does a saved refund recommendation approve or fund a refund?

The [cancellation-policy examples](personas/32-company-cancellation-policies.md) store fictional recommendation rules. They do not record an individual case decision, verify available client funds or execute a refund.

### Does reading inherited service rules create a policy override?

The [checked inherited read](personas/32-company-cancellation-policies.md) leaves the brand policy unchanged and creates no local service policy. Saving a separate service draft is a different task.

### Does Brand or Service scope select a financial case queue?

Those controls select the recommendation policy being edited. The [cancellation-policy guide](personas/32-company-cancellation-policies.md) distinguishes the separate company-wide financial queues; populated case filtering is not demonstrated in this batch.

### Does recording external refund evidence transfer money?

The [checked cancellation-case tasks](personas/33-company-cancellation-cases.md) retain fictional manual evidence and tracking. The app does not perform a money transfer, invoice adjustment or credit restoration; reconciliation remains a separate recorded step.

### Does missing payment evidence mean verified zero funding?

No. The [funding examples](personas/33-company-cancellation-cases.md) start with an unverified cap despite zero manual receipt records; an explicit, supported total-funding review is required to record a verified zero.

### Should I repeat the refund after failed follow-up?

The [checked failed-follow-up and resume tasks](personas/33-company-cancellation-cases.md) retain the original external reference, date/time and amount. The native warning says resuming returns to reconciliation and the external action should not be repeated.

### Why does a completed case disappear from Open follow-up?

The [checked tracking views](personas/33-company-cancellation-cases.md) retain completed cases in **All approved actions**. The heading counts all approved cases, while the selected view filters the visible list.

### Does allowing a staff domain create an account or grant access?

The [checked domain-eligibility tasks](personas/34-company-staff-domain-eligibility.md) save a rule for a selected company and role. Authentication-provider configuration, account creation, explicit staff grants and clinical qualifications remain separate.

### Does Reload policy clear every unsent field?

The [checked unsent-draft example](personas/34-company-staff-domain-eligibility.md) retains all draft fields when the confirmation is declined. Accepting clears the reason but retains the unsaved domain and allowance; a separate full-page reload restores the blank initial editor.

### Why must I select the brand again after reloading assignments?

The [checked reload examples](personas/35-company-case-management-assignments.md) start again at **Select a brand**. Explicitly reselect the intended **Brand** and **Staff member** before checking **Assigned**, **Revoked** or **Unassigned**.

### Does cancelling a branch-administrator review clear the selected brands?

No. The [checked branch-access tasks](personas/38-company-administrator-branch-access.md) show that **Cancel unsent review** closes the review and retains the checkboxes without recording a grant. Accepting the separate native reload-discard confirmation clears them. Reviewed grants and revocations require explicit confirmation; check the current directory as well as the historical receipt.

### Does saving an assessment draft or scoring rules activate the form?

No. In the [original fictional draft examples](personas/40-company-administrator-assessment-drafts.md), three saves retain one inactive v1 Draft with rights, clinical, scoring and safety reviews still pending. The proposed risk classification is not a final professional safety decision; real instruments, rights/professional review, activation and retirement are separate tasks.

### Does a rights record carry over when I revise an assessment?

In the [checked original practice example](personas/41-company-administrator-assessment-rights.md), re-entering the same brand/code after a rights record creates a separate inactive v2 with no scoring or reviews. The original v1 and its rights record stay unchanged. The rights entry does not perform the professional clinical, scoring or safety reviews or establish permission to reuse a real instrument.

### Where can engineering see confusing flows and missing variations?

Use the [process findings register](PROCESS_FINDINGS.md) for observations, evidence, suggested actions and resolution status. Its linked observation ledger records one process note for each of the 1,968 checked guides in the current plan. The coverage tracker records task and export status.

### Does Review plan save a membership or grant benefits?

**Review plan** shows the chosen terms before a separate **Confirm save** decision. The [membership draft examples](personas/51-company-administrator-membership-draft-reviews.md) leave every review unsent, so they create no plan, funded membership, learning entitlement or helpline access; returning to editing retains only the local draft.

### Does saving a self-pay plan issue credits or helpline access?

The [checked self-pay catalog examples](personas/50-company-administrator-self-pay-plans.md) save commercial terms and exact-revision late-credit choices. They create no purchase, payment, usable client credits, funded membership, learning grant or helpline token; issuer-key **Sign and save** is a separate pending workflow.

### Why does program verification retain my draft while browser Reload clears it?

The [checked brand-program examples](personas/49-company-administrator-brand-programs.md) show that **Verify account and reload current programs** rechecks the account and current configuration while retaining the mounted local draft. Full browser Reload, after its native leave-page confirmation, discards the unsent draft or clears the local reason while loading the published current values.

### Why did the previous assessment version disappear after publication or retirement?

In the checked [Company administrator examples](personas/48-company-administrator-assessment-publication.md), publishing a newer same-brand/code version automatically retires the earlier active version, and explicit retirement also removes that card from the refreshed list. The version rows and review records remain stored; an absent card does not mean deletion.

### Does recording an assessment draft review release a patient result?

The checked Psychiatrist, Psychologist, Psychotherapist and [Psychometrician practice tasks](personas/45-psychometrician-assessment-reviews.md) retain separate exact-version draft reviews while their practice forms stay inactive, without client answers or scores. Patient-result review/release/revocation and administrator rights/activation remain separate workflows.

## Accounting & Payroll

### Accounting owners: does creating a book grant every finance permission?

No. Check **Your access to this book** and the available work areas. Ownership and Finance administrator access cover configuration and role management; ledger and payroll work need their separate grants. See the [Accounting manual](manuals/08-accounting-invoicing-and-payouts.md) and [short deck library](decks/04-persona-feature-library.md).

### Payroll reviewers: which grants does the example use?

The illustrated reviewer holds both **Finance approver** and **Payroll operator** in the selected book. Payroll reading and journal approval are both required for the review workflow, and a preparer cannot approve their own pay run. A role label or an empty queue does not prove that a review has been completed.

### Bookkeepers: does a balanced preview post my opening journal?

**Preview journal**, **Save balanced draft**, independent **Approve journal**, and **Confirm posting** are separate actions. Read the saved receipt and journal state after each action; a journal can still display **draft** after its required approval. The [short deck library](decks/04-persona-feature-library.md) separates these steps and the missing-line and unequal-total outcomes.

### Payroll users: are the example amounts whole pesos?

The payroll preparation rows use **minor units**: in the PHP example, salary `1000` plus allowance `250`, less deduction `100`, produces net `1150`—PHP 11.50. Review the employee and journal details before independent approval; linking requires a matching journal that has already been posted. Use your team’s reviewed figures for the selected period.

### Bookkeepers: does importing a statement reconcile it?

No. Import, matching an existing posted line and independent reconciliation are separate actions; the [short deck library](decks/04-persona-feature-library.md) shows the receipt and saved state for each. The bank CSV uses `sourceRef,valueOn,amountMinor` in that order, and `2500` in minor units means PHP 25.00 for a PHP book.

### Finance reviewers: does reopening remove a bank match?

Reopening records a correction reason and reopens reconciliation; the existing match can remain. A bookkeeper removes an incorrect match through its separate correction action, which does not reverse the posted journal. Review the [separate bank correction decks](decks/04-persona-feature-library.md) and check the saved statement after each action.

### Book owners: can ownership alone close a period?

The illustrated close and reopen paths use both book-configuration authority and ledger access: the owner also has a **Bookkeeper** grant. Check the exact book and ended-period readiness before entering an **Audit reason** and using **Close period**. The [period decks](decks/04-persona-feature-library.md) separate configuration, readiness and the saved close result.

### Finance reviewers: do saved close checks show current readiness?

**View saved close checks** shows the snapshot from the selected historical close. A later reopening remains in history, so compare that snapshot with the current period state and readiness checks. See the [separate history and reopening decks](decks/04-persona-feature-library.md).

### Statutory reviewers: which access does each example use?

The configuration reviewer uses **Finance approver** access in the selected book; accountant signoff additionally requires a current owner-recorded statutory reviewer designation. Reviewers must be separate from the draft author, and only the book owner manages the designation. The [statutory-preparation decks](decks/04-persona-feature-library.md) separate these role combinations and use fictional qualification evidence.

### Finance reviewers: does module acceptance release a statutory edition?

No. **Acceptance recorded · awaiting release** retains acceptance evidence while release remains pending; it does not demonstrate activation or a completed external filing. The [short decks](decks/04-persona-feature-library.md) use fictional inputs; confirm legal requirements with a lawyer or the [Data Protection Officer](GLOSSARY.md).

### Accounting users: does statutory page access permit configuration changes?

No. The [role-specific access decks](decks/04-persona-feature-library.md) distinguish drafting, independent review, owner-only designation and viewing current status. Other withholding tasks have separate permissions; a configuration-access example does not describe the whole workspace as read-only.

### Payroll users: why does a statutory bookmark say the record was not found?

In the illustrated payroll-only case, **Statutory preparation** has no work-area link and a saved bookmark returns **Accounting record not found.** Check the selected book and session, then ask the owner or administrator about the access needed for your responsibilities; the message alone does not establish that the book was deleted. See the [payroll-only access deck](decks/04-persona-feature-library.md).

### Designated signatories: does designation make a draft ready for signoff?

No. The [signoff-readiness example](decks/04-persona-feature-library.md) has current designation and **Finance approver** access, but still displays **Configure the book time zone** and review evidence **Pending**. Current configuration review, required book setup and separation from the author remain necessary; fictional qualification evidence does not verify a real licence.

### Accounting users: does recording completion prove an agency filing was accepted?

No. The [obligation calendar decks](decks/04-persona-feature-library.md) show manually entered dates, sources and internal completion evidence, with separate role, filter and past-cutoff examples. The calendar does not calculate legal deadlines or submit filings, and an empty overdue filter is only a result for the selected book and date.

### Accounting users: does an internal invoice number mean the customer invoice was issued?

No. The [invoice and posted-evidence decks](decks/04-persona-feature-library.md) separate document registration, an unissued draft, cancelling permanent numbering and a saved internal accounting copy. Customer issuance and statutory requirements remain separate; confirm legal requirements with a lawyer or the Data Protection Officer.

### Accounting users: why can a refund increase the open receivable?

A refund allocation adds its amount back to the document’s open balance after a recorded cash settlement. The [settlement decks](decks/04-persona-feature-library.md) separate a credit, receipt, refund, supplier payment and two rejected attempts; the original internal invoice total remains distinct from the current balance. These examples allocate already-posted evidence rather than initiating cash transfers.

### Accounting users: does accepting a Finance Intake receipt post its journal?

No. The [Finance Intake decks](decks/04-persona-feature-library.md) separate manual staging, independent acceptance or rejection and a saved link to eligible posted evidence. A staged source event is not proof of cash collection, and reversal or replacement retains earlier journal relationships.

### Accounting users: does pausing intake delete earlier receipts?

No. The [source-control decks](decks/04-persona-feature-library.md) show a paused source with its earlier receipt retained, and a separate resume action with an audit reason. Resuming reopens the source; it does not establish that an event was retried, delivered or accepted.

### Accounting users: does a successful opening import check save or post a journal?

No. The [opening-import guides](decks/04-persona-feature-library.md) separate checking rows, saving a draft, independent approval, posting and reconciliation evidence. Even zero account differences do not establish that changed source rows match the original batch.

### Accounting users: is a receipt-period report a historical cash snapshot?

No. The [receipt-period guides](decks/04-persona-feature-library.md) use event dates with current receipt review states and keep collection and refund events separate. Review access does not automatically offer the reconciliation download, and staged amounts do not prove completed cash settlement.

### Accounting users: does owning a book give independent Finance Intake review access?

The [isolated-access guides](decks/04-persona-feature-library.md) show owner-only source-configuration controls without journal preparation or independent receipt review. Separate Finance administrator and Auditor examples identify their own current grants and available controls. Reading an earlier Pending receipt does not accept it or prove cash collection.

### Accounting users: does saving an HMO settlement draft post it?

No. The [HMO settlement guides](decks/04-persona-feature-library.md) separate draft preparation, independent evidence review and posting with retained document allocations. Their settlement file and references are fictional; the example does not demonstrate a Clinic export, authenticate a real deposit or establish tax-credit eligibility.

### Accounting users: what changes when the reviewed settlement records zero withholding?

The [separate no-withholding guides](decks/04-persona-feature-library.md) show preparation without a selected withholding account, independent review without certificate fields and posting with one payment allocation. Their matching file is synthetic; the example does not decide legal withholding treatment or authenticate real deposit evidence.

### Clinic administrators: does recording remittance evidence prove payment or post to Accounting?

No. The [remittance guides](decks/04-persona-feature-library.md) separate unsaved input review, explicit recording and retained document downloads. Their fictional amounts and illustrative files establish the demonstrated saved state and file retention only, not authenticity, bank settlement, tax eligibility or an Accounting posting; readable PDF contents are not illustrated by the simplified upload fixtures.

### Clinic administrators: are service-rate terms the same as invoice-document terms?

No. The [new terms guides](decks/04-persona-feature-library.md) separately demonstrate a fictional flat-rate proposal and fictional issuer, numbering and payment settings; each has its own draft and revision. Both accounts already have training access configured, and these examples do not establish real rates, tax treatment, invoice issuance or Accounting posting.

### Accounting owners and finance administrators: does preparing settings save them?

No. The [configuration guides](decks/04-persona-feature-library.md) separate unsaved fields from **Save book settings**, its revision receipt and reopened values. The owner-only and Finance administrator-only examples use the same training book at successive revisions.

### Accounting owners and finance administrators: does the settings error identify only a bad time zone?

The [validation guides](decks/04-persona-feature-library.md) show the broad **Check the currency, time zone and dates** message after an unrecognized fictional time zone. That rejected attempt retains the draft and saved revision; restoring the intended zone is separate from saving the corrected fields.

### Accounting owners and finance administrators: do numbering examples issue an invoice?

No. The [numbering guides](decks/04-persona-feature-library.md) retain fictional future-reference formats and padded examples. They do not issue invoices, create journals or verify statutory numbering requirements.

### Accounting owners and finance administrators: is Registered an independently verified filing status?

The [filing-profile guides](decks/04-persona-feature-library.md) record declared fictional fields and a revision, not independent verification of registration, filing submission or acceptance. The examples do not determine the real status or channel for an organization.

### Accounting rule authors: does Save rule draft publish the threshold?

No. The [posting-rule guides](decks/04-persona-feature-library.md) retain **Draft** separately from **Published**. The owner-only and Finance administrator-only author examples have no publication grant and display the instruction for a different authorized Finance approver. Independent review and publication have their own guide.

### Accounting rule reviewers: does a sample comparison post a journal?

No. Separate [comparison guides](decks/04-persona-feature-library.md) show fictional amounts below and at a draft threshold. The captured examples have no published rule on the proposed date. They report draft approval requirements without publishing a rule or creating a journal.

### Accounting rule reviewers: does an empty review queue mean history is gone?

No. The [queue and history guides](decks/04-persona-feature-library.md) distinguish **Ready for my review** from **All versions**. Withdrawn and Published records remain in history while the current eligible-review queue is empty. A separate later proposal is published; the initial withdrawn proposal is not restored.

### Accounting contributors: does access to the chart let me configure it?

The [chart and access guides](decks/04-persona-feature-library.md) use five separate actors with exact access. Owner and Finance administrator examples add fictional accounts; Bookkeeper, Finance approver and Auditor examples read those existing accounts without account or HMO mapping configuration controls. Journal preparation and review have separate role boundaries.

### Bookkeepers: why does the journal form ask for book currency?

The [Bookkeeper boundary guide](decks/04-persona-feature-library.md) shows **Set the book currency in Book settings before entering guided amounts.** The blank preparation form is not proof that all prerequisites are complete. The guide leaves it untouched; currency configuration, journal preview, approval and posting are separate tasks.

### Finance administrators: does opening a period post a journal?

The [fictional period guide](decks/04-persona-feature-library.md) enters 1–30 April 2027, selects **Open period**, reads **Accounting period opened.** and verifies the retained **Open** state. Those are training dates, not current reporting deadlines. This configuration action creates no journal and does not close the period.

### Bookkeepers: does changing a journal input keep its earlier preview valid?

The [isolated-role journal guides](decks/04-persona-feature-library.md) show a memo change clearing the previous preview and **Save balanced draft** control. Select **Preview journal** again and review the current inputs before deciding to save. Validation and preview create no journal.

### Finance approvers: does approving a journal post it?

The [isolated Finance approver guide](decks/04-persona-feature-library.md) reviews the exact journal lines, prepares a reason and selects **Approve journal** explicitly. Reopening retains the review and reason while the journal remains draft. A separate eligible Bookkeeper posting action records the posted state.

### Accounting readers: does an empty posted register mean the book has no journals?

The [register guides](decks/04-persona-feature-library.md) keep explicit dates and account scope visible. An earlier range returns no matching journals, while restoring the training journal’s date returns its existing row. Account filtering returns matching journal summaries and journal totals, not an account balance.

### Accounting readers: can an income statement be empty while opening balances exist?

The [report-type guides](decks/04-persona-feature-library.md) use one fictional opening journal with cash and equity of PHP 100.00 each. The selected income statement has zero income and expense activity, while the ledger, trial balance and balance sheet still show those opening balances. Each report retains its own date scope and purpose.

### Accounting readers: is an opening cash adjustment the same as a sale or bank reconciliation?

The [cash-flow guides](decks/04-persona-feature-library.md) classify the fictional PHP 100.00 opening journal as an opening adjustment against a configured cash account. Its report arithmetic reconciles opening cash and net change to ending cash. That result does not demonstrate a sale, customer payment or bank-reconciliation outcome.

### Finance approvers and auditors: does report access include guided transaction preparation?

The [two reader-boundary guides](decks/04-persona-feature-library.md) show **Financial reports** without **Guided transactions** or **Preview transaction** for those isolated roles. Their own trial-balance reads remain available. This inspection does not change grants or prepare a journal.

### Bookkeepers: does a capital-contribution preview save a journal?

The [two preview guides](decks/04-persona-feature-library.md) keep the fictional PHP 25.00 preview separate from **Save journal draft**. Changing the memo clears the earlier preview and save control, requiring a fresh **Preview transaction** check. Neither illustrated preview creates a draft or demonstrates a real capital receipt or tax decision.

### Auditors: can I register documents or allocate settlements from a balance view?

The [exact-reader guides](decks/04-persona-feature-library.md) show the isolated Auditor’s cutoff, reconciliation, aging and document reads without **Register document** or **Allocate settlement** controls. Existing journal links and open amounts do not grant recording authority. Separate guides distinguish document-registration and settlement-allocation boundaries.

### Accounting invoice readers: what changes when a Bookkeeper records an internal number?

The [invoice-reader guides](decks/04-persona-feature-library.md) distinguish **Sales invoice draft** from **Internal sales invoice** for separate Finance approver and Auditor actors. A Bookkeeper records the prerequisite internal number; the readers then inspect **INV-0001** and the unchanged original PHP 17.00 total. The receivable remains open with no settlements. Internal numbering is separate from customer issuance; confirm statutory requirements with a lawyer or the Data Protection Officer.

### Auditors: does an earlier empty cutoff mean the documents disappeared?

The [cutoff-recovery guide](decks/04-persona-feature-library.md) uses 1 January 2001 to exclude fictional documents dated 30 November 2026. Restoring the later date returns the original PHP 17.00 receivable and PHP 15.00 payable without changing either document or its posted journal.

### Payroll reviewers: which grants does the illustrated review account have?

The [payroll-core guides](decks/04-persona-feature-library.md) use both **Finance approver** and **Payroll operator**, with no ownership. The reviewer inspects another actor’s draft before recording an independent reason and later linking matching posted evidence. A separate guide shows an isolated Bookkeeper’s unavailable Payroll outcome and supported ledger entrance.

### Payroll operators: why does an employee remain Active on the recorded end date?

The [employment-end guide](decks/04-persona-feature-library.md) records 30 November 2026 and reads the same inclusive cutoff. **Ended** retains that date while **Status** remains **Active** at the cutoff. This does not delete the employee or establish active employment after the recorded end date.

### Payroll operators: did the overlapping draft request create another run?

The [overlap and replacement guides](decks/04-persona-feature-library.md) distinguish a rejected overlapping request from an explicit discard with a reason and a new replacement draft. The conflict leaves the original run unchanged. The replacement does not overwrite its discarded predecessor or its audit history.

### Does linked payroll evidence mean wages were paid?

The [linking and annual-total guides](decks/04-persona-feature-library.md) show a run linked to matching posted expense and net-pay-liability journal lines. Linking is distinct from a bank movement, wage payment or agency remittance. The sample minor-unit inputs and entered zero deduction are fictional; they do not calculate applicable tax or contributions.

### Does Preview contributions use a live reviewed statutory schedule?

The [supplied-schedule preview and recovery guides](decks/04-persona-feature-library.md) use explicitly fictional JSON: a rate schedule with floor 10000, cap 50000 and 250 basis points for each side. Earnings 5000 minor units produces 250 employee, 250 employer and 500 total minor units using the floor. Invalid JSON is rejected before a preview request; correcting it recovers the preview without saving payroll records. This example does not establish applicable contributions. Confirm legal or regulatory requirements with a lawyer or the DPO.

### Can Finance approver alone reconcile saved payroll agency receipts?

The [exact-grant guides](decks/04-persona-feature-library.md) show unavailable Payroll for an isolated Finance approver and a supported ledger entrance. The separate successful receipt-reconciliation guide uses both **Finance approver** and **Payroll operator**, without ownership. It reads one exact-period synthetic SSS receipt without recording another receipt or changing payroll evidence.

### Does Preview reviewed contributions require an active statutory module?

The [reviewed-contribution guides](decks/04-persona-feature-library.md) show a synthetic schedule becoming eligible after independent configuration review and current designated accountant signoff for an eligible date. The Payroll operator can preview **250 employee / 250 employer / 500 total** minor units while the separately observed SSS module still says **No active edition**. Preview eligibility, module acceptance and module activation are distinct. The fictional schedule is not a determination of applicable contributions; confirm legal or regulatory requirements with a lawyer or the DPO.

### Is Statutory reviewer a separate book grant in these examples?

The [exact-grant guides](decks/04-persona-feature-library.md) use an isolated **Finance approver** account plus a separate owner-recorded **statutory reviewer designation**. That current designation enables the illustrated accountant signoff. The account has no ownership or additional Payroll operator grant. The designation and qualification references are synthetic training evidence, not proof of real professional qualification.

### Does a new reviewer designation renew the old signoff automatically?

The [revocation and renewal guides](decks/04-persona-feature-library.md) show that revocation removes the reviewed payroll preview while retaining historical evidence. A new owner designation alone leaves the preview unavailable; a **fresh accountant signoff** for the new designation restores eligibility. The Payroll operator’s book grant stays unchanged, and the restored preview creates no pay run or payment.

### Does module acceptance activate the edition?

The [acceptance guide](decks/04-persona-feature-library.md) records synthetic contribution-preview check evidence and retains **Acceptance recorded · awaiting release**. SSS still has **No active edition**. This state does not establish a release, filing, payment, agency acceptance or legal compliance determination.

### Does zero book income mean that no tax is due?

The [new-book tax-review guides](decks/04-persona-feature-library.md) show zero available posted activity in a fresh fictional book. Both fiscal-year rows start before the book opened. This is a coverage limitation, not complete historical evidence or a legal tax conclusion. Confirm applicable legal or regulatory requirements with a lawyer or the DPO.

### Does the book-to-tax worksheet save adjustments or calculate tax?

The [worksheet guides](decks/04-persona-feature-library.md) preview fictional Add **1000** and Subtract **250** minor units against zero book income, producing **750**. Editing the subtraction to **300** clears the result; explicit recalculation produces **700**, and removing the row clears it again. These calculations are temporary and send no statutory request, save no journal and calculate no tax rate or tax due.

### Does the selected quarter show the historical filing setup?

The [quarterly guides](decks/04-persona-feature-library.md) explicitly label **Current book filing setup**, which may differ from the selected quarter. The new book says **Registration status missing · Review Book settings** and has no recorded-tax rows or other tax-account movements. Choosing an earlier quarter does not reconstruct missing records or determine filing obligations.

### Are the two withholding-certificate lookups the same?

The [certificate-prerequisite guides](decks/04-persona-feature-library.md) distinguish the Finance approver’s **Find an older certificate** lookup for independently linking existing usage evidence from the Bookkeeper’s **Find receipts** search before certificate recording. The isolated Bookkeeper has no older-certificate usage lookup. In the fresh book, neither search finds an eligible record, and certificate recording stays disabled without a posted customer receipt.

### Can a Bookkeeper or Auditor use Compare sample in Posting rules?

The [exact-reader guides](decks/04-persona-feature-library.md) show **As-of date** and **View published rule** for each isolated reader. **Compare sample**, **Save rule draft** and **Publish rule** are unavailable. The source-derived button candidate does not establish a permission; viewing the separately published threshold is the supported read.

### Does an earlier date with no published rule withdraw the current rule?

The [date-recovery guides](decks/04-persona-feature-library.md) select **1 January 2001**, before the fictional rule starts, and read **No published rule applies on 2001-01-01.** Restoring **30 November 2026** returns the same **5000 PHP minor-unit** threshold and source. These date queries send no rule or journal command and delete nothing.

### Does creating an organization expand the original Finance administrator grant?

The [separate-organization guide](decks/04-persona-feature-library.md) starts from a standalone account with only **Finance administrator** in the original book. Creating **Synthetic Separate Organization / Synthetic Separate Book** makes that same account **Organization owner** in the newly created scope. Returning to the original book retains Finance administrator only and no ownership there. New-book configuration is separate work.

### What happens if the organization name contains only spaces?

The [missing-name guide](decks/04-persona-feature-library.md) shows **Enter both names.** after the client trims the accidental spaces. The rejected attempt sends no creation request and leaves the book list unchanged. Correcting the names prepares the form; explicit successful creation is a separate step.

### Does the Accounting reset acknowledgement prove that an email was delivered?

The [standalone recovery guides](decks/04-persona-feature-library.md) show a conditional acknowledgement beginning **If your verified account is eligible**. It does not confirm account existence or real inbox delivery. These fictional examples use a synthetic email relay; completing a reset requires a fresh link and a separate explicit save.

### Does resetting my Accounting password change my Clinic password or book role?

The [six-persona recovery guides](decks/04-persona-feature-library.md) use the separate standalone **Sign in to Accounting** flow. After the explicit reset, the earlier Accounting session ends, a new sign-in succeeds, and **Your access to this book** retains the original grant. This flow does not change a Clinic sign-in password or add Accounting roles or ownership.

### Does an Accounting invitation grant access to the book?

The [invitation and explicit-grant guides](decks/04-persona-feature-library.md) keep these steps separate. **Invitation accepted by the email relay.** leaves a pending invitation; account setup and a later explicit role grant are different actions. The checked examples use a synthetic email relay and do not establish real inbox delivery.

### What should I do when the same Accounting invitation is already pending?

The [duplicate-request guides](decks/04-persona-feature-library.md) show **An active invitation exists or this book reached its daily limit.** In the illustrated case, the original invitation remains pending and no second synthetic-relay message is sent. Review that record instead of repeating the request; this example does not demonstrate a daily-limit case.

### Does revoking an invitation remove an existing Accounting role?

The [owner and Finance administrator revocation guides](decks/04-persona-feature-library.md) remove the selected pending invitation and confirm its absence after reload. The old invitation cannot complete account setup in the checked synthetic sequence, while existing book grants remain unchanged. Revoking an existing role is a different task.

### Can a Finance administrator explicitly grant Bookkeeper access?

The [isolated Finance administrator grant guide](decks/04-persona-feature-library.md) starts with no ownership and a separate existing recipient with no assigned books. After the recipient shares its **Accounting member ID**, the administrator selects **Bookkeeper**, confirms **Review and grant role**, and checks **Role grant recorded.** The recipient opens the same book with Bookkeeper only and no ownership; reading a member ID alone grants nothing.

### How do I open Accounting from an approved Clinic mapping?

The [Clinic connected-entry guides](decks/04-persona-feature-library.md) start at a synthetic Accounting destination link. Each of five matching explicit roles opens only its selected book without ownership or role management. Finance administrator book configuration remains offered; no configuration save is demonstrated. Clinic source launch, mapping approval and identity challenges are not pictured.

### Why does an owner’s Clinic entry fail for a Bookkeeper mapping?

The checked owner has ownership without an explicit Bookkeeper grant. That does not satisfy the Bookkeeper mapping. The guide shows the native failure while preserving standalone ownership; it does not rule out an owner who independently has a matching explicit grant.

### What if I opened the Accounting destination page without a Clinic link?

The six persona guides show **Open Accounting again from your Clinic workspace.** The page sends no connected exchange request in that case. **Return to Accounting** preserves the already signed-in standalone account and its exact book grant. It does not create connected access. For connected entry, start with a fresh authorized link from Clinic.

### What does Disconnect Clinic access change?

The owner guide confirms connected access is off, the checked separate Payroll operator connected session is rejected, and all six original standalone grants remain unchanged. The Payroll image is a different viewer from the owner. Re-enabling behavior and permanent ticket deletion are not established by this sequence.

### Can a standalone Finance administrator change the book’s Clinic connection setting?

The [two Finance administrator setting guides](decks/04-persona-feature-library.md) use an account with Finance administrator only and no ownership. **Allow approved Clinic mappings** and **Disconnect Clinic access** each return the expected state and retain it after reload, without changing original book grants. These setting guides do not open a connected viewer or illustrate Clinic source-side approval; the separate owner disconnect guide contains the checked viewer outcome.

### Does accepting an Accounting invitation assign a book role?

No. The [invitation-recipient guides](decks/04-persona-feature-library.md) create a standalone identity, then require a separate sign-in. The checked recipient has no assigned books and cannot open the inviting book; **Show my Accounting member ID** also grants nothing, so the intended administrator must make a separate explicit role grant.

### What if the Accounting invitation password fields do not match?

The [mismatch guide](decks/04-persona-feature-library.md) shows **The passwords must match.** No acceptance request is sent in that state. Correct the confirmation to match, then review before explicitly submitting **Set password**; matching the inputs alone does not create the account.

### Why can I still see the form when an Accounting invitation was already used?

Form visibility does not establish that the invitation remains usable. The [known used-link guide](decks/04-persona-feature-library.md) shows the generic rejection after a repeated acceptance; it does not illustrate expired or revoked invitations. **Go to Accounting sign-in** is available for the account created earlier.

### What should I do if I opened Accounting account setup without an invitation link?

The [missing-link guide](decks/04-persona-feature-library.md) shows **Open the invitation link in your email.**, with the password form hidden and no acceptance request. **Go to Accounting sign-in** opens the sign-in page without creating an account or signing you in. Real inbox delivery is not established by these synthetic examples.

### Does an empty Reconciliation and close page mean the book is ready to close?

No. The [three exact-role entry guides](decks/04-persona-feature-library.md) show a fresh book with no imported statements, configured bank accounts or accounting periods. **Choose a configured accounting period.** is an unconfigured selection state, not a readiness result, closed period or proof of export authority.

### Why is the Bookkeeper’s bank import form missing in this fresh book?

The [Bookkeeper entry guide](decks/04-persona-feature-library.md) shows preparation permission with no configured bank account. Its native message asks for bank-account setup in **Chart and journals** before importing, so coordinate setup with the authorized administrator. The missing form in this empty state does not mean that Bookkeeper preparation permission was removed.

### Why did Handoff reference clear when I changed receivables?

The [selection-change guide](decks/04-persona-feature-library.md) shows that changing **Receivable document** clears the pasted reference before any submission. Recheck the newly selected customer and use the reference appropriate to that document. The separate invalid-reference example retains its rejected input and creates no link.

### Can Bookkeeper preparation access record a timing decision?

The [selected-statement guide](decks/04-persona-feature-library.md) shows an exact Bookkeeper reading an imported open statement with preparation access but no **Record timing decision** control. Its zero movements and balances are explicit; the example does not record timing evidence or prove eligibility for a particular outstanding movement. Ask the authorized reviewer to handle a separate timing decision when needed.

### Does ownership or Finance administrator access guarantee a close-pack download?

No. The [exact-grant closed-period guides](decks/04-persona-feature-library.md) show Owner-only and Finance administrator-only accounts unable to open the controls workspace for a separately verified existing closed period; their pack requests are also refused. An isolated Auditor separately downloads the offered pack with **Encrypted close pack ready.** Other grant combinations are outside these examples.

### Does the unavailable period-status view mean the period is missing?

The [Finance administrator boundary guide](decks/04-persona-feature-library.md) uses a known closed period verified by an authorized reader. Its unavailable controls response is not an empty period list or a successful status change. Check the exact account grant and ask the authorized administrator to review the access required for the task.

### Does linking supplier withholding evidence close a payable bill?

No. The [supplier-withholding guides](decks/04-persona-feature-library.md) separate the designated reviewer’s retained evidence link from Bookkeeper’s **Apply reviewed withholding to Payables** task. The application creates cash-payment and withholding-credit allocations from an existing posted journal; it does not post another journal or remit withholding to a tax authority.

### Why was the illustrated multi-bill withholding link refused?

The training batch has 1200 gross, 1079 cash and 120 withheld minor units on its first row, so the amounts do not tie. The native message is general: **Check the submitted fields, current status, and review requirements.** The [separate corrected-batch guide](decks/04-persona-feature-library.md) checks the rows before making a fresh submission.

### What happens if I apply the same fully applied withholding journal again?

The [already-applied guide](decks/04-persona-feature-library.md) shows **This withholding journal is already fully applied.** The repeat creates no new allocation and leaves the illustrated open balances at zero; this does not cover every partial-application or reversal case.

### Does recording a received withholding certificate create a payment or apply credit?

No. The [received-certificate guides](decks/04-persona-feature-library.md) record evidence against an existing posted customer receipt, then separately link an already posted credit line through an independent reviewer. Neither task creates another journal or customer payment allocation, files a return or remits tax.

### Can I record the same payer and withholding certificate twice?

The [duplicate-certificate guide](decks/04-persona-feature-library.md) shows the repeat refused with **The request conflicts with a saved record. Refresh before retrying.** The original fictional record and its unused balance remain unchanged; refresh and review the saved record.

### Why was the illustrated withholding credit-usage request refused?

The training request uses 101 minor units against only 100 remaining on the certificate and posted line. The native feedback is **Check the submitted fields, current status, and review requirements.** The [separate valid-usage guide](decks/04-persona-feature-library.md) links a checked 100 minor units and verifies the posted usage history.

### Does a read-audit count of 50 mean 50 clients?

No. In the [checked read-audit examples](personas/39-company-administrator-read-audit.md), **50 shown** is the current page size and an **audit log view** row can record 50 metadata entries returned by an earlier viewer read. The source directory example counts 3 returned objects. Viewing the audit creates metadata of its own; staff, business and clinical snapshots remain unchanged.

## CRM (Standalone & Connected)

### CRM users: which workspace access should I check?

Check the workspace name and **Your access** after opening it. The [short deck library](decks/04-persona-feature-library.md) separates standalone Administrator, Manager, Member and Read-only views; a role in one workspace does not grant access to another. Standalone CRM uses its own **Email**, **Password** and **Sign in** form.

### CRM administrators: does a preview complete the action?

No. An import preview reviews ready and skipped rows; **Import ready rows** saves the reviewed batch. A merge preview identifies the exact kept and archived contacts; review that pair and its reason before **Merge contacts**, then check the saved receipt. The short decks show preview and saved outcomes separately.

### CRM administrators: does recording a retention request remove a contact?

No. A request and its reviewed outcome are separate records. The illustrated **Declined** outcome keeps the contact active; confirm retention and legal decisions with a lawyer or the Data Protection Officer. See the [CRM manual](manuals/09-crm-inquiries-and-outreach.md) and the short deck library.

### Front desk coordinators: does recording an outreach request contact the client?

No. The [appointment-outreach guides](decks/04-persona-feature-library.md) distinguish **Recorded in Clinic** from delivery to customer relationship management (CRM), attempted contact and client contact. The illustrated request records leave the appointment’s status, time, client and professional unchanged.

### CRM administrators: does a covered control mean every choice is illustrated?

No. The coverage map links **Save access** to the checked [Manager grant](decks/persona-features/0072-crm-administrator-grant-manager-access-to-a-crm-workspace.md), **Merge contacts** to the [reviewed pair](decks/persona-features/0076-crm-administrator-merge-the-reviewed-crm-contact-pair.md), and **Record outcome** to the [declined retention outcome](decks/persona-features/0078-crm-administrator-record-a-declined-crm-retention-outcome.md). Other access changes, role combinations and disposition outcomes need separate evidence and guides.

### CRM directory users: does Add organization create a workspace?

No. The [directory guides](decks/04-persona-feature-library.md) add a fictional business organization record inside the selected workspace. Creating a CRM workspace, Clinic brand or member account remains a different task.

### CRM directory users: does None yet mean saved contacts were deleted?

The [empty-search guides](decks/04-persona-feature-library.md) show **None yet** for a fictional unmatched query. Clear **Find records** and select **Search** to restore the existing records. Search does not delete or reassign them.

### CRM administrators and managers: does Assign owner grant team access?

No. The [directory ownership guides](decks/04-persona-feature-library.md) change the selected contact’s recorded owner and verify the value after reopening. Team membership, lead ownership, account creation and linked-organization changes remain separate. Verify actual IDs in your workspace; the public captures hide them.

### CRM Read-only users: does owning a listed record restore write controls?

No. The [Read-only directory guide](decks/04-persona-feature-library.md) retains record reading and search without **Add organization**, **Add contact** or **Assign owner** controls. Its current membership state remains distinct from the owner identifier on a listed record.

### CRM users: does creating a workspace promote me in my existing workspace?

No. The [standalone creation guides](decks/04-persona-feature-library.md) start from three different existing-workspace roles. **Create workspace** gives the creator Administrator access in the separate new workspace; returning to the original workspace retains its earlier role. This does not demonstrate Clinic-connected creation or adding other members.

### CRM pipeline users: why can two roles see different leads in the same queue?

The [pipeline guides](decks/04-persona-feature-library.md) check team leads for Administrator and Manager views, and owned leads for Member and Read-only views. **Due today** and **Overdue** use UTC dates and open stages; choosing **All leads** restores the currently accessible list without changing records.

### CRM users: does saving a lead mean someone was contacted?

The [lead-recording guides](decks/04-persona-feature-library.md) save fictional lead fields, an explicit date and a retained creation event without sending a message, recording completed contact or creating a directory contact. The separate stage guide configures default days without demonstrating a calculated blank lead date.

### CRM Read-only users: can a separate new workspace give me access in the old one?

The [separate creation guide](decks/04-persona-feature-library.md) verifies Administrator access only in the new standalone workspace; the original workspace remains Read-only. Its earlier owned leads remain readable there without stage or lead writer controls. Clinic-connected creation and promotion in the original workspace remain separate.

### CRM managers: does a CSV or merge preview commit the change?

The [Manager contact-data guides](decks/04-persona-feature-library.md) separate **Preview import** from **Import ready rows**, and **Preview merge** from **Merge contacts**. The checked CSV preview leaves the initially empty directory unchanged, and the pair preview leaves both contacts active. Explicit confirmation and reopened results have separate guides.

### CRM members: can I import CSV because I can enter directory contacts?

The [Member import-boundary guide](decks/04-persona-feature-library.md) shows **Download contacts CSV** without file, mapping or preview-import controls. Manual directory entry has its own Member guide. Existing contact ownership does not grant CSV import or retention recording.

### CRM managers and members: where are the retention-request controls?

The [exact-role boundary guides](decks/04-persona-feature-library.md) show no **Retention requests**, **Record request** or **Record outcome** controls in these Manager and Member views. Their fictional contact remains active; ask an Administrator through your organization’s process if a separate request is needed. These inspection guides do not record disposition, remove data or change access.

### CRM Read-only users: does retained contact ownership restore import controls?

The [Read-only contact-data guide](decks/04-persona-feature-library.md) retains the current directory record and visible CSV-download control without import or retention forms. It does not download a file or change contacts or membership. Ownership and the current role remain separate.

### CRM report readers: do activity dates show historical lead totals?

The [reporting guides](decks/04-persona-feature-library.md) keep current lead and overdue totals separate from the selected UTC activity period. An earlier period can show no activity while retaining today’s current totals. Return both activity dates to the displayed current UTC date and run the report to restore that period’s history.

### CRM report readers: which leads are included?

The [exact-role report guides](decks/04-persona-feature-library.md) show Administrator and Manager team scope, with a separate selected-owner filter. Member and Read-only views show assigned leads without the owner control. Existing lead ownership and current membership remain explicit.

### CRM report readers: what does the pipeline CSV contain?

The [download guides](decks/04-persona-feature-library.md) check actual downloaded stage-summary rows, dates, workspace and role scope. The file separates current totals from selected-period entries and moves. It does not export the detailed on-screen activity list or turn current totals into a historical snapshot.

### CRM administrators: does an Active connection prove Clinic is sending statuses?

The [connection guides](decks/04-persona-feature-library.md) distinguish saved Active configuration from real scope approval, credential installation and source delivery. Their received inquiry is a fictional fixture prerequisite. The one-time credential and its transfer are excluded from the public captures.

### CRM administrators: how do I remove a received status’s record links?

The [unlink guide](decks/04-persona-feature-library.md) selects the intended **Received reference**, leaves both **CRM contact ID** and **CRM organization ID** blank, then selects **Save link**. Reopening retains the received status without those associations. Link removal and retention disposition remain separate tasks.

### CRM managers and members: does contact ownership grant status-link controls?

The [exact-role boundary guides](decks/04-persona-feature-library.md) show no Clinic status-connection, record-link or default-assignee controls for those memberships. The existing fictional contact remains visible, and native Accounting handoff has its own role-specific guides. Ask an Administrator through your organization’s process for separate connector administration.

### CRM writers: does a handoff reference create an Accounting party?

The [three writer guides](decks/04-persona-feature-library.md) issue a current reference for an existing contact without changing its directory record. Native guidance says to use the actual value in Accounting within 15 minutes, with separate book access. Public values are minimized placeholders; these guides do not demonstrate Accounting redemption, party registration or financial posting.

### Does a CRM party link change a receivable’s balance?

No financial change is shown in the [CRM party-reference guides](decks/04-persona-feature-library.md). The exact Bookkeeper links the selected fictional receivable, while the other receivable stays unlinked; posted journals and document balances remain unchanged. An Auditor reads the reference association without a link-entry form.

---

← Previous: [Getting Started](GETTING_STARTED.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Glossary](GLOSSARY.md) →
