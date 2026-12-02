# Manual 05: ABC Bank In-House Counseling (`IHC`) & MDT Case Management (`WP-29`)

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Counselor Guide](../personas/05-counselor-and-ihc-specialist.md)
>
> **Doc ID:** `MHD-MAN-05` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

## 1. Zero-Billing Institutional Mode
Brands configured with `billing.operating_mode = 'in_house_non_billable'` (such as ABC Bank IHC) operate completely outside Accounting/SOA billing:
- Appointments show **No client charge**.
- Counselors work from `/professional/ihc` and coordinators from `/staff/ihc`.

### Counselor `IHC Today` and Coordinator walk-in desk

![ABC Bank In-House Counseling IHC Today counselor workspace showing assigned client lookup, today's Manila schedule, and two-week session calendar](../assets/screenshots/abc-bank-ihc-today.png)

*Synthetic counselor-training capture, November 2026. Counselors manage assigned institutional visits directly inside `IHC Today`, separated from clinic billing.*

![IHC walk-in desk coordinator workspace scoped to ABC Bank with quick client search and Book an appointment action](../assets/screenshots/abc-bank-ihc-walkin-desk.png)

*Synthetic coordinator-training capture, November 2026. Coordinators confirm the institutional brand (`ABC Bank`) before searching for an existing client or booking a walk-in visit.*

### Checked IHC Today and walk-in desk

The checked Institutional counselor could use IHC Today and find the assigned visit’s session notes link. The checked Front desk coordinator could use IHC walk-in desk to find a client in the selected institutional brand and open that client’s filtered appointments. A separate search showed the empty result.

- [Open IHC Today and find Session calendar](../decks/persona-features/1505-ihc-professional-open-ihc-today-and-find-session-calendar.md)
- [Find the assigned session notes link in IHC Today](../decks/persona-features/1506-ihc-professional-find-the-assigned-session-notes-link-in-ihc-today.md)
- [Open IHC walk-in desk and locate Find client](../decks/persona-features/1507-coordinator-open-ihc-walk-in-desk-and-locate-find-client.md)
- [Find an institutional client and open scoped appointments](../decks/persona-features/1508-coordinator-find-an-institutional-client-and-open-scoped-appointments.md)
- [Check an empty result at IHC walk-in desk](../decks/persona-features/1509-coordinator-check-an-empty-result-at-ihc-walk-in-desk.md)

### Checked preparation for an institutional appointment

On a confirmed appointment, select Prepare for this appointment. Duty station starts at Do not share. Headquarters leaves out the field office field. Field office opens Field office type. A saved choice can be checked after refreshing. When the clinic has published them, the preparation page also shows Employee Assistance Program and Medical Center. The assigned counselor can read the client’s declaration in the appointment’s institutional profile.

- Adult client · [Open preparation for a confirmed institutional appointment](../decks/persona-features/1567-adult-client-open-preparation-for-a-confirmed-institutional-appointment.md)
- Adult client · [Check the fields for Headquarters and Field office](../decks/persona-features/1568-adult-client-check-the-fields-for-headquarters-and-field-office.md)
- Adult client · [Save and refresh a field office preparation choice](../decks/persona-features/1569-adult-client-save-and-refresh-a-field-office-preparation-choice.md)
- Adult client · [Find the published support links on appointment preparation](../decks/persona-features/1570-adult-client-find-the-published-support-links-on-appointment-preparation.md)
- Institutional counselor · [Read the client’s appointment preparation in the institutional profile](../decks/persona-features/1571-ihc-professional-read-the-client-s-appointment-preparation-in-the-institutional-profile.md)

### Checked institutional couples chart and roster

On a confirmed institutional appointment, the Front desk coordinator saves the exact couples roster. The assigned counselor can open the group chart after both participants have current care access. Check the served outcome before signing. Before signing, the individual addenda can open with an account-specific empty message. The example signing attempt returned a generic checklist and saved no group signature.

- Institutional counselor · [Open the institutional couples chart after the roster care review](../decks/persona-features/1609-ihc-professional-open-the-institutional-couples-chart-after-the-roster-care-review.md)
- Institutional counselor · [Check the served prerequisite before institutional group signing](../decks/persona-features/1610-ihc-professional-check-the-served-prerequisite-before-institutional-group-signing.md)
- Institutional counselor · [Read the empty institutional group addenda before a signature](../decks/persona-features/1611-ihc-professional-read-the-empty-institutional-group-addenda-before-a-signature.md)
- Institutional counselor · [Recognize a refused institutional couples chart signature](../decks/persona-features/1612-ihc-professional-recognize-a-refused-institutional-couples-chart-signature.md)
- Front desk coordinator · [Save the couples roster for an institutional appointment](../decks/persona-features/1613-coordinator-save-the-couples-roster-for-an-institutional-appointment.md)

### Checked institutional post-session feedback

The checked adult opened **Post-session feedback** in the linked clinic account. One completed individual visit appeared after it was recorded as served. The visit’s recorded outcome stayed the same after the adult submitted the optional rating.

[Linked adult feedback guides](../personas/09-client-patient-and-guardian.md#checked-institutional-post-session-feedback).

## 2. Institutional Client Codes & Demographics
- **Client Code Format:** `MMDDYYYY+Initials+MMDDYYYY` (normalized Unicode initials, generated in `/professional/appointments/[appointmentId]/institutional-code`).
- **6-Band Demographics (`/professional/appointments/[appointmentId]/institutional-profile`):** Records `genderIdentity`, `geographicOrigin`, `dutyStation` (`headquarters` vs. `field_office`), `tenure`, `staffCategory`, and `gradeBand` (`levels_1_to_6` vs. `levels_7_plus`), feeding `R16`.

## 3. Roster, Calendar `.ics` Import & Workplan (`/admin/ihc-roster`, `/admin/ihc-calendar-import`, `/admin/ihc-workplan`)
- **De-Identified Roster:** Upload up to `10,000` pseudonymous `sourceId` tokens against total population (default `4,000`) to track `XXX / 4,000` reach without storing raw employee names or emails.
- **RFC 5545 `.ics` Calendar Import:** Matches single events with UTC start and end times to existing Clinic appointments. Applying reviewed exact matches creates the links. The import leaves out event titles, descriptions and attendees.
- **Annual Workplan:** Tracks annual targets vs. actuals across individual sessions, group sessions, trainings, programs, advisory meetings, field interventions, and outbound referral closures (`R14`–`R21`).

### Reviewing de-identified roster and `.ics` calendar import

![Institutional roster workspace for ABC Bank showing employee population 4000 and CSV or XLSX upload instructions reminding staff to keep names and birth dates out of the file](../assets/screenshots/abc-bank-ihc-roster.png)

*Synthetic administrator-training capture, November 2026. Only pseudonymous `sourceId` and optional `clientId` columns are uploaded; employee names and birth dates are never included.*

![Institutional calendar import workspace for ABC Bank explaining that single UTC events are linked while titles, descriptions, and attendees are stripped](../assets/screenshots/abc-bank-ihc-calendar-import.png)

*Synthetic administrator-training capture, November 2026. Calendar preview reports exact and unresolved matches. Apply exact matches records links to existing appointments.*

### Reviewing the ABC Bank annual workplan and `R14`–`R21` links

![Institutional workplan for ABC Bank 2026 showing links to R14 through R21 reports, annual target inputs, and Actual column showing Withheld for privacy](../assets/screenshots/abc-bank-ihc-workplan.png)

*Synthetic administrator-training capture, November 2026. Annual deliverables link directly to turnkey `R14`–`R21` reports, while small-cohort actuals automatically show **Withheld for privacy**.*

### Checked institutional calendar import

The checked Company administrator previewed a synthetic .ics file with one exact match and one unresolved event. The reference validation identified the event needing correction. Applying exact matches linked one existing appointment and left the unresolved event unlinked.

- [Open Institutional calendar import and check the file requirements](../decks/persona-features/1500-company-administrator-open-institutional-calendar-import-and-check-the-file-requirements.md)
- [Correct an invalid appointment reference before calendar preview](../decks/persona-features/1501-company-administrator-correct-an-invalid-appointment-reference-before-calendar-preview.md)
- [Preview an institutional calendar before applying matches](../decks/persona-features/1502-company-administrator-preview-an-institutional-calendar-before-applying-matches.md)
- [Review the unresolved count in Calendar preview](../decks/persona-features/1503-company-administrator-review-the-unresolved-count-in-calendar-preview.md)
- [Apply exact matches from an institutional calendar preview](../decks/persona-features/1504-company-administrator-apply-exact-matches-from-an-institutional-calendar-preview.md)

## 4. `SOAP <-> 5Ps` Formulation & 27-Subtopic Taxonomy
- Inside `MHCLINIC-SOAP/3`, IHC clinicians can switch between `SOAP` and `5Ps` (`Presenting`, `Predisposing`, `Precipitating`, `Perpetuating`, `Protective`), tag up to **27 presenting-issue subtopics**, set `reintegrationStatus` (`ongoing`, `recovered_and_reintegrated`, `referred`), and log `referralTarget`.

### Checked institutional session note drafts

Open Session notes for the assigned visit. Save current draft creates the checked draft. After reopening it, the checked counselor could switch between SOAP and 5Ps without clearing either entry. Save current changes retained the edit in the second draft version. The Ethics and safety review section contains Safety review, Confidentiality limits, and Consent for this session. Finalize and lock stayed disabled with the three fields blank in the checked draft. The three fields display Select if applicable. For this institutional note, the app requires a recorded choice in each field before it can finalize the note.

- [Open and review the assigned institutional session note](../decks/persona-features/1510-ihc-professional-open-and-review-the-assigned-institutional-session-note.md)
- [Start and save a private institutional SOAP draft](../decks/persona-features/1511-ihc-professional-start-and-save-a-private-institutional-soap-draft.md)
- [Switch between SOAP and 5Ps in an institutional draft](../decks/persona-features/1512-ihc-professional-switch-between-soap-and-5ps-in-an-institutional-draft.md)
- [Save and reopen changes to an institutional session note draft](../decks/persona-features/1513-ihc-professional-save-and-reopen-changes-to-an-institutional-session-note-draft.md)
- [Find the ethics and safety fields before finalizing an institutional note](../decks/persona-features/1514-ihc-professional-find-the-ethics-and-safety-fields-before-finalizing-an-institutional-note.md)

## 5. Longitudinal Case Management (`MDT` Hub — `/case-manager/episodes`)
- Coordinates multidisciplinary care plans, hardship assignment milestones (`pre_assessment`, `pre_travel_briefing`, `assignment_check_in`, `post_assignment_assessment`), and care-gap reviews (`R09`).

### Managing longitudinal case episodes

![Case episodes workspace scoped to MindWell.PH showing the brand selector, follow-up queue in Philippine time, care-gap summary link, and New case episode button](../assets/screenshots/case-manager-episodes.png)

*Synthetic case-manager training capture, November 2026. Case episodes are explicitly brand-scoped and display follow-up windows in Philippine time.*

## Scoped case-episode training examples

Six [case-coordination guides](../decks/04-persona-feature-library.md) distinguish a coordinator’s operational readiness in `/case-manager` from another account’s assigned `/case-manager/episodes` workspace. The episode account has a professional staff grant plus an explicit brand case-management assignment and no clinical case-note access in the native check. The coordinator example reads current consent and intake readiness without changing client records; contact details are excluded from the captures.

The fictional episode is opened at Tier 2 and retained at revision 1, then updated to Tier 4 with a revised operational reason and retained at revision 2 after reload. These selections illustrate native fields and saved follow-up windows, not clinical triage decisions. An empty overdue filter is recovered by selecting the matching upcoming queue without another save. The brand-scoped care-gap summary retains its Manila observation time and withholds small-cohort counts; withheld is not zero. A separate administrator’s background revocation leaves the episode account with an unavailable page and no record readback. Assignment administration, restored access, shared care plans and milestones are separate workflows.

## Shared plans, recipients and dated milestone history

Nine [shared-plan and milestone guides](../decks/04-persona-feature-library.md) separate preparation from saving. A case account with an explicit brand assignment enters a fictional coordination goal, selected participant, hardship and return-to-work stages, and a dated assigned task. Before **Save care plan**, the native preparation sends no write. The refreshed and reloaded plan retains **Last saved**, the goal and task fields. The recipient is a different professional staff account with a fictional verified psychologist qualification and an existing client care relationship; that qualification is not a real licence.

The selected recipient reads the shared goal, stages and task marked **Assigned to you**, without plan-editing controls or a milestone-evidence panel. An initial empty shared view and the empty view after saved withdrawal have separate guides. Clearing a member in the manager’s unsaved draft immediately clears that person’s task assignee. After explicit save and reload, membership remains unchecked and the task remains **Unassigned**; the recipient has no plan readback. This does not revoke the underlying clinical-history relationship or demonstrate restored sharing.

Milestone examples start after a hardship stage is saved. A dated fictional completion is retained as **Completed**. The separate **Void milestone** and **Confirm void** steps retain the original stage and date marked **Voided**, rather than deleting history. These records are distinct from care-plan task status and do not authenticate real-world support or clinical treatment.

---

← Previous: [Manual 04: Psychological Assessments (`DSM-5-TR`), `Lifestyle Rx` & Specialty Tracks](04-assessments-and-specialty-tracks.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 06: BI Dashboards, `R01`–`R30` Turnkey Reports & Report Studio (`WP-30`)](06-reporting-and-analytics-guide.md) →
