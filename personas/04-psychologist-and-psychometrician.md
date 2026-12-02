# Persona Guide 04: Psychologist & Psychometrician

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Assessments & Specialty Tracks](../manuals/04-assessments-and-specialty-tracks.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-04` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

Confirm legal requirements and professional scope with a lawyer or the [Data Protection Officer](../GLOSSARY.md).

This guide covers the **Registered Psychologist (`RPsy`)** and **Registered Psychometrician (`RPm`)** under **RA 10029 (Philippine Psychology Act of 2009)**. MH-Clinic enforces dual-role boundaries: `RPm` clinicians administer and score standardized instruments, while `RPsy` clinicians conduct psychotherapy, interpret psychological batteries, and co-sign final psychological evaluation reports.

| Dimension | `RPm` (Psychometrician) | `RPsy` (Psychologist) |
| :--- | :--- | :--- |
| **Primary Workspaces** | `/staff/assessments/dsm5tr`, `/staff/assessments`, `/professional/assessments`, `/professional/evaluations` | `/professional/appointments/[appointmentId]/notes`, `/professional/assessments`, `/professional/evaluations` |
| **Core Work Packages** | `WP-24` Dual RPm+RPsy Evals & 68 DSM-5-TR Measures | `WP-24` Dual RPm+RPsy Evals & 68 DSM-5-TR Measures, `WP-21` SOAP/3 |
| **Signing Authority** | Administer & score measures; submit **Provisional Scoring Packet** | Psychotherapy notes, diagnostic interpretation, **Co-Sign & Release Final Evaluation** |

---

## 2. Core Workflows

### 2.1 Administering & Scoring the 68 DSM-5-TR Section III Measures (`WP-24`)
1. Open **`/staff/assessments/dsm5tr`** to browse all **68 standardized DSM-5-TR Section III measures** organized by domain (Cross-Cutting Level 1 & 2, Severity Measures, Disability/WHODAS, Personality PID-5, Pediatric/Guardian).
2. Assign an assessment from **`/staff/assessments`** as **Self-Administered** (completed on the client portal at `/client/[brand]`) or **Clinician-Administered** during the session.
3. Upon completion, MH-Clinic auto-computes raw scores, severity bands, and longitudinal trend deltas.

### 2.2 Dual `RPm` + `RPsy` Psychological Evaluation Workflow (`WP-24`)

```mermaid
sequenceDiagram
    participant FD as Front Desk
    participant RPm as Psychometrician (RPm)
    participant RPsy as Psychologist (RPsy)
    participant PT as Client Portal
    FD->>RPm: 1. Assign Evaluation Battery
    RPm->>PT: 2. Administer Intake & DSM-5-TR Measures
    PT-->>RPm: 3. Submit Responses
    RPm->>RPm: 4. Score & Draft Behavioral Observations
    RPm->>RPsy: 5. Submit for RPsy Review
    RPsy->>RPsy: 6. Clinical Interview, Interpretation & Formulation
    RPsy->>PT: 7. Co-Sign & Release Final Report (QR-Verified)
```

1. **Intake & Battery Assignment (`RPm`):** Verify referral question and select appropriate cognitive, personality, and symptom batteries.
2. **Administration & Scoring (`RPm`):** Record behavioral observations, raw scores, and validity indicators; click **Submit for RPsy Co-Signature**.
3. **Clinical Integration & Co-Signature (`RPsy`):** Review `RPm` scoring packet, integrate clinical interview findings, finalize recommendations, and **Co-Sign**.
4. **Release:** Only co-signed reports become eligible for client/guardian release or external referral sharing.

### 2.3 Psychotherapy Documentation (`RPsy`)
- Use `MHCLINIC-SOAP/3` therapy templates with modality tags (`CBT`, `DBT`, `ACT`, `EMDR`, `Supportive`).
- Mark sensitive process notes as **Psychotherapy-Protected** under RA 10173 so non-treating staff cannot view raw session reflections.

### 2.4 Basic assigned-appointment record examples

The [short deck library](../decks/04-persona-feature-library.md) separates saving a draft, saving changes, finalizing and appending a reasoned correction for an authorized assignment. Psychologist and psychometrician examples use separate fictional accounts and records. These basic record states do not demonstrate psychotherapy, diagnostic interpretation, evaluation signoff or report release.

---

## 3. Visual Workspace Reference

![DSM-5-TR Standard Assessment Measures catalog displaying all 68 measures with category and population filters](../assets/screenshots/assessments-dsm5tr-catalog.png)

*Synthetic clinician-training capture, November 2026. Browse all 68 standardized Section III measures across 7 categories before assigning self-report or clinician-rated batteries.*

![Evaluation instrument approvals workspace showing governance check for approved edition, rights, and norm references](../assets/screenshots/professional-evaluations-suite.png)

*Synthetic clinician-training capture, November 2026. Instruments must have recorded approval authority before use in formal `RPm` + `RPsy` evaluations.*

![Client assessment submission receipt displaying Submitted for professional review](../assets/screenshots/assessment-client-submitted.png)

*Synthetic training capture, November 2026. Submission confirms client receipt, not completed clinical review or evaluation release.*

---

### Checked professional biography status

Open **Getting started and readiness** within My schedule. The checked clinician saw **Professional biography · Reviewed** after the administrator’s review.

- Psychologist · [Find the reviewed biography status in your professional setup](../decks/persona-features/1677-psychologist-find-the-reviewed-biography-status-in-your-professional-setup.md)

### Checked evaluation scores, drafts and signatures

Use a verified session and the exact assigned evaluation. The psychometrician records the reviewed scores and testing sections. The lead psychologist saves the clinical sections. The psychometrician signs first and the lead signs the same revision.

- Psychologist · [Check evaluation access when the session still needs verification](../decks/persona-features/1712-psychologist-check-evaluation-access-when-the-session-still-needs-verification.md)
- Psychologist · [Open an evaluation case and assign a psychometrician](../decks/persona-features/1713-psychologist-open-an-evaluation-case-and-assign-a-psychometrician.md)
- Psychologist · [Review the lead interpretation in the evaluation report](../decks/persona-features/1717-psychologist-review-the-lead-interpretation-in-the-evaluation-report.md)
- Psychologist · [Save the evaluation report draft for the lead psychologist](../decks/persona-features/1718-psychologist-save-the-evaluation-report-draft-for-the-lead-psychologist.md)
- Psychologist · [Sign the same reviewed evaluation revision as lead psychologist](../decks/persona-features/1722-psychologist-sign-the-same-reviewed-evaluation-revision-as-lead-psychologist.md)
- Psychometrician · [Open your assigned evaluation case and its scorebook](../decks/persona-features/1714-psychometrician-open-your-assigned-evaluation-case-and-its-scorebook.md)
- Psychometrician · [Find the score entry and recorded results for an assigned evaluation](../decks/persona-features/1715-psychometrician-find-the-score-entry-and-recorded-results-for-an-assigned-evaluation.md)
- Psychometrician · [Record reviewed scores for one approved index or subscale](../decks/persona-features/1716-psychometrician-record-reviewed-scores-for-one-approved-index-or-subscale.md)
- Psychometrician · [Review the testing sections in the evaluation report](../decks/persona-features/1719-psychometrician-review-the-testing-sections-in-the-evaluation-report.md)
- Psychometrician · [Save the evaluation report draft for the psychometrician](../decks/persona-features/1720-psychometrician-save-the-evaluation-report-draft-for-the-psychometrician.md)
- Psychometrician · [Sign the exact evaluation testing revision as psychometrician](../decks/persona-features/1721-psychometrician-sign-the-exact-evaluation-testing-revision-as-psychometrician.md)

### Checked instrument governance and turnaround

Use the exact brand approval authority for an instrument release or retirement. Use the assigned case to record approved metrics. The authorized lead can check aggregate turnaround for closed Manila months. Withheld months have no reportable value.

- Psychologist · [Review instrument approval for the authorized brand](../decks/persona-features/1732-psychologist-review-instrument-approval-for-the-authorized-brand.md)
- Psychologist · [Approve an instrument edition for supervised testing](../decks/persona-features/1733-psychologist-approve-an-instrument-edition-for-supervised-testing.md)
- Psychologist · [Retire one approved instrument edition from the scorebook picker](../decks/persona-features/1734-psychologist-retire-one-approved-instrument-edition-from-the-scorebook-picker.md)
- Psychometrician · [Recognize the instrument approval page without brand authority](../decks/persona-features/1735-psychometrician-recognize-the-instrument-approval-page-without-brand-authority.md)
- Psychologist · [Review the lead psychologist’s score entry and recorded results](../decks/persona-features/1736-psychologist-review-the-lead-psychologist-s-score-entry-and-recorded-results.md)
- Psychologist · [Record a reviewed standard score as the lead psychologist](../decks/persona-features/1737-psychologist-record-a-reviewed-standard-score-as-the-lead-psychologist.md)
- Psychologist · [Find aggregate evaluation turnaround for your brand](../decks/persona-features/1738-psychologist-find-aggregate-evaluation-turnaround-for-your-brand.md)
- Psychologist · [Run the evaluation turnaround report for closed Manila months](../decks/persona-features/1739-psychologist-run-the-evaluation-turnaround-report-for-closed-manila-months.md)
- Psychometrician · [Recognize when evaluation turnaround is unavailable to an assigned tester](../decks/persona-features/1740-psychometrician-recognize-when-evaluation-turnaround-is-unavailable-to-an-assigned-tester.md)

### Checked professional schedule states

Open My schedule with the verified professional account. Check the assigned visit, its confirmed status and the exact Session notes link.

- Psychologist · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1743-psychologist-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Psychologist · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1744-psychologist-review-a-confirmed-teleconsult-in-my-schedule.md)

### Checked supervision request and feedback

Use the saved note’s exact supervision request and current assignment. The note body is private while source sharing stays inactive. The supervisor issues attributed feedback and the author acknowledges it as a separate reviewed change.

- Psychologist · [Find the supervision request form for the saved note](../decks/persona-features/1779-psychologist-find-the-supervision-request-form-for-the-saved-note.md)
- Psychologist · [Submit a reviewed supervision request with the note body private](../decks/persona-features/1780-psychologist-submit-a-reviewed-supervision-request-with-the-note-body-private.md)
- Psychologist · [Acknowledge the assigned supervisor’s feedback](../decks/persona-features/1781-psychologist-acknowledge-the-assigned-supervisor-s-feedback.md)
- Clinical supervisor · [Open an assigned request when the source note is private](../decks/persona-features/1782-clinical-supervisor-open-an-assigned-request-when-the-source-note-is-private.md)
- Clinical supervisor · [Acknowledge and start review of an assigned supervision request](../decks/persona-features/1783-clinical-supervisor-acknowledge-and-start-review-of-an-assigned-supervision-request.md)
- Clinical supervisor · [Issue attributed feedback on the exact supervision request](../decks/persona-features/1784-clinical-supervisor-issue-attributed-feedback-on-the-exact-supervision-request.md)

### Checked referral consent and print

Use the selected authored referral and check the client’s current decision before issue. A decline or withdrawal before issue makes the issue action unavailable.

- Psychologist · [Check referral print availability before the packet is issued](../decks/persona-features/1808-psychologist-check-referral-print-availability-before-the-packet-is-issued.md)
- Psychologist · [Open the printable continuity of care referral after issuance](../decks/persona-features/1809-psychologist-open-the-printable-continuity-of-care-referral-after-issuance.md)
- Psychologist · [Check a declined or withdrawn referral sharing decision](../decks/persona-features/1821-psychologist-check-a-declined-or-withdrawn-referral-sharing-decision.md)

### Checked couples chart signature and addenda

Check the intended couples roster and your care assignment for both participants. Attest the consultation served before signing with your verified session. Review individual addenda in their separate participant charts.

- Psychologist · [Sign the couples group chart after the served attestation](../decks/persona-features/1822-psychologist-sign-the-couples-group-chart-after-the-served-attestation.md)
- Psychologist · [Review the signed addendum in the selected participant’s chart](../decks/persona-features/1823-psychologist-review-the-signed-addendum-in-the-selected-participant-s-chart.md)

### Checked appointment safety tracking

Open Safety follow-up for this client from the exact appointment. Verify the saved entry in the tracking history. Use your clinic’s separate communication procedure when required. The Clinical history guides also show which checked roles can locate the prescription requirement.

- Psychologist · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1858-psychologist-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)
- Psychologist · [Check who can record a structured prescription review](../decks/persona-features/1863-psychologist-check-who-can-record-a-structured-prescription-review.md)

## 4. Compliance Guardrails (`RA 10029`)
- An `RPm` account **cannot** unilaterally sign and release a final psychological diagnosis or evaluation report; the system enforces `RPsy` co-signature.
- Test stimuli and raw item-level proprietary protocols are never exported in plain client summaries unless explicitly authorized.

---

## 5. Practice & Verification
- Complete **Lab 04** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full assessment catalog details in [Manual 04: Assessments & Specialty Tracks](../manuals/04-assessments-and-specialty-tracks.md).

## Reading an explicitly shared coordination plan

Three [psychologist recipient guides](../decks/04-persona-feature-library.md) show an initial empty view, an explicitly shared goal/task/stage view and the empty state after saved membership withdrawal. The captured account has a fictional verified psychologist qualification and an existing client care relationship; it reads the selected plan without **Save care plan** or milestone-evidence controls. Plan membership is separate from clinical-history access, and the training qualification does not establish a real licence or another profession’s permissions.

---

← Previous: [Persona Guide 03: Psychiatrist & Prescriber](03-psychiatrist-and-prescriber.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 05: Counselor & IHC Specialist](05-counselor-and-ihc-specialist.md) →
