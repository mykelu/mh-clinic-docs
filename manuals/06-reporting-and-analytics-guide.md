# Manual 06: BI Dashboards, `R01`–`R30` Turnkey Reports & Report Studio (`WP-30`)

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Reporting Persona Guides](../personas/01-company-and-branch-administrator.md)
>
> **Doc ID:** `MHD-MAN-06` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

![BI Dashboards, R01–R30 Turnkey Report Suite, Report Studio, and Database-Enforced k-Anonymity Map](../assets/visuals/bi-30-reports-map.svg)

## 1. Privacy & Governance Rules
- **Database-Enforced $k$-Anonymity:** Sponsor and institutional reports subject to the disclosure floor enforce `floor := greatest(5, clinic.sponsor_minimum_cohort_size(...))`. Any slice with fewer than `floor` distinct clients returns `status: 'suppressed'` and `NULL` counts.
- **Read Auditing:** Every report call logs an immutable `clinic.record_staff_read_access` receipt with actor, company, brand, and date window.

### Database-enforced $k$-anonymity in institutional reporting (`R16`)

![R16 client demographics 6-band matrix for ABC Bank displaying the PostgreSQL k-anonymity cohort floor suppression notice](../assets/screenshots/abc-bank-ihc-demographics-r16.png)

*Synthetic administrator-training capture, November 2026. Cells below the brand's $k$-anonymity cohort floor ($k \ge 5$) are suppressed directly by PostgreSQL before leaving the database.*

## 2. Complete `R01`–`R30` Turnkey Report Directory

### Checked company administrator report workflows

These synthetic GCP guides show 12 Company administrator report screens and their observed read outcomes. They cover filter setup, report loading and recovery from a rejected default date. Where group counts were suppressed, the guides preserve the displayed privacy state.

- [Review the cross-brand utilization and capacity report scope](../decks/persona-features/1209-company-administrator-review-the-cross-brand-utilization-and-capacity-report-scope.md)
- [Load the cross-brand utilization and capacity report](../decks/persona-features/1210-company-administrator-load-the-cross-brand-utilization-and-capacity-report.md)
- [Review the served volume by billing arrangement report scope](../decks/persona-features/1211-company-administrator-review-the-served-volume-by-billing-arrangement-report-scope.md)
- [Load the served volume by billing arrangement report](../decks/persona-features/1212-company-administrator-load-the-served-volume-by-billing-arrangement-report.md)
- [Check why the access benchmark is unavailable](../decks/persona-features/1213-company-administrator-check-why-the-access-benchmark-is-unavailable.md)
- [Review the aggregate safety and follow-up SLA report scope](../decks/persona-features/1214-company-administrator-review-the-aggregate-safety-and-follow-up-sla-report-scope.md)
- [Load the aggregate safety and follow-up SLA report](../decks/persona-features/1215-company-administrator-load-the-aggregate-safety-and-follow-up-sla-report.md)
- [Review the aggregate psychotropic monitoring report scope](../decks/persona-features/1216-company-administrator-review-the-aggregate-psychotropic-monitoring-report-scope.md)
- [Load the aggregate psychotropic monitoring report](../decks/persona-features/1217-company-administrator-load-the-aggregate-psychotropic-monitoring-report.md)
- [Review the unsigned-note and supervision queue aging report scope](../decks/persona-features/1218-company-administrator-review-the-unsigned-note-and-supervision-queue-aging-report-scope.md)
- [Load the unsigned-note and supervision queue aging report](../decks/persona-features/1219-company-administrator-load-the-unsigned-note-and-supervision-queue-aging-report.md)
- [Review the six-pillar Lifestyle Rx trajectory report scope](../decks/persona-features/1220-company-administrator-review-the-six-pillar-lifestyle-rx-trajectory-report-scope.md)
- [Load the six-pillar Lifestyle Rx trajectory report](../decks/persona-features/1221-company-administrator-load-the-six-pillar-lifestyle-rx-trajectory-report.md)
- [Review the aggregate neurology frequency report scope](../decks/persona-features/1222-company-administrator-review-the-aggregate-neurology-frequency-report-scope.md)
- [Load the aggregate neurology frequency report](../decks/persona-features/1223-company-administrator-load-the-aggregate-neurology-frequency-report.md)
- [Review the tiered volume contract utilization report scope](../decks/persona-features/1224-company-administrator-review-the-tiered-volume-contract-utilization-report-scope.md)
- [Load the tiered volume contract utilization report](../decks/persona-features/1225-company-administrator-load-the-tiered-volume-contract-utilization-report.md)
- [Review the membership and prepaid deferred revenue report scope](../decks/persona-features/1226-company-administrator-review-the-membership-and-prepaid-deferred-revenue-report-scope.md)
- [Load the membership and prepaid deferred revenue report](../decks/persona-features/1227-company-administrator-load-the-membership-and-prepaid-deferred-revenue-report.md)
- [Review the receivables aging and clinician payout report scope](../decks/persona-features/1228-company-administrator-review-the-receivables-aging-and-clinician-payout-report-scope.md)
- [Load the receivables aging and clinician payout report](../decks/persona-features/1229-company-administrator-load-the-receivables-aging-and-clinician-payout-report.md)
- [Review the post-session satisfaction preview report scope](../decks/persona-features/1230-company-administrator-review-the-post-session-satisfaction-preview-report-scope.md)
- [Load the post-session satisfaction preview report](../decks/persona-features/1231-company-administrator-load-the-post-session-satisfaction-preview-report.md)
- [Correct the prefilled month fields in the cross-brand utilization report](../decks/persona-features/1232-company-administrator-correct-the-prefilled-month-fields-in-the-cross-brand-utilization-repo.md)
- [Correct the prefilled month fields in the post-session satisfaction preview](../decks/persona-features/1233-company-administrator-correct-the-prefilled-month-fields-in-the-post-session-satisfaction-pr.md)

Nine report screens started with a month-only entry. The first query failed, and the same month loaded when both fields included its first day. [Executive default month](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r01-default-start-2026-12-02.png) · [Executive query error](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r01-default-error-2026-12-02.png) · [Corrected executive date](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r01-start-month-2026-12-02.png) · [Commercial query error](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r30-default-error-2026-12-02.png) · [Corrected commercial date](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r30-start-month-2026-12-02.png).

R01 uses all authorized brands within the company selected through Brand. Check the scope shown with the loaded report. [Brand selection](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r01-brand-2026-12-02.png) · [Loaded company scope](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r01-loaded-scope-2026-12-02.png).

R04 withheld slot figures in the checked workspace. R30 defines a preview from 1–5 ratings without a recommendation question. [Benchmark guidance](../assets/screenshots/short-guides/company-admin-report-workflows-r04-capacity-guidance-2026-12-02.png) · [Rating preview definition](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r30-rating-definition-2026-12-02.png).

The checked empty report tables put several column headings directly beside one another. [R02 billing headings](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r02-table-headings-2026-12-02.png) · [R07 monitoring headings](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r07-table-headings-2026-12-02.png) · [R25 contract headings](../assets/screenshots/short-guides/company-admin-report-workflows-retake-r25-table-headings-2026-12-02.png).

### Checked operations reports and Report Studio

Use these Company administrator guides for operations report filters and saving and previewing a Report Studio recipe. In GCP the report reads used synthetic scope and the recipe writes saved two revisions in the training database.

- [Review the Clinic operations report workspace](../decks/persona-features/1234-company-administrator-review-the-clinic-operations-report-workspace.md)
- [Review the appointment lifecycle filters](../decks/persona-features/1235-company-administrator-review-the-appointment-lifecycle-filters.md)
- [Run the appointment lifecycle report](../decks/persona-features/1236-company-administrator-run-the-appointment-lifecycle-report.md)
- [Review the waitlist backfill filters](../decks/persona-features/1237-company-administrator-review-the-waitlist-backfill-filters.md)
- [Run the waitlist backfill report](../decks/persona-features/1238-company-administrator-run-the-waitlist-backfill-report.md)
- [Review the linked inquiry acquisition filters](../decks/persona-features/1239-company-administrator-review-the-linked-inquiry-acquisition-filters.md)
- [Run the linked inquiry acquisition report](../decks/persona-features/1240-company-administrator-run-the-linked-inquiry-acquisition-report.md)
- [Review the scheduling and referrals filters](../decks/persona-features/1241-company-administrator-review-the-scheduling-and-referrals-filters.md)
- [Run the scheduling and referrals report](../decks/persona-features/1242-company-administrator-run-the-scheduling-and-referrals-report.md)
- [Review the Report Studio workspace for a brand](../decks/persona-features/1243-company-administrator-review-the-report-studio-workspace-for-a-brand.md)
- [Save an appointment report recipe in Report Studio](../decks/persona-features/1244-company-administrator-save-an-appointment-report-recipe-in-report-studio.md)
- [Preview a saved appointment recipe as a table](../decks/persona-features/1245-company-administrator-preview-a-saved-appointment-recipe-as-a-table.md)
- [Preview a saved bar chart recipe with withheld counts](../decks/persona-features/1246-company-administrator-preview-a-saved-bar-chart-recipe-with-withheld-counts.md)
- [Restore the preview after changing a saved report recipe](../decks/persona-features/1247-company-administrator-restore-the-preview-after-changing-a-saved-report-recipe.md)

Saving a change restored the inactive preview control. The selected bar chart displayed no bars when the entire synthetic cohort result was withheld. [Bar chart selected](../assets/screenshots/short-guides/company-admin-operations-and-studio-studio-bar-choice-2026-12-02.png) · [Preview before saving](../assets/screenshots/short-guides/company-admin-operations-and-studio-studio-bar-preview-disabled-2026-12-02.png) · [Saved revision confirmation](../assets/screenshots/short-guides/company-admin-operations-and-studio-studio-bar-saved-2026-12-02.png) · [Withheld preview cell](../assets/screenshots/short-guides/company-admin-operations-and-studio-studio-preview-cell-bar-2026-12-02.png) · [Bar chart selection retained after reload](../assets/screenshots/short-guides/company-admin-operations-and-studio-studio-reloaded-visual-2026-12-02.png).

### Checked institutional workplan reports

These Company administrator guides use an eligible synthetic institutional brand. The native report queries were read-only. Annual reports use a completed Manila year. Outbound referral closure uses issuance months, and the R17 dashboard adds a Month selector.

- [Review the filters for the R14 service-volume preview](../decks/persona-features/1248-company-administrator-review-the-filters-for-the-r14-service-volume-preview.md)
- [Run the R14 service-volume preview](../decks/persona-features/1249-company-administrator-run-the-r14-service-volume-preview.md)
- [Review the filters for the outbound referral closure report](../decks/persona-features/1250-company-administrator-review-the-filters-for-the-outbound-referral-closure-report.md)
- [Run the outbound referral closure report](../decks/persona-features/1251-company-administrator-run-the-outbound-referral-closure-report.md)
- [Review the filters for the R15 sessions count matrix](../decks/persona-features/1252-company-administrator-review-the-filters-for-the-r15-sessions-count-matrix.md)
- [Run the R15 sessions count matrix](../decks/persona-features/1253-company-administrator-run-the-r15-sessions-count-matrix.md)
- [Review the filters for the R16 client demographics matrix](../decks/persona-features/1254-company-administrator-review-the-filters-for-the-r16-client-demographics-matrix.md)
- [Run the R16 client demographics matrix](../decks/persona-features/1255-company-administrator-run-the-r16-client-demographics-matrix.md)
- [Review the filters for the R17 summaries and subtopics dashboard](../decks/persona-features/1256-company-administrator-review-the-filters-for-the-r17-summaries-and-subtopics-dashboard.md)
- [Run the R17 summaries and subtopics dashboard](../decks/persona-features/1257-company-administrator-run-the-r17-summaries-and-subtopics-dashboard.md)
- [Review the filters for the R19 outreach and single-rating preview](../decks/persona-features/1258-company-administrator-review-the-filters-for-the-r19-outreach-and-single-rating-preview.md)
- [Run the R19 outreach and single-rating preview](../decks/persona-features/1259-company-administrator-run-the-r19-outreach-and-single-rating-preview.md)
- [Review R21 return-to-work report filters](../decks/persona-features/1260-company-administrator-review-r21-return-to-work-report-filters.md)
- [Run the R21 workplace accommodation and return-to-work report](../decks/persona-features/1261-company-administrator-run-the-r21-workplace-accommodation-and-return-to-work-report.md)
- [Change the reporting month on the R17 dashboard](../decks/persona-features/1262-company-administrator-change-the-reporting-month-on-the-r17-dashboard.md)
- [Read the R21 small-cohort privacy notice](../decks/persona-features/1263-company-administrator-read-the-r21-small-cohort-privacy-notice.md)

The R15 matrix used a technical privacy label, and the R19 navigation and page wording differed. The completed year label and value ran together in the tested annual forms. [R21 year control](../assets/screenshots/short-guides/company-admin-institutional-reports-results-r21-period-2026-12-02.png). The R16 and R17 details showed suppressed totals, and the R21 result replaced both tables with a small-cohort notice. The R16 and R17 column labels also ran together, as recorded in [F-101](../PROCESS_FINDINGS.md#f-101). [R15 privacy wording](../assets/screenshots/short-guides/company-admin-institutional-reports-r15-result-2026-12-02.png) · [R16 column spacing](../assets/screenshots/short-guides/company-admin-institutional-reports-r16-headers-2026-12-02.png) · [R17 column spacing](../assets/screenshots/short-guides/company-admin-institutional-reports-r17-headers-2026-12-02.png) · [R19 menu](../assets/screenshots/short-guides/company-admin-institutional-reports-r19-menu-2026-12-02.png) · [R19 heading](../assets/screenshots/short-guides/company-admin-institutional-reports-r19-heading-2026-12-02.png) · [R21 privacy notice](../assets/screenshots/short-guides/company-admin-institutional-reports-results-r21-result-2026-12-02.png).

### Checked R21 reportable and suppressed results

The R21 example for a reportable synthetic cohort showed a reintegration count and suppressed all four hardship milestone counts. The separate small-cohort walkthrough shows the report-level notice.

- [Read a reportable R21 reintegration result](../decks/persona-features/1341-company-administrator-read-a-reportable-r21-reintegration-result.md)
- [Read suppressed hardship milestones in a reportable R21 result](../decks/persona-features/1342-company-administrator-read-suppressed-hardship-milestones-in-a-reportable-r21-result.md)

[Reintegration result](../assets/screenshots/short-guides/company-admin-r21-reportable-in-house-r21-reloaded-2026-12-02.png) · [Hardship milestone result](../assets/screenshots/short-guides/company-admin-r21-reportable-in-house-r21-milestone-result-2026-12-02.png).

### Checked Report Studio downloads

After opening a saved appointment recipe, select Preview report before choosing a download. The synthetic GCP replay confirmed all four browser downloads and matched each file with the same previewed month and appointment statuses. Each format kept the withheld count cells blank.

- [Download a Report Studio preview as CSV](../decks/persona-features/1264-company-administrator-download-a-report-studio-preview-as-csv.md)
- [Download a Report Studio preview as Excel](../decks/persona-features/1265-company-administrator-download-a-report-studio-preview-as-excel.md)
- [Download a Report Studio preview as PDF](../decks/persona-features/1266-company-administrator-download-a-report-studio-preview-as-pdf.md)
- [Download a Report Studio preview as PowerPoint](../decks/persona-features/1267-company-administrator-download-a-report-studio-preview-as-powerpoint.md)

[CSV confirmation](../assets/screenshots/short-guides/company-admin-report-studio-downloads-studio-receipt-csv-2026-12-02.png) · [Excel confirmation](../assets/screenshots/short-guides/company-admin-report-studio-downloads-studio-receipt-xlsx-2026-12-02.png) · [PDF confirmation](../assets/screenshots/short-guides/company-admin-report-studio-downloads-studio-receipt-pdf-2026-12-02.png) · [PowerPoint confirmation](../assets/screenshots/short-guides/company-admin-report-studio-downloads-studio-receipt-pptx-2026-12-02.png).

### Checked HMO LOA confirmation report paths

The Company administrator guides show the contract prerequisite, one and two closed Manila months, and how to shorten a three-month range. Both evidence columns were withheld in the synthetic results. The report uses the original reviewed authorization. Use HMO consultation follow-up for amended coverage.

- [Review the HMO confirmations report filters](../decks/persona-features/1268-company-administrator-review-the-hmo-confirmations-report-filters.md)
- [Run the HMO confirmations report for one month](../decks/persona-features/1269-company-administrator-run-the-hmo-confirmations-report-for-one-month.md)
- [Run the HMO confirmations report for two months](../decks/persona-features/1270-company-administrator-run-the-hmo-confirmations-report-for-two-months.md)
- [Correct an HMO report period longer than two months](../decks/persona-features/1271-company-administrator-correct-an-hmo-report-period-longer-than-two-months.md)
- [Recognize the HMO report with no available contract](../decks/persona-features/1272-company-administrator-recognize-the-hmo-report-with-no-available-contract.md)

[Report link](../assets/screenshots/short-guides/company-admin-hmo-report-loa-conversion-menu-2026-12-02.png) · [No-contract result](../assets/screenshots/short-guides/company-admin-hmo-report-loa-conversion-unavailable-2026-12-02.png) · [Contract selector](../assets/screenshots/short-guides/company-admin-hmo-report-loa-conversion-contract-2026-12-02.png) · [Date validation](../assets/screenshots/short-guides/company-admin-hmo-report-loa-conversion-period-error-2026-12-02.png) · [Two-month recovery](../assets/screenshots/short-guides/company-admin-hmo-report-loa-conversion-reloaded-2026-12-02.png).

### Executive & Operations (`/staff/reports` & `/admin/configuration/consultation-retention`)
| Code | Report | Route |
| :--- | :--- | :--- |
| **R01** | Cross-Brand Utilization & Capacity | `/staff/reports/cross-brand-utilization` |
| **R02** | Revenue & Volume Mix by Operating Mode | `/staff/reports/operating-mode-mix` |
| **R03** | Consultation Follow-Up Retention (30-day window) | `/admin/configuration/consultation-retention` |
| **R04** | Third-Next-Available-Slot (`TNAS`) Access Benchmark | `/staff/reports/access-benchmark` |
| **R05** | Scheduling Lifecycle & Outcomes | `/staff/reports/scheduling` |

### Clinical Governance & Specialty Outcomes (`/staff/reports`, `/case-manager/episodes`, `/professional/evaluations`)
| Code | Report | Route |
| :--- | :--- | :--- |
| **R06** | Safety & Suicide Risk Registry + Follow-Up SLA | `/staff/reports/safety-risk-registry` |
| **R07** | Psychotropic Metabolic / `QTc` / `AIMS` / `ANC` Compliance | `/staff/reports/psychotropic-monitoring` |
| **R08** | Unsigned Note & Supervision Co-Sign Aging | `/staff/reports/unsigned-notes-supervision` |
| **R09** | Case Management Care-Gap Review | `/case-manager/episodes` |
| **R10** | 6-Pillar `Lifestyle Rx` Trajectory | `/staff/reports/lifestyle-rx-trajectory` |
| **R11** | Nutrition Weight-Recorded Trajectory | `/professional/nutrition-weight-changes` |
| **R12** | Evaluation Turnaround Time | `/professional/evaluations/turnaround` |
| **R13** | Neurology Seizure & Migraine Frequency | `/staff/reports/neurology-frequency` |

### Official ABC Bank `IHC` Suite (`/admin/ihc-workplan`)
| Code | Report | Route |
| :--- | :--- | :--- |
| **R14** | IHC Service-Volume Preview | `/admin/ihc-workplan/service-volume` |
| **R15** | IHC Sessions Count Monthly Activity & Modality Matrix | `/admin/ihc-workplan/sessions-count` |
| **R16** | IHC Client Demographics 6-Band Matrix | `/admin/ihc-workplan/demographics` |
| **R17** | IHC Summary Dashboard & 27-Subtopic Issues | `/admin/ihc-workplan/summary` |
| **R18** | IHC Workplan Annual Targets & Actuals | `/admin/ihc-workplan` |
| **R19** | IHC `F.U.N.@Work` Outreach & Survey Report | `/admin/ihc-workplan/fun-at-work` |
| **R20** | IHC Outbound Referral Closure | `/admin/ihc-workplan/referral-closure` |
| **R21** | IHC Workplace Accommodation & `RTW` Summary | `/admin/ihc-workplan/rtw` |

### HMO, Sponsor, Commercial Finance & Acquisition
| Code | Report | Route |
| :--- | :--- | :--- |
| **R22** | HMO LOA-to-Encounter Conversion | `/staff/reports/hmo-loa-conversion` |
| **R23** | Sponsor Monthly Reporting & Quota | `/sponsor-access/[company]/[brand]` |
| **R24** | Report Studio Definitions & Preview | `/admin/reports-studio` |
| **R25** | Monthly Tiered Volume Contract Utilization (`1–20`, `21–30`, `31+`) | `/staff/reports/tiered-volume-utilization` |
| **R26** | Linked Inquiry Acquisition Funnel | `/staff/reports/acquisition` |
| **R27** | Membership MRR & Prepaid Bundle Deferred Revenue | `/staff/reports/membership-deferred-revenue` |
| **R28** | AR Aging, Clinician Payout & Accounting Reconciliation | `/staff/reports/ar-payout-reconciliation` |
| **R29** | Waitlist Backfill & Recovery | `/staff/reports/waitlist` |
| **R30** | Post-session satisfaction preview from 1–5 session ratings | `/staff/reports/client-satisfaction-nps` |

## 3. No-Code Report Studio (`/admin/reports-studio`)
Allows company administrators to build saved appointment recipes, apply privacy-filtered previews, and export 1-click `.xlsx`, `.pdf`, and `.pptx` decks.

### Scoped Report Studio workspace (`MindWell.PH`)

![Report Studio scoped to MindWell.PH showing Saved recipes, New recipe, Refresh recipes, and Appointment report recipe panel](../assets/screenshots/admin-reports-studio.png)

*Synthetic administrator-training capture, November 2026. Select a reporting brand first; saved recipes and closed Manila-month previews remain strictly scoped to the selected brand.*

## 4. Example: Internal Operations Hub & Report Explorer

![Clinic operations reporting workspace showing brand selector, local date window, turnkey operational links, and Report explorer controls](../assets/screenshots/staff-reports-hub.png)

*Synthetic operations-training capture, November 2026. Use the Clinic operations hub to jump directly to scheduling, waitlist, and acquisition reports or filter the inline Report explorer.*

![Internal Report Explorer with measure, grouping and status filters, an as-of timestamp, chart bars, and CSV and print controls](../assets/screenshots/report-explorer-inquiries.png)

*Synthetic operations-training capture, November 2026. Check the brand, filters and as-of timestamp before using an export. This example shows the internal inquiry view, not sponsor reporting, cohort suppression or Report Studio.*

![Printable Current inquiries report view matching the MindWell.PH scope, UTC timestamp, chart bars, and total](../assets/screenshots/report-scoped-print.png)

*Synthetic operations-training capture, November 2026. Print views mirror the exact brand scope, UTC timestamp, and totals shown in Report Explorer.*

---

← Previous: [Manual 05: ABC Bank In-House Counseling (`IHC`) & MDT Case Management (`WP-29`)](05-ihc-and-case-management.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 07: Anonymous Helpline, Learning Hub & AI Virtual Coordinator (`WP-31` & `WP-32`)](07-helpline-learning-hub-and-ai-coordinator.md) →
