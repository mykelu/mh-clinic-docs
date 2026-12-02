# Persona Guide 06: Specialty Clinicians (Neurologist, RND & CMA)

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Assessments & Specialty Tracks](../manuals/04-assessments-and-specialty-tracks.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-06` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

MH-Clinic supports integrated **whole-person behavioral health** through three specialized clinical tracks (`WP-26`, `WP-28`):
- **Neurologist / Specialty MD (`MD` / `NEUROLOGY`):** Neurological & medical comorbidity evaluations, EEG/imaging correlation, and `RA 6675` specialty prescribing.
- **Registered Nutritionist-Dietitian (`RND`):** Metabolic psychiatry, eating-disorder nutrition care, psychotropic weight/metabolic monitoring, and **6-Pillar Lifestyle Rx** nutrition plans.
- **Certified Medical Acupuncturist (`CMA`):** Integrative acupuncture using governed `NADA` / body protocols, with a mandatory needle-count insertion/removal safety lock and paired visit ratings.

| Track | Primary Workspaces | Core Work Packages | Signing & Ordering Scope |
| :--- | :--- | :--- | :--- |
| **Neurology (`MD`)** | `/professional/appointments/[appointmentId]/neurology-chart` | `WP-21`, `WP-23`, `WP-28` | Neuro exam, `ICD-10-CM` diagnoses, `RA 6675` eRx, diagnostic orders |
| **Nutrition (`RND`)** | `/professional/appointments/[appointmentId]/nutrition-chart`, `/client/[brand]/lifestyle-rx` | `WP-26`, `WP-28` | Nutrition Care Process (`ADIME`), Lifestyle Rx nutrition pillar |
| **Medical Acupuncture (`CMA`)** | `/professional/appointments/[appointmentId]/acupuncture-chart`, `/professional/acupuncture-protocols`, `/professional/acupuncture-ratings` | `WP-28` | Protocol selection, needle-count safety lock, session ratings |

---

## Verified entry from My schedule

Three [short visual guides](../decks/04-persona-feature-library.md) independently capture a neurologist, registered nutritionist-dietitian and medical acupuncturist. Each has **Professional** staff access, a current reviewed specialty, exact service and brand scope and an assigned confirmed staff booking of that specialty. No additional general clinical qualification or broad care access is present. These are fictional training prerequisites, not evidence of real professional or legal eligibility.

1. In **My schedule**, match the client, service, time and **Confirmed** status. The captured visit is **3 December 2026, 8:31–9:16 PM Philippine Time (Asia/Manila)**.
2. The row offers **Neurological exam**, **Nutrition chart** or **Acupuncture chart** respectively. It does not offer **Session notes**. A saved generic notes URL opens **PAGE NOT FOUND / This page isn’t available**, including after reload; none of the generic page’s draft, revision, finalization or correction controls is shown.
3. Return to **My schedule** and select the actual offered chart link. Check its heading and matching client, service and appointment time. The known appointment remains unchanged.

This checked task ends at chart entry, with no clinical submission or session-note creation. The unavailable page gives a general message rather than a specific access-rule explanation. Additional qualification/grant combinations and the clinical editing, signing, prescribing and completion workflows below need their own evidence; chart entry alone does not verify those actions.

## 2. Core Workflows by Track

### 2.1 Certified Medical Acupuncturist (`CMA`) Session (`WP-28`)
1. Review the clinic-approved protocols at **`/professional/acupuncture-protocols`** (configured by administrators at `/admin/configuration/acupuncture-protocols`).
2. Open the visit's **acupuncture chart** at `/professional/appointments/[appointmentId]/acupuncture-chart` and select the `NADA` or body protocol.
3. Record needle insertion and removal counts; the chart's **needle-count safety lock** must balance before the session can be completed.
4. Review paired before/after visit ratings at **`/professional/acupuncture-ratings`**.

### 2.2 Registered Nutritionist-Dietitian (`RND`) & 6-Pillar Lifestyle Rx (`WP-26`)
1. Document structured **ADIME** (*Assessment, Diagnosis, Intervention, Monitoring/Evaluation*) notes.
2. Co-author the **6-Pillar Lifestyle Rx** with the treating psychiatrist/psychologist:
   - **Pillar 1:** Whole-Food / Anti-Inflammatory Nutrition
   - **Pillar 2:** Physical Activity & Movement
   - **Pillar 3:** Restorative Sleep Hygiene
   - **Pillar 4:** Stress Regulation & Mindfulness
   - **Pillar 5:** Substance & Stimulant Moderation
   - **Pillar 6:** Social Connection & Purpose
3. Publish patient-friendly action cards to the Client Portal (`/client/[brand]/lifestyle-rx`).

### 2.3 Neurologist (`MD`) Specialty Consultation (`WP-28`)
1. Review psychiatric referral question (e.g., ruling out organic etiology, seizure comorbidity, cognitive decline).
2. Complete the structured **Neurological Exam** module alongside `MHCLINIC-SOAP/3`.
3. Issue `RA 6675` electronic prescriptions (`WP-23`) with automated interaction checks against existing psychotropics.
4. Route findings back to the **Multidisciplinary Team (`MDT`) Hub** for unified care planning.

---

## 3. Visual Workspace Reference

![Clinical Documentation, Safety Planning, RA 6675 Prescribing, and Specialty Tracks Overview](../assets/visuals/clinical-safety-and-coding.svg)

![Review nutrition medication rules workspace showing formulary revision and source verification gate](../assets/screenshots/specialty-nutrition-rules.png)

![Review acupuncture protocols workspace showing source and intended use governance gate](../assets/screenshots/specialty-acupuncture-protocols.png)

*Synthetic clinician-training captures, November 2026. Specialty protocols and nutrition-medication rules require explicit clinical sign-off before activation in charts.*

---

### Checked specialty clinical record and appointment notes

Check the intended appointment and the active care relationship before opening protected records. These guides show the outputs for the separately verified specialty roles.

- Lifestyle medicine physician · [Open Clinical history and check the client’s saved session notes](../decks/persona-features/1659-lifestyle-medicine-physician-open-clinical-history-and-check-the-client-s-saved-session-note.md)
- Lifestyle medicine physician · [Recognize an access refusal when saving an appointment draft](../decks/persona-features/1660-lifestyle-medicine-physician-recognize-an-access-refusal-when-saving-an-appointment-draft.md)
- Registered nutritionist-dietitian · [Open Clinical history and check the client’s saved session notes](../decks/persona-features/1661-dietitian-open-clinical-history-and-check-the-client-s-saved-session-notes.md)
- Registered nutritionist-dietitian · [Recognize an access refusal when saving an appointment draft](../decks/persona-features/1662-dietitian-recognize-an-access-refusal-when-saving-an-appointment-draft.md)
- Neurologist · [Open Clinical history and check the client’s saved session notes](../decks/persona-features/1663-neurologist-open-clinical-history-and-check-the-client-s-saved-session-notes.md)
- Neurologist · [Recognize an access refusal when saving an appointment draft](../decks/persona-features/1664-neurologist-recognize-an-access-refusal-when-saving-an-appointment-draft.md)
- Medical acupuncturist · [Open Clinical history and check the client’s saved session notes](../decks/persona-features/1665-acupuncturist-open-clinical-history-and-check-the-client-s-saved-session-notes.md)
- Medical acupuncturist · [Recognize an access refusal when saving an appointment draft](../decks/persona-features/1666-acupuncturist-recognize-an-access-refusal-when-saving-an-appointment-draft.md)

### Checked headache score governance and diagnostic orders

In the assigned visit’s neurological chart, open **Review brand instrument releases** under Externally scored headache measures. Check the selected brand. Use **Diagnostic orders and results** from the same visit to review the current state of the brand’s order set.

- Neurologist · [Review the headache score instrument draft for your brand](../decks/persona-features/1683-neurologist-review-the-headache-score-instrument-draft-for-your-brand.md)
- Neurologist · [Publish reviewed headache score capture for one brand](../decks/persona-features/1684-neurologist-publish-reviewed-headache-score-capture-for-one-brand.md)
- Neurologist · [Retire headache score capture while keeping signed visit history](../decks/persona-features/1685-neurologist-retire-headache-score-capture-while-keeping-signed-visit-history.md)
- Neurologist · [Find neurological diagnostic orders and check order-set availability](../decks/persona-features/1686-neurologist-find-neurological-diagnostic-orders-and-check-order-set-availability.md)

### Checked formulary availability

The checked Neurologist and Lifestyle medicine physician accounts could open Review formulary entries and saw **No brands are available for this activity**. Route preparation to administration and psychiatric publication to the designated reviewer.

- Neurologist · [Recognize when a formulary review brand is unavailable](../decks/persona-features/1700-neurologist-recognize-when-a-formulary-review-brand-is-unavailable.md)
- Lifestyle medicine physician · [Recognize when a formulary review brand is unavailable](../decks/persona-features/1701-lifestyle-medicine-physician-recognize-when-a-formulary-review-brand-is-unavailable.md)

### Checked professional schedule states

For the checked lifestyle medicine teleconsult, My schedule shows the selected brand, online location, mode and confirmed status. Use the appropriate specialty workflow for the next clinical task.

- Lifestyle medicine physician · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1753-lifestyle-medicine-physician-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Lifestyle medicine physician · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1754-lifestyle-medicine-physician-review-a-confirmed-teleconsult-in-my-schedule.md)

### Checked professional shared care plan access

A confirmed specialty appointment may be separate from an ongoing shared care relationship. The four checked appointment-only accounts received the unavailable page for Shared care plans.

- Neurologist · [Recognize when a confirmed specialty appointment leaves shared care plans unavailable](../decks/persona-features/1770-neurologist-recognize-when-a-confirmed-specialty-appointment-leaves-shared-care-plans-unavai.md)
- Registered nutritionist-dietitian · [Recognize when a confirmed specialty appointment leaves shared care plans unavailable](../decks/persona-features/1771-dietitian-recognize-when-a-confirmed-specialty-appointment-leaves-shared-care-plans-unavaila.md)
- Medical acupuncturist · [Recognize when a confirmed specialty appointment leaves shared care plans unavailable](../decks/persona-features/1772-acupuncturist-recognize-when-a-confirmed-specialty-appointment-leaves-shared-care-plans-unav.md)
- Lifestyle medicine physician · [Recognize when a confirmed specialty appointment leaves shared care plans unavailable](../decks/persona-features/1773-lifestyle-medicine-physician-recognize-when-a-confirmed-specialty-appointment-leaves-shared-.md)

### Checked sponsored no-show handoff

Staff handles the unexcused benefit decision. The checked neurologist, nutritionist-dietitian and acupuncturist saw their own specialty chart entry after the no-show. The checked lifestyle medicine appointment opened to an encounter access alert.

- Neurologist · [Review a sponsored specialty no-show and its chart entry](../decks/persona-features/1774-neurologist-review-a-sponsored-specialty-no-show-and-its-chart-entry.md)
- Registered nutritionist-dietitian · [Review a sponsored specialty no-show and its chart entry](../decks/persona-features/1775-dietitian-review-a-sponsored-specialty-no-show-and-its-chart-entry.md)
- Medical acupuncturist · [Review a sponsored specialty no-show and its chart entry](../decks/persona-features/1776-acupuncturist-review-a-sponsored-specialty-no-show-and-its-chart-entry.md)
- Lifestyle medicine physician · [Recognize unavailable encounter access after a sponsored lifestyle medicine no-show](../decks/persona-features/1777-lifestyle-medicine-physician-recognize-unavailable-encounter-access-after-a-sponsored-lifest.md)

### Checked lifestyle appointment and history access

The checked confirmed specialty appointment had no separate current care assignment. The ordinary notes and clinical history links showed an unavailable page for that scope.

- Lifestyle medicine physician · [Recognize unavailable Session notes for a confirmed specialty appointment](../decks/persona-features/1804-lifestyle-medicine-physician-recognize-unavailable-session-notes-for-a-confirmed-specialty-a.md)
- Lifestyle medicine physician · [Recognize unavailable Clinical history for a confirmed specialty appointment](../decks/persona-features/1805-lifestyle-medicine-physician-recognize-unavailable-clinical-history-for-a-confirmed-specialt.md)

### Checked controlled prescription authority and external records

Check the exact brand and clinical scope before recording evidence from an already-issued external form. The authority revision controls new recording. Previously saved external evidence remains in history after the checked pause.

- Neurologist · [Check the controlled prescription records access message](../decks/persona-features/1853-neurologist-check-the-controlled-prescription-records-access-message.md)
- Lifestyle medicine physician · [Check the controlled prescription records access message](../decks/persona-features/1854-lifestyle-medicine-physician-check-the-controlled-prescription-records-access-message.md)

### Checked specialty reports and nutrition rule scope

Use the specialty report for the authorized brand and closed month. Assigned visit context and nutrition medication rule review have separate controls.

- Registered nutritionist-dietitian · [Run recorded weight changes for a closed month with a privacy-withheld result](../decks/persona-features/1916-dietitian-run-recorded-weight-changes-for-a-closed-month-with-a-privacy-withheld-result.md)
- Registered nutritionist-dietitian · [Recognize nutrition rule review availability for the dietitian](../decks/persona-features/1918-dietitian-recognize-nutrition-rule-review-availability-for-the-dietitian.md)
- Registered nutritionist-dietitian · [Sign nutrition review context on the assigned visit](../decks/persona-features/1921-dietitian-sign-nutrition-review-context-on-the-assigned-visit.md)
- Medical acupuncturist · [Run acupuncture rating changes for a closed month with a privacy-withheld result](../decks/persona-features/1917-acupuncturist-run-acupuncture-rating-changes-for-a-closed-month-with-a-privacy-withheld-resu.md)

### Checked specialty access to assessment score changes

The checked professional accounts held current brand access and only their relevant verified specialty. Use the authorized report for the assigned role.

- Neurologist · [Check access to the assessment score change report](../decks/persona-features/1931-neurologist-check-access-to-the-assessment-score-change-report.md)
- Registered nutritionist-dietitian · [Check access to the assessment score change report](../decks/persona-features/1932-dietitian-check-access-to-the-assessment-score-change-report.md)
- Medical acupuncturist · [Check access to the assessment score change report](../decks/persona-features/1933-acupuncturist-check-access-to-the-assessment-score-change-report.md)
- Lifestyle medicine physician · [Check access to the assessment score change report](../decks/persona-features/1934-lifestyle-medicine-physician-check-access-to-the-assessment-score-change-report.md)

### Checked certificate verification availability

Verify the exact assigned visit and the issuer workspace before looking for consent or verification-link actions. Ask the clinic for the authorized issuer handoff when the workspace is unavailable.

- Neurologist · [Check certificate verification availability after a served specialty visit](../decks/persona-features/1940-neurologist-check-certificate-verification-availability-after-a-served-specialty-visit.md)
- Registered nutritionist-dietitian · [Check certificate verification availability after a served specialty visit](../decks/persona-features/1941-dietitian-check-certificate-verification-availability-after-a-served-specialty-visit.md)
- Medical acupuncturist · [Check certificate verification availability after a served specialty visit](../decks/persona-features/1942-acupuncturist-check-certificate-verification-availability-after-a-served-specialty-visit.md)

### Checked referral packet access

The author could open the consented issued packet. The separately checked specialty accounts used the clinic handoff when the author route was unavailable.

- Neurologist · [Check access to a referral issued by another professional](../decks/persona-features/1950-neurologist-check-access-to-a-referral-issued-by-another-professional.md)
- Registered nutritionist-dietitian · [Check access to a referral issued by another professional](../decks/persona-features/1951-dietitian-check-access-to-a-referral-issued-by-another-professional.md)
- Medical acupuncturist · [Check access to a referral issued by another professional](../decks/persona-features/1952-acupuncturist-check-access-to-a-referral-issued-by-another-professional.md)
- Lifestyle medicine physician · [Check access to a referral issued by another professional](../decks/persona-features/1953-lifestyle-medicine-physician-check-access-to-a-referral-issued-by-another-professional.md)

### Checked assessment and certificate access

Confirm who owns an assessment release before looking for a revocation action. Certificate actions also depend on the selected encounter and its verified author access.

- Neurologist · [Check revocation access for another reviewer’s released assessment](../decks/persona-features/1954-neurologist-check-revocation-access-for-another-reviewer-s-released-assessment.md)
- Registered nutritionist-dietitian · [Check revocation access for another reviewer’s released assessment](../decks/persona-features/1955-dietitian-check-revocation-access-for-another-reviewer-s-released-assessment.md)
- Medical acupuncturist · [Check revocation access for another reviewer’s released assessment](../decks/persona-features/1956-acupuncturist-check-revocation-access-for-another-reviewer-s-released-assessment.md)
- Lifestyle medicine physician · [Check revocation access for another reviewer’s released assessment](../decks/persona-features/1957-lifestyle-medicine-physician-check-revocation-access-for-another-reviewer-s-released-assessm.md)
- Lifestyle medicine physician · [Check certificate link actions for an encounter without confirmed completion](../decks/persona-features/1963-lifestyle-medicine-physician-check-certificate-link-actions-for-an-encounter-without-confirm.md)

## 4. Practice & Verification
- Complete **Lab 06** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full specialty track workflows in [Manual 04: Assessments & Specialty Tracks](../manuals/04-assessments-and-specialty-tracks.md).

## Dedicated nutrition chart examples

The [short deck library](../decks/04-persona-feature-library.md) separates opening an assigned nutrition visit’s dedicated chart, saving an unsigned draft and inspecting the incomplete-signing boundary. These fictional record examples do not demonstrate clinical interpretation, signing, consultation completion or client summary sharing. Confirm professional requirements with a lawyer or the [Data Protection Officer](../GLOSSARY.md).

## Neurology and acupuncture draft examples

Separate [short decks](../decks/04-persona-feature-library.md) show the assigned neurological exam and acupuncture chart, their fictional saved drafts and their incomplete-signing limits. A neurological zero remains an explicit recorded value; this example does not interpret it clinically. The acupuncture example retains a fictional count discrepancy after saving, then shows a separate unsaved screening review state: matching counts alone do not establish a reviewed clinical decision. These examples do not teach assessment, procedure technique, clinical reconciliation, chart signing or consultation completion.

## Versioned protocol references

The [protocol-reference decks](../decks/04-persona-feature-library.md) separate exact-draft publication, retirement and current chart reference choices. They use fictional source evidence and do not establish treatment suitability, consent or a performed procedure. The retirement example checks removal from future choices; historical signed-chart behavior remains outside that example.

## Clinical history availability in the captured specialist setup

Three additional [short visual guides](../decks/04-persona-feature-library.md) independently capture the **Neurologist**, **Registered nutritionist-dietitian** and **Medical acupuncturist** using an existing **Clinical history** link for a known client. Each has **Professional** staff access, a current reviewed specialty, matching service and brand scope and an assigned confirmed staff booking. No additional general clinical qualification or broad client care access is present. The specialty review covers the appointment interval; fictional training prerequisites do not establish real professional or legal eligibility.

1. If the existing **Clinical history** link opens **PAGE NOT FOUND / This page isn’t available**, read the general message. Reload retains the unavailable page in these captures. The history page’s document, clinical review, participation and note controls are absent; no such form action is demonstrated.
2. Return to **My schedule**. Match the known client, service, appointment date/time in **Philippine Time (Asia/Manila)** and **Confirmed** status. The appointment remains visible.
3. Select the actual offered **Neurological exam**, **Nutrition chart** or **Acupuncture chart** link. Check the chart heading and matching client, service and time. This ends at chart entry, before recording, reviewing, signing or sharing clinical content.

The general unavailable message does not identify a specific access rule or prove that the known client/appointment is missing. No clinical submission or session-note creation occurs, and the appointment and grants remain unchanged. These Clinical history examples are distinct from the generic appointment Session notes destination. Other qualification/care-grant combinations, another author’s records, dedicated-chart actions and consultation completion remain separate and unverified here.

---

← Previous: [Persona Guide 05: Counselor & IHC Specialist](05-counselor-and-ihc-specialist.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 07: Case Manager & Safety Responder](07-case-manager-and-safety-responder.md) →
