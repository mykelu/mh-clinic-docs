# Persona Guide 05: Counselor & IHC Specialist

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [ABC Bank IHC & Case Management](../manuals/05-ihc-and-case-management.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-05` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Counselor & In-House Counselor (`IHC`) Specialist** (`COUNSELOR` / `IHC_SPECIALIST`) delivers employee/organizational counseling, crisis triage, psychoeducation, and structured **ABC Bank In-House Counseling (`IHC`) OS** case workflows (`WP-29`), bridging clinical `SOAP` documentation with the **5Ps Biopsychosocial Formulation**.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/professional/ihc`, `/professional/appointments/[appointmentId]/notes`, `/case-manager/episodes` |
| **Core Work Packages** | `WP-29` ABC Bank IHC OS, `WP-22` C-SSRS & Safety Plans, `WP-16` Sponsor Aggregate Reporting |
| **Case Identifier Standard** | `MMDDYYYY+Initials+MMDDYYYY` (session date + client initials + DOB) |
| **Data Visibility** | Full IHC caseload; **zero individual PHI** is ever exposed to HR or corporate sponsors (`k >= 5` aggregate only) |

---

## 2. Daily Workflow in `IHC Today` (`/professional/ihc`)

1. **Morning Queue & Calendar Sync:**
   - Review today's sessions in **`/professional/ihc`**.
   - Import or reconcile organizational schedules via **`.ics` Calendar Import** or **Roster CSV Import** without exposing external HR systems to clinical notes.
2. **Generate Deterministic Case Key:**
   - Verify the session's `MMDDYYYY+Initials+MMDDYYYY` key for standardized IHC tracking.
3. **Document `SOAP <-> 5Ps` Formulation:**
   - Capture `SOAP` narrative alongside the **5Ps** (*Presenting, Predisposing, Precipitating, Perpetuating, Protective* factors).
   - Tag relevant themes from the **27 Standardized IHC Subtopics** (e.g., *Workplace Burnout*, *Caregiver Fatigue*, *Adjustment/Relocation*, *Grief*, *Interpersonal Conflict*) for anonymized aggregate analytics (`R21`–`R25`).
4. **C-SSRS Check & MDT Escalation (`/case-manager/episodes`):**
   - Run `C-SSRS` when distress indicators appear.
   - Escalate complex cases to the **Multidisciplinary Team (`MDT`) Hub** for `MD` (psychiatry) or `RPsy` (psychotherapy) co-management.

---

## 3. Visual Workspace Reference

![ABC Bank In-House Counseling IHC Today workspace displaying assigned client search, today's Manila schedule, and two-week session calendar](../assets/screenshots/abc-bank-ihc-today.png)

*Synthetic counselor-training capture, November 2026. Counselors manage assigned non-billable institutional visits from `IHC Today`.*

![ABC Bank 2026 Institutional Workplan displaying links to R14–R21 reports and Withheld for privacy small-cohort suppression](../assets/screenshots/abc-bank-ihc-workplan.png)

*Synthetic administrator-training capture, November 2026. Annual deliverables feed `R14`–`R21` automatically while suppressing cells below the $k \ge 5$ privacy floor.*

![Institutional roster workspace for ABC Bank showing employee population 4000 and de-identified sourceId CSV instructions](../assets/screenshots/abc-bank-ihc-roster.png)

*Synthetic administrator-training capture, November 2026. Employee names and birth dates stay out of institutional roster files.*

---

### Checked professional schedule states

Open My schedule to review the upcoming appointment assignment. In the checked institutional scope, Open IHC Today leads into the institutional workflow and Session notes refers to the specific appointment.

- Counselor · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1745-counselor-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Counselor · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1746-counselor-review-a-confirmed-teleconsult-in-my-schedule.md)
- Coach · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1747-coach-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Coach · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1748-coach-review-a-confirmed-teleconsult-in-my-schedule.md)
- Institutional counselor · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1751-ihc-professional-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Institutional counselor · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1752-ihc-professional-review-a-confirmed-teleconsult-in-my-schedule.md)

### Checked professional shared care plan access

The five-role check confirmed that a plan appears only after a case manager shares it with the exact professional. The same empty message can appear after sharing ends.

- Counselor · [Check Shared care plans when a plan has yet to be shared](../decks/persona-features/1761-counselor-check-shared-care-plans-when-a-plan-has-yet-to-be-shared.md)
- Counselor · [Read an explicitly shared plan and your coordination task](../decks/persona-features/1762-counselor-read-an-explicitly-shared-plan-and-your-coordination-task.md)
- Counselor · [Check the plan after the case manager removes your sharing access](../decks/persona-features/1763-counselor-check-the-plan-after-the-case-manager-removes-your-sharing-access.md)
- Coach · [Check Shared care plans when a plan has yet to be shared](../decks/persona-features/1764-coach-check-shared-care-plans-when-a-plan-has-yet-to-be-shared.md)
- Coach · [Read an explicitly shared plan and your coordination task](../decks/persona-features/1765-coach-read-an-explicitly-shared-plan-and-your-coordination-task.md)
- Coach · [Check the plan after the case manager removes your sharing access](../decks/persona-features/1766-coach-check-the-plan-after-the-case-manager-removes-your-sharing-access.md)
- Institutional counselor · [Check Shared care plans when a plan has yet to be shared](../decks/persona-features/1767-ihc-professional-check-shared-care-plans-when-a-plan-has-yet-to-be-shared.md)
- Institutional counselor · [Read an explicitly shared plan and your coordination task](../decks/persona-features/1768-ihc-professional-read-an-explicitly-shared-plan-and-your-coordination-task.md)
- Institutional counselor · [Check the plan after the case manager removes your sharing access](../decks/persona-features/1769-ihc-professional-check-the-plan-after-the-case-manager-removes-your-sharing-access.md)

### Checked appointment monitoring and lifestyle plans

Read back the signed observation or shared plan from the same appointment. Use only the reviewed instrument release available in the selected brand before recording a score.

- Counselor · [Sign an appointment monitoring observation and verify its readback](../decks/persona-features/1789-counselor-sign-an-appointment-monitoring-observation-and-verify-its-readback.md)
- Counselor · [Sign and share a reviewed lifestyle plan from Session notes](../decks/persona-features/1790-counselor-sign-and-share-a-reviewed-lifestyle-plan-from-session-notes.md)
- Counselor · [Sign an AIMS score from the released form](../decks/persona-features/1791-counselor-sign-an-aims-score-from-the-released-form.md)
- Counselor · [Sign a GASS score from a released form that uses item 21](../decks/persona-features/1792-counselor-sign-a-gass-score-from-a-released-form-that-uses-item-21.md)
- Coach · [Sign an appointment monitoring observation and verify its readback](../decks/persona-features/1793-coach-sign-an-appointment-monitoring-observation-and-verify-its-readback.md)
- Coach · [Sign and share a reviewed lifestyle plan from Session notes](../decks/persona-features/1794-coach-sign-and-share-a-reviewed-lifestyle-plan-from-session-notes.md)
- Coach · [Sign an AIMS score from the released form](../decks/persona-features/1795-coach-sign-an-aims-score-from-the-released-form.md)
- Coach · [Sign a GASS score from a released form that uses item 21](../decks/persona-features/1796-coach-sign-a-gass-score-from-a-released-form-that-uses-item-21.md)
- Institutional counselor · [Sign an appointment monitoring observation and verify its readback](../decks/persona-features/1797-ihc-professional-sign-an-appointment-monitoring-observation-and-verify-its-readback.md)
- Institutional counselor · [Sign and share a reviewed lifestyle plan from Session notes](../decks/persona-features/1798-ihc-professional-sign-and-share-a-reviewed-lifestyle-plan-from-session-notes.md)
- Institutional counselor · [Recognize when an appointment AIMS score needs a brand release](../decks/persona-features/1799-ihc-professional-recognize-when-an-appointment-aims-score-needs-a-brand-release.md)
- Institutional counselor · [Recognize when an appointment GASS score needs a brand release](../decks/persona-features/1800-ihc-professional-recognize-when-an-appointment-gass-score-needs-a-brand-release.md)
- Counselor · [Sign a GASS score from a released form that uses item 20](../decks/persona-features/1802-counselor-sign-a-gass-score-from-a-released-form-that-uses-item-20.md)
- Coach · [Sign a GASS score from a released form that uses item 20](../decks/persona-features/1803-coach-sign-a-gass-score-from-a-released-form-that-uses-item-20.md)

### Checked referral consent and print

Open the issued copy from the selected appointment referral. Check the issue state and exact revision before using Print / Save as PDF.

- Counselor · [Check referral print availability before the packet is issued](../decks/persona-features/1812-counselor-check-referral-print-availability-before-the-packet-is-issued.md)
- Counselor · [Open the printable continuity of care referral after issuance](../decks/persona-features/1813-counselor-open-the-printable-continuity-of-care-referral-after-issuance.md)
- Coach · [Check referral print availability before the packet is issued](../decks/persona-features/1814-coach-check-referral-print-availability-before-the-packet-is-issued.md)
- Coach · [Open the printable continuity of care referral after issuance](../decks/persona-features/1815-coach-open-the-printable-continuity-of-care-referral-after-issuance.md)
- Institutional counselor · [Check referral print availability before the packet is issued](../decks/persona-features/1816-ihc-professional-check-referral-print-availability-before-the-packet-is-issued.md)
- Institutional counselor · [Open the printable continuity of care referral after issuance](../decks/persona-features/1817-ihc-professional-open-the-printable-continuity-of-care-referral-after-issuance.md)

### Checked couples chart signature and addenda

Check the intended couples roster and your care assignment for both participants. Attest the consultation served before signing with your verified session. Review individual addenda in their separate participant charts.

- Counselor · [Sign the couples group chart after the served attestation](../decks/persona-features/1826-counselor-sign-the-couples-group-chart-after-the-served-attestation.md)
- Counselor · [Review the signed addendum in the selected participant’s chart](../decks/persona-features/1827-counselor-review-the-signed-addendum-in-the-selected-participant-s-chart.md)
- Coach · [Sign the couples group chart after the served attestation](../decks/persona-features/1828-coach-sign-the-couples-group-chart-after-the-served-attestation.md)
- Coach · [Review the signed addendum in the selected participant’s chart](../decks/persona-features/1829-coach-review-the-signed-addendum-in-the-selected-participant-s-chart.md)
- Institutional counselor · [Sign the couples group chart after the served attestation](../decks/persona-features/1830-ihc-professional-sign-the-couples-group-chart-after-the-served-attestation.md)
- Institutional counselor · [Review the signed addendum in the selected participant’s chart](../decks/persona-features/1831-ihc-professional-review-the-signed-addendum-in-the-selected-participant-s-chart.md)

### Checked institutional profile, intake PDF and client code

Open the exact institutional appointment. The profile saves a snapshot for that visit. The intake PDF has its own availability states, and the protected code requires the separate served-visit path.

- Institutional counselor · [Review the institutional profile for the assigned visit](../decks/persona-features/1832-ihc-professional-review-the-institutional-profile-for-the-assigned-visit.md)
- Institutional counselor · [Save the institutional profile for this visit](../decks/persona-features/1833-ihc-professional-save-the-institutional-profile-for-this-visit.md)
- Institutional counselor · [Check an institutional intake PDF during the safety check](../decks/persona-features/1834-ihc-professional-check-an-institutional-intake-pdf-during-the-safety-check.md)
- Institutional counselor · [Download an available institutional intake PDF](../decks/persona-features/1835-ihc-professional-download-an-available-institutional-intake-pdf.md)
- Institutional counselor · [Check a withdrawn institutional intake PDF](../decks/persona-features/1836-ihc-professional-check-a-withdrawn-institutional-intake-pdf.md)
- Institutional counselor · [Open the protected client code workspace](../decks/persona-features/1837-ihc-professional-open-the-protected-client-code-workspace.md)
- Institutional counselor · [Record the protected code for the served institutional visit](../decks/persona-features/1838-ihc-professional-record-the-protected-code-for-the-served-institutional-visit.md)
- Institutional counselor · [Start and save a private institutional SOAP draft](../decks/persona-features/1511-ihc-professional-start-and-save-a-private-institutional-soap-draft.md)

### Checked counselor and coach certificate outcomes

In the checked served visit, the counselor and institutional counselor each issued a saved certificate, requested permission from the client and then issued a verification link. The verified coach saw a signing refusal and retained the same unsigned draft.

- Counselor · [Sign and issue the saved appointment certificate](../decks/persona-features/1839-counselor-sign-and-issue-the-saved-appointment-certificate.md)
- Counselor · [Open the issued appointment certificate for printing](../decks/persona-features/1840-counselor-open-the-issued-appointment-certificate-for-printing.md)
- Counselor · [Request client permission to verify your issued certificate](../decks/persona-features/1841-counselor-request-client-permission-to-verify-your-issued-certificate.md)
- Counselor · [Issue a certificate verification link after permission](../decks/persona-features/1842-counselor-issue-a-certificate-verification-link-after-permission.md)
- Institutional counselor · [Save and reopen an unsigned institutional certificate draft](../decks/persona-features/1844-ihc-professional-save-and-reopen-an-unsigned-institutional-certificate-draft.md)
- Institutional counselor · [Sign and issue the saved institutional certificate](../decks/persona-features/1845-ihc-professional-sign-and-issue-the-saved-institutional-certificate.md)
- Institutional counselor · [Open the issued institutional certificate for printing](../decks/persona-features/1846-ihc-professional-open-the-issued-institutional-certificate-for-printing.md)
- Institutional counselor · [Open verification for your issued institutional certificate](../decks/persona-features/1847-ihc-professional-open-verification-for-your-issued-institutional-certificate.md)
- Institutional counselor · [Request client permission for institutional certificate verification](../decks/persona-features/1848-ihc-professional-request-client-permission-for-institutional-certificate-verification.md)
- Institutional counselor · [Issue an institutional certificate verification link after permission](../decks/persona-features/1849-ihc-professional-issue-an-institutional-certificate-verification-link-after-permission.md)
- Coach · [Check the outcome when certificate signing is refused](../decks/persona-features/1843-coach-check-the-outcome-when-certificate-signing-is-refused.md)

### Checked appointment safety tracking

Open Safety follow-up for this client from the exact appointment. Verify the saved entry in the tracking history. Use your clinic’s separate communication procedure when required. The Clinical history guides also show which checked roles can locate the prescription requirement.

- Counselor · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1860-counselor-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)
- Counselor · [Check who can record a structured prescription review](../decks/persona-features/1865-counselor-check-who-can-record-a-structured-prescription-review.md)
- Coach · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1861-coach-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)
- Coach · [Check who can record a structured prescription review](../decks/persona-features/1866-coach-check-who-can-record-a-structured-prescription-review.md)
- Institutional counselor · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1862-ihc-professional-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)
- Institutional counselor · [Check who can record a structured prescription review](../decks/persona-features/1867-ihc-professional-check-who-can-record-a-structured-prescription-review.md)

### Checked institutional assessment review scope

Open the reviewed institution case under the assigned counselor. Check approval and portability separately from clinical review.

- Institutional counselor · [Open a reviewed assessment within the institutional assignment](../decks/persona-features/1945-ihc-professional-open-a-reviewed-assessment-within-the-institutional-assignment.md)
- Institutional counselor · [Check whether an institutional draft is available for approval](../decks/persona-features/1946-ihc-professional-check-whether-an-institutional-draft-is-available-for-approval.md)
- Institutional counselor · [Check revocation access for an institutional review](../decks/persona-features/1947-ihc-professional-check-revocation-access-for-an-institutional-review.md)

### Checked institutional acceptance and clinical handoffs

Use the exact invited account to activate the pre-approved brand. The separate clinical readiness steps and assignment-specific actions still apply.

- Institutional counselor · [Accept a professional invitation with the invited institutional account](../decks/persona-features/1964-ihc-professional-accept-a-professional-invitation-with-the-invited-institutional-account.md)
- Institutional counselor · [Check the assigned reviewer for a released institutional assessment](../decks/persona-features/1967-ihc-professional-check-the-assigned-reviewer-for-a-released-institutional-assessment.md)
- Institutional counselor · [Check where to record concerns for an in-house appointment](../decks/persona-features/1968-ihc-professional-check-where-to-record-concerns-for-an-in-house-appointment.md)
- Institutional counselor · [Check where to direct an institutional benefit decision](../decks/persona-features/1969-ihc-professional-check-where-to-direct-an-institutional-benefit-decision.md)

### Checked institutional prescription handoffs

Use the assigned clinical history to open an issued prescription when the print link is available. Ask the prescribing team for the separate medication reconciliation workflow.

- Institutional counselor · [Ask the prescribing team to reconcile medication for an assigned case](../decks/persona-features/1970-ihc-professional-ask-the-prescribing-team-to-reconcile-medication-for-an-assigned-case.md)
- Institutional counselor · [Open an issued prescription from assigned Clinical history](../decks/persona-features/1971-ihc-professional-open-an-issued-prescription-from-assigned-clinical-history.md)

## 4. Confidentiality & Sponsor Reporting Boundary
- Corporate sponsors and HR receive **only** de-identified aggregate trend reports (`R14`–`R21`, `R23`) with **$k$-anonymity ($k \ge 5$)** enforced.
- Counselors must **never** email raw session notes or individual attendance logs to HR unless a documented, client-signed `RA 10173` release or imminent life-safety duty-to-warn protocol applies.

---

## 5. Practice & Verification
- Complete **Lab 05** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full IHC specifications in [Manual 05: ABC Bank IHC & Case Management](../manuals/05-ihc-and-case-management.md).

## Read your own retained notes in Clinical history

Two [short visual guides](../decks/04-persona-feature-library.md) independently capture **Counselor** and **Coach**. Each fictional account has **Professional** staff access, only its matching verified training qualification, an assigned appointment and explicitly active client care access. A separate prerequisite has already saved, revised, finalized and appended a reasoned correction to the author’s basic note. Those writes are covered by the existing basic-note guides.

1. Open **Clinical history** for your assigned client. Match the client and brand beneath the heading.
2. In **Client history sections**, select **Session notes**. This moves to the notes section within this client’s record. Find your own author card and check its current version.
3. Read the original **Version 1** and the retained **Version 4** addendum, including its **Correction reason**. Reload and compare the same author, current version and wording.

The checked read task makes no clinical submission and leaves notes, the appointment and grants unchanged. The earlier wording remains retained. Another professional’s note requires separate approved, time-limited access; the captured accounts read their own note only. Document editing/signing, assessments, disclosure follow-up, institutional charts and consultation completion remain separate tasks. Fictional qualifications and training setup do not establish real professional or legal eligibility.

---

← Previous: [Persona Guide 04: Psychologist & Psychometrician](04-psychologist-and-psychometrician.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 06: Specialty Clinicians (Neurologist, RND & CMA)](06-specialty-clinicians-neuro-rnd-cma.md) →
