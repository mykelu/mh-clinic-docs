# Visual Guide Review

> **Navigation:** [Knowledge Base Home](README.md) · [Short Deck Library](decks/04-persona-feature-library.md) · [Process Findings](PROCESS_FINDINGS.md)
>
> **Doc ID:** `MHD-REF-11` · **Type:** Reference · **Audience:** Engineering, Solutions and documentation maintainers · **Revised:** 6 December 2026 · All examples use synthetic data.

The Elephant-Goldfish review checked how readers choose a guide, whether the instructions and evidence support the stated outcome, and whether maintainers can reproduce the checks. Fresh reviewers performed the initial scope review, comprehension review, design, structure and style review, a second scope review and implementation readiness review.

## 1. Coverage and evidence

| Application | Paths in the current plan | Checked and exported |
| :--- | ---: | ---: |
| Clinic | 1,515 | 1,515 |
| Accounting | 366 | 366 |
| CRM | 87 | 87 |
| Total | 1,968 | 1,968 |

Each row represents one application, persona, route, task and outcome. Checked outcomes include a completed action, a scoped read, or a confirmed unavailable action. All 1,968 guides have Markdown, browser HTML, six-page PDF and editable PowerPoint exports. The screenshot manifest has 8,024 reviewed files, including supporting crops and repeated content captured for different examples. Additional cases can be added as Engineering and Solutions identify them. [Coverage and formats](decks/persona-features/coverage.csv) · [Screenshot index](decks/persona-features/screenshots.md)

The whole-library checks verified the expected files, references, capture hashes, HTML slide and image sequences, PDF page counts and title text, plus editable PowerPoint parts and relationships. Goldfish reviewers also read sample guides and inspected their captures and export content across all three applications. Visual sampling, live workflow checks and structural verification establish different evidence. LibreOffice was used for presentation previews (`F-001`, `F-002`, and `F-004` generator fixes verified on regenerated samples `0926`, `0981`, `1006`, `1370`, `1386`; `F-003`/`F-112` wide-strip framing updated across 800 banner captures). Native Microsoft PowerPoint viewing remains open. [Guide build notes](decks/04-persona-feature-library.md#maintain-this-library) · [Viewer finding F-001](PROCESS_FINDINGS.md#f-001)

## 2. Findings and actions

| ID | Priority | Finding and next action | Disposition |
| :--- | :--- | :--- | :--- |
| EGM-01 | High | The finder missed existing guides when readers entered common phrases or exact IDs. Readers also had overlapping starting points. Search by independent words or exact document ID. Match the application, book grant or workspace role before selecting a task. [Getting Started](GETTING_STARTED.md) | Updated in this review |
| EGM-02 | High | The FAQ and library said paths were pending after the current plan was complete. Use the current plan count, measured screenshot records and an empty result that reflects the selected scope. [FAQ](FAQ.md) · [Coverage](decks/persona-features/coverage.csv) | Updated in this review |
| EGM-03 | High | The old guardian entry treated case linkage as access to the child’s portal. Staff had verified the child case while intake and preparation still required a clinic handoff. Verify the intended staff-side endpoint before promising a completed submission, decline or handoff. [Guardian guide](personas/09-client-patient-and-guardian.md#checked-guardian-appointment-and-verification-handoffs) · [Finding F-296](PROCESS_FINDINGS.md#f-296) | Reader guidance updated (`mh-clinic` UI updated in `PF-06`; post-fix recapture open) |
| EGM-04 | High | Joining instructions omitted the checked January 2027 native video boundary. Risk triage requires an active brand designation and verified sign-in. Ask the company administrator to confirm the distinct desk account and current access. The coordinator workspace does not establish responder receipt of an alert. [Pilot example](decks/persona-features/0023-adult-client-not-available-in-the-january-2027-pilot.md) · [Safety guide](personas/07-case-manager-and-safety-responder.md) · [Triage F-298](PROCESS_FINDINGS.md#f-298) · [Desk access F-301](PROCESS_FINDINGS.md#f-301) | Reader guidance updated (`mh-clinic` scope banner/desk loader merged in `PF-05`; post-fix recapture & operational grant open) |
| EGM-05 | High | The gallery could label a staff capture by its guardian guide audience. Some result slides show an in-app table or prerequisite picture for a result checked by reading a download, verifying a state after reload or observing another role. Label the guide audience and capture account separately. Document what the picture proves and what needs a separate evidence reference. [Screenshot index](decks/persona-features/screenshots.md) · [CRM example](decks/persona-features/0443-crm-read-only-download-a-scoped-crm-pipeline-csv-as-read-only.md) | Gallery updated; `evidence_note` annotations added across 18 sampled download/unlinked-guardian captures on Slide 5 & gallery (`photo-selections.json`) |
| EGM-06 | High | The CRM 0443 PDF cover clipped two agenda items. Earlier screen checks missed print geometry, while the walkthrough steps remained on their own pages. The full print geometry scan found 727 covers with agenda content in the footer area, including 531 with content beyond the page edge. GCP QA rebuilt all 727 affected PDFs. Each has six pages and all three agenda labels. On pages 2–6, the extracted text, rendered pixels at 72 dpi and public link targets matched the original files. Use the downloaded PDF for the verified print layout. Printing from the browser presentation still uses its original layout. [CRM guide](decks/persona-features/0443-crm-read-only-download-a-scoped-crm-pipeline-csv-as-read-only.md) | 727 downloaded PDFs repaired and verified |
| EGM-07 | Medium | The title checker rejected two correct PDFs with the phrase **privacy-withheld** wrapped at its hyphen. Keep exact title comparison and read page layout when a title wraps. [Format check](decks/build/check-formats.py) | Fixed and rerun |
| EGM-08 | Medium | Generic result and closing copy can imply a task or transfer already succeeded. Use task-specific recovery and preserve the selected record. The held-guardian example establishes **On hold** and its observed controls. [Finding F-005](PROCESS_FINDINGS.md#f-005) · [Finding F-066](PROCESS_FINDINGS.md#f-066) | Resolved in shared Slide 1/5/6 copy & acronym formatting across 1,968 decks (`render-library.mjs`) |
| EGM-09 | Medium | Readers needed direct links for transitions between Bookkeeper and Finance approver and between CRM and Accounting. Link the receiving role, its required grant and the supplied reference. The cross-application examples use separately prepared synthetic records. [Accounting journal](manuals/08-accounting-invoicing-and-payouts.md#isolated-role-opening-journal-and-register-paths) · [CRM party reference](manuals/09-crm-inquiries-and-outreach.md#continue-an-accounting-party-reference) | Manual links added; direct Slide 6 & summary cross-role continuation links added across 15 handoff decks (`catalogue.json` + `render-library.mjs`) |
| EGM-10 | Medium | Partial emphasis can split an exact UI label. Some sign-in guidance assumes a selected client before explaining that prerequisite. Review whole-label formatting and move each prerequisite beside the first affected step. [Findings F-007 and F-019](PROCESS_FINDINGS.md#f-007) · [Staff sign-in sample](decks/persona-features/0006-coordinator-choose-a-staff-sign-in-method.md) | Resolved in formatter across 1,968 decks (`render-library.mjs` word-boundary `uiText`) |
| EGM-11 | Medium | The wiki and some generated glossary links used the PR `#18` draft branch. After `PR #18` merged to `main`, switch wiki and export glossary links (`803` entries) to canonical `main` paths, rebuild affected exports, record the wiki revision, and leave native PowerPoint (`F-001`) + post-`Gate 35` UI recaptures (`F-019`) tracked separately. [Documentation standards](STANDARDS.md#12-links) · [Merged PR #18](https://github.com/mykelu/mh-clinic-docs/pull/18) · [Tracking issue](https://github.com/mykelu/mh-clinic-docs/issues/17) | Canonical `main` links applied on wiki & all 1,968 exports; native PowerPoint & post-fix UI recaptures remain open |
| EGM-12 | Low | Independent reviewers needed an explicit definition of coverage, exact input and evidence paths, repeatable release checks, and a way to trace duplicate findings. Record the evidence per revision and reuse finding IDs for repeated issues. FAQ role headings could make later questions easier to find. [Document register](DOCUMENT_REGISTER.md) · [Process observations](decks/persona-features/process-observations.csv) | Release checks documented; all 261 flat Q&As in [FAQ](FAQ.md) grouped under 9 role/domain headings with a top index |

## 3. Repeat the release checks

Use the QA documentation workspace. Record the exact docs and wiki revisions and the affected guide IDs before generating anything. Preserve each existing plan key, document ID, filename and role unless the change explicitly migrates the guide and its links. The original review used docs revision `83aae71075d81a705930c345fb707c781392fd02` and wiki revision `d9c6aec7774b1f807b11776ec23aae2c063b923f`. [Document register](DOCUMENT_REGISTER.md) · [Coverage decisions](decks/persona-features/coverage-decisions.json)

From the repository root, run the index generators and the format checker in the documentation environment. Set `WIKI_CHECKOUT` to the checked-out wiki directory. The PDF checker uses Poppler. The browser and PDF tasks also need the repository’s Playwright Chromium tools.

```sh
node decks/build/render-index.mjs .
node decks/build/render-screenshot-index.mjs .
python3 decks/build/check-formats.py . --wiki "$WIKI_CHECKOUT"
```

Expect all 1,968 guide rows and 8,024 reviewed image hashes for this release. The format checker must report zero failures. For a new release, use its recorded plan and manifest counts. The screenshot status records required phases. Action guides need entry, form and result. Review guides require entry. A handoff or download can have separate QA evidence beyond the picture on the slide. [Screenshot manifest](decks/persona-features/photo-selections.json) · [Process observations](decks/persona-features/process-observations.csv)

In the browser index, select the application and persona. Search for `guardian booking` as a Front desk coordinator and find 1678. Search for `child portal` as a Parent or guardian and find 1572. Search for `bookkeeper opening journal` as an Accounting bookkeeper and find 0466. Search for `manager contact import` as a CRM manager and find 0421. Check the four format links and the exact document ID search. In the gallery, verify that guide 1960 names the guardian as the primary guide persona and authorized Clinic staff as the capture account. [Browser index](decks/persona-features/index.html) · [Screenshot gallery](decks/persona-features/screenshots.html)

For changed print covers, pass the affected stems as a JSON list to `node decks/build/render-pdf.cjs . affected-stems.json`. Check all three agenda labels and the footer on the printed first page. Recheck the six page count, original walkthrough content and public hyperlinks. Inspect a long cover from each application and the known 0443 regression case. The full library generator’s cache can rebuild more files when a shared renderer changes. Review the affected file list before committing. [Build notes](decks/04-persona-feature-library.md#maintain-this-library)

## 4. Handoff

Use the findings register and the complete process observation ledger to reproduce a workflow. Prioritize guardian handoffs, triage designation and desk access, and the evidence a reader needs to tell permission, a queued action and a completed result apart. Keep application changes and release approval in their respective workstreams. [Process findings](PROCESS_FINDINGS.md) · [Sortable findings](decks/persona-features/process-findings.csv) · [Process observations](decks/persona-features/process-observations.csv)

---

← Previous: [Process Findings](PROCESS_FINDINGS.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Short Deck Library](decks/04-persona-feature-library.md) →
