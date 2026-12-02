# Manual 03: Clinical Workflows, 14-Domain MSE, `eRx` & Certificates

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Psychiatrist Guide](../personas/03-psychiatrist-and-prescriber.md)
>
> **Doc ID:** `MHD-MAN-03` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

![Clinical Documentation, Safety Planning, RA 6675 Prescribing, and Specialty Tracks Overview](../assets/visuals/clinical-safety-and-coding.svg)

## 1. Versioned `MHCLINIC-SOAP/3` & `SOAP <-> 5Ps` Notes
- Opened from `/professional/appointments/[appointmentId]/notes`.
- Every save creates an immutable version; finalizing locks the body with a verified clinician signature. Later edits require an explicit **Addendum** with reason.
- **Reason to Seek Consult & Diagnostic Coding (`WP-21`):**
  - Select from 20+ brand-extensible Reasons to Seek Consult.
  - Search & select from **1,204 `ICD-10-CM` codes** (`F00–F99`, `G40–G43`, `Z55–Z73`, CDC FY2027) or **661 `ICD-11 MMS` codes** (`6A00–6E8Z`), each displayed with its **code + 1-line clinical description + category header**.
  - Assign certainty (`Provisional / Rule-Out`, `Working Impression`, `Confirmed`, `Non-Clinical / Z-V Code`).

### First saved SOAP draft & consultation attestation

![First saved synthetic SOAP draft showing version 1, author, and supervision sharing reminder](../assets/screenshots/soap-first-draft-version.png)

*Synthetic clinician-training capture, November 2026. Only a deliberately saved version can be shared for supervision; unsaved local edits remain excluded.*

![Professional attestation queue listing a synthetic consultation ready to review and attest](../assets/screenshots/consultations-to-attest.png)

*Synthetic clinician-training capture, November 2026. Attest completion only after the consultation actually took place.*

### Checked consultation queue review

Each synthetic account had two assigned visits in its own brand. The ended appointment appeared first, showed **Current outcome: not recorded**, and offered **Attest consultation served**. The upcoming appointment did not offer an available attestation. Reopening the queue returned to the ended visit without changing either encounter.

Check the selected visit details for the full date and time. Long client and service labels can clip the timestamp in the **Appointment** selector. These examples show review using synthetic appointments and a demo service label.

- [Coach](../decks/persona-features/1072-coach-review-ended-and-upcoming-consultations-before-attestation.md)
- [Counselor](../decks/persona-features/1073-counselor-review-ended-and-upcoming-consultations-before-attestation.md)
- [Psychologist](../decks/persona-features/1074-psychologist-review-ended-and-upcoming-consultations-before-attestation.md)
- [Psychotherapist](../decks/persona-features/1075-psychotherapist-review-ended-and-upcoming-consultations-before-attestation.md)
- [Psychiatrist](../decks/persona-features/1076-psychiatrist-review-ended-and-upcoming-consultations-before-attestation.md)

- [Institutional counselor](../decks/persona-features/1077-ihc-professional-review-ended-and-upcoming-consultations-before-attestation.md)

### Checked specialty consultation queue states

Medical acupuncturist, Registered nutritionist-dietitian, and Neurologist examples showed the ended visit first. Each visit displayed a specialty chart link and a disabled **Attest consultation served** button. The fixture verified that the ended visit had no signed chart. The generic qualification note described who could attest. The queue did not give a chart-specific reason. [Disabled control](../assets/screenshots/short-guides/specialty-encounter-boundary-acupuncturist-attest-unavailable-2026-12-02.png) · [Nutrition chart link](../assets/screenshots/short-guides/specialty-encounter-boundary-dietitian-open-specialty-chart-2026-12-02.png) · [Qualification text](../assets/screenshots/short-guides/specialty-encounter-boundary-neurologist-general-qualification-copy-2026-12-02.png).

- [Medical acupuncturist](../decks/persona-features/1078-acupuncturist-review-attestation-availability-with-an-unsigned-chart.md)
- [Registered nutritionist-dietitian](../decks/persona-features/1079-dietitian-review-attestation-availability-with-an-unsigned-chart.md)
- [Neurologist](../decks/persona-features/1080-neurologist-review-attestation-availability-with-an-unsigned-chart.md)

The Lifestyle medicine physician example showed **0 of 0 scoped appointments** before and after reload. The synthetic fixture verified two assigned, confirmed visits in the same brand and window. This guide records the discrepancy. [Queue count](../assets/screenshots/short-guides/specialty-encounter-boundary-lifestyle-medicine-physician-empty-count-2026-12-02.png) · [After reload](../assets/screenshots/short-guides/specialty-encounter-boundary-lifestyle-medicine-physician-empty-after-reload-2026-12-02.png).

- [Lifestyle medicine physician](../decks/persona-features/1081-lifestyle-medicine-physician-review-an-empty-consultation-queue.md)

[Process findings](../PROCESS_FINDINGS.md#f-070).

### Checked Lifestyle schedule and encounter lookup

A new synthetic replay showed the upcoming confirmed visit under **My schedule**. **Consultations to attest** still showed zero scoped appointments. Direct encounter links for the ended and upcoming visits both returned the generic access verification message in the same signed-in session. [Upcoming visit](../assets/screenshots/short-guides/lifestyle-queue-comparison-retry-schedule-upcoming-confirmed-2026-12-02.png) · [Queue count](../assets/screenshots/short-guides/lifestyle-queue-comparison-retry-queue-count-2026-12-02.png) · [Direct-link result](../assets/screenshots/short-guides/lifestyle-queue-comparison-retry-lookup-upcoming-unavailable-2026-12-02.png).

- [Compare the schedule and consultation lookup](../decks/persona-features/1085-lifestyle-medicine-physician-compare-the-schedule-and-consultation-lookup.md)

[Queue scope finding](../PROCESS_FINDINGS.md#f-071) · [Access message finding](../PROCESS_FINDINGS.md#f-074).

### Checked sponsored encounter actions

On the same synthetic sponsored visit, the authorized staff operator recorded the no-show and counted one visit with the unexcused decision. The assigned Psychotherapist saw **Current outcome: no show** and could save the broad concern category. **Save benefit decision** appeared in the staff workspace. [Professional outcome](../assets/screenshots/short-guides/sponsor-encounter-boundary-professional-no-show-2026-12-02.png) · [Category confirmation](../assets/screenshots/short-guides/sponsor-encounter-boundary-professional-concern-saved-2026-12-02.png) · [Staff decision control](../assets/screenshots/short-guides/sponsor-encounter-boundary-staff-benefit-save-2026-12-02.png).

- [Check who records a sponsored benefit decision](../decks/persona-features/1082-psychotherapist-check-who-records-a-sponsored-benefit-decision.md)
- [Save a presenting concern category for a sponsored visit](../decks/persona-features/1083-psychotherapist-save-a-presenting-concern-category-for-a-sponsored-visit.md)
- [Record an unexcused sponsored no-show decision](../decks/persona-features/1084-company-administrator-record-an-unexcused-sponsored-no-show-decision.md)

Additional checked accounts covered Psychiatrist, Psychologist, Counselor and Coach. Each professional could save the broad concern and reopen it on the synthetic sponsored no-show. In the matching staff workspace, an authorized staff operator saved the benefit decision for that visit.

- Psychiatrist · [Save a presenting concern category for a sponsored visit](../decks/persona-features/1550-psychiatrist-save-a-presenting-concern-category-for-a-sponsored-visit.md)
- Psychiatrist · [Check who records a sponsored benefit decision](../decks/persona-features/1551-psychiatrist-check-who-records-a-sponsored-benefit-decision.md)
- Psychologist · [Save a presenting concern category for a sponsored visit](../decks/persona-features/1552-psychologist-save-a-presenting-concern-category-for-a-sponsored-visit.md)
- Psychologist · [Check who records a sponsored benefit decision](../decks/persona-features/1553-psychologist-check-who-records-a-sponsored-benefit-decision.md)
- Counselor · [Save a presenting concern category for a sponsored visit](../decks/persona-features/1554-counselor-save-a-presenting-concern-category-for-a-sponsored-visit.md)
- Counselor · [Check who records a sponsored benefit decision](../decks/persona-features/1555-counselor-check-who-records-a-sponsored-benefit-decision.md)
- Coach · [Save a presenting concern category for a sponsored visit](../decks/persona-features/1556-coach-save-a-presenting-concern-category-for-a-sponsored-visit.md)
- Coach · [Check who records a sponsored benefit decision](../decks/persona-features/1557-coach-check-who-records-a-sponsored-benefit-decision.md)

[Process findings](../PROCESS_FINDINGS.md#f-072).

### Checked specialty charts for confirmed sponsored visits

The assigned Neurologist, Registered nutritionist-dietitian and Medical acupuncturist each opened a confirmed sponsored visit with its attendance outcome still blank. Their encounter pages offered the correct specialty chart link and retained that link after reload. The generic Presenting concern category editor was absent. These examples cover the confirmed visit before an attendance decision.

- Neurologist · [Find the specialty chart on a confirmed sponsored visit](../decks/persona-features/1562-neurologist-find-the-specialty-chart-on-a-confirmed-sponsored-visit.md)
- Registered nutritionist-dietitian · [Find the specialty chart on a confirmed sponsored visit](../decks/persona-features/1563-dietitian-find-the-specialty-chart-on-a-confirmed-sponsored-visit.md)
- Medical acupuncturist · [Find the specialty chart on a confirmed sponsored visit](../decks/persona-features/1564-acupuncturist-find-the-specialty-chart-on-a-confirmed-sponsored-visit.md)

### Reviewing a note draft conflict

![Current appointment note showing a draft conflict and a disabled Save current changes button](../assets/screenshots/soap-draft-conflict.png)

*Synthetic clinician-training capture, November 2026. Compare the retained local draft with the current saved version before discarding or re-entering changes. A disabled save control does not mean the local changes were saved.*

### Checked professional schedule states

The psychotherapist’s checked My schedule shows either the explicit upcoming empty state or the exact confirmed appointment with its own Session notes link.

- Psychotherapist · [Check My schedule when no upcoming appointments are assigned](../decks/persona-features/1749-psychotherapist-check-my-schedule-when-no-upcoming-appointments-are-assigned.md)
- Psychotherapist · [Review a confirmed teleconsult in My schedule](../decks/persona-features/1750-psychotherapist-review-a-confirmed-teleconsult-in-my-schedule.md)

### Checked professional shared care plan access

Open Shared care plans for the selected client. Check the coordination goal, the current stages, and your own assigned task.

- Psychotherapist · [Check Shared care plans when a plan has yet to be shared](../decks/persona-features/1758-psychotherapist-check-shared-care-plans-when-a-plan-has-yet-to-be-shared.md)
- Psychotherapist · [Read an explicitly shared plan and your coordination task](../decks/persona-features/1759-psychotherapist-read-an-explicitly-shared-plan-and-your-coordination-task.md)
- Psychotherapist · [Check the plan after the case manager removes your sharing access](../decks/persona-features/1760-psychotherapist-check-the-plan-after-the-case-manager-removes-your-sharing-access.md)

### Checked referral consent and print

The author’s checked referral opened its printable view after the clinic issued the exact consented revision.

- Psychotherapist · [Check referral print availability before the packet is issued](../decks/persona-features/1810-psychotherapist-check-referral-print-availability-before-the-packet-is-issued.md)
- Psychotherapist · [Open the printable continuity of care referral after issuance](../decks/persona-features/1811-psychotherapist-open-the-printable-continuity-of-care-referral-after-issuance.md)

## 2. Rapid 14-Domain Chip-to-Prose MSE & Cognitive Screens (`WP-21`)
- Apply **"Normal Baseline (WNL)"** in 1 click, then toggle domain-specific chips across all 14 MSE domains (`Appearance`, `Behavior`, `Engagement`, `Orientation`, `Speech`, `Reported Mood`, `Observed Affect`, `Thought Process`, `Thought Content`, `Perception`, `Attention & Cognition`, `Insight`, `Judgment`, `Context & Limitations`).
- Scored cognitive screens (`MMSE` `/30`, `MoCA` `/30`, `Mini-Cog` `/5`) auto-calculate totals and plot longitudinal trends.

### Checked guided MSE narrative review

The synthetic brand used the v1 guided form with a recorded review for Psychologist, Psychotherapist and Psychiatrist. With an editable appointment note, each role previewed an example client-reported line after supplying its information source. Review left the existing SOAP fields unchanged. Adding the narrative and saving the note are separate actions. [Missing-source message](../assets/screenshots/short-guides/mse-narrative-review-focused-psychologist-review-validation-2026-12-02.png) · [Narrative preview](../assets/screenshots/short-guides/mse-narrative-review-focused-psychotherapist-review-synthetic-text-2026-12-02.png) · [Separate add control](../assets/screenshots/short-guides/mse-narrative-review-focused-psychiatrist-separate-add-action-2026-12-02.png).

- [Psychologist](../decks/persona-features/1088-psychologist-review-a-guided-mse-narrative-before-inserting-it.md)
- [Psychotherapist](../decks/persona-features/1089-psychotherapist-review-a-guided-mse-narrative-before-inserting-it.md)
- [Psychiatrist](../decks/persona-features/1090-psychiatrist-review-a-guided-mse-narrative-before-inserting-it.md)

Coach and Counselor in that brand saw preview-only wording because their practice types were outside the recorded review. Ordinary SOAP remained available. [Collapsed hint](../assets/screenshots/short-guides/mse-narrative-review-nonpilot-coach-disclosure-2026-12-02.png) · [Practice-type message](../assets/screenshots/short-guides/mse-narrative-review-nonpilot-counselor-practice-boundary-2026-12-02.png).

- [Coach](../decks/persona-features/1086-coach-check-why-guided-mse-review-is-unavailable.md)
- [Counselor](../decks/persona-features/1087-counselor-check-why-guided-mse-review-is-unavailable.md)

[Process findings](../PROCESS_FINDINGS.md#f-075).

### Checked institutional and Lifestyle MSE contexts

The Institutional counselor opened Session notes from a confirmed visit in IHC Today. The MSE preview said the brand had not enabled the form. The review control stayed disabled and the panel said ordinary SOAP remained available. [Brand preview](../assets/screenshots/short-guides/mse-context-boundary-retry-ihc-professional-preview-status-2026-12-02.png).

- [Institutional counselor](../decks/persona-features/1091-ihc-professional-review-guided-mse-in-a-brand-where-the-form-is-disabled.md)

The Lifestyle medicine physician saw the confirmed visit on My schedule without a Session notes link. The direct appointment notes URL showed an unavailable page in the same signed-in session. [Confirmed visit](../assets/screenshots/short-guides/mse-context-boundary-retry-lifestyle-medicine-physician-specialty-confirmed-schedule-2026-12-02.png) · [Appointment notes result](../assets/screenshots/short-guides/mse-context-boundary-retry-lifestyle-medicine-physician-notes-unavailable-2026-12-02.png).

- [Lifestyle medicine physician](../decks/persona-features/1092-lifestyle-medicine-physician-check-session-note-access-for-a-confirmed-lifestyle-medicine-vi.md)

[Process finding](../PROCESS_FINDINGS.md#f-077).

## 3. Suicide & Safety Risk Protocol (`WP-22`)
- Use your clinic emergency procedure for immediate action.
- Use Disclosure and follow-up for authorized tracking and manual coordination. Use the clinic’s licensed forms and communication procedures separately.
- Clinical follow-up opens the worklist at `/professional/safety-followup`. Read the review designation and episode ownership before planning further action.

### Checked assigned-client disclosure and follow-up

These six professional roles opened a synthetic assigned client and saved a fictional professional concern without an active reviewer designation. The record remained awaiting review after reload. It showed unassigned clinical responsibility, and the participation control was unavailable in this state.

- [Psychologist — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1273-psychologist-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Psychologist — Record a professional concern for an assigned client](../decks/persona-features/1274-psychologist-record-a-professional-concern-for-an-assigned-client.md)
- [Psychotherapist — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1275-psychotherapist-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Psychotherapist — Record a professional concern for an assigned client](../decks/persona-features/1276-psychotherapist-record-a-professional-concern-for-an-assigned-client.md)
- [Psychiatrist — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1277-psychiatrist-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Psychiatrist — Record a professional concern for an assigned client](../decks/persona-features/1278-psychiatrist-record-a-professional-concern-for-an-assigned-client.md)
- [Counselor — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1279-counselor-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Counselor — Record a professional concern for an assigned client](../decks/persona-features/1280-counselor-record-a-professional-concern-for-an-assigned-client.md)
- [Coach — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1281-coach-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Coach — Record a professional concern for an assigned client](../decks/persona-features/1282-coach-record-a-professional-concern-for-an-assigned-client.md)
- [Institutional counselor — Open an assigned client’s disclosure and follow-up workspace](../decks/persona-features/1283-ihc-professional-open-an-assigned-client-s-disclosure-and-follow-up-workspace.md)
- [Institutional counselor — Record a professional concern for an assigned client](../decks/persona-features/1284-ihc-professional-record-a-professional-concern-for-an-assigned-client.md)

[Tracking scope](../assets/screenshots/short-guides/professional-client-follow-up-psychologist-tracking-scope-2026-12-02.png) · [Save confirmation](../assets/screenshots/short-guides/professional-client-follow-up-psychologist-saved-2026-12-02.png) · [Retained episode state](../assets/screenshots/short-guides/professional-client-follow-up-persisted-psychologist-owner-unassigned-2026-12-02.png).

### Checked specialty disclosure and follow-up availability

Four specialty accounts had a confirmed synthetic appointment. The general follow-up workflow requires an eligible care relationship. The checked assigned-client directory showed no care relationship in all four role sessions. The known synthetic follow-up link opened This page isn’t available in the same signed-in session.

- [Medical acupuncturist](../decks/persona-features/1291-acupuncturist-check-disclosure-and-follow-up-access-for-a-scheduled-client.md)
- [Registered nutritionist-dietitian](../decks/persona-features/1292-dietitian-check-disclosure-and-follow-up-access-for-a-scheduled-client.md)
- [Neurologist](../decks/persona-features/1293-neurologist-check-disclosure-and-follow-up-access-for-a-scheduled-client.md)
- [Lifestyle medicine physician](../decks/persona-features/1294-lifestyle-medicine-physician-check-disclosure-and-follow-up-access-for-a-scheduled-client.md)

[Confirmed schedule row](../assets/screenshots/short-guides/professional-client-follow-up-specialties-schedule-acupuncturist-confirmed-schedule-2026-12-02.png) · [Assigned clients result](../assets/screenshots/short-guides/professional-client-follow-up-specialties-assigned-acupuncturist-directory-empty-2026-12-02.png) · [Unavailable follow-up result](../assets/screenshots/short-guides/professional-client-follow-up-specialties-assigned-acupuncturist-unavailable-2026-12-02.png).

### Checked clinical review acceptance and participation

Six professional roles were checked independently in synthetic sessions. The designated reviewer accepted responsibility for the selected episode, then saved a completed discussion record. The screenshots show matching controls across the six checked roles.

- Accept clinical review responsibility · [Psychologist](../decks/persona-features/1295-psychologist-accept-clinical-review-responsibility-for-an-assigned-follow-up.md) · [Psychotherapist](../decks/persona-features/1297-psychotherapist-accept-clinical-review-responsibility-for-an-assigned-follow-up.md) · [Psychiatrist](../decks/persona-features/1299-psychiatrist-accept-clinical-review-responsibility-for-an-assigned-follow-up.md) · [Counselor](../decks/persona-features/1301-counselor-accept-clinical-review-responsibility-for-an-assigned-follow-up.md) · [Coach](../decks/persona-features/1303-coach-accept-clinical-review-responsibility-for-an-assigned-follow-up.md) · [Institutional counselor](../decks/persona-features/1305-ihc-professional-accept-clinical-review-responsibility-for-an-assigned-follow-up.md).
- Save completed participation · [Psychologist](../decks/persona-features/1296-psychologist-save-a-completed-discussion-participation-record.md) · [Psychotherapist](../decks/persona-features/1298-psychotherapist-save-a-completed-discussion-participation-record.md) · [Psychiatrist](../decks/persona-features/1300-psychiatrist-save-a-completed-discussion-participation-record.md) · [Counselor](../decks/persona-features/1302-counselor-save-a-completed-discussion-participation-record.md) · [Coach](../decks/persona-features/1304-coach-save-a-completed-discussion-participation-record.md) · [Institutional counselor](../decks/persona-features/1306-ihc-professional-save-a-completed-discussion-participation-record.md).

### Checked participation variants and required context

Each of the six professional roles saved and reloaded the three additional participation outcomes in synthetic sessions. For each outcome, submitting an empty Barriers or context field stopped the browser before a record was sent. The recovery guides show the partial participation example. [Browser message at the required field](../assets/screenshots/short-guides/professional-client-follow-up-participation-validation-psychologist-validation-panel-2026-12-02.png).

- Save a partial discussion participation record · [Psychologist](../decks/persona-features/1307-psychologist-save-a-partial-discussion-participation-record.md) · [Psychotherapist](../decks/persona-features/1311-psychotherapist-save-a-partial-discussion-participation-record.md) · [Psychiatrist](../decks/persona-features/1315-psychiatrist-save-a-partial-discussion-participation-record.md) · [Counselor](../decks/persona-features/1319-counselor-save-a-partial-discussion-participation-record.md) · [Coach](../decks/persona-features/1323-coach-save-a-partial-discussion-participation-record.md) · [Institutional counselor](../decks/persona-features/1327-ihc-professional-save-a-partial-discussion-participation-record.md).
- Save a declined participation record · [Psychologist](../decks/persona-features/1308-psychologist-save-a-declined-participation-record.md) · [Psychotherapist](../decks/persona-features/1312-psychotherapist-save-a-declined-participation-record.md) · [Psychiatrist](../decks/persona-features/1316-psychiatrist-save-a-declined-participation-record.md) · [Counselor](../decks/persona-features/1320-counselor-save-a-declined-participation-record.md) · [Coach](../decks/persona-features/1324-coach-save-a-declined-participation-record.md) · [Institutional counselor](../decks/persona-features/1328-ihc-professional-save-a-declined-participation-record.md).
- Record that the client was unavailable for the discussion · [Psychologist](../decks/persona-features/1309-psychologist-record-that-the-client-was-unavailable-for-the-discussion.md) · [Psychotherapist](../decks/persona-features/1313-psychotherapist-record-that-the-client-was-unavailable-for-the-discussion.md) · [Psychiatrist](../decks/persona-features/1317-psychiatrist-record-that-the-client-was-unavailable-for-the-discussion.md) · [Counselor](../decks/persona-features/1321-counselor-record-that-the-client-was-unavailable-for-the-discussion.md) · [Coach](../decks/persona-features/1325-coach-record-that-the-client-was-unavailable-for-the-discussion.md) · [Institutional counselor](../decks/persona-features/1329-ihc-professional-record-that-the-client-was-unavailable-for-the-discussion.md).
- Correct missing context before saving a participation record · [Psychologist](../decks/persona-features/1310-psychologist-correct-missing-context-before-saving-a-participation-record.md) · [Psychotherapist](../decks/persona-features/1314-psychotherapist-correct-missing-context-before-saving-a-participation-record.md) · [Psychiatrist](../decks/persona-features/1318-psychiatrist-correct-missing-context-before-saving-a-participation-record.md) · [Counselor](../decks/persona-features/1322-counselor-correct-missing-context-before-saving-a-participation-record.md) · [Coach](../decks/persona-features/1326-coach-correct-missing-context-before-saving-a-participation-record.md) · [Institutional counselor](../decks/persona-features/1330-ihc-professional-correct-missing-context-before-saving-a-participation-record.md).

### Checked disclosure and participation from Clinical history

Select the assigned client name to open Clinical history. The Disclosure and follow-up link moves to the section on the same page. Six checked roles saved a professional concern and reread a completed participation record there after reload. The same Clinical history page also links to the standalone follow-up page.

- Open Disclosure and follow-up from Clinical history · [Psychologist](../decks/persona-features/1343-psychologist-open-disclosure-and-follow-up-from-clinical-history.md) · [Psychotherapist](../decks/persona-features/1346-psychotherapist-open-disclosure-and-follow-up-from-clinical-history.md) · [Psychiatrist](../decks/persona-features/1349-psychiatrist-open-disclosure-and-follow-up-from-clinical-history.md) · [Counselor](../decks/persona-features/1352-counselor-open-disclosure-and-follow-up-from-clinical-history.md) · [Coach](../decks/persona-features/1355-coach-open-disclosure-and-follow-up-from-clinical-history.md) · [Institutional counselor](../decks/persona-features/1358-ihc-professional-open-disclosure-and-follow-up-from-clinical-history.md).
- Record a professional concern from Clinical history · [Psychologist](../decks/persona-features/1344-psychologist-record-a-professional-concern-from-clinical-history.md) · [Psychotherapist](../decks/persona-features/1347-psychotherapist-record-a-professional-concern-from-clinical-history.md) · [Psychiatrist](../decks/persona-features/1350-psychiatrist-record-a-professional-concern-from-clinical-history.md) · [Counselor](../decks/persona-features/1353-counselor-record-a-professional-concern-from-clinical-history.md) · [Coach](../decks/persona-features/1356-coach-record-a-professional-concern-from-clinical-history.md) · [Institutional counselor](../decks/persona-features/1359-ihc-professional-record-a-professional-concern-from-clinical-history.md).
- Save completed discussion participation from Clinical history · [Psychologist](../decks/persona-features/1345-psychologist-save-completed-discussion-participation-from-clinical-history.md) · [Psychotherapist](../decks/persona-features/1348-psychotherapist-save-completed-discussion-participation-from-clinical-history.md) · [Psychiatrist](../decks/persona-features/1351-psychiatrist-save-completed-discussion-participation-from-clinical-history.md) · [Counselor](../decks/persona-features/1354-counselor-save-completed-discussion-participation-from-clinical-history.md) · [Coach](../decks/persona-features/1357-coach-save-completed-discussion-participation-from-clinical-history.md) · [Institutional counselor](../decks/persona-features/1360-ihc-professional-save-completed-discussion-participation-from-clinical-history.md).

### Checked starting and revising session note drafts

For six professional roles, an empty Session notes section in Clinical history showed no control to start a draft. The same roles used the appointment’s Session notes to save the first draft. They returned to Clinical history to save changes to that draft, then confirmed the revised version after reload.

- Start a new session note draft from the appointment · [Psychologist](../decks/persona-features/1370-psychologist-start-a-new-session-note-draft-from-the-appointment.md) · [Psychotherapist](../decks/persona-features/1372-psychotherapist-start-a-new-session-note-draft-from-the-appointment.md) · [Psychiatrist](../decks/persona-features/1374-psychiatrist-start-a-new-session-note-draft-from-the-appointment.md) · [Counselor](../decks/persona-features/1376-counselor-start-a-new-session-note-draft-from-the-appointment.md) · [Coach](../decks/persona-features/1378-coach-start-a-new-session-note-draft-from-the-appointment.md) · [Institutional counselor](../decks/persona-features/1380-ihc-professional-start-a-new-session-note-draft-from-the-appointment.md).
- Save changes to an existing draft in Clinical history · [Psychologist](../decks/persona-features/1371-psychologist-save-changes-to-an-existing-draft-in-clinical-history.md) · [Psychotherapist](../decks/persona-features/1373-psychotherapist-save-changes-to-an-existing-draft-in-clinical-history.md) · [Psychiatrist](../decks/persona-features/1375-psychiatrist-save-changes-to-an-existing-draft-in-clinical-history.md) · [Counselor](../decks/persona-features/1377-counselor-save-changes-to-an-existing-draft-in-clinical-history.md) · [Coach](../decks/persona-features/1379-coach-save-changes-to-an-existing-draft-in-clinical-history.md) · [Institutional counselor](../decks/persona-features/1381-ihc-professional-save-changes-to-an-existing-draft-in-clinical-history.md).

### Checked appointment signing without recent MFA

The checked accounts opened Session notes for an assigned visit and could enter fictional examples. The signed submits stopped at the account name and recent MFA check. After reload the new records were absent. Use the appropriate verified signing procedure for your role.

- Check the MFA requirement when signing a monitoring observation · [Psychologist](../decks/persona-features/1386-psychologist-check-the-mfa-requirement-when-signing-a-monitoring-observation.md) · [Psychotherapist](../decks/persona-features/1388-psychotherapist-check-the-mfa-requirement-when-signing-a-monitoring-observation.md) · [Psychiatrist](../decks/persona-features/1390-psychiatrist-check-the-mfa-requirement-when-signing-a-monitoring-observation.md) · [Counselor](../decks/persona-features/1392-counselor-check-the-mfa-requirement-when-signing-a-monitoring-observation.md) · [Coach](../decks/persona-features/1394-coach-check-the-mfa-requirement-when-signing-a-monitoring-observation.md) · [Institutional counselor](../decks/persona-features/1395-ihc-professional-check-the-mfa-requirement-when-signing-a-monitoring-observation.md).
- Check the MFA requirement when signing a lifestyle plan · [Psychologist](../decks/persona-features/1387-psychologist-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md) · [Psychotherapist](../decks/persona-features/1389-psychotherapist-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md) · [Psychiatrist](../decks/persona-features/1391-psychiatrist-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md) · [Counselor](../decks/persona-features/1393-counselor-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md) · [Institutional counselor](../decks/persona-features/1396-ihc-professional-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md) · [Coach](../decks/persona-features/1419-coach-check-the-mfa-requirement-when-signing-a-lifestyle-plan.md).

### Checked unsigned document drafts and MSE entry

These walkthroughs show the saved unsigned document in the client history and the Mental Status Examination (MSE) entry in the visit workspace. The checked visits displayed Draft wording preview. Use the controls available under your role, client assignment and brand.

- Save an unsigned consultation certificate draft in Clinical history · [Psychologist](../decks/persona-features/1397-psychologist-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md) · [Psychotherapist](../decks/persona-features/1399-psychotherapist-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md) · [Psychiatrist](../decks/persona-features/1401-psychiatrist-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md) · [Counselor](../decks/persona-features/1403-counselor-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md) · [Coach](../decks/persona-features/1405-coach-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md) · [Institutional counselor](../decks/persona-features/1407-ihc-professional-save-an-unsigned-consultation-certificate-draft-in-clinical-history.md).
- Find the appointment MSE entry from Clinical history · [Psychologist](../decks/persona-features/1398-psychologist-find-the-appointment-mse-entry-from-clinical-history.md) · [Psychotherapist](../decks/persona-features/1400-psychotherapist-find-the-appointment-mse-entry-from-clinical-history.md) · [Psychiatrist](../decks/persona-features/1402-psychiatrist-find-the-appointment-mse-entry-from-clinical-history.md) · [Counselor](../decks/persona-features/1404-counselor-find-the-appointment-mse-entry-from-clinical-history.md) · [Coach](../decks/persona-features/1406-coach-find-the-appointment-mse-entry-from-clinical-history.md) · [Institutional counselor](../decks/persona-features/1408-ihc-professional-find-the-appointment-mse-entry-from-clinical-history.md).

### Checked signed monitoring and lifestyle plans

The signed examples used assigned visits and recent verified MFA. The form and score revisions are visible on the saved GASS results. The lifestyle example verifies the shared revision in the professional workspace.

- Sign and save a monitoring observation · [Psychologist](../decks/persona-features/1409-psychologist-sign-and-save-a-monitoring-observation.md) · [Psychotherapist](../decks/persona-features/1414-psychotherapist-sign-and-save-a-monitoring-observation.md).
- Sign and record an AIMS score from an external form · [Psychologist](../decks/persona-features/1410-psychologist-sign-and-record-an-aims-score-from-an-external-form.md) · [Psychotherapist](../decks/persona-features/1415-psychotherapist-sign-and-record-an-aims-score-from-an-external-form.md).
- Sign and share a lifestyle plan · [Psychologist](../decks/persona-features/1411-psychologist-sign-and-share-a-lifestyle-plan.md) · [Psychotherapist](../decks/persona-features/1416-psychotherapist-sign-and-share-a-lifestyle-plan.md).
- Record a GASS score when the form uses item 21 · [Psychologist](../decks/persona-features/1412-psychologist-record-a-gass-score-when-the-form-uses-item-21.md) · [Psychotherapist](../decks/persona-features/1417-psychotherapist-record-a-gass-score-when-the-form-uses-item-21.md).
- Save a new GASS score revision when the form uses item 20 · [Psychologist](../decks/persona-features/1413-psychologist-save-a-new-gass-score-revision-when-the-form-uses-item-20.md) · [Psychotherapist](../decks/persona-features/1418-psychotherapist-save-a-new-gass-score-revision-when-the-form-uses-item-20.md).

### Checked certificate verification permission and link status

The issuer first requests permission. After the client allows verification, the issuer can sign and issue a link. Copy the issued link before leaving the result. The issue record remains visible after reload, and the copy and QR printout controls are available on the original issue result. A recipient can check the recorded issuance. The public proof directs readers to the clinic for questions about the contents.

- [Open Certificate verification from the issued certificate](../decks/persona-features/1420-psychotherapist-open-certificate-verification-from-the-issued-certificate.md)
- [Sign and request client permission to verify a certificate](../decks/persona-features/1421-psychotherapist-sign-and-request-client-permission-to-verify-a-certificate.md)
- [Sign and issue a certificate verification link after permission](../decks/persona-features/1422-psychotherapist-sign-and-issue-a-certificate-verification-link-after-permission.md)
- [Check the recorded issuance of a certificate](../decks/persona-features/1425-external-certificate-verifier-check-the-recorded-issuance-of-a-certificate.md)
- [Recognize a certificate verification link with revoked permission](../decks/persona-features/1426-external-certificate-verifier-recognize-a-certificate-verification-link-with-revoked-permiss.md)
- [Copy a newly issued certificate verification link](../decks/persona-features/1429-psychotherapist-copy-a-newly-issued-certificate-verification-link.md)
- [Open the issued certificate print view with a verification QR](../decks/persona-features/1430-psychotherapist-open-the-issued-certificate-print-view-with-a-verification-qr.md)

The [adult client walkthroughs](../personas/09-client-patient-and-guardian.md#checked-certificate-sharing-for-an-adult-client) show allowing and withdrawing verification permission.

### Checked certificate link expiry and unrecognized links

The issuer could see Request expired. The public page distinguished an expired verification link from an unrecognized link. QA used an aged synthetic request to check the expiry date.

- [Recognize an expired certificate verification request](../decks/persona-features/1432-psychotherapist-recognize-an-expired-certificate-verification-request.md)
- [Recognize an expired certificate verification link](../decks/persona-features/1433-external-certificate-verifier-recognize-an-expired-certificate-verification-link.md)
- [Recognize an unrecognized certificate verification link](../decks/persona-features/1434-external-certificate-verifier-recognize-an-unrecognized-certificate-verification-link.md)

### Checked prescription review and medication status

The qualified psychiatrist could read the exact structured draft before completing MFA. The signed review required recent MFA. The blocked attempt cleared the entered fields and saved no review. The same synthetic account completed account signing setup and recent verification before recording an exact review. Medication reconciliation recorded status for the issued line and kept the printed prescription unchanged.

- [Recognize a prescription review blocked by missing MFA](../decks/persona-features/1435-psychiatrist-recognize-a-prescription-review-blocked-by-missing-mfa.md)
- [Record a clinical review of a structured prescription draft](../decks/persona-features/1436-psychiatrist-record-a-clinical-review-of-a-structured-prescription-draft.md)
- [Find medication status on an issued prescription](../decks/persona-features/1437-psychiatrist-find-medication-status-on-an-issued-prescription.md)
- [Open the issued prescription print view](../decks/persona-features/1438-psychiatrist-open-the-issued-prescription-print-view.md)
- [Record Confirmed current on a medication line](../decks/persona-features/1439-psychiatrist-record-confirmed-current-on-a-medication-line.md)
- [Update a medication line to Confirmed stopped](../decks/persona-features/1440-psychiatrist-update-a-medication-line-to-confirmed-stopped.md)
- [Record Use unknown on a medication line](../decks/persona-features/1441-psychiatrist-record-use-unknown-on-a-medication-line.md)

### Checked issued prescription and medication reconciliation access

An assigned professional may be able to open the issued prescription in a read-only print view. Recording medication status requires the reconciliation workspace and appropriate prescriber access.

- [Psychologist — Check medication reconciliation access for an issued prescription](../decks/persona-features/1442-psychologist-check-medication-reconciliation-access-for-an-issued-prescription.md)
- [Psychologist — Open the issued prescription for printing](../decks/persona-features/1443-psychologist-open-the-issued-prescription-for-printing.md)
- [Psychotherapist — Check medication reconciliation access for an issued prescription](../decks/persona-features/1444-psychotherapist-check-medication-reconciliation-access-for-an-issued-prescription.md)
- [Psychotherapist — Open the issued prescription for printing](../decks/persona-features/1445-psychotherapist-open-the-issued-prescription-for-printing.md)
- [Counselor — Check medication reconciliation access for an issued prescription](../decks/persona-features/1446-counselor-check-medication-reconciliation-access-for-an-issued-prescription.md)
- [Counselor — Open the issued prescription for printing](../decks/persona-features/1447-counselor-open-the-issued-prescription-for-printing.md)
- [Coach — Check medication reconciliation access for an issued prescription](../decks/persona-features/1448-coach-check-medication-reconciliation-access-for-an-issued-prescription.md)
- [Coach — Open the issued prescription for printing](../decks/persona-features/1449-coach-open-the-issued-prescription-for-printing.md)

### Checked prescription access after an assigned specialty visit

The checked specialty roles could see their confirmed visits in My schedule. The general Clinical history page, issued prescription print view and Medication reconciliation were unavailable in those accounts. Follow the approved care team process if you need the document or a medication status change for an assigned client.

- [Neurologist — Check medication reconciliation access after an assigned specialty visit](../decks/persona-features/1450-neurologist-check-medication-reconciliation-access-after-an-assigned-specialty-visit.md)
- [Neurologist — Check issued prescription print access after an assigned specialty visit](../decks/persona-features/1451-neurologist-check-issued-prescription-print-access-after-an-assigned-specialty-visit.md)
- [Registered nutritionist-dietitian — Check medication reconciliation access after an assigned specialty visit](../decks/persona-features/1452-dietitian-check-medication-reconciliation-access-after-an-assigned-specialty-visit.md)
- [Registered nutritionist-dietitian — Check issued prescription print access after an assigned specialty visit](../decks/persona-features/1453-dietitian-check-issued-prescription-print-access-after-an-assigned-specialty-visit.md)
- [Medical acupuncturist — Check medication reconciliation access after an assigned specialty visit](../decks/persona-features/1454-acupuncturist-check-medication-reconciliation-access-after-an-assigned-specialty-visit.md)
- [Medical acupuncturist — Check issued prescription print access after an assigned specialty visit](../decks/persona-features/1455-acupuncturist-check-issued-prescription-print-access-after-an-assigned-specialty-visit.md)
- [Lifestyle medicine physician — Check medication reconciliation access after an assigned specialty visit](../decks/persona-features/1456-lifestyle-medicine-physician-check-medication-reconciliation-access-after-an-assigned-specia.md)
- [Lifestyle medicine physician — Check issued prescription print access after an assigned specialty visit](../decks/persona-features/1457-lifestyle-medicine-physician-check-issued-prescription-print-access-after-an-assigned-specia.md)

### Checked certificate verification access for assigned professionals

The checked issuer could open Certificate verification from the issued certificate. Four other treating accounts could open the print view but had no verification link. Four checked specialty appointments did not make the issued print or verification page available. Ask the issuing clinician to request client permission if verification is needed.

- [Psychologist — Check access to another clinician’s certificate verification](../decks/persona-features/1458-psychologist-check-access-to-another-clinician-s-certificate-verification.md)
- [Psychiatrist — Check access to another clinician’s certificate verification](../decks/persona-features/1459-psychiatrist-check-access-to-another-clinician-s-certificate-verification.md)
- [Counselor — Check access to another clinician’s certificate verification](../decks/persona-features/1460-counselor-check-access-to-another-clinician-s-certificate-verification.md)
- [Coach — Check access to another clinician’s certificate verification](../decks/persona-features/1461-coach-check-access-to-another-clinician-s-certificate-verification.md)
- [Neurologist — Check access to another clinician’s certificate verification](../decks/persona-features/1462-neurologist-check-access-to-another-clinician-s-certificate-verification.md)
- [Registered nutritionist-dietitian — Check access to another clinician’s certificate verification](../decks/persona-features/1463-dietitian-check-access-to-another-clinician-s-certificate-verification.md)
- [Medical acupuncturist — Check access to another clinician’s certificate verification](../decks/persona-features/1464-acupuncturist-check-access-to-another-clinician-s-certificate-verification.md)
- [Lifestyle medicine physician — Check access to another clinician’s certificate verification](../decks/persona-features/1465-lifestyle-medicine-physician-check-access-to-another-clinician-s-certificate-verification.md)

### Checked independent certificate issuance and verification

The checked Psychologist and Psychiatrist issued their own exact consultation certificate revisions after native signing verification. Both used the issued print view to open Certificate verification, requested the adult client’s permission and published a working verification link after permission was recorded.

- [Psychologist — Review, sign and issue an appointment certificate](../decks/persona-features/1466-psychologist-review-sign-and-issue-an-appointment-certificate.md)
- [Psychologist — Open your issued consultation certificate for printing](../decks/persona-features/1467-psychologist-open-your-issued-consultation-certificate-for-printing.md)
- [Psychologist — Open Certificate verification for your issued certificate](../decks/persona-features/1468-psychologist-open-certificate-verification-for-your-issued-certificate.md)
- [Psychologist — Sign and request permission to verify your issued certificate](../decks/persona-features/1469-psychologist-sign-and-request-permission-to-verify-your-issued-certificate.md)
- [Psychologist — Sign and issue a verification link for your issued certificate](../decks/persona-features/1470-psychologist-sign-and-issue-a-verification-link-for-your-issued-certificate.md)
- [Psychiatrist — Review, sign and issue an appointment certificate](../decks/persona-features/1471-psychiatrist-review-sign-and-issue-an-appointment-certificate.md)
- [Psychiatrist — Open your issued consultation certificate for printing](../decks/persona-features/1472-psychiatrist-open-your-issued-consultation-certificate-for-printing.md)
- [Psychiatrist — Open Certificate verification for your issued certificate](../decks/persona-features/1473-psychiatrist-open-certificate-verification-for-your-issued-certificate.md)
- [Psychiatrist — Sign and request permission to verify your issued certificate](../decks/persona-features/1474-psychiatrist-sign-and-request-permission-to-verify-your-issued-certificate.md)
- [Psychiatrist — Sign and issue a verification link for your issued certificate](../decks/persona-features/1475-psychiatrist-sign-and-issue-a-verification-link-for-your-issued-certificate.md)

### Checked Counselor and Coach appointment certificate paths

The checked Counselor and Coach could save and reopen an unsigned appointment certificate after the visit was recorded as served. The checked accounts had no enrolled MFA factor. Signing was refused and the review offered Complete signing MFA. Following the link returned both checked accounts to My schedule. If your account does the same, ask your support team for the appropriate MFA setup and return path.

- [Counselor — Check when appointment certificate drafting becomes available](../decks/persona-features/1476-counselor-check-when-appointment-certificate-drafting-becomes-available.md)
- [Counselor — Save and reopen an unsigned appointment certificate draft](../decks/persona-features/1477-counselor-save-and-reopen-an-unsigned-appointment-certificate-draft.md)
- [Counselor — Check the MFA requirement for signing an appointment certificate](../decks/persona-features/1478-counselor-check-the-mfa-requirement-for-signing-an-appointment-certificate.md)
- [Coach — Check when appointment certificate drafting becomes available](../decks/persona-features/1479-coach-check-when-appointment-certificate-drafting-becomes-available.md)
- [Coach — Save and reopen an unsigned appointment certificate draft](../decks/persona-features/1480-coach-save-and-reopen-an-unsigned-appointment-certificate-draft.md)
- [Coach — Check the MFA requirement for signing an appointment certificate](../decks/persona-features/1481-coach-check-the-mfa-requirement-for-signing-an-appointment-certificate.md)

- [Counselor — Follow the certificate signing MFA link when setup does not open](../decks/persona-features/1482-counselor-follow-the-certificate-signing-mfa-link-when-setup-does-not-open.md)
- [Coach — Follow the certificate signing MFA link when setup does not open](../decks/persona-features/1483-coach-follow-the-certificate-signing-mfa-link-when-setup-does-not-open.md)

### Checked appointment safety tracking

Open Safety follow-up for this client from the exact appointment. Verify the saved entry in the tracking history. Use your clinic’s separate communication procedure when required. The Clinical history guides also show which checked roles can locate the prescription requirement.

- Psychotherapist · [Record a clinical tracking concern for the assigned appointment](../decks/persona-features/1859-psychotherapist-record-a-clinical-tracking-concern-for-the-assigned-appointment.md)
- Psychotherapist · [Check who can record a structured prescription review](../decks/persona-features/1864-psychotherapist-check-who-can-record-a-structured-prescription-review.md)

## 4. Philippine Generic-First Psychiatric `eRx` (`WP-23`)
- **RA 6675 Compliance:** Prescriptions render as `Generic Name (Brand Name)` from the brand's clinically approved formulary.
- **1-Click Starter Formulary:** Admins open `/admin/configuration/formulary` $\rightarrow$ **Prepare several products** $\rightarrow$ click **Load Philippine Psychiatric Starter Formulary (17 items)** (`13` `standard_rx` + `4` `ddb_s2_yellow_rx`), then approve in `/admin/configuration/prescription-authority`.
- **DDB `S2` Yellow Rx Safeguard:** Controlled substances require valid S2 license/PTR metadata and strict quantity limits.

### Preparing the 1-Click PH Psychiatric Starter Formulary

![Formulary configuration screen showing Prepare several products expanded with the Load Philippine Psychiatric Starter Formulary (17 items) button](../assets/screenshots/admin-formulary-starter.png)

*Synthetic administrator-training capture, November 2026. Loading the 17-item Philippine Psychiatric Starter Formulary prepares draft rows for clinical review; prepared items still require psychiatrist review before prescribing.*

### Governing brand prescription authority

![Prescription authority screen showing paused revision 0 policy, series prefix, issuer legal name, approval reference, and Type SAVE to confirm guardrail](../assets/screenshots/admin-prescription-authority.png)

*Synthetic administrator-training capture, November 2026. Brand prescribing stays paused until an authorized reviewer records the approval reference and explicitly types `SAVE` to confirm.*

## 5. QR-Verifiable Certificates (`MedCert` / `Fit-to-Work`) (`WP-27`)
- Clinicians draft and sign certificates tied to exact `served` encounters; clients download PDFs with a public QR verification token (`/verify/document/[token]`) confirming authenticity without exposing clinical note text.

### Checked assessment score change report

The tested Psychologist, Psychotherapist, and Psychiatrist roles saw Assessment score changes after the current-care synthetic assessment assignment had been reviewed. They opened the report and used the same closed Manila month for Start month and End month. Both instrument rows returned Withheld for privacy. [Report entry](../assets/screenshots/short-guides/professional-paired-score-guides-psychologist-assessment-score-changes-link-2026-12-02.png) · [Privacy-withheld result](../assets/screenshots/short-guides/professional-paired-score-guides-psychologist-privacy-withheld-result-2026-12-02.png).

- Psychologist · [Find the assessment score change report after an eligible review](../decks/persona-features/1099-psychologist-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Psychologist · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1100-psychologist-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)
- Psychotherapist · [Find the assessment score change report after an eligible review](../decks/persona-features/1101-psychotherapist-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Psychotherapist · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1102-psychotherapist-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)
- Psychiatrist · [Find the assessment score change report after an eligible review](../decks/persona-features/1103-psychiatrist-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Psychiatrist · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1104-psychiatrist-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)

#### Checked assessment score report in additional roles

The tested Counselor, Coach, and Institutional counselor roles saw Assessment score changes after the current-care synthetic assessment assignment had been reviewed. They opened the report and used the same closed Manila month for Start month and End month. Both instrument rows returned Withheld for privacy. [Report entry](../assets/screenshots/short-guides/professional-paired-score-more-roles-counselor-assessment-score-changes-link-2026-12-02.png) · [Privacy-withheld result](../assets/screenshots/short-guides/professional-paired-score-more-roles-counselor-privacy-withheld-result-2026-12-02.png).

- Counselor · [Find the assessment score change report after an eligible review](../decks/persona-features/1105-counselor-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Counselor · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1106-counselor-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)
- Coach · [Find the assessment score change report after an eligible review](../decks/persona-features/1107-coach-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Coach · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1108-coach-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)
- Institutional counselor · [Find the assessment score change report after an eligible review](../decks/persona-features/1109-ihc-professional-find-the-assessment-score-change-report-after-an-eligible-review.md)
- Institutional counselor · [Run a closed-month assessment score report with privacy withholding](../decks/persona-features/1110-ihc-professional-run-a-closed-month-assessment-score-report-with-privacy-withholding.md)

#### Checked specialty assignment report availability

Four specialty training roles opened Reviews and drafts for their assigned visit. Without an eligible reviewed assessment, the link was absent and the direct report page showed This page isn’t available. Running the report for these roles remains pending. [Workspace context](../assets/screenshots/short-guides/professional-paired-score-specialty-boundaries-acupuncturist-reviews-workspace-context-2026-12-02.png) · [Unavailable page](../assets/screenshots/short-guides/professional-paired-score-specialty-boundaries-acupuncturist-report-unavailable-2026-12-02.png).

- Medical acupuncturist · [Check assessment score report access for an assigned specialty visit](../decks/persona-features/1111-acupuncturist-check-assessment-score-report-access-for-an-assigned-specialty-visit.md)
- Registered nutritionist-dietitian · [Check assessment score report access for an assigned specialty visit](../decks/persona-features/1112-dietitian-check-assessment-score-report-access-for-an-assigned-specialty-visit.md)
- Neurologist · [Check assessment score report access for an assigned specialty visit](../decks/persona-features/1113-neurologist-check-assessment-score-report-access-for-an-assigned-specialty-visit.md)
- Lifestyle medicine physician · [Check assessment score report access for an assigned specialty visit](../decks/persona-features/1114-lifestyle-medicine-physician-check-assessment-score-report-access-for-an-assigned-specialty-.md)

### Checked professional worklist states

GCP checked three workspaces for ten exact synthetic roles. The assigned-client directory and disclosure worklist stayed empty. Risk alerts opened and displayed the access checklist without loading alert records. The verification covered these empty and unavailable states. [Empty assigned-client list](../assets/screenshots/short-guides/professional-worklist-review-guides-psychologist-clients-reloaded-2026-12-02.png) · [Risk access checklist](../assets/screenshots/short-guides/professional-worklist-review-guides-psychologist-risk-scope-message-2026-12-02.png) · [Empty follow-up worklist](../assets/screenshots/short-guides/professional-worklist-review-guides-psychologist-followup-reloaded-2026-12-02.png).

#### Client clinical history

- Psychologist · [Check an empty assigned-client directory](../decks/persona-features/1145-psychologist-check-an-empty-assigned-client-directory.md)
- Psychotherapist · [Check an empty assigned-client directory](../decks/persona-features/1148-psychotherapist-check-an-empty-assigned-client-directory.md)
- Psychiatrist · [Check an empty assigned-client directory](../decks/persona-features/1151-psychiatrist-check-an-empty-assigned-client-directory.md)
- Counselor · [Check an empty assigned-client directory](../decks/persona-features/1154-counselor-check-an-empty-assigned-client-directory.md)
- Coach · [Check an empty assigned-client directory](../decks/persona-features/1157-coach-check-an-empty-assigned-client-directory.md)
- Institutional counselor · [Check an empty assigned-client directory](../decks/persona-features/1160-ihc-professional-check-an-empty-assigned-client-directory.md)
- Medical acupuncturist · [Check an empty assigned-client directory](../decks/persona-features/1163-acupuncturist-check-an-empty-assigned-client-directory.md)
- Registered nutritionist-dietitian · [Check an empty assigned-client directory](../decks/persona-features/1166-dietitian-check-an-empty-assigned-client-directory.md)
- Neurologist · [Check an empty assigned-client directory](../decks/persona-features/1169-neurologist-check-an-empty-assigned-client-directory.md)
- Lifestyle medicine physician · [Check an empty assigned-client directory](../decks/persona-features/1172-lifestyle-medicine-physician-check-an-empty-assigned-client-directory.md)

#### Assessment risk alerts

- Psychologist · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1146-psychologist-check-an-unavailable-assessment-risk-alert-worklist.md)
- Psychotherapist · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1149-psychotherapist-check-an-unavailable-assessment-risk-alert-worklist.md)
- Psychiatrist · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1152-psychiatrist-check-an-unavailable-assessment-risk-alert-worklist.md)
- Counselor · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1155-counselor-check-an-unavailable-assessment-risk-alert-worklist.md)
- Coach · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1158-coach-check-an-unavailable-assessment-risk-alert-worklist.md)
- Institutional counselor · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1161-ihc-professional-check-an-unavailable-assessment-risk-alert-worklist.md)
- Medical acupuncturist · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1164-acupuncturist-check-an-unavailable-assessment-risk-alert-worklist.md)
- Registered nutritionist-dietitian · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1167-dietitian-check-an-unavailable-assessment-risk-alert-worklist.md)
- Neurologist · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1170-neurologist-check-an-unavailable-assessment-risk-alert-worklist.md)
- Lifestyle medicine physician · [Check an unavailable assessment risk alert worklist](../decks/persona-features/1173-lifestyle-medicine-physician-check-an-unavailable-assessment-risk-alert-worklist.md)

#### Disclosure and follow-up worklist

- Psychologist · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1147-psychologist-review-an-empty-disclosure-and-follow-up-worklist.md)
- Psychotherapist · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1150-psychotherapist-review-an-empty-disclosure-and-follow-up-worklist.md)
- Psychiatrist · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1153-psychiatrist-review-an-empty-disclosure-and-follow-up-worklist.md)
- Counselor · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1156-counselor-review-an-empty-disclosure-and-follow-up-worklist.md)
- Coach · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1159-coach-review-an-empty-disclosure-and-follow-up-worklist.md)
- Institutional counselor · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1162-ihc-professional-review-an-empty-disclosure-and-follow-up-worklist.md)
- Medical acupuncturist · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1165-acupuncturist-review-an-empty-disclosure-and-follow-up-worklist.md)
- Registered nutritionist-dietitian · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1168-dietitian-review-an-empty-disclosure-and-follow-up-worklist.md)
- Neurologist · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1171-neurologist-review-an-empty-disclosure-and-follow-up-worklist.md)
- Lifestyle medicine physician · [Review an empty disclosure and follow-up worklist](../decks/persona-features/1174-lifestyle-medicine-physician-review-an-empty-disclosure-and-follow-up-worklist.md)

### Checked empty note access requests

The 10 tested professional roles opened Note access requests. The page identifies the note author and designated clinical approver as the permitted reviewers. Approved access is read-only and expires. The empty queue remained empty after reload. Approval and denial of an actual request require separate verification. [Reviewer and expiry rules](../assets/screenshots/short-guides/professional-note-access-empty-guides-psychologist-read-only-expiring-scope-2026-12-02.png) · [Empty queue](../assets/screenshots/short-guides/professional-note-access-empty-guides-psychologist-empty-queue-reloaded-2026-12-02.png).

- Psychologist · [Check an empty note access request queue](../decks/persona-features/1128-psychologist-check-an-empty-note-access-request-queue.md)
- Psychotherapist · [Check an empty note access request queue](../decks/persona-features/1129-psychotherapist-check-an-empty-note-access-request-queue.md)
- Psychiatrist · [Check an empty note access request queue](../decks/persona-features/1130-psychiatrist-check-an-empty-note-access-request-queue.md)
- Counselor · [Check an empty note access request queue](../decks/persona-features/1131-counselor-check-an-empty-note-access-request-queue.md)
- Coach · [Check an empty note access request queue](../decks/persona-features/1132-coach-check-an-empty-note-access-request-queue.md)
- Institutional counselor · [Check an empty note access request queue](../decks/persona-features/1133-ihc-professional-check-an-empty-note-access-request-queue.md)
- Medical acupuncturist · [Check an empty note access request queue](../decks/persona-features/1134-acupuncturist-check-an-empty-note-access-request-queue.md)
- Registered nutritionist-dietitian · [Check an empty note access request queue](../decks/persona-features/1135-dietitian-check-an-empty-note-access-request-queue.md)
- Neurologist · [Check an empty note access request queue](../decks/persona-features/1136-neurologist-check-an-empty-note-access-request-queue.md)
- Lifestyle medicine physician · [Check an empty note access request queue](../decks/persona-features/1137-lifestyle-medicine-physician-check-an-empty-note-access-request-queue.md)

#### Checked note access request decisions

The tested Psychologist requested access to two private synthetic notes. The images use the fixture display name Synthetic Supervisor for this requester. The note author, a Psychotherapist, approved one with an expiry and denied the other. The approved body was read-only and became hidden when the test grant expired. A too-short expiry was rejected and its request stayed pending until corrected. [Decision receipt](../assets/screenshots/short-guides/psychotherapist-note-access-decisions-approval-recorded-2026-12-02.png) · [Rejected expiry](../assets/screenshots/short-guides/psychotherapist-note-access-decisions-short-expiry-rejected-2026-12-02.png) · [Expired access](../assets/screenshots/short-guides/psychotherapist-note-access-decisions-expired-peer-note-hidden-2026-12-02.png).

- Psychologist · [Request read-only access to a colleague’s note](../decks/persona-features/1138-psychologist-request-read-only-access-to-a-colleague-s-note.md)
- Psychotherapist · [Approve a note access request with an expiry](../decks/persona-features/1139-psychotherapist-approve-a-note-access-request-with-an-expiry.md)
- Psychotherapist · [Deny a pending note access request](../decks/persona-features/1140-psychotherapist-deny-a-pending-note-access-request.md)
- Psychotherapist · [Correct an expiry that falls outside the note access approval window](../decks/persona-features/1141-psychotherapist-correct-an-expiry-that-falls-outside-the-note-access-approval-window.md)
- Psychologist · [Read a colleague’s note after access is approved](../decks/persona-features/1142-psychologist-read-a-colleague-s-note-after-access-is-approved.md)
- Psychologist · [Recognize a colleague’s note after read-only access expires](../decks/persona-features/1143-psychologist-recognize-a-colleague-s-note-after-read-only-access-expires.md)
- Psychologist · [Check a colleague’s note after an access request is denied](../decks/persona-features/1144-psychologist-check-a-colleague-s-note-after-an-access-request-is-denied.md)

### Checked couples session chart and addenda

The supervised synthetic Psychotherapist rehearsed a couples visit with two attending participants. The chart opened after both participants were within the authorized care scope. Signing required a recorded served outcome. After signing, each individual chart showed its own addendum. [Unavailable chart](../assets/screenshots/short-guides/psychotherapist-group-chart-guide-no-secondary-care-2026-12-02.png) · [Served prerequisite](../assets/screenshots/short-guides/psychotherapist-group-chart-guide-before-served-signing-prerequisite-2026-12-02.png) · [Signed revision](../assets/screenshots/short-guides/psychotherapist-group-chart-guide-signed-group-narrative-2026-12-02.png).

- [Recognize the unavailable couples session chart before participant access is ready](../decks/persona-features/1115-psychotherapist-recognize-the-unavailable-couples-session-chart-before-participant-access-is.md)
- [Check the signing prerequisite in a couples session chart](../decks/persona-features/1116-psychotherapist-check-the-signing-prerequisite-in-a-couples-session-chart.md)
- [Sign a served couples session chart with separate participant addenda](../decks/persona-features/1117-psychotherapist-sign-a-served-couples-session-chart-with-separate-participant-addenda.md)
- [Review the separate signed couples session addenda](../decks/persona-features/1118-psychotherapist-review-the-separate-signed-couples-session-addenda.md)

#### Checked couples chart signing refusal

The synthetic Psychologist, Psychiatrist, Counselor and Coach opened the couples chart after authorized staff confirmed care for both participants. The visit was recorded as served. The tested sessions lacked enrolled MFA and a recent verification. Signing saved no revision. The form displayed a general checklist. The generic MFA setup address returned to My schedule. Successful signing and reading saved addenda for these roles remain pending. [Signing refusal](../assets/screenshots/short-guides/clinical-group-chart-signing-readiness-psychologist-signing-result-needs-review-2026-12-02.png) · [Return to My schedule](../assets/screenshots/short-guides/clinical-group-chart-signing-readiness-psychiatrist-generic-mfa-entry-returns-to-schedule-2026-12-02.png).

- Psychologist · [Recognize the unavailable couples session chart before participant access is ready](../decks/persona-features/1119-psychologist-recognize-the-unavailable-couples-session-chart-before-participant-access-is-re.md)
- Psychologist · [Check the signing prerequisite in a couples session chart](../decks/persona-features/1120-psychologist-check-the-signing-prerequisite-in-a-couples-session-chart.md)
- Psychologist · [Recognize a refused couples chart signature before MFA verification](../decks/persona-features/1121-psychologist-recognize-a-refused-couples-chart-signature-before-mfa-verification.md)
- Psychiatrist · [Recognize the unavailable couples session chart before participant access is ready](../decks/persona-features/1122-psychiatrist-recognize-the-unavailable-couples-session-chart-before-participant-access-is-re.md)
- Psychiatrist · [Check the signing prerequisite in a couples session chart](../decks/persona-features/1123-psychiatrist-check-the-signing-prerequisite-in-a-couples-session-chart.md)
- Psychiatrist · [Recognize a refused couples chart signature before MFA verification](../decks/persona-features/1124-psychiatrist-recognize-a-refused-couples-chart-signature-before-mfa-verification.md)
- Counselor · [Recognize the unavailable couples session chart before participant access is ready](../decks/persona-features/1125-counselor-recognize-the-unavailable-couples-session-chart-before-participant-access-is-ready.md)
- Counselor · [Check the signing prerequisite in a couples session chart](../decks/persona-features/1126-counselor-check-the-signing-prerequisite-in-a-couples-session-chart.md)
- Counselor · [Recognize a refused couples chart signature before MFA verification](../decks/persona-features/1127-counselor-recognize-a-refused-couples-chart-signature-before-mfa-verification.md)
- Coach · [Open the couples chart after both care relationships are active](../decks/persona-features/1606-coach-open-the-couples-chart-after-both-care-relationships-are-active.md)
- Coach · [Check the served prerequisite for a couples chart](../decks/persona-features/1607-coach-check-the-served-prerequisite-for-a-couples-chart.md)
- Coach · [Recognize a refused couples chart signature as Coach](../decks/persona-features/1608-coach-recognize-a-refused-couples-chart-signature-as-coach.md)

#### Checked specialty group chart and care assignment availability

The checked specialty clinicians saw their confirmed couples appointment in **My schedule**. The group chart and participant group addenda were unavailable in those accounts. A Company administrator separately checked **Client care access** for the second participant. The row for the booked specialist displayed **No verified brand specialty**, with **Assign or restore care access** disabled. Follow the clinic’s supported care handoff when this occurs.

- Neurologist · [Check whether the assigned couples chart is available](../decks/persona-features/1590-neurologist-check-whether-the-assigned-couples-chart-is-available.md)
- Neurologist · [Check signing availability for the assigned couples chart](../decks/persona-features/1591-neurologist-check-signing-availability-for-the-assigned-couples-chart.md)
- Neurologist · [Check access to the group addenda for the assigned visit](../decks/persona-features/1592-neurologist-check-access-to-the-group-addenda-for-the-assigned-visit.md)
- Company administrator · [Check ongoing care assignment after a neurology booking](../decks/persona-features/1593-company-administrator-check-ongoing-care-assignment-after-a-neurology-booking.md)
- Registered nutritionist-dietitian · [Check whether the assigned couples chart is available](../decks/persona-features/1594-dietitian-check-whether-the-assigned-couples-chart-is-available.md)
- Registered nutritionist-dietitian · [Check signing availability for the assigned couples chart](../decks/persona-features/1595-dietitian-check-signing-availability-for-the-assigned-couples-chart.md)
- Registered nutritionist-dietitian · [Check access to the group addenda for the assigned visit](../decks/persona-features/1596-dietitian-check-access-to-the-group-addenda-for-the-assigned-visit.md)
- Company administrator · [Check ongoing care assignment after a nutrition and dietetics booking](../decks/persona-features/1597-company-administrator-check-ongoing-care-assignment-after-a-nutrition-and-dietetics-booking.md)
- Medical acupuncturist · [Check whether the assigned couples chart is available](../decks/persona-features/1598-acupuncturist-check-whether-the-assigned-couples-chart-is-available.md)
- Medical acupuncturist · [Check signing availability for the assigned couples chart](../decks/persona-features/1599-acupuncturist-check-signing-availability-for-the-assigned-couples-chart.md)
- Medical acupuncturist · [Check access to the group addenda for the assigned visit](../decks/persona-features/1600-acupuncturist-check-access-to-the-group-addenda-for-the-assigned-visit.md)
- Company administrator · [Check ongoing care assignment after an acupuncture booking](../decks/persona-features/1601-company-administrator-check-ongoing-care-assignment-after-an-acupuncture-booking.md)
- Lifestyle medicine physician · [Check whether the assigned couples chart is available](../decks/persona-features/1602-lifestyle-medicine-physician-check-whether-the-assigned-couples-chart-is-available.md)
- Lifestyle medicine physician · [Check signing availability for the assigned couples chart](../decks/persona-features/1603-lifestyle-medicine-physician-check-signing-availability-for-the-assigned-couples-chart.md)
- Lifestyle medicine physician · [Check access to the group addenda for the assigned visit](../decks/persona-features/1604-lifestyle-medicine-physician-check-access-to-the-group-addenda-for-the-assigned-visit.md)
- Company administrator · [Check ongoing care assignment after a lifestyle medicine booking](../decks/persona-features/1605-company-administrator-check-ongoing-care-assignment-after-a-lifestyle-medicine-booking.md)

### Checked appointment certificate draft

The supervised synthetic Psychotherapist saw Consultation certificates after the assigned visit was recorded as served. The completed form produced a saved revision 1. Reloading and opening that revision recovered the fictional title and text. The draft stayed unsigned and unshared. [Encounter before service was recorded](../assets/screenshots/short-guides/appointment-certificate-draft-illustrated-visit-before-completion-2026-12-02.png) · [Completed fictional form](../assets/screenshots/short-guides/appointment-certificate-draft-illustrated-completed-draft-form-2026-12-02.png) · [Reopened revision](../assets/screenshots/short-guides/appointment-certificate-draft-illustrated-opened-revision-2026-12-02.png).

- [Check when appointment certificate drafting becomes available](../decks/persona-features/1093-psychotherapist-check-when-appointment-certificate-drafting-becomes-available.md)
- [Save and reopen an unsigned appointment certificate draft](../decks/persona-features/1094-psychotherapist-save-and-reopen-an-unsigned-appointment-certificate-draft.md)

[Process finding](../PROCESS_FINDINGS.md#f-078).

#### Checked certificate availability without supervisor co-sign

The tested Psychologist and Psychiatrist configurations showed the certificate panel and editor after the visit was recorded as served, with no co-sign requirement for those appointments. Psychologist and Psychiatrist reopened revision 1 as an unsigned draft. Both roles saw Review certificate issuance on the saved revision. [Separate issuance review control](../assets/screenshots/short-guides/appointment-certificate-draft-direct-observed-psychologist-separate-issue-control-2026-12-02.png).

- Psychologist · [Check when appointment certificate drafting becomes available](../decks/persona-features/1095-psychologist-check-when-appointment-certificate-drafting-becomes-available.md)
- Psychologist · [Save and reopen an unsigned appointment certificate draft](../decks/persona-features/1096-psychologist-save-and-reopen-an-unsigned-appointment-certificate-draft.md)
- Psychiatrist · [Check when appointment certificate drafting becomes available](../decks/persona-features/1097-psychiatrist-check-when-appointment-certificate-drafting-becomes-available.md)
- Psychiatrist · [Save and reopen an unsigned appointment certificate draft](../decks/persona-features/1098-psychiatrist-save-and-reopen-an-unsigned-appointment-certificate-draft.md)

### Checking a saved certificate draft

![Document workspace showing a synthetic consultation certificate saved as Draft, revision 1](../assets/screenshots/certificate-draft-saved.png)

*Synthetic clinician-training capture, November 2026. After saving, reopen the record and check the title, status and revision. An unsigned draft is not an issued certificate.*

---

← Previous: [Manual 02: Scheduling, Waitlist & 7-Step Aventus HMO Operations](02-scheduling-and-hmo-operations.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 04: Psychological Assessments (`DSM-5-TR`), `Lifestyle Rx` & Specialty Tracks](04-assessments-and-specialty-tracks.md) →
