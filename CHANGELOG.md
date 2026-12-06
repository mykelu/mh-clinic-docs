# Changelog

> **Navigation:** [Knowledge Base Home](README.md) · [Document Register](DOCUMENT_REGISTER.md)
>
> **Doc ID:** `MHD-REF-06` · **Type:** Reference · **Audience:** Everyone · **Revised:** 7 December 2026 · All examples use synthetic data.

Dates are in Philippine Time (PHT).

## 7 December 2026 — Philippine crisis hotline clinical confirmation (#6) & Filipino/Taglish guide review (#10)

- **Crisis hotline clinical confirmation (#6):** Recorded Product Owner / Clinical Reviewer confirmation (7 December 2026 PHT; editable as official numbers change) for the 25 November 2026 PHT source-verified Philippine National Crisis Hotlines directory across [Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md), the [Executive Deck](decks/01-executive-introduction-deck.md), and [Persona Guide 09 (Filipino / Taglish)](personas/09-client-patient-and-guardian-fil.md).
- **Filipino / Taglish edition review (#10, `F-020`):** Updated [Pagsisimula (`GETTING_STARTED_FIL.md`)](GETTING_STARTED_FIL.md) (`MHD-HOW-04`) and [Gabay ng Persona 09 (`personas/09-client-patient-and-guardian-fil.md`)](personas/09-client-patient-and-guardian-fil.md) (`MHD-PER-11`) plus [README.md](README.md), [FAQ.md](FAQ.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [PROCESS_FINDINGS.md](PROCESS_FINDINGS.md), and [DOCUMENT_REGISTER.md](DOCUMENT_REGISTER.md) after Product Owner review on 7 December 2026 PHT (legal/privacy notes on `RA 10173` remain marked for lawyer/DPO confirmation).
- Post-Wave A–D UI screenshot recaptures (`PF-24` / Issue `#17`) and native Microsoft PowerPoint visual viewing (`F-001`) remain open following merged `mh-clinic` `PR #858` (`579640d`).

## 6 December 2026 — Wave E Part 2 renderer layout, cross-role links, evidence notes & FAQ hierarchy (`F-003`/`F-005`/`F-112`, `F-017`/`F-046`/`F-072`, `EGM-05`/`EGM-09`/`EGM-12`)

Wiki revision `ac1417ec9ad4b155e66896d222c1bc0f084ea031`.

- Upgraded [`photo-selections.json`](decks/persona-features/photo-selections.json) and [`render-library.mjs`](decks/build/render-library.mjs) to frame 800 ultra-wide banner/single-line captures as `wide` (`12.1in` / `290px` max-height) with selectable banner text and `24pt` long-title scaling (`F-003`, `F-112`), preserve `CRM`/`HMO` casing and Slide 6 action summary grammar + caption formatting (`F-005`), add Slide 5/gallery `evidence_note` annotations across 18 sampled download and unlinked-guardian captures (`EGM-05`), and wire Slide 6 / summary continuation links across 15 Bookkeeper ↔ Finance approver and CRM ↔ Accounting handoff decks (`EGM-09`).
- Grouped all 261 flat Q&As in [`FAQ.md`](FAQ.md) under 9 role/domain sections with a top navigation index (`EGM-12`), updated [`personas/50-company-administrator-self-pay-plans.md`](personas/50-company-administrator-self-pay-plans.md) and [`personas/51-company-administrator-membership-draft-reviews.md`](personas/51-company-administrator-membership-draft-reviews.md) limitation notes, and aligned `F-017`/`F-046`/`F-072` statuses in [`PROCESS_FINDINGS.md`](PROCESS_FINDINGS.md).
- Native Microsoft PowerPoint visual viewing (`F-001`), native-speaker Filipino/Taglish reviews (`F-020`), and live post-`Gate 35` UI recaptures (`PF-24` / Issue `#17`) remain open.

## 5 December 2026 — Wave E renderer, formatting, accessibility & canonical link sync (`PF-23`, `EGM-08`/`EGM-10`/`EGM-11`, `F-020`)

Wiki revision `a75a07f95cbb2e09fb4582a3c76bcd7cd9b8fa79`.

- Switched all `803` exported `glossary_url` references in [`catalogue.json`](decks/persona-features/catalogue.json) and `6` wiki pages to canonical `main` URLs (`EGM-11`).
- Fixed shared formatting and PowerPoint generation in [`render-library.mjs`](decks/build/render-library.mjs) and [`render-screenshot-index.mjs`](decks/build/render-screenshot-index.mjs): word-boundary `uiText` label matching (`F-007` / `EGM-10`), deduplicated `Synthetic` capture captions (`F-134`), acronym-preserving Slide 6 summaries (`F-066` / `EGM-08`) with explicit scope-context labels (`F-006`), `[2, 5, 2, 5]` pt PPTX text padding verified via LibreOffice Impress (`F-001`), `96 DPI` crop upscale ceiling (`F-004`), and distinct per-slide `ppt/media/` parts (`F-002`).
- Rebuilt all `1,968` guides (`Markdown`, `HTML`, six-page `PDF`, editable `PowerPoint`), refreshed library indexes, and updated [`ACCESSIBILITY.md`](ACCESSIBILITY.md) (`F-020`), [`PROCESS_FINDINGS.md`](PROCESS_FINDINGS.md), [`DECK_REVIEW.md`](DECK_REVIEW.md), and [`DOCUMENT_REGISTER.md`](DOCUMENT_REGISTER.md). Native Microsoft PowerPoint viewing (`F-001`), Filipino/Taglish native-speaker reviews (`F-020`), and post-`Gate 35` UI recaptures (`PF-24` / Issue `#17`) remain tracked separately.

## 2 December 2026 — Printable deck cover repair

Wiki revision `3084c496b2508c16a9d2cd100910cd0a13240acc`.

- Corrected cover agenda clipping in 727 printable PDFs. Each replacement has six pages and all three agenda labels.
- Compared the five walkthrough pages of every replacement with the prior file in GCP QA. Extracted text, rendered pixels at 72 dpi and public hyperlink targets matched for all 727.
- Added a print geometry check to the PDF renderer and confirmed the normal renderer path for the CRM Read-only pipeline CSV guide. [Visual Guide Review](DECK_REVIEW.md#2-findings-and-actions)

## 2 December 2026 — Elephant-Goldfish guide review

Wiki revision `2b691b9069972cf44dcae049ec693934cf485f46`.

- Recorded the independent review across all three applications and four formats, the documented fixes, and the remaining print and release checks in the [Visual Guide Review](DECK_REVIEW.md).

## 2 December 2026 — Guide navigation and access

Wiki revision `1e0299be6457aeccbd5c0638a1888156ab052327`.

- Added application and role entry points and search by multiple words or exact document ID.
- Aligned the FAQs and library with all 1,968 planned guides. Clarified the account shown in gallery captures and the prerequisites for guardian access, video visits, risk triage and the helpline desk.
- Updated the PDF checker to read literal hyphens in wrapped titles. The GCP checker passed all 1,968 guides and all 8,024 reviewed screenshot files.

## 2 December 2026: Institutional prescription handoffs

Wiki revision `d9c6aec7774b1f807b11776ec23aae2c063b923f`.

- Added 2 checked guides for institutional prescription print and medication reconciliation handoffs.
- Coverage is 1,968 of 1,968 checked paths, with 0 pending. The findings register contains 304 entries.

## 2 December 2026: Guardian, institutional and specialty handoffs

Wiki revision `0dcf6db56a67e827037784f153e8cb13e292752e`.

- Added 16 checked guides for guardian appointment handoffs, institutional counselor workflows, assessment ownership, safety designations and public verification.
- Coverage is 1,966 of 1,969 checked paths, with 3 pending. The findings register contains 303 entries.

## 2 December 2026: Staff booking, assessments and Accounting delivery

Wiki revision `edde16a47130984dac3c57a27237a3be25acc0b1`.

- Added 11 checked guides for brand-scoped client and group booking, institutional assessment access, HMO pricing and prepaid fee retries.
- Coverage is 1,950 of 1,970 checked paths, with 20 pending. The findings register contains 294 entries.

## 2 December 2026: Sponsor reports and Clinic access workflows

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `cf2e253dcd4cbd0d0cf0b1830d920bce5f654aee`.
- Added 7 checked guides for published sponsor reports, scoped Clinic returns, and specialty certificate availability.
- Coverage is 1,939 of 1,969 checked paths, with 30 pending. The findings register contains 288 entries.

## 2 December 2026: Administrator, specialty and attendee workflows

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `85db6c595ef3fe4baa78b550284b87d7560cd18d`.
- Added 11 checked guides for administrator previews, responder setup, anonymous event attendance, and specialty report access, and released evaluation reports.
- Coverage is 1,932 of 1,972 checked paths, with 40 pending. The findings register contains 285 entries.

## 2 December 2026: Institutional, specialty and statutory workflows

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `9a5f8b5cafd93a66407f138eeafdc467fcc868c1`.
- Added 10 checked guides for institutional intake preparation, specialty reports, nutrition medication rule governance, and statutory sale evidence.
- Coverage is 1,921 of 1,972 checked paths, with 51 pending. The findings register contains 278 entries.

## 2 December 2026: Guardian, coordinator and invitation access

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `96118511dbbcce65194645c1b021c56223e0caca`.
- Added 7 checked guides for unlinked guardian appointment access and coordinator payment and care scope, plus clinic team invitation intent.
- Coverage is 1,911 of 1,974 checked paths, with 63 pending. The findings register contains 273 entries.

## 2 December 2026: Admin brand publication and booking previews

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `dcf696a7f65debf0b05ac55679461aa853a7acc5`.
- Added 11 checked guides for brand setup publication, booking diagnostics and clinical completion correction, and reviewed contract previews, including Learning Hub visibility.
- Coverage is 1,904 of 1,977 checked paths, with 73 pending. The findings register contains 270 entries.

## 2 December 2026: Clinical administration and prescription drafts

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `be58e71a97297fbcdcd5d78bc10ecb7b15badea9`.
- Added 8 checked guides for signed issuer decisions and prescription encoding support, clinical follow-up reviewers, and unsigned coordinator drafts.
- Coverage is 1,893 of 1,972 checked paths, with 79 pending. The findings register contains 265 entries.

## 2 December 2026: Client benefits, guardian access and public clinic entries

- Updated the [wiki short-deck library](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library) in commit `8f539d3b9bf36a10e01ea25432bb97fed7be8572`.
- Added 21 checked guides for sponsor voucher and mailbox states, lifestyle check-ins, the guardian linked-account boundary and public clinic entries.
- Coverage is 1,885 of 1,969 checked paths, with 84 pending. The findings register contains 261 entries.

## 2 December 2026: Appointment safety tracking and prescription review scope

- Added 11 checked guides for separate appointment tracking and structured prescription review availability.
- Coverage is 1,864 of 1,962 checked paths, with 98 pending. The findings register contains 253 entries.

## 2 December 2026: Controlled prescription authority and external records

- Added 7 checked guides for controlled records, specialty access messages and separate authority changes.
- Coverage is 1,853 of 1,962 checked paths, with 109 pending. The findings register contains 250 entries.

## 2 December 2026: Counselor and coach certificate signing outcomes

- Added 11 checked certificate guides covering counselor and institutional counselor issuance, printing, permission and link issuance, plus the tested coach signing refusal.
- Coverage is 1,846 of 1,963 checked paths, with 117 pending. The findings register contains 246 entries.

## 2 December 2026: Institutional profile, intake PDF and protected code

- Added 7 checked guides for institutional profile review and save, three intake PDF availability states and the protected client code workspace.
- Linked the overlapping institutional session-note draft action to the existing checked SOAP guide.
- Coverage is 1,835 of 1,960 checked paths, with 125 pending. The findings register contains 244 entries.

## 2 December 2026: Signed couples charts and individual addenda

- Added 10 checked guides covering couples chart signatures and the separate participant addenda.
- Linked eight overlapping action candidates to their already verified specialty disclosure and follow-up access guides.
- Coverage is 1,828 of 1,959 checked paths, with 131 pending. The findings register contains 241 entries.

## 2 December 2026: Referral consent and printable packet guides

- Added 16 checked guides covering referral sharing decisions and exact issued print access.
- Coverage is 1,818 of 1,966 checked paths, with 148 pending. The findings register contains 239 entries.

## 2 December 2026: Supervision, monitoring and lifestyle plan guides

- Added 27 checked guides covering private supervision requests, attributed feedback, physical monitoring, lifestyle plans and role-specific access.
- Coverage is 1,802 of 1,956 checked paths, with 154 pending. The findings register contains 236 entries.

## 2 December 2026: Shared care plan and sponsored no-show guides

- Added 24 checked guides covering shared plan access and the sponsored no-show handoff between coordinators and specialty professionals.
- Coverage is 1,775 of 1,968 checked paths, with 193 pending. The findings register contains 231 entries.

## 2 December 2026: Instrument governance and professional schedule guides

- Added 23 checked guides covering approved instrument editions, authorized turnaround reporting, and verified schedule states for seven professional personas.
- Coverage is 1,751 of 1,960 checked paths, with 209 pending. The findings register contains 226 entries.

## 2 December 2026: Evaluation sign-off and payment evidence guides

- Added 20 checked guides covering evaluation assignments, reports and signatures, and appointment payment evidence and add-ons.
- Coverage is 1,728 of 1,954 checked paths, with 226 pending. The findings register contains 220 entries.

## 2 December 2026: Formulary, statutory benefit and corporate event guides

- Added 17 checked guides covering formulary preparation and review, statutory evidence, and corporate events.
- Coverage is 1,708 of 1,949 checked paths, with 241 pending. The findings register contains 214 entries.

## 2 December 2026: Referral and clinical configuration guides

- Added 13 checked guides covering headache score instrument governance, neurological diagnostic orders, HMO referral and authorization, service booking channels.
- Coverage is 1,691 of 1,950 checked paths, with 259 pending. The findings register contains 206 entries.

## 2 December 2026: Booking diagnostics, dated hours and profile review

- Added 9 checked guides for booking diagnostics, the policy draft, dated hours and the private biography review and inquiry follow-up.
- Coverage is 1,678 of 1,948 checked paths, with 270 pending. The findings register contains 197 entries.

## 2 December 2026: Institutional feedback and clinical record tasks

- Added 16 checked guides. The guides cover optional feedback, specialty records, the adult request and the administrator’s separate exports and accepted age range.
- Coverage is 1,669 of 1,946 checked paths, with 277 pending. The findings register contains 192 entries.

## 2 December 2026: Service catalog and clinical administration

- Added 12 native guides for the linked adult service catalog and Company administrator workflows.
- Coverage is 1,653 of 1,936 checked paths, with 283 pending. The findings register contains 187 entries.

## 2 December 2026: Linked adult portal and booking decisions

- Added 10 checked guides for the linked adult portal, including how to decline booking conditions and revisit availability.
- Coverage is 1,641 of 1,932 checked paths, with 291 pending. The findings register contains 180 entries.

## 2 December 2026: Coordinator workspaces and waiting-list handoffs

- Added 21 guides for the Front desk coordinator and linked adult. The waitlist walkthrough covers preferences, the offer window, the client request and the separate clinic confirmation.
- Coverage is 1,631 of 1,930 checked paths, with 299 pending. The findings register contains 177 entries.

## 2 December 2026: Institutional couples chart and roster

- Added 5 guides for institutional couples rosters, counselor chart access, signing readiness and individual addenda.
- Coverage is 1,610 of 1,928 checked paths, with 318 pending. The findings register contains 172 entries.

## 2 December 2026: Group chart and care assignment availability

- Added 19 guides for specialty group-chart and addenda availability, administrator care checks and the Coach’s couples-chart prerequisites.
- Coverage is 1,605 of 1,925 checked paths, with 320 pending. The findings register contains 171 entries.

## 2 December 2026: Staff-assisted guardian enrollment

- Added 7 guides for front desk enrollment and the authorized reviewer’s authority, child record link and consent checks.
- Coverage is 1,586 of 1,919 checked paths, with 333 pending. The findings register contains 169 entries.

## 2 December 2026: Guardian feature availability

- Added 10 guides for the nine separately checked guardian portal pages and the Company administrator’s staff-assisted guardian reference.
- Coverage is 1,579 of 1,915 checked paths, with 336 pending. The findings register contains 166 entries.

## 2 December 2026: Client preparation and guardian access

- Added 6 guides for adult appointment preparation, counselor readback and staff-assisted guardian access.
- Coverage is 1,569 of 1,914 checked paths, with 345 pending. The findings register contains 165 entries.

## 2 December 2026: Adult appointment intake

- Added 2 guides for finding, reviewing and submitting an adult client appointment intake.
- Coverage is 1,563 of 1,911 checked paths, with 348 pending. The findings register contains 162 entries.

## 2 December 2026: Specialty charts for sponsored encounters

- Added 3 guides for specialty chart access on confirmed sponsored visits.
- Coverage is 1,561 of 1,911 checked paths, with 350 pending. The findings register contains 161 entries.

## 2 December 2026: Reviewed assessment portability controls

- Added 4 guides for assigned reviewed results and availability of portability actions.
- Coverage is 1,558 of 1,911 checked paths, with 353 pending. The findings register contains 160 entries.

## 2 December 2026: Sponsored encounter actions by profession

- Added 8 guides for sponsored encounter actions across 4 professional personas. Updated findings F-072 and F-073 with the checked outcomes.
- Coverage is 1,554 of 1,911 checked paths, with 357 pending. The findings register contains 159 entries.

## 2 December 2026: Pre-approved professional invitations

- Added 27 guides for pre-approved invitations across 9 professional personas.
- Coverage is 1,546 of 1,911 checked paths, with 365 pending. The findings register contains 159 entries.

## 2 December 2026: Specialty assessment draft availability

- Added eight guides for specialty assessment review workspaces and draft approval availability.
- Coverage is 1,519 of 1,893 checked paths, with 374 pending. The findings register contains 158 entries.

## 2 December 2026: Institutional session note drafts

- Added five guides for institutional session notes, including SOAP and 5Ps, draft saves and the ethics fields.
- Coverage is 1,511 of 1,893 checked paths, with 382 pending. The findings register contains 157 entries.

## 2 December 2026: IHC Today and walk-in desk guides

- Added five guides for assigned IHC visits, walk-in desk search and the scoped appointments handoff.
- Coverage is 1,506 of 1,890 checked paths, with 384 pending. The findings register contains 155 entries.

## 2 December 2026: Institutional calendar import guides

- Added five guides for file requirements, reference correction, preview, unresolved events and applying exact matches.
- Coverage is 1,501 of 1,887 checked paths, with 386 pending. The findings register contains 154 entries.

## 2 December 2026: Company administrator setup navigation

- Added 16 guides for Company administrator setup, reference screens and access requirements.
- Coverage is 1,496 of 1,885 checked paths, with 389 pending. The findings register contains 152 entries.

## 2 December 2026: Counselor and Coach appointment certificate paths

- Added 8 guides showing the served-visit prerequisite, unsigned draft, and signing verification requirement for 2 roles.
- Coverage is 1,480 of 1,886 checked paths, with 406 pending. The findings register contains 150 entries.

## 2 December 2026: Independent certificate issuance and verification

- Added 10 guides showing appointment certificate issuance, printing, and verification for 2 independently issuing roles.
- Coverage is 1,472 of 1,880 checked paths, with 408 pending. The findings register contains 149 entries.

## 2 December 2026: Certificate verification access for assigned clinicians

- Added 8 guides showing certificate verification access for a certificate issued by another clinician for 8 roles.
- Coverage is 1,462 of 1,874 checked paths, with 412 pending. The findings register contains 147 entries.

## 2 December 2026: Issued prescription access after a specialty visit

- Added 8 guides showing unavailable issued prescription print and medication reconciliation access after an assigned visit for 4 roles.
- Coverage is 1,454 of 1,874 checked paths, with 420 pending. The findings register contains 146 entries.

## 2 December 2026: Issued prescription access by role

- Added 8 guides showing issued prescription print and medication reconciliation access for 4 roles.
- Coverage is 1,446 of 1,878 checked paths, with 432 pending. The findings register contains 145 entries.

## 2 December 2026: Prescription review and medication status guides

- Added 7 psychiatrist guides with native synthetic evidence.
- Coverage is 1,438 of 1,882 checked paths, with 444 pending. The findings register contains 144 entries.

## 2 December 2026: Prescription review signing finding

- Documented the draft review that clears entered fields when signing MFA is missing. The findings register contains 143 entries.

## 2 December 2026: Expired and shared certificate verification links

- Added four guides for an adult client, the issuer and external verifiers.
- Documented that the client’s current request list left out an expired request.
- Coverage is 1,431 of 1,879 checked paths, with 448 pending. The findings register contains 142 entries.

## 2 December 2026: Certificate verification permission and link status

- Added eleven guides for the issuer, adult client and external verifier, including decline, reconsideration, link copy and the QR print view.
- Recorded which link controls disappear after reload and improved the readability of status screenshots. The findings register contains 141 entries.
- Coverage is 1,427 of 1,876 checked paths, with 449 pending.

## 2 December 2026: Certificate verification walkthrough findings

- Added evidence for the permission and signing controls, the different withdrawal labels and the text clipped in the request fields.
- The findings register now contains 139 entries.

## 2 December 2026: Signed appointment monitoring and lifestyle plans

- Added 11 appointment guides for checked signatures and GASS form variations.
- Updated the recent MFA finding to include verified signing results.
- Coverage is 1,416 of 1,869 checked paths, with 453 pending.

## 2 December 2026: Clinical history document drafts and the appointment MSE entry

- Added 12 guides for retained unsigned drafts and locating MSE from a scheduled visit.
- Recorded new findings from the entry routes and previous rendered captions.
- Coverage is 1,405 of 1,866 checked paths, with 461 pending.

## 2 December 2026: Appointment signing without recent MFA

- Added 11 guides for blocked observation and lifestyle plan signatures, with unchanged records after reload.
- Documented the point at which the form explains the signing prerequisite and the missing direct action.
- Coverage is 1,393 of 1,866 checked paths, with 473 pending.

## 2 December 2026: Sponsor periods and exhausted balance settings

- Added four guides for calendar-year and rolling periods, coordinator review and sponsor renewal.
- Documented the discount reset and separated labels in the program form.
- Coverage is 1,382 of 1,855 checked paths, with 473 pending.

## 2 December 2026: Start and revise session note drafts

- Added 12 guides across six roles for starting drafts in the appointment workspace and editing drafts in Clinical history.
- Recorded findings for the empty state, the wording of the two save controls and the corrected appointment save capture.
- Coverage is 1,378 of 1,855 checked paths, with 477 pending.

## 2 December 2026: Sponsor program and paid equivalent

- Added three guides and 14 captures for program terms, an eligible paid equivalent and the unmatched service state.
- Added four pending checks for other period and exhausted-balance settings.
- Coverage is 1,366 of 1,855 checked paths, with 489 pending.

## 2 December 2026: Care pathway rule lifecycle

- Added six guides and 12 captures for independent approval, publication, retirement and the corresponding sample results.
- Coverage is 1,363 of 1,850 checked paths, with 487 pending.

## 2 December 2026: Disclosure and participation from Clinical history

- Added 18 guides for the embedded workspace and two checked tracking actions across six roles.
- Coverage is 1,357 of 1,844 checked paths, with 487 pending.

## 2 December 2026: R21 reportable and suppressed results

- Added two guides and ten reviewed captures for reportable reintegration and suppressed hardship milestones.
- Coverage is 1,339 of 1,842 checked paths, with 503 pending.

## 2 December 2026: Other intake types and question recovery

- Added seven guides and 18 reviewed captures for the three remaining intake types and missing-question recovery.
- Coverage is 1,337 of 1,840 checked paths, with 503 pending.

## 2 December 2026: Participation validation screenshot

- Added the full browser validation message to six recovery guides and clarified the Short HMO confirmation step.

## 2 December 2026: Short HMO intake draft and publication

- Added three guides and 13 reviewed captures for draft retention, publication and missing confirmation.
- Added seven pending paths for the three other intake types and missing-question recovery.
- Coverage is 1,330 of 1,840 checked paths, with 510 pending.

## 2 December 2026: Participation outcomes and recovery

- Added 24 guides and eleven reviewed captures for three additional participation outcomes and missing-context recovery across six roles.
- Coverage is 1,327 of 1,831 checked paths, with 504 pending.

## 2 December 2026: Clinical review acceptance and participation

- Added twelve guides and nine reviewed shared captures for six independently checked roles.
- Added 24 pending task paths for further participation outcomes and missing-context recovery.
- Coverage is 1,303 of 1,831 checked paths, with 528 pending.

## 2 December 2026: Specialty follow-up availability

- Added four guides and 20 screenshots showing the verified follow-up boundary for specialty accounts.
- Added a sortable CSV with all 116 process and capture findings, evidence paths and suggested follow-up.
- Coverage is 1,291 of 1,801 checked paths, with 510 pending.

## 2 December 2026: Care pathway draft and review

- Added six guides for the workspace, draft, validation, independent review and sample matching.
- Coverage is 1,287 of 1,801 checked paths, with 514 pending.

## 2 December 2026: Assigned-client disclosure and follow-up

- Added twelve guides and 84 screenshots for opening the workspace and saving a professional concern in six roles.
- Registered a readability issue with one-line alerts and result images. [Capture finding](PROCESS_FINDINGS.md#f-112).
- Coverage is 1,281 of 1,799 checked paths, with 518 pending.

## 2 December 2026: HMO LOA confirmation report

- Added five guides and 15 screenshots for contract availability, one- and two-month report runs and date correction.
- Coverage is 1,269 of 1,799 checked paths, with 530 pending.

## 2 December 2026: Report Studio downloads

- Added four guides and 22 screenshots for the separate CSV, Excel, PDF and PowerPoint downloads.
- Coverage is 1,264 of 1,796 checked paths, with 532 pending.

## 2 December 2026: Institutional workplan reports

- Added 16 guides and 83 screenshots, including the R17 reporting-month change and R21 small-cohort privacy outcome.
- Coverage is 1,260 of 1,792 checked paths, with 532 pending.

## 2 December 2026: Operations reports and Report Studio

- Added 14 guides and 65 screenshots, including two distinct preview states that add two planned tasks.
- Coverage is 1,244 of 1,790 checked paths, with 546 pending.

## 2 December 2026: Company administrator reporting guides

- Added 25 guides with 141 reviewed images. Two separate date correction walkthroughs add two planned tasks.
- Recorded the prefilled date and R01 scope findings and corrected R30’s report definition.
- Coverage is 1,230 of 1,788 checked paths, with 558 pending.

## 2 December 2026: Company administrator settings actions

- Added five native workflow guides and 46 reviewed synthetic captures. The distinct recovery path after reloading booking channel scope adds one planned task.
- Coverage is 1,205 of 1,786 checked paths, with 581 pending.

## 2 December 2026: Company administrator configuration entry points

- Added 16 guides and 102 native synthetic screenshots for verified Company administrator entry and review states.
- Coverage is 1,200 of 1,785 checked paths, with 585 pending.

## 2 December 2026: Company administrator workspaces

- Added 13 company administrator guides and 77 reviewed synthetic images covering operational workspaces, timer scope and consultation follow-up reporting.
- Corrected the configuration manual’s description of consultation follow-up. The guide records the actual withheld report result.
- Coverage is 1,184 of 1,785 checked paths, with 601 pending.

## 2 December 2026: Professional worklist states

- Added 30 role-specific guides and 170 reviewed synthetic captures. The guides cover the empty assigned-client list, the empty disclosure follow-up worklist and the unavailable risk alert state.
- Coverage is 1,171 of 1,785 checked paths, with 614 pending.

## 2 December 2026: Note access request decisions

- Added seven role-specific guides and 20 reviewed synthetic screenshots for requesting, approval, denial, expiry validation and requester outcomes. All seven observed cases add tracked workflow variations.
- Coverage is 1,141 of 1,785 checked paths, with 644 pending.

## 2 December 2026: Note access request queue

- Added 10 role-specific guides and 60 reviewed synthetic screenshots of the empty request queue, its reviewer and expiry rules, and the reload outcome.
- Coverage is 1,134 of 1,778 checked paths, with 644 pending.

## 2 December 2026: Couples chart signing readiness

- Added nine role-specific guides and 51 reviewed synthetic screenshots. The shown roles could open the chart after current-care confirmation. Their unverified signing sessions saved no revision.
- Coverage is 1,124 of 1,778 checked paths. The three missing-care and three refused-signature workflows add six tracked variations.

## 2 December 2026: Couples session chart and addenda

- Added four Psychotherapist guides and 20 reviewed synthetic screenshots. The checked workflow covers missing participant care, the served prerequisite, signing an exact revision and separate participant addenda.
- Coverage is 1,115 of 1,772 checked paths. The separate unavailable-chart case adds one tracked workflow.

## 2 December 2026: Assessment score report availability for specialty visits

- Added four report availability guides with 20 reviewed synthetic screenshots. The guides capture Reviews and drafts and the generic unavailable page in the same role scope.
- Coverage is 1,111 of 1,771 checked paths, with 660 pending.

## 2 December 2026: Assessment score report in additional roles

- Added 6 guides and 27 reviewed synthetic screenshots for Counselor, Coach, and Institutional counselor. The guides show how reviewed current-care eligibility changes the report entry and how privacy withholding appears for a closed month.
- Coverage is 1,107 of 1,771 checked paths, with 664 pending.

## 2 December 2026: Assessment score change report

- Added 6 guides and 27 reviewed synthetic screenshots for Psychologist, Psychotherapist, and Psychiatrist. The guides show how reviewed current-care eligibility changes the report entry and how privacy withholding appears for a closed month.
- Coverage is 1,101 of 1,771 checked paths, with 670 pending.

## 2 December 2026: Appointment certificate draft by role

- Added 4 guides and 28 reviewed synthetic captures for Psychologist and Psychiatrist. The tested Psychologist and Psychiatrist configurations showed the certificate panel and editor after the visit was recorded as served, with no co-sign requirement for those appointments. Psychologist and Psychiatrist reopened revision 1 as an unsigned draft. Both roles saw Review certificate issuance on the saved revision. [Separate issuance review control](assets/screenshots/short-guides/appointment-certificate-draft-direct-observed-psychologist-separate-issue-control-2026-12-02.png).
- Coverage is 1,095 of 1,771 checked paths, with 676 pending.

## 2 December 2026: Appointment certificate draft

- Added two Psychotherapist guides and thirteen reviewed synthetic captures covering certificate availability and reopening saved revision 1. The draft stayed unsigned and unshared.
- Coverage is 1,091 of 1,769 checked paths, with 678 pending.

## 2 December 2026: Institutional and Lifestyle MSE contexts

- Added two role-specific guides and nine reviewed synthetic captures. The Institutional counselor saw an MSE brand preview. The Lifestyle medicine physician saw an unavailable general notes page for the confirmed visit.
- Coverage is 1,089 of 1,768 checked paths, with 679 pending.

## 2 December 2026: Guided MSE narrative review

- Added five role-specific guides and 38 reviewed synthetic captures. Three roles previewed and cleared unsaved narrative text. Coach and Counselor verified the preview-only practice-type limit.
- Recorded the collapsed practice hint and validation wording. Coverage is 1,087 of 1,768 paths, with 681 pending.

## 2 December 2026: Lifestyle consultation access comparison

- Added a separate Lifestyle medicine physician guide and eight reviewed synthetic captures. The same upcoming visit appeared in My schedule but did not appear in the consultation queue. Direct links for both tested visits showed the access verification message.
- Added the schedule comparison as a distinct task. Coverage is 1,082 of 1,768 paths, with 686 pending.

## 2 December 2026: Sponsored no-show and concern category

- Added three guides and 15 reviewed synthetic captures. The same sponsored no-show shows the staff benefit decision and the assigned Psychotherapist concern category as separate work.
- Added the distinct staff path to the coverage inventory and reconciled two professional candidates. Coverage is 1,081 of 1,767 paths, with 686 pending.

## 2 December 2026: Specialty consultation queue states

- Added four role-specific guides and 33 reviewed synthetic captures. Three unsigned chart cases showed disabled attestation. The Lifestyle medicine physician queue showed zero scoped appointments in the tested setup.
- Logged separate findings for the implicit chart prerequisite and missing queue entries. Coverage is 1,078 of 1,766 paths, with 688 pending.

## 2 December 2026: Consultation queue by professional scope

- Added 1 role-specific queue guides and 7 synthetic captures. The separate institutional run reproduced the timestamp clipping.
- Coverage is 1,074 of 1,766 paths, with 692 pending.

## 2 December 2026: Professional consultation queue review

- Added five role-specific guides and 35 synthetic captures of ended and upcoming consultations. The review leaves both encounter records unchanged.
- Added a finding about the appointment selector clipping timestamps in long labels. Coverage is 1,073 of 1,766 paths, with 693 pending.

## 2 December 2026: Neurologist, Lifestyle medicine, and Institutional counselor identity

- Added 13 short guides and 41 reviewed images for native sign-in, passkey review and registration, and the tested authenticator paths.
- Expanded three findings with role-specific proof, corrected a misplaced supplementary image, and separated the later Neurologist sign-in challenge. Coverage is 1,068 of 1,766 paths, with 698 pending.

## 2 December 2026: Psychologist, Psychotherapist, and Psychiatrist identity

- Added twelve guides and 27 independently reviewed role captures. Generic authenticator links returned to the schedule for the tested accounts. Each role registered and retained its own virtual training passkey.
- Extended the three findings about identity redirects, recheck wording, and different professional policies. Coverage is 1,055 of 1,765 paths, with 710 pending.

## 2 December 2026: Medical acupuncturist and dietitian identity

- Added ten role-specific identity guides and 44 reviewed screenshots for first setup, later password sign-in, passkey review, identity recheck and virtual passkey registration.
- Recorded why onboarding instructions need to account for professional identity policy. Coverage is 1,043 of 1,765 paths, with 722 pending.

## 2 December 2026: Case manager identity and passkeys

- Added five guides and 25 reviewed images for the native Case manager setup, password challenge, passkey review, verification recheck and virtual registration.
- Recorded the Coordinator badge, the open end-to-end passkey sign-in check and the generated summary wording issue. Coverage is 1,033 of 1,763 paths with 730 pending. The split added one separate password verification path.

## 2 December 2026: Coach and Counselor identity and passkeys

- Added eight role-specific guides and 18 reviewed images. Both generic authenticator links returned to the schedule for the tested signed-in roles. Each role registered and retained its own virtual training passkey.
- Recorded unexplained MFA redirects, differences in passkey identity-refresh wording and the corrected FAQ statement about when MFA is required. Coverage is 1,028 of 1,762 checked paths, with 734 pending.

## 2 December 2026: Staff invitation and password recovery

- Added five guides and 17 reviewed captures. The library covers 1,020 of 1,762 planned paths, with 742 Clinic candidates pending.
- Checked delivery to the invited synthetic mailbox and verified the first password setup. The password-only account saw an unavailable result when it tried to review the invitation scope. The verified Google-account acceptance path remains pending. See [Identity prerequisites for invitation review](PROCESS_FINDINGS.md#f-059).
- Checked the reset for an account with coordinator access supplied by the QA fixture. The replacement password and enrolled authenticator worked. The former password and session no longer worked.
- Corrected the screenshot gallery filter to use **Invited staff member**. Both staff role filters passed on mobile. See [Invited staff gallery filter](PROCESS_FINDINGS.md#f-060).
- GCP checked 1,020 guides across four formats, the 1,015 earlier guides for stable content, 4,404 screenshot hashes and all five new browser walkthroughs. The findings register links 60 findings and 1,020 task observations.
- Reviewed all 30 converted slide previews and checked the embedded images in the editable PowerPoint, printable PDF and converted PDF. The private mailbox, password fields and verification values are outside the published captures. Visual verification in Microsoft PowerPoint remains open.
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/60760486a6d72949bb86e446687655a42c1f65cc).

## 2 December 2026: Intake screenshot date reconciliation

- Matched 90 earlier screenshot records to their source image hashes and timestamps. Corrected 61 captions across 17 guides and the screenshot gallery to 2 December in Philippine Time. See [Capture dates](PROCESS_FINDINGS.md#f-058).
- GCP checked 102 slide captions in each export format, all 17 revised browser guides and the published image links. The full-library check covered 1,015 guides and 4,387 screenshots. I compared the converted previews with the earlier exports. Visual verification in Microsoft PowerPoint remains open.
- Updated the [wiki changelog](https://github.com/mykelu/mh-clinic-docs/wiki/_history/536ddac46db49d86399998d7564f85d5dbab000f).

## 2 December 2026: Institutional counselor and Lifestyle medicine intake follow-up

- Added nine Institutional counselor guides and two Lifestyle medicine availability guides. The library covers 1,015 of 1,758 planned paths, with 4,387 reviewed captures and 743 pending Clinic candidates.
- The Institutional counselor opened the assigned appointment from **IHC Today** after confirmation. One explicit save stored all four sourced entries. The same draft wording and version reappeared after a full reload.
- The Lifestyle medicine specialty-only account could see its confirmed visit. The browser check found no general **Session notes** link or assigned client history entry. The captures show the schedule heading, service name and empty client-history state. The 58-entry findings register records the intake and confirmation dependencies. See [Lifestyle medicine intake follow-up entry](PROCESS_FINDINGS.md#f-056) and [Pending institutional visits](PROCESS_FINDINGS.md#f-057).
- Verified all 37 capture timestamps in Philippine Time and corrected their dates. Earlier screenshot labels that cross midnight remain under review. See [Capture dates](PROCESS_FINDINGS.md#f-058).
- GCP checked all 1,015 guides in four formats, 1,004 earlier guides for stable content, all 4,387 image hashes, all eleven new browser guides and both mobile gallery filters.
- Reviewed all 66 converted slide previews and checked that each primary image is embedded in the editable PowerPoint, printable PDF and converted PDF. The Lifestyle medicine availability guide uses the recorded service close-up on multiple slides. Its missing link outcome comes from the browser check. Visual verification in Microsoft PowerPoint remains open.
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/f10c044364178f8a6da8453063681d385680f2a5).

## 1 December 2026: Coach and Psychiatrist intake follow-up

- Added eight Psychiatrist guides, a Coach reopen guide and 32 reviewed captures. GCP checked the saved wording and version after reloading for both synthetic roles.
- Mapped two source entries. The library covers 1,004 of 1,751 planned paths, with 4,350 reviewed captures and 747 pending Clinic candidates.
- Separate reads confirmed that each role's draft kept all four sourced entries and the earlier SOAP wording. Both roles found read-only intake in **Clinical history**, with the editor in the assigned appointment. The 55-entry findings register keeps the earlier Coach reload stall open for investigation. See [Full page reload stalls after a confirmed synthetic save](PROCESS_FINDINGS.md#f-053).
- GCP checked 1,004 guides in four formats, stable content for 994 earlier guides, all 4,350 image hashes, ten new or revised browser guides and the mobile screenshot gallery.
- Reviewed all 60 slide previews. Each image was visible and embedded in the editable PowerPoint, printable PDF and converted PDF. The enlarged **Session notes** link in deck 1006 is soft. Both reopen summaries repeat an earlier screen, with the verified status on each result slide. Visual checking in Microsoft PowerPoint remains open. See [Enlarged controls](PROCESS_FINDINGS.md#f-004) and [Summary illustration meaning](PROCESS_FINDINGS.md#f-006).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/2b60af9c04bb4d3a5ed443fe08e7281bbed3806e).

## 1 December 2026: Psychotherapist and Psychologist intake follow-up

- Added 16 task guides and 58 reviewed captures for two assigned synthetic roles. The walkthroughs cover four sources, clearing, saving, reopening and the Clinical history route.
- Mapped four source entries. The library covers 995 of 1,744 planned paths, with 4,318 reviewed captures and 749 pending Clinic candidates.
- Both assigned roles saved once and reopened the same draft after a full browser reload. Separate reads verified the four sourced entries, prior SOAP wording and saved version. The original intake submission stayed unchanged.
- The findings register now has 55 entries and links to 995 task observations. The first Psychologist attempt stopped at a role mismatch in the QA fixture. The corrected fixture created the appointment for the intended role and both roles passed the retry. See [Appointment type in the QA fixture](PROCESS_FINDINGS.md#f-055).
- GCP checked all 995 guides in four formats, stable content in the 979 earlier guides, all 4,318 screenshot hashes, the 16 new browser guides and both role filters in the mobile screenshot gallery.
- Reviewed 96 slide previews across the 16 LibreOffice-converted decks. All 96 screenshots are embedded in the editable PowerPoint, printable PDF and converted PDF. Tight control crops are soft at presentation size, and several summary sentences need editing. Microsoft PowerPoint visual verification remains open. See [Enlarged controls](PROCESS_FINDINGS.md#f-004) and [Long headings and summary copy](PROCESS_FINDINGS.md#f-005).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/2ec40c3b14298c7384e21ffb26185d9a7a3b09ec).

## 1 December 2026: Counselor intake follow-up

- Added eight task guides and 29 reviewed captures. The synthetic GCP exercise checked four source choices, clearing unsaved follow-up, saving and reopening an appointment draft and the boundary of read-only intake in **Clinical history**.
- Mapped two Counselor source entries. The library covers 979 of 1,732 planned paths, with 4,260 reviewed captures and 753 pending Clinic candidates.
- A separate read after saving found all four sourced follow-ups and the earlier SOAP text. A second run verified the same draft wording and version after a full browser reload. The original intake submission stayed unchanged.
- The findings register has 54 entries and links to 979 observations. This update records early capture interruptions and adds Counselor evidence for the Clinical history, save and reload findings.
- GCP checked all 979 guides in four formats, the 971 earlier guides for stable content, all 4,260 image hashes, the eight new browser guides and the mobile screenshot gallery.
- Reviewed 48 LibreOffice slide previews. The first preview of deck 981 slide 2 omitted the Clinical history image. The editable PowerPoint and both PDFs contain the image, and an alternate renderer displayed it. Some initial previews omit persona labels, captions or individual characters, and tight control crops can appear enlarged. Visual checks in Microsoft PowerPoint remain open. See [Export rendering](PROCESS_FINDINGS.md#f-001), [Repeated-image preview](PROCESS_FINDINGS.md#f-002) and [Enlarged controls](PROCESS_FINDINGS.md#f-004).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/5c3eae8c274274c9458be02d52514043ad726f7e).

## 1 December 2026: Coach intake follow-up

- Added seven task guides and 31 reviewed captures. The synthetic GCP exercise checked four source choices, clearing unsaved follow-up, saving an appointment draft and the boundary of read-only intake in **Clinical history**.
- Mapped two Coach source entries. The library covers 971 of 1,726 planned paths, with 4,231 reviewed captures and 755 pending Clinic candidates.
- Added eight findings for Engineering, Solutions and documentation. The register now has 53 entries and links to 971 task observations. The save response and **Saved.** confirmation were checked. The stored wording after a full reload remains open.
- GCP checked all 971 guides across four formats, the 964 earlier guides for stable content, all image hashes, the seven new browser guides and the mobile screenshot gallery.
- Reviewed all 42 LibreOffice slide previews. Each primary image was visible. Some preview rasters omit persona labels, captions or individual characters, and enlarging the **Session notes** link makes the crop pixelated in deck 974. Editable slide titles and image relationships passed. Microsoft PowerPoint visual verification remains pending. See [Export rendering](PROCESS_FINDINGS.md#f-001) and [Enlarged controls](PROCESS_FINDINGS.md#f-004).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/102ce2a2580ec356f10d8c0b03652faeedb592a8).

## 1 December 2026: Institutional roster and training evidence

- Added seven task guides and 37 reviewed captures covering the empty roster, CSV preview and apply, malformed and valid workbook review, and revising and voiding roster-backed workshop evidence.
- Mapped three source candidates. The library covers 964 of 1,721 planned paths, with 4,200 reviewed captures and 757 pending Clinic candidates.
- Checked two roster previews, one roster apply and three workshop saves on GCP. The valid workbook preview retained one existing link without replacing the roster. D5 reported one workshop after the roster-backed revision and returned to **Withheld for privacy** after the void. The saved roster and earlier workshop evidence remain available.
- Added six process findings for engineering and solutions, bringing the register to 45 entries. GCP checked all 964 guides across four formats, 957 earlier guides for stable content, the seven new browser guides, the searchable gallery and the 964 linked process observations.
- Reviewed all 42 LibreOffice slide previews. Some labels, captions and cover images were omitted in the first raster previews. A second renderer showed the covers for decks 962 and 964. The workbook cover in deck 965 remains missing from both raster previews and embedded in the converted PDF. GCP checked the editable titles and image relationships. Microsoft PowerPoint visual verification remains pending. See [Repeated-image preview](PROCESS_FINDINGS.md#f-002).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/573a1b2b14c9685f84f7608ed123d5ff50d10c0f).

## 1 December 2026: Institutional workplan print

- Added current-year and future-year print guides and 12 reviewed captures. Verified two synthetic browser-generated A4 PDFs against their exact workplan scopes and saved target states.
- Added wider register entry images to two earlier guides and corrected the duplicate document ID on Persona Guide 53. The library covers 957 of 1,717 planned paths and includes 4,163 reviewed captures.
- GCP checked 957 guides across all four formats, the four changed browser guides and the searchable gallery. The other 953 previous guides retain their content. The findings register has 39 entries and linked observations for all 957 guides.
- Reviewed all 24 LibreOffice slide previews. The converted images still omit some persona labels and captions. Dense tables and enlarged controls remain harder to read at slide scale. The editable slide titles passed, and the gallery links to full-size images. See [Export rendering](PROCESS_FINDINGS.md#f-001) and [Secondary text size](PROCESS_FINDINGS.md#f-003).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/45bd72440fbaead08acee2c8d83bfa8b20bf66ba).

## 1 December 2026: Process findings reconciliation

- Added six observations from the brand profile preview, theme editor, location and room editors, and workplan register walkthroughs. These entries cover the omitted contact email, the accessible contrast sample, locked record scope, the restored report card, and the register entry screenshots that still need wider context.
- The [engineering and solutions register](PROCESS_FINDINGS.md) now contains 35 triaged findings. The observation ledger covers all 955 checked tasks.

## 1 December 2026: Institutional workplan evidence registers

- Added ten Company administrator guides and 50 reviewed native captures for field intervention recording, correction and void, monthly and quarterly report records, report correction, void and restore, and workshop designation and void. Ten native saves match submitted scope, receipt and stored revision.
- Mapped three source candidates to verified tasks. The library covers 955 of 1,715 planned paths, with 4,151 reviewed images and 760 pending Clinic candidates.
- Added process findings on year assignment, annual privacy states, distinct restore actions and the fixed report slot during correction.
- GCP checked all 955 guides across four formats, 4,151 screenshot hashes, ten new browser flows and the searchable gallery. The earlier 945 guides retain their content. The engineering register has 29 findings and links to 955 deck observations.
- Reviewed all 60 LibreOffice slide previews. Some persona lines and capture captions were missing, and the opening slide of deck 950 lost the leading letter of its title in the converted preview. Each slide title remains in the editable PowerPoint and extracted PDF text. Dense forms and enlarged controls remain harder to read at slide scale. The gallery links to the originals. See [Export rendering](PROCESS_FINDINGS.md#f-001) and [Enlarged controls](PROCESS_FINDINGS.md#f-004).
- Updated the [wiki navigation](https://github.com/mykelu/mh-clinic-docs/wiki/_history/8ec5770f6a31840df797b5cc2c9ec4c46fce5f89).

## 1 December 2026: Institutional workplan annual targets

- Added six Company administrator guides and 32 reviewed captures for scope and deliverables, saving yearly targets, previewing saved values, refresh decisions, clearing a target and switching year or brand. Two native target saves match the request, receipt and stored revision.
- Mapped two source candidates to verified tasks. The library covers 945 of 1,708 planned paths, with 4,101 reviewed images and 763 pending Clinic candidates.
- Added process findings on saved preview wording, the uncaptured browser confirmation and an earlier assessment confirmation error. The register now tracks 25 findings. The 945 process-note records match their source, and evidence links passed verification.
- All 945 guides pass four-format checks, and the earlier 939 retain their content. All six new browser flows, 36 converted slide previews and 32 screenshot hashes were checked. The mobile gallery and keyboard image navigation passed. Some converted previews omit persona labels or captions, and some enlarged controls appear soft. The editable text and extracted slide titles remain present. See [Process findings](PROCESS_FINDINGS.md).
- Updated the wiki in [commit 9e150b1](https://github.com/mykelu/mh-clinic-docs/wiki/_history/9e150b1a734b9f54d2182c18d6ae0f892587fe0e).

## 1 December 2026: Engineering and solutions process findings register

- Added a continuing process/flow/capture findings register with 20 triaged entries, evidence links, observed behavior, user impact, suggested next actions and status. Design questions and unverified variations are distinct from confirmed documentation defects. Shared rendering root causes remain open despite per-deck workarounds.
- Added full CSV and structured extracts of all 939 checked deck records’ context, caveats, steps and expected results. The 765 pending Clinic candidates remain in coverage; notes and candidate controls are not automatically defects. Earlier capture notes are still being reconciled, and no exhaustive behavior audit or final Elephant-Goldfish review is claimed.
- The 939 process-note extracts match source exactly; all linked deck/manual files, finding evidence anchors and updated navigation metadata pass checks on the QA platform. Added README/index/visual-guide/FAQ/register and wiki entry points. Future walkthroughs must retain process concerns, missing important images, meaningful combinations and resolution evidence. Private operational incidents and sensitive findings remain outside this public register.

## 1 December 2026: Membership review combinations and corrected walkthroughs

- Added five unsent Company administrator membership paths and 30 reviewed native captures: monthly limited calls with learning, monthly basic without access terms, monthly unlimited-term review, annual cadence with monthly benefit labels, and return to the retained annual draft. The separate fictional brand has no prepared service, plan, policy or funded entitlement. Every review stops before Confirm save; exact-brand reads remain empty and no business write occurs. Other checked business state remains unchanged, with read-access audits and normal signed-in activity separate.
- Complete review and checked/unchecked learning-control close-ups address the missing detail photos. The earlier saved monthly guide now uses supplementary close-ups with identical terms from a separate native unsent exercise; its original saved result still proves the earlier catalog save. These photos do not establish a new save, funded membership, purchase, payment, client credit, learning entitlement, token or actual helpline availability.
- Corrected decks 926 and 932 now show the actual corrections after their client validation messages: remove the duplicate row and check the retained service, or replace the incorrect confirmation phrase and check the intended unsent policy inputs. Existing verified photos show those actions before any save. The previously recorded mismatch between correction titles and stop-only steps is resolved; no title or public identifier changed.
- The expanded plan has 939 checked decks, 4,069 reviewed captures and 765 pending Clinic candidates across 1,704 planned paths. Source consolidations remain 436 entries across 335 checked tasks. Added Persona Guide 51 and README/index/register/FAQ/wiki navigation. All 939 decks pass four-format structural/text/link checks and all 4,069 reviewed-image hashes. Of the prior 934, 931 retain content and three are intentionally updated. Ten changed browser flows pass without broken images, copy overflow or footer overlap; two regenerated neighboring guides retain content. All 60 converted slide previews and the mobile gallery are individually reviewed; all 60 complete slide titles and persona text remain in editable PowerPoint and converted PDF extraction. All 24 unique native pixel groups are reviewed with hashes/privacy sidecars for all 30 originals. Gallery originals, search/filter, keyboard links and mobile checks pass. Machine checks run on the QA platform. Converted previews can omit persona labels, leading letters/words or left-edge screenshot text; no complete visual correction or Microsoft PowerPoint visual certification is claimed. Shared format findings remain recorded; browser HTML and printable PDF are alternatives. Wiki navigation and FAQ updates are in commit [`684786e`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/684786edd717cf6d59b14a6b80a1496bded507e0). The official whole-repository Elephant-Goldfish review remains after coverage completion.

## 1 December 2026: Company administrator self-pay catalog and exact-revision policies

- Added fourteen tasks and 84 reviewed native captures for empty catalog inspection, unsent prepaid preparation, duplicate-service correction, frozen review, return to editing, two bundle revisions, signed late-credit choices, one monthly membership, retirement and full reload. Company/brand/service and one company-wide administrator account/grant are operator fixtures; no plan or policy revision is preseeded. Prices and quantities are fictional training examples.
- Four native catalog saves have exact actor-pinned fields, matching receipts, recomputed stored command digests and retained revision actor/reason/timestamps. Bundle revision 1 remains unchanged through a later revision and retirement; retirement revision 3 retains the latest bundle terms. Two signed policies refer exactly to active bundle plan revision 2; matching actor/recently verified session, digest, reference, treatment and timestamp are checked, and the first policy revision remains unchanged.
- Duplicate-service and invalid-confirmation client guards send no requests. Frozen review and return to editing save no revision; local draft values are retained. Initial Restore credit is policy revision zero, not an earlier signature. Full reload retains the retired bundle and active membership without another save. Other checked business/identity/clinical/financial/service/resource/issuer state remains unchanged; read-access audits and normal signed-in activity are separate.
- No purchase, payment, client credit grant, reservation, refund, funded membership, learning entitlement, token or real helpline dispatch occurs. Only the illustrated prepaid and monthly limited-call/learning terms are exercised. Existing-purchase behavior, other combinations, issuer-key approval, pagination, changed accounts, replays, retries, conflicts and unknown outcomes remain separate; raw identifiers/authentication are not pictured.
- Three exact source candidates map to catalog inspection, frozen prepaid review and first signed policy; eleven meaningful paths remain distinct. Issuer-key Sign and save stays pending. The expanded 1,699-path plan has 934 checked decks, 4,039 reviewed captures and 765 pending Clinic candidates; consolidations preserve 436 source entries across 335 checked tasks.
- All 934 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 920 retain content. Fourteen complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 84 converted slide previews and the mobile gallery are reviewed individually; all distinct native pixel groups are reviewed, with hashes/privacy sidecars checked for all 84 originals. The 4,039-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Known shared-format limits remain: small secondary prerequisites, soft enlarged close-ups, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Converted previews can omit persona labels, leading letters or words, or left-edge screenshot text. All 84 complete slide titles and the checked persona text remain in editable PowerPoint and converted PDF extraction; original screenshot text is intact in the reviewed native files. no complete visual-rendering correction or Microsoft PowerPoint certification is claimed. Browser HTML and browser-generated printable PDF remain alternatives.
- Validation decks 926 and 932 identify guard messages; row removal and the corrected signing phrase are illustrated in the following guides. Their standalone correction titles remain a clarity finding for the final review.
- Added Persona Guide 50, preceding-guide links, README/index/register/FAQ and wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion. Wiki entry points are recorded at commit `5d3bfe608448166c985a3c0f546c8759d83b30f7`.

## 1 December 2026: Company administrator brand-program drafts and publication

- Added twelve tasks and 72 reviewed native captures for an unconfigured brand’s editor defaults, short-reason and expiry guards, in-app verification, frozen preview, unsent editing/discard, acknowledged publications, current review and retained version history. The company display name, new brand and one company-wide administrator account/grant are operator fixtures; no program revision is prepared for this brand.
- Client-side short-reason and expiry 0/169 checks disable preview without a publication or server rejection. In-app verification retains the mounted draft; preview/edit create no version. Two dirty browser reloads each have an observed/accepted native before-unload confirmation that is not pictured.
- Two native publications return 200 with exact actor-pinned request fields, matching configuration receipts/current pointers and retained revision fields/timestamps: Hybrid care expiry 48 at version 1, then Direct / self-pay expiry 72 at version 2. The original revision remains unchanged. Current readback/history match fresh exact-account reads and full reload; return to the retained draft requires a new preview. Full reload clears the local reason without a third publication.
- All other checked program rows, staff/identity, templates, resources/policies, clinical/financial/client-assessment and payer/sponsor snapshots remain unchanged; read-access audits and normal session activity are separate. No existing requests or appointments demonstrate snapshot migration or booking admission. No pricing/grants/invitations/clinical-approval effects, other template publications, unknown outcomes, retries/replays, conflicts, changed accounts, long-history behavior or complete stored-command identifier/document is claimed. Raw identifiers and authentication material are not pictured.
- Two exact source candidates map to the inspection and frozen-review tasks; ten additional meaningful paths remain distinct. The expanded 1,688-path plan has 920 checked decks, 3,955 reviewed captures and 768 pending Clinic candidates; consolidations preserve 433 source entries across 332 checked tasks.
- All 920 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 908 retain content. Twelve complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 72 converted slide previews and the mobile gallery are reviewed individually; all 40 distinct native pixel groups are reviewed, with hashes/privacy sidecars checked for all 72 originals. The 3,955-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Known shared-format limits remain: small secondary prerequisites, soft enlarged close-ups, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Converted previews can omit persona labels, some leading letters and left-edge screenshot text while the checked source text remains in editable PowerPoint and converted PDF extraction; no complete visual-rendering correction or Microsoft PowerPoint certification is claimed. Browser HTML and browser-generated printable PDF remain alternatives. Native browser before-unload confirmations are observed/accepted but not pictured.
- Added Persona Guide 49, preceding-guide links, README/index/register/FAQ and wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion. Wiki entry points are recorded at commit `f3387713f8c6459085213e9ef8423d1164a55cb7`.

## 1 December 2026: Company administrator assessment publication and retirement

- Added eight original-practice publication/retirement tasks and 44 reviewed native captures. The fictional company-wide administrator, separate verified same-brand Psychologist reviewer, two original scored versions and all eight exact-version reviews are operator setup, not native professional review creation, real clinical validity or real instrument rights.
- Unsent publication/retirement reloads add no requests. Mismatched activation returns 400 and mismatched retirement returns 403 without state changes; corrected confirmations are captured still unsent. Two native publications and one explicit retirement return 200 with exact native request/response and stored publication/version checks.
- First publication activates v1 while v2 remains Draft. Publishing same-brand/code v2 automatically retires v1, preserving its publication metadata and all review records. Explicit retirement preserves v2 publication metadata and reviews. Retired cards are excluded from fresh exact-account list reads and full reload; the scoped empty message is not deletion or global absence.
- All other checked templates, staff/identity, resources/policies and clinical/financial/client-assessment snapshots remain unchanged; read-access audits and normal signed-in activity are separate. Private approver identifiers, authentication values, real instrument content and clinical answers are not pictured. No complete stored-command ledger, other accounts, client assignments/collection, reactivation, replay, concurrent or service-error behavior is claimed.
- Two exact source candidates map to publication and retirement; six additional meaningful paths remain distinct. The expanded 1,678-path plan has 908 checked decks, 3,883 reviewed captures and 770 pending Clinic candidates; consolidations preserve 431 source entries across 330 checked tasks.
- All 908 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 900 retain content. Eight complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 48 LibreOffice-to-Cairo slide previews and the mobile gallery are reviewed individually; all 24 distinct native pixel groups are reviewed, with hashes/privacy sidecars checked for all 44 originals. The 3,883-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Known shared-format limits remain: small secondary prerequisites, soft enlarged close-ups, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Both PPM and independent Cairo previews omit some persona labels and leading letters; alternate rendering restores some fragments but does not resolve every omission. Checked missing text remains in editable PowerPoint and converted PDF extraction. All 48 Cairo previews are reviewed with this open finding; no complete visual-rendering correction or Microsoft PowerPoint certification is claimed. Browser HTML and browser-generated printable PDF remain alternatives.
- Added Persona Guide 48, preceding-guide links, README/index/register/FAQ and wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Companion wiki entry points are published at commit `95892d2` (reviewed four-page update).

## 1 December 2026: Psychologist patient-result release and revocation

- Added nine tasks and 37 reviewed native captures for initial visit/attestation safeguards, selection change, unsent reload, explicit release, current-state reads, cancelled and confirmed revocation, and retained revoked status.
- The exact assigned reviewer has one same-brand professional grant, verified Psychologist qualification, matching specialization, valid credential scope and current care. The fictional client/adult attestation, reviewed compatibility result, operator template/approval fixtures and three served visits are setup. Original practice items and numeric fixture score 7 do not establish real clinical validity, instrument rights or actual feedback discussion/documentation.
- Two native commands return 201 with exact matching sent fields, returned receipts and retained events. Release revision 1 retains review/source/feedback evidence and score; revocation revision 2 preserves the same release history. Current-account reads and full reload agree. Initial restrictions, changed selection, unsent reload, current-state reads and cancellation add no events.
- The internal eligible-result projection changes from empty to one fixture result and back to empty. No authorized patient request, export decision, generated download, existing-file deletion, full stored command document, replay, retry, conflict, service error or other persona is claimed.
- All other checked staff/identity/template/review/source-visit/resource/policy and clinical/financial/client-assessment snapshots remain unchanged; read-access audits and normal session activity are classified separately. Raw IDs, answers, clinical notes and authentication material are not pictured.
- One exact Psychologist Confirm revocation source candidate maps to the confirmation task; eight newly identified paths remain distinct. The expanded 1,672-path plan has 900 checked decks, 3,839 reviewed captures and 772 pending Clinic candidates; consolidations preserve 429 source entries across 328 checked tasks. Other personas and patient export delivery remain separate.
- All 900 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 891 retain content. Nine complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 54 LibreOffice slide previews and the mobile gallery are reviewed individually. All 21 distinct native pixel groups are reviewed, with hashes/privacy sidecars checked for all 37 originals. The 3,839-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- LibreOffice previews omit or clip some leading letters in summary headings and two other text lines; the underlying editable PowerPoint text is intact. This rendering issue remains open for the final format review; Microsoft PowerPoint visual rendering has not been verified.
- Known shared-format limits remain: small secondary prerequisites, soft enlarged close-ups, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals and the persona guide’s fixture/evidence limits remain available. No central renderer correction is claimed.
- Added Persona Guide 47, preceding-guide links, glossary first-use support, README/index/register/FAQ and wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Companion wiki entry points are published at commit `469ade9` (reviewed four-page update).

## 1 December 2026: Counselor and Coach empty assessment workspaces

- Added two separate persona tasks and sixteen reviewed native captures for empty draft, comparable-progress and submitted-response sections, absent draft recording controls and matching full reload.
- Each exact account has one active same-brand professional grant and only its own fictional verified Counselor or Coach qualification. Accounts, grants, qualifications, brand and one independently authored original nonclinical scored v1 are operator setup. The original remains stored and unchanged but is not returned to either account. No assigned responses exist.
- Fresh exact-account payloads and native empty messages agree before and after reload. Empty text does not establish global absence, a zero score, a clinical finding or an authorization error. Additional qualifications, assignments and other account scopes can change availability.
- No assessment or clinical submission, forced request, rejection, review record or result release occurs. All checked business/clinical/staff/identity/template/resource/policy snapshots stay unchanged; normal signed-in activity is classified separately. No authentication-database immutability claim is made.
- Four exact source candidates map to these two checked tasks. The generic Record approval label does not prove control availability; its absence is documented without claiming a completed recording. The revised 1,664-path plan has 891 checked decks, 3,802 reviewed captures and 773 pending Clinic candidates; consolidations preserve 428 source entries across 327 checked tasks. Other personas and patient-result workflows remain separate.
- All 891 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 889 retain content. Two complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 12 LibreOffice slide previews and the mobile gallery are reviewed individually. All eight distinct native pixel groups are reviewed, with hashes/privacy sidecars checked for all sixteen originals and independent native evidence for each account. The 3,802-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Known shared-format limits remain: small secondary prerequisites, soft enlarged close-ups, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals remain available. No central renderer correction is claimed.
- Added Persona Guide 46, the preceding-guide link, README/index/register/FAQ and wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `cf667ed545b63e2b024abf513de3b657b25c0621`.

## 1 December 2026: Psychometrician original assessment draft reviews

- Added nine tasks and 60 reviewed native captures for exact original version/items/scoring, missing scoring, unsent reload, mismatched confirmation, whitespace references and separate clinical/scoring/two safety choices.
- The exact actor has one same-brand professional grant and a fictional verified Psychometrician qualification. Account/grant/qualification/brand/three independently authored original v1 drafts are operator setup. All content is original nonclinical practice, with no real instrument or client answers.
- Six native attempts have two rejections and four retained records. Confirmation and whitespace errors differ; corrected fields remain unsent before later recording. Exact stored actor/company/brand/version/type/reference/time and safety choices match fresh current-account reads and reload. Native private approver lines are checked without being pictured; notices are immediate feedback.
- Missing scoring disables its recording control without a submission. Clinical/scoring/not-risk-bearing records leave the original template unchanged. Safety true on a separate practice draft changes only its own risk flag. All three drafts remain inactive/unpublished/unretired, with no rights records or activation/retirement controls. A risk-bearing flag does not configure a response workflow or establish real clinical safety.
- Other templates, staff/identities, resources/policies, clinical/financial and client-assessment snapshots stay unchanged; normal session activity is classified separately. No full command ledger, separate dialog confirmation, direct submission-response inspection, clinical validity, real instrument rights, patient result release or activation is claimed.
- Added nine newly identified Psychometrician persona/workflow combinations without consolidating raw inventory candidates. The expanded 1,666-path plan has 889 checked decks, 3,786 reviewed captures and 777 pending Clinic candidates; existing consolidations preserve 424 source entries across 325 checked tasks. Other personas and patient-result workflows remain separate.
- All 889 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 880 retain content. Nine complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 54 LibreOffice slide previews and the mobile gallery are reviewed individually. All 39 distinct native pixel groups exactly match previously reviewed pixels; the separate native run establishes the checked Psychometrician account and outcomes. Hashes/privacy sidecars match all 60 originals. The 3,786-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- The clinical confirmation step pictures the native confirmation field. Known shared-format limits remain: small secondary prerequisites and full-JSON preview text, soft enlarged controls, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals and the complete original practice JSON in Persona Guide 45 remain available. No central renderer correction is claimed.
- Added Persona Guide 45, linked the Psychotherapist guide and updated README/index/FAQ/register/wiki entry points. The shared FAQ names four checked roles without duplicating its question. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `1c6b00d308dcdcdb775fe8ddb6ee558490cdb00b`.

## 1 December 2026: Psychotherapist original assessment draft reviews

- Added nine tasks and 60 reviewed native captures for exact original version/items/scoring, missing scoring, unsent reload, mismatched confirmation, whitespace references and separate clinical/scoring/two safety choices.
- The exact actor has one same-brand professional grant and a fictional verified Psychotherapist qualification. Account/grant/qualification/brand/three independently authored original v1 drafts are operator setup. All content is original nonclinical practice, with no real instrument or client answers.
- Six native attempts have two rejections and four retained records. Confirmation and whitespace errors differ; corrected fields remain unsent before later recording. Exact stored actor/company/brand/version/type/reference/time and safety choices match fresh current-account reads and reload. Native private approver lines are checked without being pictured; notices are immediate feedback.
- Missing scoring disables its recording control without a submission. Clinical/scoring/not-risk-bearing records leave the original template unchanged. Safety true on a separate practice draft changes only its own risk flag. All three drafts remain inactive/unpublished/unretired, with no rights records or activation/retirement controls. A risk-bearing flag does not configure a response workflow or establish real clinical safety.
- Other templates, staff/identities, resources/policies, clinical/financial and client-assessment snapshots stay unchanged; normal session activity is classified separately. No full command ledger, separate dialog confirmation, direct submission-response inspection, clinical validity, real instrument rights, patient result release or activation is claimed.
- Two exact Psychotherapist source candidates map to the checked draft-read and clinical-use tasks; the generic Record approval label omits its dynamic type. Separate scoring and safety tasks preserve distinct outcomes. The expanded 1,657-path plan has 880 checked decks, 3,726 reviewed captures and 777 pending Clinic candidates; consolidations preserve 424 source entries across 325 checked tasks. Other personas and result revocation are not consolidated here.
- All 880 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 871 retain content. Nine complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 54 LibreOffice slide previews and the mobile gallery are reviewed individually. All 39 distinct native pixel groups exactly match previously reviewed pixels; the separate native run establishes the checked Psychotherapist account and outcomes. Hashes/privacy sidecars match all 60 originals. The 3,726-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- The clinical confirmation step pictures the native confirmation field. Known shared-format limits remain: small secondary prerequisites and full-JSON preview text, soft enlarged controls, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals and the complete original practice JSON in Persona Guide 44 remain available. No central renderer correction is claimed.
- Added Persona Guide 44, linked the Psychologist guide and updated README/index/FAQ/register/wiki entry points. The shared FAQ links three checked roles without duplicating its question. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `6c42b813bf8a841b15a976210c80d96ee5031e43`.

## 1 December 2026: Psychologist original assessment draft reviews

- Added nine tasks and 60 reviewed native captures for exact original version/items/scoring, missing scoring, unsent reload, mismatched confirmation, whitespace references and separate clinical/scoring/two safety choices.
- The exact actor has one same-brand professional grant and a fictional verified Psychologist qualification. Account/grant/qualification/brand/three independently authored original v1 drafts are operator setup. All content is original nonclinical practice, with no real instrument or client answers.
- Six native attempts have two rejections and four retained records. Confirmation and whitespace errors differ; corrected fields remain unsent before later recording. Exact stored actor/company/brand/version/type/reference/time and safety choices match fresh current-account reads and reload. Native private approver lines are checked without being pictured; notices are immediate feedback.
- Missing scoring disables its recording control without a submission. Clinical/scoring/not-risk-bearing records leave the original template unchanged. Safety true on a separate practice draft changes only its own risk flag. All three drafts remain inactive/unpublished/unretired, with no rights records or activation/retirement controls. A risk-bearing flag does not configure a response workflow or establish real clinical safety.
- Other templates, staff/identities, resources/policies, clinical/financial and client-assessment snapshots stay unchanged; normal session activity is classified separately. No full command ledger, separate dialog confirmation, direct submission-response inspection, clinical validity, real instrument rights, patient result release or activation is claimed.
- Two exact Psychologist source candidates map to the checked draft-read and clinical-use tasks; the generic Record approval label omits its dynamic type. Separate scoring and safety tasks preserve distinct outcomes. The expanded 1,650-path plan has 871 checked decks, 3,666 reviewed captures and 779 pending Clinic candidates; consolidations preserve 422 source entries across 323 checked tasks. Other personas and result revocation are not consolidated here.
- All 871 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 862 retain content. Nine complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 54 LibreOffice slide previews and the mobile gallery are reviewed individually. All 39 distinct native pixel groups have visual review: 14 exactly match reviewed pixels and the other 25 are reviewed individually, with hashes/privacy sidecars checked for all 60 originals. The 3,666-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- The clinical confirmation step pictures the native confirmation field. Known shared-format limits remain: small secondary prerequisites and full-JSON preview text, soft enlarged controls, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals and the complete original practice JSON in Persona Guide 43 remain available. No central renderer correction is claimed.
- Added Persona Guide 43, linked the Psychiatrist guide and updated README/index/FAQ/register/wiki entry points. The shared FAQ links both checked roles without duplicating its question. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `fe68cc338d2928802dcc541bf6435b87e8cc3897`.

## 1 December 2026: Psychiatrist original assessment draft reviews

- Added nine tasks and 60 reviewed native captures for exact original version/items/scoring, missing scoring, unsent reload, mismatched confirmation, whitespace references and separate clinical/scoring/two safety choices.
- The exact actor has one same-brand professional grant and a fictional verified Psychiatrist qualification. Account/grant/qualification/brand/three independently authored original v1 drafts are operator setup. All content is original nonclinical practice, with no real instrument or client answers.
- Six native attempts have two rejections and four retained records. Confirmation and whitespace errors differ; corrected fields remain unsent before later recording. Exact stored actor/company/brand/version/type/reference/time and safety choices match fresh current-account reads and reload. Native private approver lines are checked without being pictured; notices are immediate feedback.
- Missing scoring disables its recording control without a submission. Clinical/scoring/not-risk-bearing records leave the original template unchanged. Safety true on a separate practice draft changes only its own risk flag. All three drafts remain inactive/unpublished/unretired, with no rights records or activation/retirement controls. A risk-bearing flag does not configure a response workflow or establish real clinical safety.
- Other templates, staff/identities, resources/policies, clinical/financial and client-assessment snapshots stay unchanged; normal session activity is classified separately. No full command ledger, separate dialog confirmation, direct submission-response inspection, clinical validity, real instrument rights, patient result release or activation is claimed.
- Two exact Psychiatrist source candidates map to the checked draft-read and clinical-use tasks; the generic Record approval label omits its dynamic type. Separate scoring and safety tasks preserve distinct outcomes. The expanded 1,643-path plan has 862 checked decks, 3,606 reviewed captures and 781 pending Clinic candidates; consolidations preserve 420 source entries across 321 checked tasks. Other personas and result revocation are not consolidated here.
- All 862 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 853 retain content. Nine complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 54 LibreOffice previews have visual review: 53 exactly match reviewed pixels and the corrected confirmation slide is reviewed individually. The other eight new guides retain all 32 format files byte-for-byte after the correction. All 41 distinct native pixel groups, hashes/privacy sidecars for all 60 originals and the mobile gallery are reviewed. The 3,606-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- The clinical confirmation step now pictures the captured confirmation field. Known shared-format limits remain: small secondary prerequisites and full-JSON preview text, soft enlarged controls, tight long headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Full-size originals and the complete original practice JSON in Persona Guide 42 remain available. No central renderer correction is claimed.
- Added Persona Guide 42, linked the rights guide and updated README/index/FAQ/register/wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `524e104e29e09ecfdf76a38dd2a9977088413fda`.

## 1 December 2026: Company administrator original assessment rights

- Added seven tasks and 61 reviewed native captures for exact-version source-rights fields, unsent reload, mismatched confirmation, whitespace-only references, rights recording, reviewed scoring protection and a separate post-review draft.
- The exact actor has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Account/grant/brand/original scored v1 are operator setup. All content is original nonclinical practice; no real instrument rights or clinical validity is established.
- Five native attempts have three rejections and two accepted submissions. Invalid confirmation and whitespace reference create no record. One rights entry matches exact stored actor/company/brand/version/reference, fresh current-account workspace and reload. Its private approver text is checked without being pictured; Saved. is immediate feedback, not expanded record proof.
- A valid scoring-definition change is rejected after rights recording while the same administrator scope remains valid. Reload retains original scoring definition 1. Re-entering the same brand/code creates a distinct unreviewed v2 with no scoring; every original v1 field and rights record remain unchanged. Both versions stay inactive/unpublished/unretired, with professional reviews pending and no activation/retirement controls in the checked cards.
- Other templates, staff/identities, resources/policies, clinical/financial and client-assessment snapshots stay unchanged; normal session activity is classified separately. Empty scoring placeholder text is not a saved definition. Real licensing, professional review, activation/retirement, other eligibility/error boundaries and version histories require separate examples.
- One raw rights candidate maps to the checked recording task. The expanded 1,636-path plan has 853 checked decks, 3,546 reviewed captures and 783 pending Clinic candidates; consolidations preserve 418 source entries across 319 checked tasks. Existing read/save/scoring mappings are not reused, and these examples do not establish exhaustive assessment coverage.
- All 853 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 846 retain content. Seven complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 42 LibreOffice slide previews have visual review: 35 exactly match reviewed pixels and seven corrected slots are reviewed individually. All 33 distinct native pixel groups, hashes/privacy sidecars for all 61 originals and the mobile gallery are reviewed. The 3,546-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Corrected-entry guides end in explicitly unsent fields; typing confirmation alone does not save a record. Known shared-format limits remain: small secondary prerequisites/editor text, soft enlarged controls, tight headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Narrow editor portions have explicit limits, with full original practice JSON in Persona Guide 41. No central renderer correction is claimed.
- Added Persona Guide 41, linked the draft guide and updated README/index/FAQ/register/wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `1a84bf36e7d85684488d540d6f092cd4939a876f`.

## 1 December 2026: Company administrator original assessment drafts

- Added eight tasks and 54 reviewed native captures for original inactive draft setup, unsent reload, item/scoring JSON syntax, native creation, unreviewed revision, draft scoring and the pending-review gate.
- The exact account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Account/grant/empty training brand are operator setup. The form contains one original nonclinical practice question, with no proprietary wording, real clinical measure or client answers.
- Three direct submissions create, revise the same unreviewed v1 and save matching draft scoring. Sent fields match independent stored values, fresh current-account workspace and full reload. No full command ledger or separate review confirmation is claimed. The normal retained JSON editor can reorder keys; parsed values match, with separate beginning/end pictures.
- Unsent reload and malformed item/scoring JSON create no assessment submission. All four review types stay pending, proposed risk classification remains unconfirmed and the form stays inactive/unpublished/unretired. Publish/retire controls are absent in the checked card.
- Other templates, staff/identities, resources/policies, clinical/financial snapshots, review records and client-assessment assignments/submissions stay unchanged. Rights/professional review, official packs, real clinical scoring, reviewed-version cloning, activation/retirement and other eligibility/error variants remain separate scenarios.
- Three raw candidates map to checked read/save/scoring tasks. The expanded 1,630-path plan has 846 checked decks, 3,485 reviewed captures and 784 pending Clinic candidates; consolidations preserve 417 source entries across 318 checked tasks. These examples do not establish exhaustive assessment coverage.
- All 846 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 838 retain content. Eight complete HTML/PDF flows pass browser checks without broken images, copy overflow or footer overlap. All 48 LibreOffice previews have visual review: 47 exactly match the reviewed first export and the corrected result slide is reviewed individually. All 34 distinct native pixel groups, hashes/privacy sidecars for all 54 originals and the mobile gallery are reviewed. The 3,485-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- The result wording uses plain submission language. Known shared-format limits remain: small secondary prerequisites/editor text, soft enlarged controls, tight headings, awkward summary grammar/acronym casing and a reused heading illustration on summary slides. Native narrow fields/editor portions have explicit limits, with complete retained metadata/cards and original practice JSON examples available. No central renderer correction is claimed.
- Added Persona Guide 40, linked the read-audit guide and updated README/index/FAQ/register/wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `28e26887a1132e14df82786b64509189aae9dbf5`.

## 1 December 2026: Company administrator read-access audit

- Added five Company administrator tasks and 44 reviewed native captures for covered-read metadata, the latest company page, older-page navigation and reload, return to newest entries and viewer self-auditing.
- The exact actor has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Account and grant are operator setup. Prior activity is 55 genuine signed-in directory reads, with a returned-object count of 3; no role, patient or clinical creation is illustrated.
- Visible metadata matches independent actor/company-scoped records and actual Philippine Time labels. The newest page shows 50 and the terminal older page shows 15. Reload retains the same earlier identities, cell values and count. The Company form returns to latest entries.
- The viewer records audit log view metadata after assembling its page; later reads display an earlier viewer entry. The checked run has six viewer-read events, without a universal one-event-per-visible-click claim. Returned directory objects and audit metadata counts are not clients or completed care.
- Business/clinical/staff/identity/policy/resource snapshots stay unchanged, while expected audit metadata changes. Other-company/empty/denied/malformed/error scenarios, populated clinical subjects and report date ranges remain separate examples. Standard browser Reload is used; no in-app reload or end-of-history banner is implied.
- Two raw candidates map to the checked read and native View tasks. The expanded 1,625-path plan has 838 checked decks, 3,431 reviewed captures and 787 pending Clinic candidates; consolidations preserve 414 source entries across 315 checked tasks. These examples do not establish exhaustive read or compliance coverage.
- All 838 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 833 retain content. Five complete HTML/PDF flows pass browser checks, with no broken screenshots, copy overflow or footer overlap. All 30 LibreOffice slide previews, the mobile gallery and all 29 distinct new native pixel groups have manual review; hashes/privacy sidecars match all 44 originals. The 3,431-image gallery passes target, search/filter, keyboard and mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Known shared-format limits remain: small secondary text, enlarged soft controls and single values, tight long headings, awkward summary grammar and a reused heading image on summary slides. Full-size originals remain available; no central renderer correction is claimed.
- Added Persona Guide 39, linked the branch-access guide and updated README/index/FAQ/register/wiki entry points. The whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors are updated in commit `ceceb53211063696b16383eafc097e848fa91c42`.

## 1 December 2026: Company administrator branch access

- Added nine Company administrator tasks and 51 reviewed native captures for directory reads, unsent grant/revocation reviews, accepted selection discard, a two-brand grant, selective revocation, reactivation, retained history and settled revalidation.
- The exact actor has one active company-wide administrator grant, native password/authenticator verification and no clinical qualification. Two fictional active brands, the target identity and its existing Alpha Coordinator relationship are operator setup. Other visible directory brands remain unselected.
- Three explicitly reviewed and confirmed native commands have complete stored command documents and receipts matching sent fields. The native verified-receipt notice and fresh current-account directory reads match each outcome, retained after full reload. Historical receipts alone do not establish current authority; raw identifiers and direct response bodies are not pictured or inspected.
- The initial command grants Alpha and Beta, revocation removes Alpha while retaining Beta, and a new Alpha grant reactivates the retained assignment. Four history events remain: two grants, one revocation and one reactivation. The underlying Coordinator grant stays unchanged. History markers are retained record identifiers, not an assumed sequential task counter.
- Unsent review cancellation retains selected checkboxes. Accepting the checked native reload-discard prompt clears them without recording access; the dialog itself is not pictured. Cancelled revocation, directory reload and settled revalidation create no new access commands. Session activity and read-audit entries are classified separately.
- Other staff, identities, policies/resources/configuration and clinical/financial snapshots stay unchanged. Target sign-in/configuration editing, other eligibility boundaries, archived brands, denied/changed-account requests, conflicts, unknown outcomes, command replay and older-history pagination remain separate scenarios.
- One raw directory candidate maps to the read task. The expanded 1,622-path plan has 833 checked decks, 3,387 reviewed captures and 789 pending Clinic candidates; consolidations preserve 412 source entries across 313 checked tasks. These tasks do not establish exhaustive branch-administrator coverage.
- All 833 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 824 retain content. Nine complete HTML/PDF flows pass browser checks. All 54 LibreOffice slide previews have visual review: 20 exactly match already reviewed pixels and the remaining 34 are reviewed individually. The mobile gallery and all 29 distinct new native pixel groups are reviewed; all 51 original hashes/privacy sidecars match. The 3,387-image gallery passes target, search/filter, keyboard and mobile checks.
- Control and verified-result illustrations are aligned with the final steps. Known shared-format limits remain: small secondary text, enlarged soft controls, tight long headings, awkward summary grammar and a reused heading image on summary slides. Full-size originals remain available; no central renderer correction is claimed.
- Added Persona Guide 38 and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki front doors are updated in commit `54391182e9e5a9a93d47bab0b32aed69559889f6`.

## 1 December 2026: Case manager care-gap summary

- Added ten read-only Case manager guides and 76 reviewed native captures: empty and reported cohorts, held counts, small/complementary withholding, repeated episodes for one client, closed exclusion, refresh and scoped navigation.
- The fictional actor has six verified active brand Coordinator grants, six separate case designations, native password/authenticator verification and no Company administrator grant or clinical qualification. Six brands, 28 clients, 32 episodes and 47 reasoned history entries are operator prerequisites, not native creation flows. The current resolved minimum is five distinct clients; no policy is edited.
- The fixed sixteen-cell projection matches independent current-account reads and native displayed rows. Eligible Tier 2 Upcoming and Tier 3 On hold cohorts report 5 episodes each. A small populated Upcoming tier suppresses other Upcoming-tier counts while a separate held state can remain reported. Five episodes for one known fixture client remain withheld. The all-closed fixture retains five Closed records, excluded from the active projection.
- Withheld for privacy is never treated as zero or a disclosed population. Known fixture composition is operator setup. Reported values count episodes rather than unique clients, and matching names alone do not establish identity. The sixteen cells are matrix dimensions, not a client total.
- Native entry, actual-clock refresh, brand form application, full reload and return to the same brand’s default queue are checked. The unapplied dropdown does not change the current report scope. Minute-precision pictures can look unchanged while independent observed timestamps advance.
- No business or clinical submissions occur. Underlying client/history, staff/assignment, episode/history, policy, resource and clinical/financial snapshots stay unchanged. Appointment/note/version/financial-case/payment fixtures remain empty. Reads create access audits; normal signed-in activity is classified separately. Single-brand layout, access rejection, loading/errors, populated Due now/Overdue, clinical care, notifications, policy editing and Shared care plan are separate scenarios.
- Added ten newly identified paths without consolidating unrelated raw MFA candidates. The expanded 1,614-path plan has 824 checked decks, 3,336 reviewed captures and 790 pending Clinic candidates. Existing consolidations remain 411 source entries across 312 checked tasks. These examples do not establish exhaustive Case manager coverage.
- All 824 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 814 retain content. Ten complete HTML/PDF flows have browser checks; all 60 LibreOffice slide previews and the mobile gallery have manual review. All 41 distinct new native pixel groups are reviewed, with hashes/privacy sidecars matched for all 76 originals. The 3,336-image gallery passes target, search/filter, keyboard and mobile checks.
- Known shared-format limits remain: smaller secondary text, enlarged soft controls, tight long headings, awkward summary grammar and a reused heading image on summary slides. Full-size native originals remain available. No central renderer correction is claimed.
- Added Persona Guide 37, linked the operational episode guide and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki front doors are updated in commit `90798a7746646439a849f3c87e20cc6475bfeb3d`.

## 1 December 2026: Case manager operational episodes

- Added twelve Case manager guides and 94 reviewed native captures: scoped empty reads, unmatched search, unsent draft cancellation, whitespace-only reason validation, four tier openings, hold/reopen/close updates and queue filtering/refresh.
- The fictional actor has one verified active brand Coordinator grant, a separate active case-management assignment, native password/authenticator verification and no clinical qualification or Company administrator grant. Brand, staff access, designation and four client identities are operator prerequisites, not native creation flows.
- Seven direct episode submissions have matched sent fields, reasoned recorded revisions and canonical command digests, source-client verified-receipt notices, independent current-account reads and full reloads. The events retain a digest, not a complete command-document ledger. Response bodies are not inspected directly and no separate review confirmation is offered.
- Tier 1–4 windows are 3 days, 7–14 days, 30 days and 60–90 days from actual recorded time. Demo episode One moves through hold revision 2, reopen revision 3 and close revision 4; all seven event revisions remain. Reopening starts a new window, not the original deadline or an unknown-command replay. On hold/Closed have no review scheduled.
- Seven client-search requests are reads, separate from episode records. Unmatched search and draft cancellation create no episode. Five spaces trigger the app’s inline trimmed-reason error before a record request. Filters show one held episode at that stage, then one Closed and three Upcoming; the empty Overdue view and actual-clock refresh preserve the queue without another save.
- Client identities/history, staff grants/assignments, resources/policies and clinical/financial snapshots remain unchanged. Appointment/note/version/financial-case/payment fixtures stay empty. Clinical recommendations, performed follow-up, notifications, populated Due now/Overdue, multiple-brand switching, conflicts, rejected/unknown/replayed commands, Care-gap summary and Shared care plan are not demonstrated.
- Added twelve newly identified operational paths without consolidating unrelated raw MFA candidates. The expanded 1,604-path plan has 814 checked decks, 3,260 reviewed captures and 790 pending Clinic candidates. Existing consolidations remain 411 source entries across 312 checked tasks. These examples do not establish exhaustive Case manager coverage.
- All 814 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 802 retain content. Twelve complete HTML/PDF flows have browser checks; all 72 LibreOffice slide previews and the mobile gallery have manual review. All 65 distinct new native pixel groups are reviewed, with hashes/privacy sidecars matched for all 94 originals. The 3,260-image gallery passes target, search/filter/original-link/mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Full native form/card images have smaller secondary text; enlarged controls can appear soft. Full-size originals remain available. Small entry prerequisites, occasional tight headings, shared summary wording, cosmetic UI-label formatting and entry-state summary-image reuse remain recorded for the final review. No central renderer fix is claimed. The persona guide labels minute-precision pictures versus independently verified underlying reopening timestamps.
- Added Persona Guide 36, linked the Company administrator assignment prerequisite and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki navigation, library entry and FAQ were pushed in wiki commit `c2f493e4abd19e60aea1d33d07f4b4f0266f4eda`.

## 1 December 2026: Company administrator case-management assignments

- Added seven exact-role Company administrator guides and 46 reviewed native captures: unassigned and empty rosters, unsent brand switching, whitespace-only reason validation and direct grant/revoke/restore changes.
- The fictional administrator has one company-wide grant, native password/authenticator verification and no clinical qualification. Two fictional brands and a verified active brand Coordinator staff grant are operator prerequisites. Their creation/invitation is not demonstrated natively.
- Three direct submissions have matched sent fields, reasoned recorded revisions and canonical command digests, source-client verified-receipt notices, independent current-account reads and full reloads with explicit brand/member reselection. Events retain a digest, not a complete command-document ledger. Response bodies are not inspected directly and no separate review confirmation is offered.
- The colleague moves from Unassigned to Assigned, Revoked and Assigned again, retaining all three reasoned revisions. The native interface shows current status rather than expanded revision history. Restoration is a new intentional grant, not unknown-command replay.
- Empty-roster reads retain a disabled staff selector. Brand switching clears the unsent reason and target without a save or confirmation. Five spaces trigger the native inline trimmed-reason error before assignment submission. Reads record access audits; normal signed-in session activity continues separately.
- Underlying staff grants, other brands/assignments, identities, domain eligibility, resources and operational/clinical/financial snapshots remain unchanged. Appointment/note/version/financial-case/payment/operational-episode/event fixtures remain empty. Target sign-in, operational episode actions and clinical-note access are not demonstrated. Inactive staff, other validation boundaries, access rejection, conflicts and unknown/replayed commands remain separate.
- Mapped two source candidates and added five variants. Consolidations preserve 411 source entries across 312 checked tasks. The expanded 1,592-path plan has 802 checked decks, 3,166 reviewed captures and 790 pending Clinic candidates. Completing raw source candidates does not imply exhaustive outcome coverage.
- All 802 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 795 retain content. Seven HTML/PDF flows have browser checks, all 42 LibreOffice slide previews have manual review, and the 3,166-image gallery passes search/filter/original-link/mobile checks. Every distinct new original and the mobile gallery are manually reviewed. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Small secondary prerequisites, occasional tight numbered-heading spacing, soft enlarged controls, summary-template wording and entry-state summary-image reuse remain recorded for the final review. No central renderer fix is claimed.
- Added Persona Guide 35, linked its predecessor and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki navigation, library entry and FAQ were pushed in wiki commit `286180760d2d05b5f19b5f0e463b137dba05eba1`.

## 1 December 2026: Company administrator staff-domain eligibility

- Added seven exact-role Company administrator guides and 57 reviewed native captures: scoped read/reload, unsent reload confirmation choices, invalid-domain validation, Coordinator eligibility creation/unused disabling, a separate Professional rule and read-only comparisons.
- The fictional actor has one company-wide grant, native password/authenticator verification and no clinical qualification. Other company rules remain present. The example.test domain starts unconfigured and all its assignment counts stay zero.
- Three direct submissions have matched complete stored commands, receipts and reasoned histories, source-client verified notices, independent current-account reads and full reloads. No separate review confirmation is present and submission response bodies are not inspected directly. Raw actor identifiers and command documents are not pictured.
- Coordinator is eligible at version 1, then not eligible at version 2 with both history entries retained. Professional is independently eligible at version 1 while Coordinator stays unchanged. Read-only Edit this rule comparisons create no additional save.
- Declining the unsent reload confirmation retains the draft; accepting clears only the reason while retaining domain/allowance. A separate full-page reload restores the blank editor. Native confirmation choices are checked but the browser dialog itself is not pictured. One invalid-domain example creates no policy submission. Reads record access audits; normal signed-in session activity continues separately.
- Other domains/history, identities, grants, privileged eligibility, resources and operational/clinical/financial snapshots remain unchanged. Appointment/note/version/case/payment fixtures remain empty. Eligibility does not configure authentication or create users, roles, qualifications or clinical access. Active-assignment disabling, reserved domains, other validation boundaries, rejected/conflicting and unknown/replayed commands remain separate.
- Mapped two source candidates and added five variants. Consolidations preserve 409 source entries across 310 checked tasks. The expanded 1,587-path plan has 795 checked decks, 3,120 reviewed captures and 792 pending Clinic candidates. Completing raw source candidates does not imply exhaustive outcome coverage.
- All 795 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 788 retain content. Seven HTML/PDF flows have browser checks, all 42 LibreOffice slide previews have manual review, and the 3,120-image gallery passes search/filter/original-link/mobile checks. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Small secondary entry prerequisites, occasional tight numbered-heading spacing, shared cosmetic UI-label matching, summary-template wording and entry-state summary-image reuse remain recorded for the final review. No central renderer fix is claimed.
- Added Persona Guide 34, linked its predecessor and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki navigation, library entry and FAQ were pushed in wiki commit `ccab00b20bf65909549f06100943054134c09526`.

## 1 December 2026: Company administrator cancellation financial cases

- Added twelve exact-role Company administrator guides and 102 reviewed native captures. Distinct tasks cover pending reads, an unsent decision draft, no-refund/refund decisions, positive and explicit-zero external-total funding reviews, external evidence, failed follow-up, resume, reconciliation, zero-action closure and read-only filters/refresh.
- The fictional actor has one company-wide grant, native password/authenticator verification and no clinical qualification. Three cancelled full-payment appointments and pending cases are preconfigured operator fixtures; their creation/cancellation is not demonstrated natively. Policy Brand/Service scope controls do not filter company-wide financial queues.
- Ten native submissions comprise three plain case decisions with matched stored rows/history, two funding commands and five execution commands. The seven versioned commands have matched normalized payloads/receipts, source-client verified notices, independent fresh reads and full reloads. Response bodies are not inspected directly; raw actor identifiers and command documents are omitted from pictures.
- One case closes with No refund. A second retains a 50% decision, PHP 80 external total, PHP 50 cap and one PHP 50 external-action record through failed follow-up, resume and reconciliation. Its four execution-history events retain the original external reference and separate reconciliation reference. Resume is a new business command, not unknown-command replay.
- A separate case retains an approved 50% decision, explicit verified-zero total and zero-amount no-external-action-due closure linked to its funding review. Missing records alone do not prove zero funding. Completed approved cases remain in All approved actions; the heading counts all approved cases rather than filtered rows.
- Appointments/cancellation details, clinical/operational/policy snapshots, grants and manual payments remain unchanged during native financial actions. The fixture has three appointments, zero notes/versions and zero manual payments. All evidence/attestations are fictional manual records, not actual bank/provider settlement or money transfers. Recorded-receipts funding, other billing modes, stale/discrepant/conflicting evidence and unknown/replayed commands remain separate.
- All 82 distinct native pixel groups were manually reviewed and every original hash/privacy sidecar checked. Full dated forms and expanded safe history are retained alongside readable field crops. No native-photo editing or application styling changes were used.
- Mapped two source candidates and added ten variants. Consolidations preserve 407 source entries across 308 checked tasks. The expanded 1,582-path plan has 788 checked decks, 3,063 reviewed captures and 794 pending Clinic candidates. Completing raw source candidates does not imply exhaustive outcome coverage.
- All 788 decks pass Markdown, HTML presence, six-page PDF text and editable-PowerPoint relationship checks. The previous 776 retain content. Twelve HTML/PDF flows have browser checks, all 72 final LibreOffice slide previews are accepted (62 unchanged reviewed hashes plus ten revised manual views), and the 3,063-image gallery passes search/filter/original-link/mobile checks. Narrow fields were widened and read-step wording aligned before publication. Machine checks run on the QA platform; Microsoft PowerPoint itself is not exercised.
- Small entry prerequisites, a dense separate-case approval prerequisite, soft enlarged controls, shared summary wording and entry-state summary-image reuse remain recorded for the final review. The shared renderer is not claimed to be fixed.
- Added Persona Guide 33, linked its recommendation-policy predecessor and updated README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Wiki navigation, library entry and FAQ were pushed in wiki commit `b5d7b230228bb6c09cec1ff61899e5bdae17ded9`.

## 1 December 2026: Company administrator cancellation recommendation policies

- Added seven exact-role Company administrator guides and forty-nine reviewed native captures: empty reads, unsent rule removal, brand recommendation creation/edit, service inheritance, separate service override and clearing its rules while retaining the saved policy/history.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. Explicit brand/service controls identify the targets. The active client-payment service is preconfigured synthetic setup.
- Four direct submissions have native saved notices after current-workspace refresh, matched policy rows and reasoned version histories, fresh reads and full reloads. This endpoint returns policy identifiers/versions, not funding-command ledger receipts. Submission response bodies are not inspected directly and no separate review confirmation is present.
- Brand and Service scope select the policy editor; the separate empty financial queues are company-wide. Populated case filtering is not demonstrated.
- Inheritance creates no local service policy. The separate override starts at Version 1; clearing rules retains it as Version 2 with both history entries. Both service saves leave the brand policy/history unchanged. Unsent removal creates no policy submission. Reads record access audits.
- Other policies, services/resources, grants, schedules, booking policies, clinical/financial snapshots and landing publications stay unchanged. Note/version/appointment/case/payment/funding/execution tables remain empty. Actual rule matching, individual case decisions, entitlement, funding verification and external financial actions are not demonstrated.
- Mapped one source candidate and added six variants. Consolidations preserve 405 source entries across 306 checked tasks. The library has 776 checked decks and 2,961 reviewed captures; the expanded 1,572-path plan retains 796 pending Clinic candidates. The tracking and funding source candidates remain pending for actual case workflows.
- Added Persona Guide 32 and linked booking policies, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.

- All 776 deck formats pass; the previous 769 retain content. Seven complete browser walkthroughs, all 42 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,961-image gallery are checked. Every distinct new original, every final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. Long reason values that clipped were replaced with complete native retakes using short fictional reasons. Policy-editor scope and separate company-wide financial queues were clarified before publication; populated case filtering is not demonstrated. Some prerequisite text remains small, enlarged controls soft and occasional text spacing tight. Full originals remain available. Shared summary wording/casing, repetitive prerequisites, entry-heading illustrations and older partial UI-label formatting remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`0021c63`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/0021c63).

## 1 December 2026: Company administrator booking-policy review

- Added six exact-role Company administrator guides and thirty-five reviewed native captures: default read/reload, zero-day horizon rejection, inconsistent lead/horizon rejection, retained drafts after Keep editing, reviewed window save and separate policy-currency save.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. Its directory includes multiple brands; the native review names the intended company and brand.
- Two reviewed updates have native receipt-matched Saved state, matched full stored commands/receipts, newer numeric revisions, fresh reads, full reloads and one then two history entries. Submission response bodies are not inspected directly. Staff confirmation is fixed and no editable reason field exists.
- Invalid drafts and pre-submission review create no policy command. Keep editing retains the unsent windows. Validation-guide history illustrations explicitly identify the unchanged saved baseline; separate correction results are not pictured. Reads record access audits.
- Other policies, parents/resources, grants, schedules, clinical snapshots and landing publications stay unchanged. Note/version/appointment tables remain empty. Actual booking, cancellation, service-level notice overrides, populated historical preservation, exchange rates, service-price conversion, payments and refunds are not demonstrated.
- Mapped one source candidate and added five variants. Consolidations preserve 404 source entries across 305 checked tasks. The library has 769 checked decks and 2,912 reviewed captures; the expanded 1,566-path plan retains 797 pending Clinic candidates. Other boundaries, dirty-page exits, rejection, conflicts, unknown outcomes, replay and comparison recovery remain separate.
- Added Persona Guide 31, the currency-code glossary entry and equipment/README/index/FAQ/register/wiki links. Final whole-repository Elephant-Goldfish review remains after coverage completion.

- All 769 deck formats pass; the previous 763 retain content. Six complete browser walkthroughs, all 36 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,912-image gallery are checked. Every distinct new original, every final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. An enlarged brand heading was reduced and a draft-entry illustration replaced with an existing same-brand unsent field capture before publication. Some prerequisite text remains small, enlarged controls soft and occasional text spacing tight. Full originals remain available. Shared summary wording/casing, repetitive prerequisites, entry-heading illustrations and older partial UI-label formatting remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`1234e9c`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/1234e9c).

## 1 December 2026: Company administrator equipment definitions

- Added six exact-role Company administrator guides and forty-two reviewed native captures: empty catalog, unsent name/tag discard, tagged creation, rename, separate optional-tag removal and unused-item deactivation.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. The intended brand and physical site are explicitly selected and pictured. Parent-location creation is preconfigured fixture setup.
- One create and three updates have native receipt-matched notices, matched full stored commands/receipts, fresh directory revisions, full reloads and retained reopened fields. The editor saves directly without a separate review confirmation or reason field. Submission response bodies are not inspected directly by the capture.
- Renaming retains the fictional tag. Separate tag removal saves an empty current optional value, hides its current label and keeps the item active with history retained. Deactivation then retains the same definition and four history entries. Unsent Cancel/reopen creates no command. Reads record access audits.
- Parent locations/history, rooms/history, other equipment/history, grants, schedules, clinical snapshots, reservations/history and landing publications stay unchanged. Note/version/appointment and reservation/history tables remain empty, so actual inventory, booking choices, reservations, buffers, overlap, populated historical preservation and active-appointment rejection are not exercised.
- Mapped one source candidate and added five variants. Consolidations preserve 403 source entries across 304 checked tasks. The library has 763 checked decks and 2,877 reviewed captures; the expanded 1,561-path plan retains 798 pending Clinic candidates. Other sites, untagged creation, reactivation, rejected/conflicting saves and uncertain-result recovery remain separate.
- Added Persona Guide 30 and linked rooms, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.

- All 763 deck formats pass; the previous 757 retain content. Six complete browser walkthroughs, all 36 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,877-image gallery are checked. Every distinct new original and every final slide preview are manually reviewed, along with the mobile gallery. Full selected-location controls, input fields and saved summaries show complete values; a few supporting inline name crops are tight. Some prerequisite text remains small and enlarged controls soft; full originals remain available. Shared summary wording/casing, repetitive prerequisites, entry-heading illustrations and older partial UI-label formatting remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`c923521`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/c923521).

## 1 December 2026: Company administrator room definitions

- Added five exact-role Company administrator guides and thirty-one reviewed native captures: empty room catalog, unsent Cancel/reopen, direct room creation, rename and deactivation retaining saved details/history.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. The intended brand and physical site are explicitly selected and pictured. Parent-location creation is preconfigured fixture setup, not demonstrated in these room guides.
- One create and two updates have native receipt-matched notices, matched full stored commands/receipts, fresh directory revisions, full reloads and retained reopened fields. The company editor saves directly without a separate review confirmation or reason field. Submission response bodies are not inspected directly by the capture.
- Unsent Cancel/reopen restores a blank name and selected active checkbox without a command. Parent locations/history, other rooms/history, equipment/history, grants, schedules, clinical snapshots and landing publications stay unchanged. Reads record access audits. Note/version/appointment tables remain empty, so actual booking choices, room assignment, buffers, overlap, populated historical preservation and active-appointment rejection are not exercised.
- Mapped one source candidate and added four variants. Consolidations preserve 402 source entries across 303 checked tasks. The library has 757 checked decks and 2,835 reviewed captures; the expanded 1,556-path plan retains 799 pending Clinic candidates. Other locations, reactivation, rejected/conflicting saves and uncertain-result recovery remain separate.
- Added Persona Guide 29 and linked locations, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 757 deck formats pass; the previous 752 retain content. Five complete browser walkthroughs, all 30 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,835-image gallery are checked. Every distinct new original, each final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. A missing repeated-image preview was corrected with an explicitly labeled rule-note illustration; the retained empty catalog remains in the walkthrough/gallery. Two crowded sentences and partial UI-label formatting in the persona manual were corrected before publication. The shared label formatter still partially bolds a longer word in generated draft-guide prose; that cosmetic issue remains recorded for final review. Some prerequisite text remains small and enlarged controls soft; full originals remain available. Shared summary wording/casing, repetitive prerequisites and entry-heading illustrations remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`47cfeeb`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/47cfeeb).

## 1 December 2026: Company administrator location definitions

- Added five exact-role Company administrator guides and thirty-two reviewed native captures: default Online read/reload, unsent Cancel/reopen, direct physical-location creation, name/timezone edit and deactivation retaining row/history.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. Its directory includes multiple brands; selecting one fictional brand targets a location definition without narrowing that grant.
- One create and two updates have native receipt-matched notices, matched full stored commands/receipts, fresh directory revision matches, full reloads and retained reopened fields. The company editor saves directly with a fixed source reason; it has no separate review confirmation or editable reason field. Submission response bodies are not inspected directly by the capture.
- Cancel before submission discards the unsent new draft. The target Online definition, other locations/history, grants, schedules, clinical snapshots and landing publications stay unchanged. Reads record access audits. Note/version/appointment tables are empty, so populated historical preservation, actual booking choices and appointment-time rendering are not exercised.
- Mapped two source candidates and added three variants. Consolidations preserve 401 source entries across 302 checked tasks. The library has 752 checked decks and 2,804 reviewed captures; the expanded 1,552-path plan retains 800 pending Clinic candidates. Virtual-location edits, reactivation, other brands, rejected/conflicting saves and uncertain-result recovery remain separate.
- Added Persona Guide 28 and linked private headers, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 752 deck formats pass; the previous 747 retain content. Five complete browser walkthroughs, all 30 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,804-image gallery are checked. Every distinct new original, each final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. Over-enlarged history and Cancel close-ups were reduced before publication. Some prerequisite text remains small and enlarged native controls/messages soft; full originals remain available. Shared summary wording/casing, entry-heading illustrations and broader selection context remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`3b77f40`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/3b77f40).

## 1 December 2026: Private issuer defaults and brand fallback

- Added seven exact-role Company administrator guides and forty-six reviewed native captures: empty defaults, unsent discard, company save, brand inheritance read, brand override and separate brand/company clear actions.
- The fictional account has one company-wide grant, native password/authenticator verification and no clinical qualification. Four direct submissions have native revision-verified notices, matched stored header profiles/reasons/request digests, fresh reads and retained reopened fields. Header revisions are not full command/receipt documents; submission response bodies are not inspected directly by the capture.
- Reading inherited company fields creates no local brand revision. Clearing the brand override returns to the saved company default; clearing that company default then leaves this already-cleared brand without effective fields and without a new brand revision. Other starting states remain separate. Unsent close/reopen creates no header save, while reads record access audits.
- Other header scopes, public profiles, themes, grants, clinical/financial snapshots and landing publications stay unchanged. Note/version/appointment and issued-invoice/statement-reference/payer-term-event tables remain empty, so populated historical documents are not exercised. Optional banking, tax, payable-to and signatory fields stay blank; no legal verification, payer approval, invoice issuance or payment occurs.
- Mapped one generic Save private header candidate to the actual company save and added six variants. Consolidations preserve 399 source entries across 300 checked tasks. The library has 747 checked decks and 2,772 reviewed captures; the expanded 1,549-path plan retains 802 pending Clinic candidates. Richer headers, other override/default states, invalid/rejected/conflicting saves and uncertain-result retry/recovery remain separate.
- Added Persona Guide 27 and linked color themes, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 747 deck formats pass; the previous 740 retain content. Seven complete browser walkthroughs, all 42 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,772-image gallery are checked. Every distinct new original capture, every final slide preview and the mobile gallery are manually reviewed. Some prerequisite text remains small; enlarged native controls can be soft and compact inline labels have little separation. Full originals remain available. Shared summary wording/casing and entry-heading illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`40a7b53`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/40a7b53).

## 1 December 2026: Separate company and brand color themes

- Added six exact-role Company administrator guides and forty reviewed native captures: default brand-color read, unsent low-contrast correction/discard, brand save/reset and separate company save/reset.
- The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. A low-contrast primary choice disables Save and shows an accessible alternative sample; using the native suggestion corrects local fields only. Close/reopen discards the unsent correction without a theme submission or history entry.
- Four direct submissions have native revision-verified notices, matched stored history scopes/palette fields/reasons/request digests, fresh reads and retained reopened values. Theme history is not a full command/receipt ledger, and submission response bodies are not inspected directly by the capture. Resets save empty palette configurations and reopening shows built-in defaults.
- Brand changes preserve company theme state, and company changes preserve brand theme state. Other themes, public identity profiles, grants, existing clinical snapshots and landing publications stay unchanged. Note/version/appointment tables remain empty, so populated clinical records are not exercised. Reads create scoped access audits.
- Mapped one generic Save theme candidate to the actual brand save and added five variants. Consolidations preserve 398 source entries across 299 checked tasks. The library has 740 checked decks and 2,726 reviewed captures; the expanded 1,543-path plan retains 803 pending Clinic candidates. Editor swatches do not establish visitor styles, publication, inheritance, whole-page accessibility, server rejection, conflicts or uncertain-command recovery.
- Added Persona Guide 26 and linked brand profiles, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 740 deck formats pass; the previous 734 retain content. Six complete browser walkthroughs, all 36 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,726-image gallery are checked. Every distinct new original capture, each final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. Company color-field and editor-control views were enlarged before publication. Some prerequisite text remains small and enlarged controls/notices slightly soft; full originals remain available. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`e9d9841`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/e9d9841).

## 1 December 2026: Company administrator brand public profiles

- Added five exact-role Company administrator guides and thirty reviewed native captures: initial saved profile read, unsent Close editor/reopen, direct brand identity save, administrator-only preview and optional-contact removal.
- The fictional account has one company-wide administrator grant, native password/authenticator verification and no other role or clinical qualification. Inspecting one new fictional branch does not reduce the grant’s company-wide authority.
- Two direct saves create matched stored commands/receipts and newer revisions. The native client verifies receipts, while fresh reads, page reload and history retain the intended fields and reasons. Submission response bodies are not inspected directly by the capture. Closing an unsent editor and reopening restores the saved name without a save command.
- The preview explicitly does not publish a visitor page or change access. It shows configured address and phone but omits public contact email even when configured. After removal, saved reads retain all three optional fields as null and the preview shows the native hidden-contact explanation.
- Company and other-brand profiles, grants, booking policy, existing clinical snapshots and landing-page publications stay unchanged. Note/version/appointment tables remain empty, so populated historical clinical records are not exercised. All contacts are fictional; no real contact or notification is created.
- Mapped three source candidates, correcting the generic preview label, and added two variants. Consolidations preserve 397 source entries across 298 checked tasks. The library has 734 checked decks and 2,686 reviewed captures; the expanded 1,538-path plan retains 804 pending Clinic candidates. Company-profile saves, logos, themes, document headers, design previews, visitor delivery, custom hostnames, invalid/conflicting saves and uncertain-result recovery remain separate.
- Added Persona Guide 25 and linked the administrator persona, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 734 deck formats pass; the previous 729 retain content. Five complete browser walkthroughs, all 30 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,686-image gallery are checked. Every distinct new original capture, each final slide preview and the mobile gallery are manually reviewed or SHA-identical to an accepted view. An undersized form overview and over-enlarged controls were adjusted before publication. Some secondary form text remains small and enlarged controls slightly soft; full originals remain available. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`25e994a`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/25e994a).

## 1 December 2026: Branch coordinator grants and retained history

- Added five Branch administrator guides and thirty-two reviewed native captures: scoped read, unsent review cancellation with retained selection and separate reload/discard, confirmed coordinator grant, scoped revoke and same-assignment reactivation.
- The exact administrator has one fictional branch grant, native password/authenticator verification and no company-wide, professional or clinical role. The target’s existing staff relationship and separate other-brand coordinator grant are fixture setup. The target remains not MFA-enrolled; the native warning is checked, while target login and actual coordinator use are not demonstrated.
- Three confirmed commands have matching stored commands/receipts, native client-verified current-access notices and newer revisions. Reload retains the assignments and granted/revoked/reactivated history. The revoke retains the inactive row, and reactivation reuses it. Submission response bodies are not directly inspected by the capture.
- Unsent cancellation keeps the brand selected until the separate reload/discard clears it; no access command occurs. Directory reads record scoped access audits. Other roles/brands, the administrator’s grant and existing clinical snapshots stay unchanged. Note/version/appointment tables remain empty, so populated clinical records are not exercised.
- Mapped two initial source candidates and added three variants. Consolidations preserve 394 source entries across 295 checked tasks. The library has 729 checked decks and 2,656 reviewed captures; the expanded 1,536-path plan retains 807 pending Clinic candidates. Completing the initial Branch administrator candidates does not establish exhaustive variants: invitations, other roles, target enrollment/use, multiple/archived brands, invalid/rejected/conflicting/uncertain outcomes and retry/recovery remain separate.
- Added Persona Guide 24 and linked professional-configuration, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 729 deck formats pass; the previous 724 retain content. Five complete browser walkthroughs, all 30 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,656-image gallery pass their checks. Every distinct new original capture, each new slide preview and the mobile gallery are manually reviewed. Some review-card secondary text is small; full originals remain available. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`1bff931`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/1bff931).

## 1 December 2026: Branch professional rates and weekly hours

- Added seven Branch administrator guides and fifty-five reviewed native captures: unconfigured assigned-professional read, unsent review/back/discard, initial explicit rates and regular online hours, explicit zero payout, by-appointment hours and separate keep/replace copying.
- The exact account has one fictional branch grant, native password/authenticator verification and no professional qualification or company-wide role. The assigned fictional counselor’s profile, qualification, global schedule and calendar identity are fixture setup, not native branch assignment or credential verification.
- Five reviewed confirmations create matched stored commands/receipts and newer opaque revisions. Native client-verified notices, fresh reads, page reload and reopened zero payout retain the intended fields. Submission response bodies are not directly inspected by the capture. Review, discard and draft copying create no save request.
- Keep preserves an occupied Tuesday and adds Wednesday; Replace changes only the matching Tuesday regular interval. The separate Monday by-appointment hours, rates, global/other-scope snapshots and grants stay unchanged. No actual booking, client charge or payout is created; note/version/appointment tables stay empty, so populated clinical records are not exercised.
- Mapped two generic source candidates and added five variants. Consolidations preserve 392 source entries across 293 checked tasks. The library has 724 checked decks and 2,624 reviewed captures; the expanded 1,533-path plan retains 809 pending Clinic candidates. Source candidates do not establish exhaustive variants: specialty/in-clinic hours, missing prerequisites, multiple intervals, removal, invalid or conflicting saves and uncertain-result retry remain separate.
- Added Persona Guide 23 and linked formulary, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 724 deck formats pass; the previous 717 retain content. Seven complete browser walkthroughs, all 42 actual PowerPoint-rendered slide previews and the 2,624-image gallery pass their checks. Every distinct new original and each new slide preview is manually reviewed or SHA-identical to an accepted view. Missing repeated-image previews were corrected before publication. Some overview/review secondary text is small; full originals, close-ups and saved summaries remain available. Shared wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`371c566`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/371c566).

## 1 December 2026: Branch formulary preparation and publication boundary

- Added seven Branch administrator guides and fifty-six reviewed native captures: empty preparation read/filter, unsent reload, single preparation/revision, local worksheet preview/invalidation, a two-row preparation batch and a read-only clinical-publication boundary.
- The exact account has one fictional branch grant, real native password/authenticator verification and no professional qualification or company-wide role. Two single submissions retain preparation revisions 1 and 2 for the same key. One worksheet submission records a batch receipt and two new preparation rows at revision 1. Native successful responses/notices, submitted fields, stored preparations/batch receipt and freshly read catalog match; submission response bodies are not directly inspected by the capture.
- Reload plus saved-entry reselection retains the fields and Awaiting review state. The worksheet header download is checked; local preview creates no submission, and editing cells clears it. Confirmed preparation clears the worksheet. No clinical publication version or receipt is created; the branch page offers Save for review and has no publication control or available clinical-review scope.
- All product names, strengths, forms, references and classifications are fictional. No regulatory evidence verification, clinical review, prescribing, starter worksheet, invalid/conflicting submissions or uncertain-result recovery is inferred. Other scope/catalog snapshots and grant remain unchanged; note/version/appointment tables remain empty, so populated clinical records are not exercised.
- Corrected generic source labels to actual preparation read, local worksheet preview and a read-only preparation-versus-publication boundary. This does not count a successful Branch administrator publication. Consolidations preserve 390 source entries across 291 checked tasks. The library has 717 checked decks and 2,569 reviewed captures; the expanded 1,528-path plan retains 811 pending Clinic candidates. Zero raw branch-formulary candidates does not establish exhaustive variants or complete the separate psychiatrist publication workflow.
- Added Persona Guide 22, first-use glossary terms and linked consult-reason, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 717 deck formats pass; the previous 710 retain content. Seven complete browser walkthroughs, all 42 actual PowerPoint-rendered slide previews and the 2,569-image gallery pass their checks. Every distinct new original capture and each new slide preview is manually reviewed. Worksheet/form overview secondary text is small; originals and close-ups remain available. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`fc59ddd`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/fc59ddd).

## 1 December 2026: Branch consult-reason catalog definitions

- Added five Branch administrator consult-reason guides and thirty-two reviewed native captures: inherited read/reload, unsent Cancel, direct create/edit/retire saves and retained availability.
- The exact account has one fictional branch grant, real native password/authenticator verification, no company-wide role and no clinical qualification. Twenty inherited default reasons remain unchanged. Three direct saves have matched native receipts, recorded commands and newer revisions; the normal unsent Cancel creates no save or recorded command.
- Creation retains a fictional branch reason/category/order 1200 and Available state after reload. Editing the same key retains revised label/category/order 1250. Retirement keeps it listed as Retired and its reopened availability box unchecked. This catalog has no separate review-and-confirm step.
- Other scopes/defaults and grant stay unchanged; the fixture’s note/version/appointment tables remain empty and no clinical record is written. Actual clinician selection, inherited overrides, reactivation, invalid fields, conflicting/uncertain saves and retry/recovery remain separate.
- Mapped two generic catalog read/save candidates and added unsent/edit/retire variants. Consolidations preserve 387 source entries across 288 checked tasks. The library has 710 checked decks and 2,513 reviewed captures; the expanded 1,524-path plan retains 814 pending Clinic candidates. Zero raw consult-reason, consent/intake, Accounting or CRM candidates does not establish exhaustive variants.
- Added Persona Guide 21 and linked Intake, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 710 deck formats pass and the previous 705 retain content. Five complete browser walkthroughs, all 30 slide previews rendered from editable PowerPoint files with LibreOffice and the 2,513-image gallery are checked. Every distinct new original capture is visually reviewed. The read-only result uses a labeled scope illustration; its third walkthrough step shows the actual retained row. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`a098f1b`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/a098f1b).

## 1 December 2026: Intake definitions and optional-question publication

- Added four Branch administrator Intake guides and thirty-seven reviewed native captures: explicit document selection/read, unsent review/back-to-draft/discard, confirmed unpublished draft save and explicit publication with one optional preferred-name question.
- The exact account has one fictional branch grant, real native password/authenticator verification, no company-wide role and no clinical qualification. Two native submissions produce matched receipts and real recorded commands with reasons and newer revisions. The unsent draft creates no submission or recorded command.
- Draft save retains unpublished version 1 and its single selected question. Separate PUBLISH/review/confirmation publishes the same saved version, records publication time/reason and leaves no draft. After page reload and Intake reselection, native previews retain the exact content and keep the optional answer empty and disabled. No client answer is filled or submitted.
- A separate existing fictional Consent definition is setup data; its setup is not native consent-publication evidence. It stays unchanged, alongside other branches’ templates/history, existing client answers/decisions, appointments and grant. No clinical submission or pathway variant occurs. Client delivery/acceptance, other field combinations, superseding and invalid/rejected/conflicting/uncertain publication remain separate. The observed discard dialog is not pictured.
- Mapped the remaining generic Review draft save candidate to the actual Intake save and added read/unsent/publication variants. Consolidations preserve 385 source entries across 286 checked tasks. The library has 705 checked decks and 2,481 reviewed captures; the expanded 1,521-path plan retains 816 pending Clinic candidates. Zero raw consent/intake, Accounting or CRM candidates does not establish exhaustive variant coverage.
- Added Persona Guide 20 and linked Consent, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- All 705 deck formats pass; the previous 701 retain content. Four complete browser walkthroughs, all 24 actual PowerPoint-rendered slide previews and the 2,481-image gallery pass their checks. Every distinct new original capture and each new slide preview is manually reviewed. The saved-draft overview has small secondary text; full captures and detail views remain available. Shared summary wording/casing and entry-state illustration reuse remain recorded for final review. Microsoft PowerPoint itself is not tested.

- Updated wiki front doors at commit [`bbc7b9a`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/bbc7b9a).

## 1 December 2026: Separate consent drafts and explicit publication

- Added four Branch administrator consent guides and thirty-three reviewed native captures: initially unpublished read/reload, unsent review/back-to-draft/discard, confirmed unpublished draft save and explicit publication.
- The exact account has one fictional branch grant, real native password/authenticator verification, no company-wide role and no clinical qualification. Two native submissions produce matched receipts and real recorded commands with reasons and newer document revisions. The unsent draft creates no submission or recorded command.
- Native previews and reload/reopening retain the exact fictional title, introduction and content. The first save creates unpublished version 1; the separate PUBLISH/review/confirm action publishes that same template/version, records publication time/reason and leaves no draft. The content explicitly is not a real consent agreement or clinic policy.
- Intake definitions, other branches’ templates/history, existing client intake answers and consent decisions, appointments and grant remain unchanged; no clinical submission or pathway variant is created. Client delivery/acceptance, legal/clinical review, superseding, intake workflows and invalid/rejected/conflicting/uncertain publication remain separate. The observed discard dialog is not pictured.
- Mapped two generic consent/intake review and Create draft candidates to the actual Consent read/save tasks and added unsent/publication variants. Consolidations preserve 384 source entries across 285 checked tasks. The library has 701 checked decks and 2,444 reviewed captures; the expanded 1,518-path plan retains 817 pending Clinic candidates, including separate Intake-specific draft work. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Added Persona Guide 19 and linked location, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`54f0814`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/54f0814).

## 1 December 2026: Branch location definitions and reviewed activation

- Added five Branch administrator location guides and thirty-five reviewed native captures: default Online read/reload, unsaved review/back-to-draft/discard and separately confirmed physical-location create, name/time-zone edit and archive.
- The exact account has one assigned fictional branch, native password/authenticator verification, no company-wide role and no clinical qualification. Three native saves produce matched receipts and real recorded commands/reasons with changed opaque catalog revisions. The unsent draft creates no submission or recorded command.
- Creation retains a physical location with non-online code, Asia/Manila time zone and active status. The separate edit retains a revised name and UTC after reload/reopening, with code unchanged and the new-edit reason empty. The separate archive retains the location with its archived heading after reload.
- The default Online definition, other branches’ locations, existing appointment rows, availability rules, calendar blocks and grant stay unchanged. The owned branch has no linked appointments; no appointment or clinical submission occurs. Linked-record rescheduling, resources, actual booking/future-selection exclusion, reactivation, incompatible code changes and invalid/rejected/conflicting/uncertain saves remain separate tasks. The native discard dialog is observed but not pictured.
- Mapped two generic location candidates to the actual read/create tasks and added three variants. Consolidations preserve 382 source entries across 283 checked tasks. The library has 697 checked decks and 2,411 reviewed captures; the expanded 1,516-path plan retains 819 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Added Persona Guide 18, broadened the verified UTC glossary definition and linked services, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`2e0392a`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/2e0392a).

## 1 December 2026: Branch service definitions and reviewed activation

- Added five Branch administrator service guides and thirty-five reviewed native captures: empty catalog read/reload, unsaved review/back-to-draft/discard, and separately confirmed create, edit and archive.
- The exact account has one assigned fictional branch, native password/authenticator verification, no company-wide role and no clinical qualification. Three native submissions produce matched receipts and three real stored commands with entered reasons and newer catalog revisions. The unsent draft produces no submission or recorded command.
- Creation retains an active PHP 100.00 full-payment service, 45-minute duration, 5/10-minute buffers, Teleconsult/Counselor and blank inherited cancellation overrides. The distinct edit retains PHP 125.00, 50 minutes, explicit zero-hour online and six-hour in-clinic overrides after reload/reopening; the new-edit reason is empty. The distinct archive retains an inactive service with its archived heading after reload.
- Existing appointments, professional rates, other branches’ services and grant remain unchanged; no appointment or clinical submission occurs. Actual booking/cancellation outcomes, no-charge policy, payer invoicing, specialty eligibility, reactivation, invalid/rejected/conflicting saves and uncertain outcomes remain separate tasks. The observed native discard prompt is not pictured.
- Mapped two generic service candidates to the actual read/create tasks and added three variants. Consolidations preserve 380 source entries across 281 checked tasks. The library has 692 checked decks and 2,376 reviewed captures; the expanded 1,513-path plan retains 821 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Added Persona Guide 17 and linked configuration, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`52a2fd4`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/52a2fd4).

## 1 December 2026: Current branch configuration, drafts and confirmed saves

- Added four Branch administrator guides with thirty-three reviewed native captures: current configuration read/reload, Back to draft with retained unsent fields and confirmed discard, a confirmed public-profile save and an independently confirmed booking-rule save.
- The exact account has one explicit fictional branch grant and a real verified sign-in. Reads and the unsent-draft task create no configuration submission or recorded save. Native Confirm reviewed save requests have matched receipts, newer revisions and reopened retained values after reload. The two actual commands retain their entered reasons; a new editor’s reason field is empty.
- The public-profile example changes only fictional name/address, leaves phone empty and uses keep-logo with no existing logo. Public email, logo upload/removal, phone edits and public-portal rendering are not demonstrated. The policy example retains PHP currency and saves 1-hour lead, 14-day horizon, 2-hour online and 3-hour in-clinic cancellation notices.
- The existing grant, other branches’ profiles/policies and existing appointments stay unchanged; no appointment or clinical submission occurs. Booking/cancellation outcomes, invalid/rejected saves, revision conflicts, account changes, uncertain outcomes and recovery remain separate tasks. The observed native discard dialog is not pictured.
- Mapped the two generic branch-configuration candidates to the actual current-read and profile-save tasks; the unsaved-draft lifecycle and policy save add two variants. Consolidations preserve 378 source entries across 279 checked tasks. The library has 687 checked decks and 2,341 reviewed captures; the expanded 1,510-path plan retains 823 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Added Persona Guide 16 and linked the authentication guide, README/index/FAQ/register/wiki entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`325d8ee`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/325d8ee).

## 1 December 2026: Exact Branch administrator authentication

- Added six independently captured Branch administrator authentication guides and thirty-eight reviewed native captures: authenticator enrollment, inline password verification, the offered passkeys-purpose identity recheck, virtual passkey registration, native passkey sign-in and confirmed removal.
- The exact `branch_administrator` identity has one explicit branch grant, no company-wide administrator role and no clinical qualification. Native accepted verification produces real verified sessions. The same assigned branch is visible at Branch administration after sign-in and reload; the grant and configuration remain unchanged.
- Native registration retains its labeled virtual credential; passkey sign-in creates a different recorded and verified session. Confirmed removal deletes the credential and revokes its passkey-created session, while password plus authenticator access and the empty passkey list remain after reload. Clinical and branch-configuration submissions are zero.
- Setup values, filled passwords/codes, QR and backup-code values are omitted. Real device/app/chooser/biometric screens and the observed native removal dialog are not pictured. Recovery, invalid inputs, other devices, delegation and configuration saves remain separate tasks.
- These six authentication variants were absent from the initial Branch administrator plan. The eighteen raw branch-configuration candidates remain pending. The library has 683 checked decks and 2,308 reviewed captures; the expanded 1,508-path plan retains 825 pending Clinic candidates. Consolidations remain 376 source entries across 277 checked tasks. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Added Persona Guide 15, the catalogue persona entry and README/index/manual/FAQ/register/wiki routes. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`3416b4f`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/3416b4f).

## 1 December 2026: HMO-only password and passkey lifecycle

- Added five HMO scheduler guides with thirty-one reviewed native captures: password destination/setup boundary, the actual offered sign-out/fresh-password check, and separate virtual passkey registration, sign-in and confirmed removal.
- The exact identity has one assigned contract and no staff role or clinical qualification. Native authenticated-session checks confirm no required authenticator, no enrollment and no fabricated MFA receipt. The setup address returns to its assigned HMO workspace without a setup form. Additional-role accounts can differ.
- Native registration retains the labeled credential after reload; native passkey sign-in creates a distinct recorded session and opens the same assigned program. Confirmed removal deletes that credential and revokes its passkey session. Native password access and the empty list remain after reload. Contract and grant stay unchanged, and clinical/HMO request writes are zero.
- Device/biometric/chooser screens and the observed native removal dialog are not pictured. No onboarding, authenticator enrollment, recovery, invalid-credential, booking or billing behavior is inferred.
- Mapped four raw authentication candidates into three actual HMO tasks; passkey sign-in and removal add two variants. Consolidations preserve 376 source entries across 277 checked tasks. The library has 677 checked decks and 2,270 reviewed captures; the 1,502-path plan retains 825 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive workflow coverage.
- Updated the authentication manual, role-specific glossary definition, README/FAQ/register and wiki task entry points. Final whole-repository Elephant-Goldfish review remains after coverage completion.
- Updated wiki front doors at commit [`7823d01`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/7823d01).

## 1 December 2026: Company administrator access and unavailable states

- Added four Platform administrator guides and thirty-three reviewed native captures: unavailable initial grant, actual reasoned revocation of a prepared fictional company grant, unavailable reactivation and the native recent revocation-history disclosure.
- The account picker offers no recipient in the captured flow, so a filled reason does not enable Grant access. No successful initial grant or reactivation, saved reactivation reason, or onboarding remedy is claimed. Reload and company reselection retain the unavailable state.
- The known starting grant was prepared before capture. Its native revocation requires a reason, shows the company-named revoked notice and leaves that grant inactive after reload. The real revoked event retains its company, reason, actor and time when recent history is reopened. The company picker does not filter that recent-history list.
- Other staff grants and the platform account’s existing grant remain unchanged. These tasks do not demonstrate recipient onboarding, later recipient sign-in, resolved candidate eligibility, clinical qualification, rejected server requests or complete-history export.
- Mapped the generic company-access page candidate to the specific checked unavailable-grant task; native revocation, unavailable reactivation and recent revocation-history reading add three variants. Consolidations preserve 372 source entries across 274 checked tasks. The library has 672 checked decks and 2,239 reviewed captures; the 1,501-path plan retains 829 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Added Persona Guide 14 and updated README/index/FAQ/register/wiki entry points and revision dates in Philippine Time. Corrected the library introduction to keep each capture’s own date, rather than describing all new captures as 29 November. All 672 formats are checked; the previous 668 deck contents remain unchanged. Final whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors updated at [`cda3896`](https://github.com/mykelu/mh-clinic-docs/wiki/_history).

## 30 November 2026: Platform note-history reading, refresh and empty states

- Added three separate Platform administrator task guides and twenty-two reviewed native captures: a plain training note with its retained original and addendum, the actual Reload notes action, and a known active client with no session notes.
- A separate fictional author prepared four saved versions through the native draft/revision/finalization/addendum workflow. The platform-only account has no additional clinical role or qualification; its reader offers no editing or Request access workflow. Native refresh and reload retain the original fictional wording, saved versions, addendum and correction reason without changing stored notes or the platform grant.
- The known empty history retains its no-notes message after refresh and page reload. Genuine read metadata distinguishes one saved note from zero; these tasks do not demonstrate deleted or unavailable clients, clinical interpretation, structured or institutional note formats or a workspace launch link.
- Mapped five generic platform note-page/write-button candidates to one exact-role read-only task; native refresh and the known empty history add two distinct variants. Consolidations preserve 371 source entries across 273 checked tasks. The library has 668 checked decks and 2,206 reviewed captures; the 1,498-path plan retains 830 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Added Persona Guide 13 and its README, index, FAQ, register and wiki entry points. All 668 formats are checked on the synthetic training environment; the previous 665 decks preserve their content. Final whole-repository Elephant-Goldfish review remains after coverage completion.

- Wiki front doors updated at [`ec72061`](https://github.com/mykelu/mh-clinic-docs/wiki/_history).

## 30 November 2026: Read-only company oversight client records

- Added five separate oversight record guides and thirty-six reviewed native captures: matching filters, empty-search recovery, structured client identity history, the exact-evidence disclosure and Next/Previous record pages. Brand/Search reset on reload; the record-page offset remains.
- The fictional fixture has 27 database-generated identity-history records prepared before viewing. Native reads display 25 and 2 records across the two pages, with genuine metadata read receipts. Client/history values, the exact company-wide oversight grant and qualification state stay unchanged; the viewer sends no write request.
- Independently checked canonical and legacy client-reader addresses for the same authorized client. Native exact-evidence images crop the After object for readability; they do not picture the whole JSON object. Other record families, companies, roles and clinical/financial outcomes remain separate tasks.
- Added Persona Guide 12 for Company oversight viewer and its README/index/FAQ/wiki entry points. Corrected MHD-DCK-15’s role-guide link, preserving its sign-in-method steps and original captures. The separate Sponsor/HR persona guide is unchanged.
- Mapped three raw overview/client/legacy-address candidates to two specific checked tasks; empty search, exact evidence and pagination add three distinct variants. Consolidations preserve 366 source entries across 272 checked tasks. The library has 665 checked decks and 2,184 reviewed captures; the 1,500-path plan retains 835 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.

- Wiki front doors updated at [`f9edf1f`](https://github.com/mykelu/mh-clinic-docs/wiki/_history).

## 30 November 2026: Company oversight viewer authentication tasks

- Added six independently captured Company oversight viewer authenticator and virtual training passkey guides, with thirty-eight reviewed native screenshots. The exact account has only its existing company-wide oversight grant, without operations access or clinical qualifications.
- Accepted authenticator enrollment, a fresh inline password challenge and native passkey sign-in retain Cross-brand oversight with COMPANY OVERSIGHT / READ ONLY after reload, using actual verified sessions. The distinct passkeys-purpose identity recheck returns to Staff passkeys. Confirmed passkey removal revokes its credential/session while retaining native password plus authenticator access and the empty list after reload.
- Existing scope and authenticator enrollment remain unchanged, with no clinical submission. Private authentication values are absent from public images. Real device, chooser, biometric and browser confirmation-dialog screens are not pictured; virtual training-device proof is labeled explicitly.
- Mapped four raw setup/identity/passkey page-button candidates to three specific checked tasks. Inline password verification, passkey sign-in and removal add three distinct variants. Consolidations preserve 363 source entries across 270 checked tasks. The library has 660 checked decks and 2,148 reviewed captures; the 1,498-path plan retains 838 pending Clinic candidates.
- Full oversight workspace/client tasks, other role/company combinations, identity purposes/methods, devices, recovery and failure states remain separate. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage. Updated Manual 01, FAQ and role-aware entry guidance.

- Updated wiki front doors at commit [`0731692`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/0731692).

## 30 November 2026: Staff passkey registration, sign-in and removal

- Added six separate passkey guides and thirty-four reviewed native captures for Company administrator and Coordinator. Registration saves one owned credential and retains its named list entry; native passkey sign-in establishes a separately verified session and retains the existing workspace and role after reload.
- Confirmed removal deletes the intended credential and ends its passkey-created session. A later native password and authenticator sign-in succeeds, and the empty passkey list remains after reload. Existing company/brand grants and authenticator enrollment stay unchanged, with no clinical submission.
- Every guide labels the virtual training device. Real device, chooser, biometric and native browser confirmation-dialog screens are not pictured. Other credentials, devices, cancellation, recovery, synchronization and failure variants remain separate tasks; private authentication values are absent from public images.
- Mapped four raw Staff passkeys/page-button candidates to two registration tasks. Sign-in and removal add four distinct variants. Consolidations preserve 359 source entries across 267 checked tasks. The library has 654 checked decks and 2,110 reviewed captures; the 1,496-path plan retains 842 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated Manual 01 and FAQ with separate passkey tasks, checked outcomes and device-image limits.

- Updated wiki front doors at commit [`719555c`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/719555c).

## 30 November 2026: Authenticator identity recheck for Staff passkeys

- Added two purpose-specific identity-recheck guides and sixteen reviewed native captures for Company administrator and Coordinator. Each follows the actual Verify MFA again link on Staff passkeys, accepts a current authenticator code on Verify your identity, and returns to Staff passkeys after reload with a verified session.
- Existing company/brand grants and the empty passkey list stay unchanged. No passkey registration, removal, device prompt or passkey sign-in is claimed; other identity-check purposes, expired-session states, backup-code use and invalid-code outcomes remain separate tasks. Private authentication values are not pictured.
- Mapped the two generic identity-page candidates to these specific tasks. Consolidations preserve 355 source entries across 265 checked tasks. The library has 648 checked decks and 2,076 reviewed captures; the 1,494-path plan retains 846 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated Manual 01 and FAQ with the checked distinction between the inline password challenge, enrollment and this separate purpose-specific identity recheck.

- Updated wiki front doors at commit [`37e62a1`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/37e62a1).

## 30 November 2026: Authenticator setup and inline sign-in challenge

- Added four separate authenticator guides and twenty-six reviewed safe native captures for Company administrator and Coordinator. First-time enrollment and a later password sign-in challenge are distinct tasks; the latter uses the actual inline Verify your sign-in form on the sign-in page.
- Accepted native codes establish verified sessions that retain the existing workspace and role after reload. Company/brand scope and grants stay unchanged, with no clinical submission. Public images exclude setup keys, QR codes, backup-code values, passwords and entered verification codes.
- Mapped only the two raw setup-page entries. The two inline password-challenge tasks are additional variants; separate identity-verification page candidates remain pending. Consolidations preserve 353 source entries across 263 checked tasks. The library has 646 checked decks and 2,060 reviewed captures; the 1,494-path plan retains 848 pending Clinic candidates.
- Updated Manual 01 with the checked controls and limits, and separated identity verification from workspace permissions. External app/device screens, QR scanning, backup-code use, passkeys, recovery and invalid-code variants are not verified by these examples. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.

- Updated wiki front doors at commit [`f368940`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/f368940).

## 30 November 2026: Specialist Clinical history availability

- Added three scoped Clinical history availability/chart-routing guides and twenty-four reviewed native synthetic captures for the three specialists. The known client history URL retains the unavailable page after reload, while the assigned confirmed appointment remains visible and its actual offered dedicated chart opens.
- Each exact Professional account has a current matching reviewed specialty and booking, without additional general clinical qualification or broad client care access. No clinical submission or session-note creation occurs; the appointment and grants remain unchanged. Other qualification/care-grant combinations and chart actions remain unverified.
- Preserved twenty-seven original Clinical history source candidates in explicit decisions for three checked boundary tasks. None of the unavailable document, clinical review, participation or note form actions is claimed successful. The generic appointment-notes route and other client routes remain separate.
- Consolidations preserve 351 source entries across 261 checked tasks. The library has 642 checked decks and 2,034 reviewed captures; the 1,492-path plan retains 850 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated wiki front doors at commit [`0815a11bec9bb204909baa72ce7867cb3c6c9c0f`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/0815a11bec9bb204909baa72ce7867cb3c6c9c0f).

## 30 November 2026: Own-note reading in Clinical history

- Added two distinct Clinical history reading guides and fourteen reviewed synthetic captures, independently verified for Counselor and Coach. Each matches the assigned client, selects the actual Session notes section link and reads retained original/addendum versions after reload.
- Exact Professional accounts have matching fictional verified qualifications and explicit active client care. Four basic-note submissions are separate prerequisites; the history read itself makes no clinical submission and preserves notes, appointment and grants. Other-author access and other document actions remain separate.
- Mapped two raw Clinical history page entries into two checked read tasks. Existing basic-note guides are retained without duplication. Consolidations preserve 324 source entries across 258 checked tasks. The library has 639 checked decks and 2,010 reviewed captures; the 1,516-path plan retains 877 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated wiki front doors at commit [`4c90d00bfce6e851d9d5052bfac19711afabeaa3`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/4c90d00bfce6e851d9d5052bfac19711afabeaa3).

## 30 November 2026: Specialist schedule and chart routing

- Added three scoped specialist routing guides with twenty-four independently captured and reviewed synthetic images. Each shows the actual appointment, unavailable generic notes destination and offered dedicated chart entry. No clinical editing or signing is claimed.
- Preserved thirty-three generic notes-page candidates and three My schedule candidates in explicit coverage decisions for three checked routing tasks. The generic form actions are unavailable in the captured pure specialist configuration, not successful writes. Other grant combinations remain unverified; dedicated-chart actions and client-history routes stay separate.
- Corrected the specialty persona workspace table to show the dedicated chart routes and documented the checked entry configuration. Consolidations now preserve 322 source entries across 256 checked tasks. The library has 637 checked decks and 1,996 reviewed captures; the 1,516-path plan retains 879 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated wiki front doors at commit [`74e2596ce2a15a5e6c3a93ea7426952ddfdce196`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/74e2596ce2a15a5e6c3a93ea7426952ddfdce196).

## 30 November 2026: Received certificates and posted credit usage

- Added four received-withholding guides and twenty-eight reviewed native synthetic captures for certificate recording, duplicate refusal, excessive usage refusal and independent valid posted-credit linking.
- Exact nonowner Bookkeeper records one fictional certificate against an existing customer receipt. The duplicate is refused, leaving one record. A different nonowner Finance approver with a separate reviewer designation first receives the general excessive-usage refusal, then links a fresh checked amount to the existing posted tax-credit credit line.
- The retained history shows PHP 1.00 used and zero remaining. Original journals, the original receivable and its two prerequisite allocations, original grants and designation stay unchanged. Certificate recording and usage linking do not post another journal, allocate another payment, file a return or remit tax.
- Mapped the final two raw Accounting source entries and added two distinct refusal variants. Consolidations cover 286 source entries and 253 tasks. The library has 634 checked decks and 1,972 reviewed captures; the 1,549-path plan retains 915 pending Clinic candidates. Zero raw Accounting/CRM candidates does not establish exhaustive state/workflow coverage.
- Updated wiki front doors at commit [`b86ecd091e2785b938e3cd1896c2e912298b4b9e`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/b86ecd091e2785b938e3cd1896c2e912298b4b9e).

## 30 November 2026: Supplier withholding links and Payables application

- Added six distinct supplier-withholding guides with thirty-one reviewed native synthetic captures: single link, inconsistent-batch rejection, corrected batch link, single application, batch application and already-applied repeat.
- Exact nonowner Finance approver with a separate reviewer designation links evidence independently of the payment author/poster. Links retain grouped minor-unit amounts without changing bill balances. The deliberately inconsistent batch is rejected with the actual general feedback and no new group; a fresh corrected submission succeeds.
- Exact nonowner Bookkeeper applies existing reviewed journals: two single-bill and four batch allocations reduce the intended bills to zero open; the repeated completed batch creates no new allocation or duplicate. Reload, original journals, grants and designation are checked. No tax filing, remittance or legal-eligibility claim is made.
- Mapped three source entries and added three distinct outcome variants. Consolidations cover 284 source entries and 251 tasks. The library has 630 checked decks and 1,944 reviewed captures; the 1,547-path plan retains 917 pending candidates.
- Updated the wiki front doors at commit [`888d5e4408b665ecaa181f75d84eb6562cab9836`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/888d5e4408b665ecaa181f75d84eb6562cab9836).

## 30 November 2026: Statement review and closed-period access

- Added five exact-grant guides and nineteen reviewed native synthetic captures for selected-statement timing boundaries, known-record Owner/Finance administrator unavailable views, and an isolated Auditor’s successful encrypted close-pack download.
- The Bookkeeper reads a selected open zero-movement statement without a timing control. Owner-only and Finance administrator-only accounts cannot open controls for a separately verified closed period, and their pack requests are refused. No missing-period, timing-entry or Finance administrator status-change success is claimed.
- Auditor download reports the native ready result and produces the expected encrypted file. Its contents and integrity are checked for the fictional book and period. Journal records, periods, close history and original grants stay unchanged; the successful export records a pack release. Period closing is a separate prerequisite with explicit appropriate access.
- Mapped four source-derived action labels to their accurately scoped boundaries and added the distinct Auditor success task. Consolidations cover 281 source entries and 248 tasks. The library has 624 checked decks and 1,913 reviewed captures; the 1,544-path plan retains 920 pending candidates.
- Wiki front doors updated in commit `6d96041a022a402cf3f70c138e3a1361b8d83078`.

## 30 November 2026: Selected-receivable CRM party references

- Added five exact-role Bookkeeper/Auditor guides and seventeen reviewed native synthetic captures for linking, selection clearing, invalid-reference rejection and read-only unlinked/retained states.
- The saved link survives reload while the second receivable stays unlinked. Changing documents clears the pasted reference without submission. Invalid input is rejected with its value retained. The Auditor has no entry form or link control for the selected records and sends no write.
- Four focused close-ups from a separately labeled native replay make reference entry, cleared input and rejection feedback readable in the exported slides. The thirteen initial original captures remain available as supporting evidence.
- Posted financial evidence, receivable balances and original grants stay unchanged. References are synthetic destination-side inputs; no CRM source launch, real handoff, independently expired-reference flow, invoice issuance or settlement is claimed.
- Mapped two source entries to their checked Bookkeeper link and Auditor read-only boundary, with three distinct additional tasks. Consolidations cover 277 source entries and 244 tasks. The library has 619 checked decks and 1,894 reviewed captures; the 1,543-path plan retains 924 pending candidates.
- Wiki front doors updated in commit `2add71610a68c3217400d7cbbc0e7918ec8063f7`.

## 30 November 2026: Exact-role reconciliation entry in a fresh book

- Added three short entry guides and twelve reviewed synthetic captures for independent Bookkeeper, Finance approver and Auditor accounts, each without ownership.
- Native empty statement/account lists and an unconfigured period selector survive reload while original grants stay unchanged. Bookkeeper preparation permission is separate from its missing bank-account prerequisite. No financial command is sent; empty selections do not establish reconciliation, close readiness or export authority.
- Mapped three route-entry candidates to their exact-role fresh-book read tasks. Consolidations cover 275 source entries and 242 tasks. The library has 614 checked decks and 1,877 reviewed captures; the 1,540-path plan retains 926 pending candidates.
- Wiki front doors updated in commit `c71a88afa1f43652b77f23fea70066f6a31843c8`.

## 30 November 2026: Standalone invitation recipient identity setup

- Added five short guides and fourteen reviewed synthetic captures for missing links, local mismatches, successful account setup, separate sign-in/member-ID reading and known used-link rejection.
- Fixed narrow-screen gallery filters so the long invitation-recipient persona label stays within the available width. The checked mobile path selects that persona and lists its fourteen captures.
- The recipient remains without a book role or ownership. Successful identity setup does not automatically sign it in; separate sign-in has no assigned books. Reading the member ID still grants nothing. Synthetic-relay acceptance does not establish real inbox delivery.
- Consolidated six role-labeled unauthenticated setup candidates into one neutral recipient task, retaining original persona labels for traceability. Four distinct recovery/continuity tasks remain separate. Consolidations cover 272 source entries and 239 tasks; the library has 611 checked decks and 1,865 reviewed captures. The 1,540-path plan retains 929 pending candidates.
- Wiki front doors updated in commit `a89f3463ba529cf0438bd236c31933dc3cc1a5fa`.

## 30 November 2026: Standalone Finance administrator Clinic book settings

- Added two exact-grant setting guides and eight reviewed synthetic captures. The standalone Finance administrator, without ownership, enables and disconnects this book’s Clinic access with retained reload states.
- Original administrator and owner grants remain unchanged; no financial transaction is sent. The setting walkthroughs do not independently open a connected viewer or show Clinic source-side approval.
- Mapped the two separately identified setting candidates to two checked tasks. Consolidations cover 266 source entries and 238 tasks. The library contains 606 checked decks and 1,851 reviewed captures; the 1,541-path plan retains 935 pending candidates.
- Wiki front doors updated in commit `6851ca6782377d58e92096c19e6e29a24e06dc5d`.

## 30 November 2026: Clinic destination entry and standalone continuity

- Added fourteen short guides and 41 reviewed synthetic captures for five exact-role connected entries, an owner-only Bookkeeper-mapping mismatch, six missing-handoff returns, and owner opt-in/disconnect.
- Destination-only evidence does not show Clinic source launch, mapping approval or identity challenges. Connected Finance administrator configuration remains offered, while role management is excluded. Original standalone grants are retained; a separate revoked Payroll viewer is clearly captioned.
- Mapped six source entries to six checked tasks and added eight distinct recovery/setting tasks. Two source-derived standalone Finance administrator book-setting actions remain pending. Consolidations cover 264 source entries and 236 tasks. The library contains 604 checked decks and 1,843 reviewed captures; the 1,541-path plan retains 937 pending candidates.
- Wiki front doors updated in commit `5dec64264d17309904af59cb74586f306e611c19`.

## 30 November 2026: Book invitations and explicit member-role grants

- Added seven short guides and 26 selected reviewed synthetic captures. An isolated Finance administrator explicitly grants Bookkeeper access to a previously unassigned existing member; invitation setup alone grants no book role.
- Separate Organization owner and Finance administrator sequences issue an invitation, retain the original record after a rejected repeat, and revoke the selected pending invitation with a reload check. Existing book grants stay unchanged; revoked links cannot complete account setup in the checked synthetic sequence.
- Synthetic-relay acknowledgement does not establish real inbox delivery. Concealed member IDs and omitted usable links, tokens and passwords keep the public examples fictional. No financial command is sent by these invitation flows.
- Mapped three source entries to three checked tasks, with four distinct duplicate/revocation tasks. Reviewed consolidations cover 258 source entries and 230 tasks. The library contains 590 checked decks and 1,802 reviewed captures; the 1,531-path plan retains 941 pending candidates.
- Updated the wiki library, FAQ, sidebar and changelog in [wiki commit `001bdd40db0404c13db9ebf0be07e9d01373bd28`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/001bdd40db0404c13db9ebf0be07e9d01373bd28).

## 30 November 2026: Standalone Accounting password recovery

- Added eighteen short recovery guides and 60 selected reviewed synthetic captures. Six independent personas request links, correct local password mismatches, and explicitly save and sign in again with their original book grants.
- Concealed password entries and omitted usable links and tokens. Conditional acknowledgements do not establish account existence or real inbox delivery; the examples use a synthetic email relay. The earlier session ends after the explicit reset.
- Mapped twelve source entries to twelve checked tasks, with six separate mismatch-correction tasks. Reviewed consolidations cover 255 source entries and 227 tasks. The library contains 583 checked decks and 1,776 reviewed captures; the 1,527-path plan retains 944 pending candidates. Clinic sign-in passwords and book grants are not changed by this standalone recovery flow.
- Updated the wiki library, FAQ, sidebar and changelog in [wiki commit `9299ba3dba3b55e9413d547c7ec9e92205626b5c`](https://github.com/mykelu/mh-clinic-docs/wiki/_history/9299ba3dba3b55e9413d547c7ec9e92205626b5c).

## 30 November 2026: Published-rule readers and separate organization scope

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `78ad722dac34e21fa693ca888ade9a3fe7571c9a`.
- Added eight short guides and 26 selected reviewed synthetic captures. Separate Bookkeeper and Auditor views preserve published-rule reading, unavailable sample comparison and earlier-date recovery.
- A standalone Finance administrator’s missing-name feedback sends no creation request. Successful separate organization creation makes the account owner only in its new scope, while its original book grant stays unchanged.
- Mapped five source entries to five checked tasks. Reviewed consolidations cover 243 source entries and 215 tasks. The library contains 565 checked decks and 1,716 reviewed captures; the 1,521-path plan retains 956 pending candidates. No reader rule or journal command is sent; new-book configuration remains separate.

## 30 November 2026: Book-income and tax-review prerequisites

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `5935b5803468cc105fc65e1538b951c282bd1587`.
- Added twelve short guides and 59 selected reviewed synthetic captures. Fiscal-year coverage warnings, current quarterly setup, local adjustment preparation/recalculation/removal, period recovery and empty supplier/received-withholding summaries remain distinct.
- Separate exact-grant reviewer and Bookkeeper lookups distinguish missing older certificates, unavailable Bookkeeper usage lookup and missing receipt prerequisites. No journal, certificate, credit use or tax filing is created by these examples.
- Mapped five source entries to five checked tasks. Reviewed consolidations cover 238 source entries and 210 tasks. The library contains 557 checked decks and 1,690 reviewed captures; the 1,518-path plan retains 961 pending candidates. Empty reports do not establish historical completeness or tax due; populated evidence workflows remain separate.

- Three selected remaining-row and certificate-period field close-ups use separate verified native replays to improve PowerPoint readability. The original full worksheet and period form remain supporting context.

## 30 November 2026: Reviewed schedules and current designation

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `c0aa04315f34459e6b6595083d68f125504054b4`.
- Added twelve short guides and 52 reviewed selected synthetic captures. Exact nonowner administrator preparation, independent configuration review, missing/current designation, accountant signoff, Payroll operator eligibility and cutoff recovery remain distinct. Module acceptance without activation, revocation, redesignation and fresh-signoff recovery have separate guides.
- Thirteen selected wider saved-rate and readiness/evidence close-ups use a separately verified fictional replay; initial raw images remain preserved privately and original form/payroll-preview images remain unchanged.
- Mapped one source entry to one checked preview task. Reviewed consolidations cover 233 source entries and 205 tasks. The library contains 545 checked decks and 1,631 reviewed captures; the 1,511-path plan retains 966 pending candidates. Synthetic preview eligibility does not establish module activation, real professional qualification, applicable statutory amounts or payment.

## 30 November 2026: Contribution previews and remittance evidence

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `2e1752ee117035de1af2a2cf75eb621112957b44`.
- Added twelve short guides and 51 reviewed selected synthetic captures. Supplied-schedule preview/recovery, empty and posted comparisons, unallocated agency differences, retained allocation, agency/combined receipts, correction history and explicit combined-grant reconciliation remain distinct. An isolated Finance approver has a separate unavailable Payroll path.
- Mapped eight source entries to eight checked tasks. Reviewed consolidations cover 232 source entries and 204 tasks. The library contains 533 checked decks and 1,579 reviewed captures; the 1,500-path plan retains 967 pending candidates. Reviewed statutory schedules, actual payments and agency submission remain separate.

- Seven focused field close-ups use a separately verified fictional replay to improve slide readability. Original full forms remain supporting context and original result images remain unchanged.

## 30 November 2026: Exact-grant payroll core guides

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `6c6038d0f2d8569f696ef1cdcd0de913268d39b3`.
- Added sixteen payroll-core guides and 62 reviewed selected synthetic captures. Exact operator and combined-reviewer grants remain explicit, with a separate unavailable Bookkeeper path. Employee entry and inclusive employment-end dates, retained drafts, overlap feedback, discard/replacement, independent review, missing-match preparation, journal linking and cutoff recovery have distinct guides.
- Seven selected wider close-ups use a separate verified fictional replay, replacing earlier narrow or clipped frames. Original forms and status summaries remain unchanged. Expanded context images and explicit unchanged-state provenance support the reused short summaries.
- Mapped nine source entries to nine checked tasks. Reviewed consolidations cover 224 source entries and 196 tasks. The library contains 521 checked decks and 1,528 reviewed captures; the 1,496-path plan retains 975 pending candidates. Statement export, contribution calculations, remittances and actual wage payment remain separate.

## 30 November 2026: Exact-reader subledger and invoice guides

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `97aef2d443bad9a84c18036c05c8481672cbf394`.

- Added eight exact-reader guides and 36 reviewed synthetic captures. Auditor balances, earlier-cutoff recovery, registration and settlement-allocation boundaries remain distinct. Finance approvers and Auditors each have separate unrecorded-draft and retained-internal-invoice guides.
- Mapped six source entries to six checked tasks. Reviewed consolidations cover 215 source entries and 187 tasks. The library contains 505 checked decks and 1,466 reviewed captures; the 1,489-path plan retains 984 pending candidates. Reader flows preserve both posted journals and send no recording commands. Internal numbering is a separate Bookkeeper prerequisite; printing, customer issuance and CRM handoffs remain separate.

## 30 November 2026: Financial report and preview guides

- Synced the [wiki](https://github.com/mykelu/mh-clinic-docs/wiki) index, FAQ and navigation in wiki commit `f300352c5de694a4680668c622a534410cd9c1ab`.

- Added twenty-two exact-role report and preview guides with 82 reviewed synthetic captures. Five report types have separate Bookkeeper, Finance approver and Auditor paths, plus each role’s earlier-period recovery. Reader preparation boundaries, an unsaved capital-contribution preview and changed-memo refresh remain distinct.
- The Bookkeeper cash-form screenshot uses a separate verified native replay; its obscured earlier frame is excluded. The original result images remain unchanged.
- Mapped nine source entries to nine checked tasks. Reviewed consolidations cover 209 source entries and 181 tasks. The library contains 497 checked decks and 1,430 reviewed captures; the 1,487-path plan retains 990 pending candidates. The fictional opening-only fixture separates cash/equity balances from zero income/expense activity. Export downloads and additional report/transaction variants remain separate.

## 30 November 2026: Isolated-role journal and register guides

- Added thirteen exact-role journal and posted-register guides with 49 reviewed synthetic captures. Native missing-line, unbalanced and changed-input previews remain separate from retained draft, independent approval and explicit posting states. Three reader roles have scoped register views; empty-date recovery, reversed-date feedback and account filtering have distinct guides.
- Mapped four source controls to exact preview, posting, register and approval tasks. Reviewed consolidations cover 200 source entries and 172 tasks. The library contains 475 checked decks and 1,348 reviewed captures; the 1,474-path plan retains 999 pending candidates. Fictional settings, chart, numbering, period and published policy are prerequisites; isolated access is verified separately from earlier combined grants.

- Added six native row/message close-ups from a separate exact-role fictional replay, preserving the original 43 full-context captures. Enlarged journal-field and retained-history layouts after reviewing actual PowerPoint exports.

- Updated the wiki’s isolated-journal library, FAQ, sidebar and changelog in wiki commit `084f1edecb8d06f549d7d6bc2b3c1cafd20bfc10`.

## 30 November 2026: Accounting chart and access guides

- Added nine exact-role chart and access guides with 29 reviewed synthetic captures. Separate owner and Finance administrator account saves and a Finance administrator period save retain native receipts and reopened results. Three reader roles have individual chart inspections and accurate control-boundary guides; the visible Bookkeeper currency prerequisite is explicit.
- Mapped ten source entries to nine checked tasks. Reviewed consolidations cover 196 source entries and 168 tasks. The library contains 462 checked decks and 1,299 reviewed captures; the 1,465-path plan retains 1,003 pending candidates. Empty-book control boundaries remain separate from journal preview, eligible approval, posting and posted-register paths.

- Updated the wiki’s chart/access library, FAQ, sidebar and changelog in wiki commit `9010e6f2e53f70c352d0b6cb8c03fac126ed2217`.

## 30 November 2026: CRM connection and handoff guides

- Added eleven exact-role connection and handoff guides with 41 reviewed synthetic captures: Active connection readback, saved/removed received-record links, a retained default assignee, Disconnected history, three writer handoffs and unavailable control boundaries. Credentials and generated reference values remain minimized or excluded; fictional ingress is a prerequisite.
- Mapped eight source controls to eight checked tasks. Reviewed consolidations cover 186 source entries and 159 tasks. The library contains 453 checked decks and 1,270 reviewed captures; the 1,466-path plan retains 1,013 pending candidates. An empty CRM button-candidate list does not establish complete state-path coverage. Source approval, sender configuration, actual delivery and Accounting redemption remain separate.
- Updated the wiki connection and handoff front door, FAQ, sidebar and changelog in wiki commit `a7687ec664f9c8e3b00943fb5f5ae436182cf6ef`.

## 30 November 2026: Scoped CRM reporting guides

- Added eighteen exact-role reporting guides with 64 reviewed synthetic captures: current totals, empty prior-period activity and recovery, an empty Closed-stage filter, actual native CSV downloads and Administrator/Manager selected-owner views. Current snapshots remain distinct from selected-period history.
- Mapped four source controls to four checked reporting tasks. Reviewed consolidations cover 178 source entries and 151 tasks. The library contains 442 checked decks and 1,229 reviewed captures; the 1,463-path plan retains 1,021 pending candidates. Reports change no leads, stages or memberships and do not demonstrate external contact or historical snapshots.
- Updated the wiki reporting front door, FAQ, sidebar and changelog in wiki commit `857ee77cffc7ca13df34cfb1af53fe96c39fe374`.

## 30 November 2026: CRM contact-data and role-boundary guides

- Added eight guides with 22 reviewed synthetic captures: Manager CSV preview and explicit import, reviewed-pair preview and confirmed merge, unavailable Member import, Manager/Member retention recording and Read-only contact-data boundaries. The empty directory after preview and retained records after commits remain distinct.
- Mapped six source controls to six checked tasks, including accurately unavailable role states. Reviewed consolidations cover 174 source entries and 147 tasks. The library contains 424 checked decks and 1,165 reviewed captures; the 1,449-path plan retains 1,025 pending candidates. File download, external contact, access restoration and completed retention disposition remain separate.
- Updated the wiki contact-data front door, FAQ, sidebar and changelog in wiki commit `1224dfd3aebdb484366a159401307c645513d361`.

## 30 November 2026: Scoped CRM pipeline guides

- Updated the wiki pipeline front door, FAQ, sidebar and changelog in wiki commit `e2cad7a3e1ecb9bcf1637c0378516291b87b3e8d`.
- Added fourteen guides with 56 reviewed synthetic captures: retained open-stage settings, three explicit-date lead records, four roles’ Due today/Overdue queues, Read-only writer boundaries and separate new-workspace creation from a Read-only starting state.
- Mapped eight source controls to eight checked tasks. Reviewed consolidations cover 168 source entries and 141 tasks. The library contains 416 checked decks and 1,143 reviewed captures; the 1,447-path plan retains 1,031 pending candidates. Team and owned-lead views, original membership, global creation and contact completion remain distinct.

## 30 November 2026: Separate CRM workspace-creation guides

- Updated the wiki workspace-creation front door, FAQ, sidebar and changelog in wiki commit `9496ce87e1895053a062d5ae11359a088f193a09`.
- Added three standalone creation guides with 24 reviewed synthetic captures. Exact Administrator, Manager and Member starting roles remain separate from Administrator access in each new workspace; original membership is retained after creation and reload.
- Mapped three source controls to three checked tasks. Reviewed consolidations cover 160 source entries and 133 tasks. The library contains 402 checked decks and 1,087 reviewed captures; the 1,441-path plan retains 1,039 pending candidates. Clinic-connected creation, adding members, stages and leads remain separate.

## 30 November 2026: CRM directory task and outcome guides

- Updated the wiki directory front door, FAQ, sidebar and changelog in wiki commit `a285ab7190a4a0dc4fc246635716bd324a4e807c`.
- Added seventeen directory guides with 57 reviewed synthetic captures across exact standalone membership states. Organization and linked-contact creation, matching searches, empty-result recovery, two retained owner changes and Read-only boundaries remain distinct. Sequential peer membership changes and minimized identifiers are explicit.
- Mapped twelve source controls to twelve checked tasks. Reviewed consolidations now cover 157 source entries and 130 tasks. The library contains 399 checked decks and 1,063 reviewed captures; the 1,441-path plan retains 1,042 pending candidates. Directory records, workspace membership, lead ownership and external contact remain separate.

## 30 November 2026: CRM existing-task coverage mappings

- Updated the wiki CRM coverage front door, FAQ, sidebar and changelog in wiki commit `44f61ddcb1de1dd136df664b0c233c5dd0fdbf8c`.
- Mapped three Administrator controls to existing checked Manager-grant, reviewed contact-pair merge and declined-retention guides, with explicit limits on other roles and outcomes. The 382 decks and 1,006 reviewed captures are unchanged.
- Reviewed consolidations now cover 145 source entries and 118 checked tasks. The authoring plan contains 1,436 paths, with 1,054 pending candidates. No new workflows, images or access claims are introduced by these mappings.

## 30 November 2026: Posting-rule author and reviewer guides

- Updated the wiki posting-rule front door, FAQ, sidebar and changelog in wiki commit `31c2f45e8ea2c936f99aad49ab0c98d1402bbf52`.
- Added twenty posting-rule guides with 54 reviewed synthetic captures across exact owner, Finance administrator and Finance approver scopes. Unsaved preparation, retained drafts, below/at comparisons, author publication boundaries, reasoned withdrawal, separate replacement publication, empty review queues and dated reads remain distinct.
- Mapped eleven source controls to eleven checked tasks. Reviewed consolidations now cover 142 source entries and 115 tasks. The library contains 382 checked decks and 1,006 reviewed captures; the 1,439-path plan retains 1,057 pending candidates. Fictional policy values and internal publication do not certify real policies or post journals.

## 30 November 2026: Accounting book-configuration guides

- Updated the wiki configuration front door, FAQ, sidebar and changelog in wiki commit `6f2600b7ae3a103213f11944e1d0e060681d2da9`.
- Added fourteen owner-only and Finance administrator-only configuration guides with 44 reviewed synthetic captures. Unsaved preparation, rejected time-zone feedback, explicit save receipts and reopened settings remain separate. Branch, numbering, reporting-dimension and declared filing-profile actions have distinct retained-value examples.
- Consolidated twelve source entries into twelve checked tasks, including two mappings to existing owner creation and Bookkeeper-only grant guides. Reviewed totals are 131 source entries and 104 checked tasks. The library now contains 362 checked decks and 952 reviewed captures; the 1,430-path plan retains 1,068 pending candidates. Fictional configuration values do not establish real registration, filing acceptance, invoice issuance or journal posting.

## 30 November 2026: Outreach-status and closed-appointment guides

- Updated the wiki outreach-status front door, FAQ, sidebar and changelog in wiki commit `7b0c70ce8e1a118aca7cbca547518be8bbc66e51`.
- Added nine current-outcome, pending-read, simulated client-read recovery, setup-required and closed-appointment guides with 15 reviewed synthetic captures. Combined administrator, coordinator and professional grants remain explicit; recorded outcomes are distinct from contact, clinical care and appointment closure.
- The library now contains 348 checked decks and 908 reviewed captures. Its 1,428-path plan retains 1,080 pending candidates; existing consolidations remain 119 source entries into 92 checked tasks. The separately cancelled example retains history without a new-record control and permits an existing-request status read without reopening the appointment.

## 30 November 2026: Appointment-outreach request guides

- Updated the wiki appointment-outreach front door, FAQ, sidebar and changelog in wiki commit `d24527f092a47d2e8e945a540cbfcba46735e751`.
- Added seven missing-context, empty-history, unsaved-preparation, retained-record, same-request-recovery and unavailable-scope guides with 23 reviewed synthetic captures. Coordinator and professional grants remain explicit; recording in Clinic is distinct from downstream delivery and contact outcomes.
- Consolidated two source entries into two checked tasks, bringing reviewed totals to 119 source entries and 92 checked tasks. The library now contains 339 checked decks and 893 reviewed captures; the 1,419-path plan retains 1,080 pending candidates. The simulated lost-response retry retains one request, and these sequences leave appointment fields unchanged.

## 30 November 2026: Current integration-status guides

- Updated the wiki integration-status front door, FAQ, sidebar and changelog in wiki commit `b406fd993bcb6c261e621963a472e20a89cd38d2`.
- Added twelve collection, refund and referral lookup guides with 20 reviewed synthetic captures. Current outcome meanings, local refund-reference validation and simulated destination-read recovery remain separate from performing delivery, financial posting, bank reconciliation or CRM follow-up. The captured account’s combined staff grants remain explicit.
- Consolidated one source page into one checked task, bringing reviewed totals to 117 source entries and 90 checked tasks. The library now contains 332 checked decks and 870 reviewed captures; the 1,414-path plan retains 1,082 pending candidates. The separate mapping candidate is not treated as a lookup control.

## 30 November 2026: Shared-plan and milestone guides

- Updated the wiki shared-plan front door, FAQ, sidebar and changelog in wiki commit `3beca5ca8793c12f7b1fe4dd0b5ef14261b76058`.
- Added nine unsaved-preparation, saved-readback, recipient-view, dated-milestone, void-history and sharing-withdrawal guides with 28 reviewed synthetic captures. Member removal clears the dependent task assignee before save; reload retains the changed membership. Separate case and psychologist account scopes and fictional qualification records remain explicit.
- Consolidated three source paths into three checked tasks, bringing reviewed totals to 116 source entries and 89 checked tasks. The library now contains 320 checked decks and 850 reviewed captures; the 1,403-path plan retains 1,083 pending candidates. These operational examples do not establish clinical treatment, real-world care delivery, real licensure or restored sharing.

## 30 November 2026: Case-episode and readiness guides

- Updated the wiki case-library front door, FAQ, sidebar and changelog in wiki commit `33bed4cb59f8714098ea490fa89969c4cc5f8792`.

- Added six coordinator-readiness, case-episode creation/update, filter-recovery, privacy-withheld-summary and revoked-access guides with 17 reviewed synthetic captures. Captured staff grants and the separate case assignment remain explicit; fictional tiers do not teach clinical triage or confer clinical-note access. Shared care plans, milestones and restored access remain outside this batch.
- Consolidated three source workspaces into three checked tasks, bringing reviewed totals to 113 source entries and 86 checked tasks. The library now contains 311 checked decks and 822 reviewed captures; the 1,397-path plan retains 1,086 pending candidates.

## 30 November 2026: HMO service-rate and document-terms guides

- Updated the wiki terms-library front door, FAQ, sidebar and changelog in wiki commit `42496773ffd3ce258937b754304a93292f81d2cf`.

- Added eight separate validation, proposal, author-boundary and independent-review guides with 29 reviewed synthetic captures. Both terms workflows retain revision 1 and fictional values after the separate administrator’s review and reload. Captured preparer and reviewer grants remain explicit; account setup, tier pricing, actual tax treatment and invoice issuance are outside these examples.
- Consolidated four source controls into four checked tasks, bringing reviewed totals to 110 source entries and 83 checked tasks. The library now contains 305 checked decks and 805 reviewed captures; the 1,394-path plan retains 1,089 pending candidates.

## 30 November 2026: HMO invoice and remittance guides

- Updated the wiki invoice-library front door, FAQ, sidebar and changelog in wiki commit `26a1d312c373af255c6bfeea79a04035198035e0`.

- Added seven invoice-prerequisite, no-issue review, explicit issuance, native document download and remittance-evidence guides with 17 reviewed synthetic captures. Recording and exact file retention remain separate from authenticity, bank settlement and Accounting posting. Fictional terms setup and independent approval are not illustrated; clinic grants are combined.
- The library now contains 297 checked decks and 776 reviewed captures. The 1,390-path plan retains 1,093 pending source candidates; reviewed consolidation totals remain 106 source entries and 79 checked tasks. Added currency and document-format glossary terms.

## 30 November 2026: HMO statement guides

- Updated the wiki statement-library front door, FAQ, sidebar and changelog in wiki commit `1f8285e81583bf496060c786f5c7d7844863d4ab`.

- Added nine statement-preview, no-write review, same-save recovery, submission, payer review, native download and retained-confirmation guides with 21 reviewed synthetic captures. The clinic grants are combined; the payer is a separate contract-assigned account. Rates are fictional, and confirmation does not issue an invoice or record payment.
- Consolidated four source entries into three checked tasks, bringing reviewed totals to 106 source entries and 79 checked tasks. The library now contains 290 checked decks and 759 reviewed captures; the 1,383-path plan retains 1,093 pending candidates.

## 30 November 2026: HMO request guides

- Added five request-preparation, validation, retained-request, filter-recovery and missing-statement-link guides with 18 reviewed synthetic captures. Preview, application and validation send no request; the separate successful submission reloads as Requested without an attached appointment.
- Consolidated the request-board source entry into a checked filter-and-recovery task, bringing reviewed totals to 102 source entries and 76 checked tasks. Successful statement review remains outside the missing-link example.
- Updated the wiki request guides, FAQ, sidebar and changelog in wiki commit `646df1c24124`.

## 30 November 2026: HMO entrance guides

- Added five entry and program-selection guides with 13 reviewed synthetic captures. Public information, a published branch link, alternative sign-in options, an assigned program and unmatched-branch recovery remain separate outcomes. These entry examples do not submit or confirm a consultation request.
- Consolidated two source entry pages into checked tasks, bringing reviewed totals to 101 source entries and 75 checked tasks.
- Updated the wiki entrance guides, FAQ, sidebar and changelog in wiki commit `4bcb7e64369d`.

## 30 November 2026: Finance Intake evidence guides

- Added three separate no-withholding HMO settlement guides with 16 reviewed synthetic captures. Preparation, independent reason-only review and posting with two journal lines and one payment allocation remain distinct steps. The matching file is fictional and does not establish real deposit evidence or legal withholding treatment.
- Updated the wiki no-withholding front door, FAQ, sidebar and changelog in wiki commit `537c466246c0`.

- Added six HMO settlement guides with 21 reviewed synthetic captures. Missing receivables, mismatched files, retained drafts, independent evidence review and posting with exact allocations remain separate outcomes. The matching file and evidence references are fictional.
- Updated the wiki settlement-stage front door, FAQ, sidebar and changelog in wiki commit `6e507481a3c8`.
- Consolidated two additional source controls into checked tasks, bringing the reviewed totals to 99 source entries and 73 checked tasks.
- Added three isolated Finance Intake access guides with 15 reviewed synthetic captures. Owner-only, Finance administrator-only and Auditor-only grants are checked independently; existing mapping and receipt records do not establish preparation or review authority.
- Updated the wiki isolated-access front door, FAQ, sidebar and changelog in wiki commit `88b19fa722ea`.
- Consolidated three source workspace entries into checked access tasks, bringing the reviewed totals to 97 source entries and 71 checked tasks.
- Added seven receipt-period guides with 23 reviewed synthetic captures: current-state grouping, separate collection/refund amounts, empty and reversed ranges, preparation/review boundaries and scoped export under combined grants. The exported file’s five group rows and period were checked.
- Updated the wiki receipt-period front door, FAQ, sidebar and changelog in wiki commit `3da4d6d7dfec`.
- Consolidated the period-reconciliation source control into a checked user task, bringing the reviewed totals to 94 source entries and 68 checked tasks.
- Added ten opening-import and independent reconciliation guides with 32 reviewed synthetic captures. Unsaved checks, file errors, input changes, saved drafts, missing posted batches, equal-total source mismatches, checked downloads and retained signoff remain distinct outcomes. Added file-format glossary terms.
- Updated the wiki opening-import front door, FAQ, sidebar and changelog in wiki commit `99756a258ea1`.
- Consolidated two additional source controls into checked tasks, bringing the reviewed totals to 93 source entries and 67 checked tasks.
- Added four source-control guides with 19 reviewed synthetic captures: reasoned pause, source-specific staging availability, reasoned resumption and reviewer history. Existing receipts remain available; no external delivery or automatic retry is inferred.
- Updated the wiki source-control front door, FAQ, sidebar and changelog in wiki commit `67b992269ebd`.
- Added 14 Finance Intake and journal-reversal guides with 44 individually reviewed synthetic captures. Native mapping, staging, independent acceptance/rejection, exact-source scope, disabled empty matches and saved links remain separate from journal reversal preparation/posting and reasoned evidence replacement. Two retained history entries preserve Current/Superseded context; the rejected source is a separate fictional record.
- Recorded five additional source-entry consolidations into four user tasks, bringing the reviewed totals to 91 source entries and 65 checked tasks.
- Preserved each deck’s revision and capture date across the Philippine Time date change.
- Updated the wiki Finance Intake front door, FAQ, sidebar and changelog in wiki commit `f587fbca4d6a`.

## 29 November 2026: persona and feature short-deck library

- Added a searchable persona/task library with Markdown, browser presentation, PDF and editable PowerPoint exports. The coverage tracker keeps pending content, screenshot gaps and exports distinct.
- Added ten settlement-allocation and retained-history guides with 45 individually reviewed synthetic captures. Native credit, receipt, supplier-payment and refund saves have reload proof; journal-availability and missing-refundable-cash rejections retain the earlier state. Exhausted receipt choices, both captured grant combinations’ histories and the unchanged original invoice total remain separate outcomes.
- Added 13 posted-document, invoice-state and dated-subledger guides with 38 individually reviewed synthetic captures. Native payable/receivable registrations retain posted evidence; cancelled numbering retains the draft, while confirmed internal numbering persists after reload. Separate grant-specific aging/cutoff reviews and unsaved credit/refund guidance avoid implying settlement success or customer issuance. General-ledger and customer-relationship-management terms link to the glossary.
- Added 28 obligation-calendar guides with 82 individually reviewed synthetic captures across owner, finance administrator and five read-only grant combinations. Native operators save and reload schedules, sourced date changes and completion evidence; each reader checks empty-overdue, retained history and dated views. Past cutoffs are read-only views, and completion entries are internal records rather than agency filing proof.
- Added seven acupuncture protocol-reference guides with 24 individually reviewed synthetic captures. Draft preparation, clinical publication and retirement have separate native receipts and reload checks; mode-specific guides correct shared-component scanner guesses about unavailable controls. Reference selection remains separate from consent and counts, and retirement is checked against future chart choices only.
- Added a searchable offline screenshot gallery and Markdown index for every reviewed capture, including supporting close-ups and links to their related task guides.
- Added six neurological and acupuncture chart-entry, draft and signing-boundary guides with 30 individually reviewed synthetic captures. Native draft readback retains fictional neurological findings and recorded zero, plus an acupuncture protocol revision and count discrepancy; later screening edits are explicitly unsaved. These examples exclude clinical interpretation, procedure instructions, signatures and consultation completion.
- Added three assigned nutrition-chart guides with 12 synthetic captures, separating dedicated chart entry, saved unsigned drafts and incomplete signing. Retained recall and weight are checked after reload; clinical interpretation, signing, consultation completion and sharing are outside these examples.
- Added four specialty prerequisite guides with 13 individually checked synthetic captures, separating pending types, reviewed neurologist references, the recent-verification stop and revocation. Updated administrator guidance, FAQ and the UTC glossary entry.
- Added 12 separate psychologist, psychometrician and psychiatrist note-lifecycle guides with 30 individually checked synthetic captures. Psychometrician examples explicitly separate basic record-entry states from interpretation, evaluation signoff and report release; updated the combined role guide and FAQ.
- Added 12 assigned-appointment note guides for psychotherapist, counselor and coach, each with its own fictional evidence. Thirty checked close-ups separate draft saving, revision, finalization and reasoned addenda while preserving earlier versions. Clarified the SOAP glossary definition around these user-visible states.
- Added eight statutory-access and prerequisite guides with 25 individually checked synthetic close-ups. Unavailable-workspace decks can state their own entry requirements. Isolated roles distinguish drafting, independent review, owner-only designation, payroll-only unavailable access and a currently designated signatory whose draft still lacks setup and configuration review.
- Added seven statutory-preparation guides separating fictional draft/schedule inputs, independent configuration review, owner designation and revocation, current-designation signoff and acceptance awaiting release. Added linked glossary definitions and checked the existing deck content after the renderer update. PDF glossary references retain public documentation destinations; browser and Markdown copies use repository-relative glossary links.
- Added five accounting-period guides with 17 synthetic close-ups, separating configuration, unresolved readiness checks, closing, reopening and historical close snapshots. Owner examples explicitly require additional ledger access.
- Added six bank-statement task guides with 16 synthetic close-ups: CSV import, header recovery, offered posted-line matching, independent reconciliation, reopening and match removal. Each separates the action receipt from the saved statement outcome.
- Added separate opening-journal preview, validation recovery, draft save, independent approval, posting and empty-queue guides, plus payroll preparation, independent review and matching posted-journal linkage with explicit minor-unit examples.
- Added standalone Accounting password-entry and book-access guides for seven personas, plus separate first-book creation and reviewed Bookkeeper-grant examples. Captured roles distinguish ownership, configuration, ledger, payroll and independent review authority.
- Recorded 86 reviewed source-path consolidations into 61 user tasks, preserving the original candidate identities and reasons. Remaining work-area actions and other outcomes stay separately tracked.
- Added native CRM sign-in and workspace-access guides for Administrator, Manager, Member and Read-only, plus separate administrator access grant, import preview/import, merge preview/merge, retention request/declined outcome and mobile follow-up paths.
- Added separate booking consent, pending reservation, rescheduling, changed-confirmation and reviewed-confirmation paths, plus assessment assignment, submission, professional observations and persona-specific status checks.
- Added checked incremental exports that reuse unchanged files and recover an interrupted PDF build without accepting stale output.
- Added adult-client intake guides for all five optional sections, first submission and updated submission, with close-ups distinguishing draft navigation from confirmed saving.
- Added service catalog guides separating review from confirmation, duration validation, fresh review after an edit and retained duplicate-code conflicts.
- Added separate L1–L4 responder closeout guides, the empty-queue check, closed-month headache-report guides with a privacy-withheld outcome, and persona-specific telehealth availability guides. All four export formats use checked fictional captures.
- Added checked synthetic sign-in close-ups and current availability notices, with dated captions and image integrity records. Updated the README, index, visual guide, FAQ and document register.
- Added offline export and validation tools, including editable PowerPoint checks and browser navigation, zoom, mobile-layout and PDF checks.
- Published the [wiki library front door](https://github.com/mykelu/mh-clinic-docs/wiki/Short-Deck-Library), Home, FAQ and sidebar updates in wiki commit `4eddd7502e98`; task/outcome examples were added in wiki commit `e810a74c6568` and service outcome guidance in `b06c51c`, intake paths in `3344a1d`, booking/assessment journeys in `284f8e4dbfa7`, native CRM roles/outcomes in `41b39aa2ca83`, Accounting book-access examples in `31593696b7f5`, journal/payroll outcomes in `611e4673d681`, bank reconciliation/correction guidance in `9fac36ffb6dd`, period workflows in `3a2dd77`, statutory preparation in `0ad23ff8dbae`, statutory role-access/prerequisite guidance in `892f0d65329a`, and assigned-appointment note lifecycle guidance in `15367d1a2620` with direct sidebar navigation in `1ef84373aab1`, followed by the psychologist/psychometrician/psychiatrist expansion in `377023472279`, and specialty prerequisite/nutrition-draft navigation in `e0fdf9a97abf`, followed by dedicated chart drafts and the screenshot index in `ac8dfd327d85`, then protocol-reference lifecycle guidance in `b1b836dd025a` and obligation-calendar roles/dated views in `9f11fc8fc28c`, followed by posted-document and internal-invoice states in `762fc9f6890f` and settlement-allocation history in `4a3e34093fec`.


## 26 November 2026: private vulnerability reporting enabled

- **Security reporting route (#4):** Enabled GitHub Private Vulnerability Reporting on `mykelu/mh-clinic-docs` and updated [SECURITY.md](SECURITY.md) (`MHD-POL-01`) to direct reporters to `security/advisories/new`.

## 25 November 2026: repository license notice and additional RBAC SVG contrast polish

- **Repository license notice (#3):** Added `LICENSE` (`Copyright (c) 2026 CML and MindMatters.asia. All rights reserved.`) and linked it from [README.md](README.md).
- **Additional SVG contrast polish (#7):** Darkened the remaining 5 muted `#64748B` cells on `#FAFAF8`/`#FFFFFF` rows in [`assets/visuals/role-rbac-isolation-matrix.svg`](assets/visuals/role-rbac-isolation-matrix.svg) to `#475569`, raising its measured minimum contrast from `4.55:1` to `5.24:1` ([ACCESSIBILITY.md](ACCESSIBILITY.md)).

## 25 November 2026: WCAG SVG contrast audit, screenshot provenance, verified crisis hotlines, and Filipino/Taglish drafts

- **WCAG 2.2 AA SVG contrast audit & fix (#7):** Measured all 399 text elements across all 8 SVG diagrams; darkened two muted cells in `assets/visuals/role-rbac-isolation-matrix.svg` (`#64748B` → `#475569` on `#EEF2FF`, `4.26:1` → `6.77:1`) so 100% of SVG text passes `>= 4.55:1`; recorded exact per-diagram contrast ratios and 59-PNG zoom/resolution findings in [ACCESSIBILITY.md](ACCESSIBILITY.md).
- **Screenshot capture provenance & refresh checklist (#8):** Recorded the 24 November 2026 synthetic capture date, application baseline, and pending re-captures in [VISUAL_GUIDE.md](VISUAL_GUIDE.md), and added a release screenshot-refresh rule to [CONTRIBUTING.md](CONTRIBUTING.md).
- **Verified Philippine National Crisis Hotlines (#6):** Verified `911`, `NCMH 1553`, `In Touch`, and `Hopeline PH` against official DOH, DILG, eHotlines, In Touch, and DSWD pages on 25 November 2026 (PHT) and added a source-cited reference table (pending clinical reviewer confirmation) in [Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md), linked from the [Executive Deck](decks/01-executive-introduction-deck.md) and [Glossary](GLOSSARY.md).
- **Draft Filipino/Taglish editions (#10):** Added [Pagsisimula (`GETTING_STARTED_FIL.md`)](GETTING_STARTED_FIL.md) (`MHD-HOW-04`) and [Gabay ng Persona 09 (`personas/09-client-patient-and-guardian-fil.md`)](personas/09-client-patient-and-guardian-fil.md) (`MHD-PER-11`), marked **needs native-speaker review**, and linked both from [README.md](README.md), [FAQ.md](FAQ.md), and [DOCUMENT_REGISTER.md](DOCUMENT_REGISTER.md).

## 25 November 2026: helpline visual guidance

- Labelled the existing passcode screenshot as a feature-enabled view. The client guide, visual index, Manual 07 and Lab 09 now distinguish it from the unavailable view without treating it as a started session.

## 25 November 2026: standards, wiki and consistency sweep

- Added [Documentation Standards](STANDARDS.md) (`MHD-REF-07`), binding for people and AI agents, plus agent entry points (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/docs.mdc`, `.github/copilot-instructions.md`), a pull request template with a documentation checklist, and optional local lint and link-check configurations.
- Reconciled `WP-` numbers in the persona guides, training labs, onboarding checklist and manuals with the Master PRD numbering (`WP-01`–`WP-32`); removed codes that had no matching work package.
- Removed duplicate route rows in Persona Guides 02, 05, 06 and 08.
- Aligned Persona Guide 06 and Lab 06 with the Certified Medical Acupuncturist (`CMA`) role and its acupuncture screens.
- Added Previous / Next footers to every root page.
- Corrected the helpline acuity order in Persona Guide 07 to match the platform (`L1` is imminent life safety, `L4` is informational).
- Published the [project wiki](https://github.com/mykelu/mh-clinic-docs/wiki) (19 pages plus sidebar and footer; wiki commit `8165b05`): home page, getting started, one page per role, a role-based FAQ and troubleshooting page, glossary, features overview, training index, security and privacy contacts, and a changelog.

## 25 November 2026: navigation, accessibility and onboarding

- Added [Getting Started](GETTING_STARTED.md) with reading paths by role and time available.
- Added a [FAQ](FAQ.md), a [Contributing and Style Guide](CONTRIBUTING.md), an [Accessibility Statement](ACCESSIBILITY.md) and a [Document Register](DOCUMENT_REGISTER.md).
- Added a Doc ID line (ID, Diataxis type, audience, revision date) to every page.
- Added Previous / Next footer navigation across decks, manuals, persona guides and training.
- Added Agenda and Summary & Next Steps sections to all three decks.
- Added `<title>` and `<desc>` to all eight SVG diagrams.
- Corrected the glossary definition of `CMA` (Certified Medical Acupuncturist).

## 24–25 November 2026: route and consistency pass

- Aligned screen paths with the application, added the glossary and `SECURITY.md`, and described the gated helpline flow in Lab 09 and Persona 09.
- Added the Data Protection Officer contact.

## 24 November 2026: initial publication

- Published the manuals, persona guides, training labs, decks, synthetic screenshots and architecture diagrams.


---

← Previous: [Document Register](DOCUMENT_REGISTER.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Knowledge Base Home](README.md) →
