# Persona Guide 03: Psychiatrist & Prescriber

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Clinical Workflows & Prescribing](../manuals/03-clinical-workflows-and-prescribing.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-03` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Psychiatrist & Prescriber** (`PSYCHIATRIST` / `MD`) conducts psychiatric evaluations, formulates diagnoses (`ICD-10-CM` / `ICD-11`), authors `MHCLINIC-SOAP/3` clinical notes, manages `C-SSRS` suicide risk & safety plans, issues **RA 6675-compliant electronic prescriptions (`eRx`)**, and signs QR-verifiable Medical Certificates.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/professional/encounters`, `/professional/appointments/[appointmentId]/notes`, `/professional/clients/[clientId]/documents/[documentId]/print`, `/telehealth/[appointmentId]` |
| **Core Work Packages** | `WP-21` SOAP/3 & 14-Domain MSE, `WP-22` C-SSRS & Safety Plans, `WP-23` RA 6675 eRx & Formulary, `WP-27` QR MedCerts, `WP-32` Ambient Scribe |
| **Credential Gate** | Active **PRC License** + **PTR** (and **S2** when prescribing regulated psychotropics) |
| **Data Visibility** | Full clinical chart for assigned patients; cross-disciplinary MDT notes (`RPsy`, `RPm`, `RND`, `CMA`) |

---

## 2. Encounter Workflow (`MHCLINIC-SOAP/3`)

```mermaid
flowchart TD
    A["1. Open Queue (/professional/encounters)"] --> B["2. Review Intake & Assessments<br/>(PHQ-9, GAD-7, DSM-5-TR)"]
    B --> C["3. Conduct Encounter<br/>(In-Person or Telehealth)"]
    C --> D["4. Complete SOAP/3 + 14-Domain MSE"]
    D --> E["5. Screen C-SSRS<br/>(Trigger Safety Plan if >= Moderate)"]
    E --> F["6. Issue RA 6675 eRx / MedCert"]
    F --> G["7. Sign & Lock Encounter"]
```

### 2.1 Clinical Documentation (`WP-21`)
1. Open the encounter from **`/professional/encounters`**.
2. Review pre-visit **DSM-5-TR** / **PHQ-9** / **GAD-7** scores and prior medication history.
3. Document **Subjective**, **Objective** (including the structured **14-Domain Mental Status Exam**), **Assessment** (`ICD-10-CM` / `ICD-11` primary + secondary codes), and **Plan**.
4. For telehealth visits, optionally enable **`WP-32` Ambient Scribe** with explicit patient consent; always review and edit the generated draft before signing.

### 2.2 Suicide Risk Screening & Safety Planning (`WP-22`)
- Complete **`C-SSRS`** screening on every initial psychiatric intake and whenever clinical risk indicators change.
- If risk is **Moderate** or **High**:
  1. Complete the structured **6-Step Stanley-Brown Safety Plan** inside the encounter.
  2. Flag the chart for **Case Manager / Safety Responder** follow-up (`WP-18`).
  3. Document crisis contacts and next-check-in interval before closing the encounter.

### 2.3 RA 6675 Electronic Prescribing (`WP-23`)
MH-Clinic enforces the **Generics Act of 1988 (`RA 6675`)** on every prescription:
1. Open the **eRx Drawer** inside `/professional/appointments/[appointmentId]/notes`.
2. Select from the **1-Click Starter Formulary** (pre-configured common psychiatric regimens with standard titrations) or search the generic drug catalog.
3. Verify **Generic Name** (mandatory and prominent), optional brand name, dosage, frequency, duration, and quantity.
4. Check automated **Drug-Allergy** and **Duplicate Therapy** alerts.
5. Sign with your verified **PRC / PTR / S2** credential block to generate a tamper-evident PDF/QR prescription.

### 2.4 QR-Verifiable Medical Certificates (`WP-27`)
1. From `/professional/appointments/[appointmentId]/notes`, click **Issue MedCert**.
2. Choose template (`FIT_TO_WORK`, `FIT_TO_STUDY`, `MEDICAL_LEAVE`, `CLINICAL_SUMMARY`).
3. Confirm diagnosis disclosure preference (masked vs. explicit per patient RA 10173 consent).
4. Sign to embed a cryptographic **QR Verification Code** allowing employers or schools to verify authenticity without exposing private chart notes.

---

## 3. Visual Workspace Reference

![Clinical Documentation, Safety Planning, RA 6675 Prescribing, and Specialty Tracks Overview](../assets/visuals/clinical-safety-and-coding.svg)

![Professional attestation queue listing a consultation ready for review and completion attestation](../assets/screenshots/consultations-to-attest.png)

*Synthetic clinician-training capture, November 2026. Record completion only after the consultation takes place.*

![Formulary preparation screen showing the 1-Click Load Philippine Psychiatric Starter Formulary (17 items) action](../assets/screenshots/admin-formulary-starter.png)

*Synthetic training capture, November 2026. Starter formulary entries require psychiatric clinical review before active prescribing.*

![Document workspace showing a consultation certificate saved as Draft, revision 1](../assets/screenshots/certificate-draft-saved.png)

*Synthetic clinician-training capture, November 2026. Unsigned drafts are clearly marked `Draft` and are not valid issued certificates.*

---

### Checked formulary review and publication

Open **Formulary review** in the professional workspace. Check the exact prepared evidence for the intended brand. Use **Publish reviewed version** after the evidence review is complete.

- Psychiatrist · [Review the exact prepared formulary entry](../decks/persona-features/1698-psychiatrist-review-the-exact-prepared-formulary-entry.md)
- Psychiatrist · [Publish a reviewed formulary version for the selected brand](../decks/persona-features/1699-psychiatrist-publish-a-reviewed-formulary-version-for-the-selected-brand.md)

### Checked professional schedule states

Open My schedule to check assigned appointments. Use the separate assigned-client history link for earlier care. Check the exact visit before using its Session notes link.

- Psychiatrist · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1741-psychiatrist-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Psychiatrist · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1742-psychiatrist-review-a-confirmed-teleconsult-in-my-schedule.md)

### Checked professional shared care plan access

Open Shared care plans from the selected client’s Clinical history. The case manager controls sharing and plan updates. The treating role can review the current shared plan.

- Psychiatrist · [Check Shared care plans when a plan has yet to be shared](../decks/persona-features/1755-psychiatrist-check-shared-care-plans-when-a-plan-has-yet-to-be-shared.md)
- Psychiatrist · [Read an explicitly shared plan and your coordination task](../decks/persona-features/1756-psychiatrist-read-an-explicitly-shared-plan-and-your-coordination-task.md)
- Psychiatrist · [Check the plan after the case manager removes your sharing access](../decks/persona-features/1757-psychiatrist-check-the-plan-after-the-case-manager-removes-your-sharing-access.md)

### Checked appointment monitoring and lifestyle plans

Work from the intended appointment. The measurement, the released score entry, and the shared lifestyle plan each have their own signing action and saved result.

- Psychiatrist · [Sign an appointment monitoring observation and verify its readback](../decks/persona-features/1785-psychiatrist-sign-an-appointment-monitoring-observation-and-verify-its-readback.md)
- Psychiatrist · [Sign and share a reviewed lifestyle plan from Session notes](../decks/persona-features/1786-psychiatrist-sign-and-share-a-reviewed-lifestyle-plan-from-session-notes.md)
- Psychiatrist · [Sign an AIMS score from the released form](../decks/persona-features/1787-psychiatrist-sign-an-aims-score-from-the-released-form.md)
- Psychiatrist · [Sign a GASS score from a released form that uses item 21](../decks/persona-features/1788-psychiatrist-sign-a-gass-score-from-a-released-form-that-uses-item-21.md)
- Psychiatrist · [Sign a GASS score from a released form that uses item 20](../decks/persona-features/1801-psychiatrist-sign-a-gass-score-from-a-released-form-that-uses-item-20.md)

### Checked referral consent and print

Review the intended referral and current consent. Open printable issued packet only after the Clinic records issue for the exact consented revision.

- Psychiatrist · [Check referral print availability before the packet is issued](../decks/persona-features/1806-psychiatrist-check-referral-print-availability-before-the-packet-is-issued.md)
- Psychiatrist · [Open the printable continuity of care referral after issuance](../decks/persona-features/1807-psychiatrist-open-the-printable-continuity-of-care-referral-after-issuance.md)

### Checked couples chart signature and addenda

Check the intended couples roster and your care assignment for both participants. Attest the consultation served before signing with your verified session. Review individual addenda in their separate participant charts.

- Psychiatrist · [Sign the couples group chart after the served attestation](../decks/persona-features/1824-psychiatrist-sign-the-couples-group-chart-after-the-served-attestation.md)
- Psychiatrist · [Review the signed addendum in the selected participant’s chart](../decks/persona-features/1825-psychiatrist-review-the-signed-addendum-in-the-selected-participant-s-chart.md)

### Checked controlled prescription authority and external records

Check the exact brand and clinical scope before recording evidence from an already-issued external form. The authority revision controls new recording. Previously saved external evidence remains in history after the checked pause.

- Psychiatrist · [Check whether you can record an external controlled prescription](../decks/persona-features/1850-psychiatrist-check-whether-you-can-record-an-external-controlled-prescription.md)
- Psychiatrist · [Record evidence of an already-issued external controlled prescription](../decks/persona-features/1851-psychiatrist-record-evidence-of-an-already-issued-external-controlled-prescription.md)
- Psychiatrist · [Check external form history after recording authority is paused](../decks/persona-features/1852-psychiatrist-check-external-form-history-after-recording-authority-is-paused.md)

### Checked appointment safety tracking

Open Safety follow-up for this client from the exact appointment. Verify the saved entry in the tracking history. Use your clinic’s separate communication procedure when required. The Clinical history guides also show which checked roles can locate the prescription requirement.

- Psychiatrist · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1857-psychiatrist-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)

### Checked nutrition rule retirement

Use the authorized reviewer account and the exact published rule revision. Check the recorded result after signing the retirement.

- Psychiatrist · [Sign retirement of a published nutrition medication rule](../decks/persona-features/1922-psychiatrist-sign-retirement-of-a-published-nutrition-medication-rule.md)

## 4. Guardrails & Compliance
- **Unsigned Encounters:** Encounters remain in `DRAFT` until signed; unattested notes block final HMO claim submission.
- **Controlled Substances:** S2 license number and validity date are checked at signing time for regulated medications.
- **Addenda:** Once signed, notes are immutable; post-sign corrections must be entered as timestamped **Addenda**.

---

## 5. Practice & Verification
- Complete **Lab 03** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full details in [Manual 03: Clinical Workflows & Prescribing](../manuals/03-clinical-workflows-and-prescribing.md).

---

← Previous: [Persona Guide 02: Front Desk Coordinator](02-front-desk-coordinator.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 04: Psychologist & Psychometrician](04-psychologist-and-psychometrician.md) →
