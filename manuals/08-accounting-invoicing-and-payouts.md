# Manual 08: Accounting, Invoicing & Journal Mapping

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Scheduling & HMO Operations](02-scheduling-and-hmo-operations.md) · [BI & Reports](06-reporting-and-analytics-guide.md) · [Finance Persona Guide](../personas/08-hmo-billing-and-finance-officer.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-MAN-08` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Scope of MH-Clinic Accounting & Financial Controls

MH-Clinic provides **clinic-grade financial operations, HMO/sponsor invoicing, journal account mapping, cancellation/refund governance, and AR/clinician payout reconciliation** tailored for Philippine multi-brand clinics (`MindWell.PH`, `Aventus`) while keeping non-billable institutional programs (`ABC Bank IHC`, `billing.operating_mode = 'in_house_non_billable'`) strictly isolated.

> [!NOTE]
> **ERP Boundary:** MH-Clinic manages operational billing, Statement of Account (SOA) cutoffs, Sales Invoice (SI) drafts, journal account mapping, and payout reconciliation. General-ledger tax filing and external payroll are exported via accounting reconciliation reports (`R28`) rather than replacing external ERP software.

| Capability | Primary Route / API | Primary Owner |
| :--- | :--- | :--- |
| **HMO Payer Review & Accounting** | `/admin/hmo-payer-review` | `BILLING` / `ADMIN` |
| **HMO Invoices & Journal Accounts** | `/api/admin/hmo-invoices`, `/api/admin/hmo-journal-accounts`, `/api/admin/hmo-invoice-document-terms` | `BILLING` / `ADMIN` |
| **Sponsor Invoicing** | `/admin/workflows` (`sponsor-invoice-editor`) | `BILLING` / `ADMIN` |
| **Staff Payments & POS** | `/staff/payments` | `FRONT_DESK` / `BILLING` |
| **Cancellations & Refunds** | `/admin/cancellation-refunds` | `BILLING` / `BRANCH_ADMIN` |
| **AR & Payout Reconciliation (`R28`)** | `/staff/reports/ar-payout-reconciliation` | `BILLING` / `ADMIN` |

---

## 2. HMO Payer Review, Statement Cutoffs & Invoicing (`/admin/hmo-payer-review`)

The Payer Review workspace (`payer-review-workspace`) coordinates the end-to-end financial lifecycle for institutional and HMO payors:

```mermaid
flowchart LR
    A["1. Signed Encounter<br/>+ Verified LOA"] --> B["2. Statement Cutoff<br/>(statement-cutoff)"]
    B --> C["3. Commercial & Document Terms<br/>(commercial-terms / invoice-document-terms)"]
    C --> D["4. Invoice Draft & Journal Mapping<br/>(invoice-draft / hmo-journal-accounts)"]
    D --> E["5. Remittance Evidence & BIR 2307<br/>(remittance-evidence)"]
    E --> F["6. Accounting Status & Saved Statements<br/>(accounting-status / saved-statements)"]
```

### 2.1 Key Sub-Modules in `/admin/hmo-payer-review`
1. **Statement Cutoff (`statement-cutoff`):** Groups eligible, clinician-signed encounters by billing period and payor cutoff date.
2. **Commercial Terms (`commercial-terms`) & Document Terms (`invoice-document-terms`):** Applies contracted HMO tariffs, volume pricing (`volume-invoice-preview`), payment terms, and invoice footer/tax disclosures.
3. **Invoice Draft (`invoice-draft`):** Generates structured Statement of Account (`SOA`) / Sales Invoice (`SI`) drafts before final posting.
4. **Journal Account Mapping (`/api/admin/hmo-journal-accounts`):** Maps revenue, HMO receivable, withholding tax (`BIR 2307`), and discount lines to standardized chart-of-accounts codes.
5. **Remittance Evidence (`remittance-evidence`):** Attaches payor remittance advices and `BIR Form 2307` creditable withholding tax certificates to close open receivables.
6. **Accounting Status & Saved Statements (`accounting-status`, `saved-statements`):** Tracks posting state (`DRAFT` → `ISSUED` → `PARTIALLY_PAID` → `RECONCILED`) with immutable audit history.

---

## 3. Self-Pay POS, Senior/PWD Discounts & Refunds

### 3.1 Point-of-Sale Collections (`/staff/payments`)
- Collects self-pay consultation, assessment, and co-pay balances (`CASH`, `CARD`, `GCASH/MAYA`, `BANK_TRANSFER`).
- Enforces **Senior Citizen (`RA 9994`)** and **PWD (`RA 10754`)** statutory calculations: **12% VAT removal + 20% discount** on eligible services.

### 3.2 Cancellation & Refund Governance (`/admin/cancellation-refunds`)
- **Cancellation Financial Manager:** Applies branch policy windows for late cancellations and no-shows.
- **Refund Funding Review:** Requires documented reason codes and supervisor/finance dual-approval before releasing refunds or credit memos.

---

## 4. AR Aging & Clinician Payout Reconciliation (`R28`)

Open **`/staff/reports/ar-payout-reconciliation`** (Turnkey Report **`R28`**) to reconcile:
- **Accounts Receivable Aging:** `0–30`, `31–60`, `61–90`, and `90+` day buckets across Self-Pay, HMO, and Corporate Sponsor accounts.
- **Clinician Payouts:** Matches collected/settled encounters against clinician revenue-share or per-session fee schedules.
- **Accounting Export:** Produces clean, auditable period summaries for external bookkeeping and tax reconciliation.

## 5. Connected Accounting examples

These captures show the separate Accounting workspace, not the Clinic payer desk or a live journal.

### Configure book settings and currency

![Accounting book settings showing PHP base currency, Asia/Manila time zone, fiscal year start, and revision 1](../assets/screenshots/accounting-book-settings.png)

*Synthetic operator-training capture, November 2026. Confirm base currency (`PHP`), time zone (`Asia/Manila`), and books start date before posting opening balances.*

### Validate opening rows and reconcile posted opening balances

![Accounting opening import shows two accepted rows, equal debit and credit, and no journal saved](../assets/screenshots/accounting-validate-opening-rows.png)

*Synthetic operator-training capture, November 2026. Read the row checks and totals before deciding whether to save as an opening draft. Validation does not save or post a journal.*

![Accounting opening balance reconciliation showing zero account differences between source workbook rows and the posted opening journal](../assets/screenshots/accounting-opening-reconciliation.png)

*Synthetic operator-training capture, November 2026. Independent sign-off verifies zero differences between the source workbook and posted opening entries.*

### Review a journal before approval

![Accounting approval dialog showing the synthetic book, journal amount, reason field and Approve journal button](../assets/screenshots/accounting-review-journal-approval.png)

*Synthetic operator-training capture, November 2026. The assigned approver checks the book, date, amount and reason. This dialog shows the review before approval, not a posted entry.*

### Match bank statements, check period close readiness, and review cash flow

![Bank statement line matching dialog pairing an unmatched PHP 25.00 statement movement with its posted bank transfer line](../assets/screenshots/accounting-bank-match-review.png)

*Synthetic operator-training capture, November 2026. Pair each bank statement movement with its exact posted ledger entry before running period-close checks.*

![Reconciliation and close workspace listing readiness checks and audited close and reopen history](../assets/screenshots/accounting-period-readiness.png)

*Synthetic operator-training capture, November 2026. Verify zero unposted journals and zero unmatched bank movements before closing an accounting period.*

![Accounting Transactions and reports screen showing guided transaction entry alongside a PHP cash flow report](../assets/screenshots/accounting-cash-flow.png)

*Synthetic operator-training capture, November 2026. Confirm the book, date window, and branch filter when reviewing operating cash movement and ending balances.*

## Obligation calendar record examples

The [short deck library](../decks/04-persona-feature-library.md) separates owner and finance administrator scheduling, sourced deadline changes and internal completion records. Five additional grant combinations have their own read-only calendar, empty-overdue, completed-history and past-cutoff examples. Applying an earlier cutoff changes the view of recorded evidence and removes operator actions at that cutoff; returning to today retains the same book grants. These fictional examples do not calculate statutory deadlines, submit filings or verify agency acceptance. Confirm legal requirements with a lawyer or the [Data Protection Officer](../GLOSSARY.md).

## Posted document evidence and internal invoices

The [short deck library](../decks/04-persona-feature-library.md) distinguishes registering a posted payable or receivable from reviewing an unissued draft and recording a permanent internal invoice number. A cancelled browser confirmation retains the unnumbered draft; confirmed numbering persists after reload as an internal accounting copy. Separate guides cover dated aging, empty earlier cutoffs, review-grant boundaries and unsaved credit/refund guidance. Those guidance views do not demonstrate a posted credit, refund or saved settlement allocation. Internal numbering is not proof of customer delivery or statutory issuance; confirm legal requirements with a lawyer or the [Data Protection Officer](../GLOSSARY.md).

## Saved settlement allocations and rejected attempts

The [settlement decks](../decks/04-persona-feature-library.md) show a fictional PHP 2.00 credit, PHP 10.00 receipt and PHP 3.00 refund against a PHP 17.00 receivable, leaving PHP 8.00 open. A separate PHP 5.00 supplier payment leaves PHP 10.00 of a PHP 15.00 payable. Native rejection examples distinguish an amount above a posted journal line’s availability from a refund without recorded cash settlements. Exhausted receipt choices, actor-specific history and the unchanged original internal invoice total have separate guides. These actions allocate posted evidence; they do not initiate external transfers or establish customer issuance.

## Finance Intake review and retained journal evidence

The [Finance Intake decks](../decks/04-persona-feature-library.md) distinguish mapping a fictional source to an existing branch, manually staging its event, independent acceptance or rejection and linking matching posted evidence. Exact-source queries retain the selected receipt-view scope; an accepted receipt can be absent from the pending-review view or have no eligible journal match. Separate guides prepare and post a native reversal, inspect both evidence links, save a reasoned replacement and review two retained history entries. The separate rejection example uses another fictional source record. Staging, acceptance and evidence linking do not demonstrate an external delivery or cash collection.

## Source pause, resumption and history

The [source-control decks](../decks/04-persona-feature-library.md) separate a reasoned pause, source-specific staging choices, a reasoned resumption and read-only inspection of retained status history. Existing staged receipts remain available while the source is paused. The paused source is excluded from manual-staging choices until resumption; another open mapping remains available in this fictional example. Resume only after the responsible owner clears the source issue. The examples do not demonstrate external delivery, receiver status lookup or automatic retry.

## Opening import checks and independent reconciliation

The [opening-import guides](../decks/04-persona-feature-library.md) distinguish pasted-row checks, file-header recovery, formula replacement and changed-input invalidation from saving a checked opening draft. A successful check explicitly saves no journal. Reconciliation requires the original batch reference and verified source rows against a posted opening journal; a draft alone is not enough. Equal totals with changed source rows have their own warning and no independent-signoff control. Separate guides check the downloaded reconciliation’s scope and record independent evidence that remains visible after a fresh comparison and in the posted journal. The examples do not demonstrate external filing or audit certification.

## Receipt periods, current status and export scope

The [receipt-period guides](../decks/04-persona-feature-library.md) compare the same event-date range before and after separate source reviews, while retaining collection and refund amounts as distinct groups. Empty periods and reversed-range recovery have separate guides. A review-only account can read the comparison without its download control; the export example begins with both Finance approver and Auditor grants already configured. The checked file names the book and period, preserves all five fictional group rows and states that status is current at export. These source-event totals are not a historical status snapshot or proof of external cash settlement.

## Isolated Finance Intake access

The [access guides](../decks/04-persona-feature-library.md) separately verify owner-only, Finance administrator-only and Auditor-only access in the selected book. Owner and Finance administrator cases offer source-configuration controls without staging or independent receipt review; the Auditor case reads the existing mapping and Pending receipt without those controls. An offered opening-balance comparison is separate from source-review authority. Mapping creation and staging occur before these access examples and do not establish the current role’s authority to perform them.

## HMO settlement preparation, review and posting

The [settlement guides](../decks/04-persona-feature-library.md) distinguish a missing posted receivable and a mismatched-file stop from saving a matching settlement draft. The preparer’s unavailable review control has its own guide; another authorized account records independent evidence review, leaving the journal **Review recorded** until a separate posting action. In the fictional example, posting retains payment 980 and credit 20 minor units against the 1,000-minor-unit receivable, leaving zero open. The matching file is a synthetic fixture, not a demonstrated Clinic export, real deposit confirmation or verified tax certificate.

## Separate HMO settlement with no withholding

Three [no-withholding guides](../decks/04-persona-feature-library.md) follow a separate fictional receivable with a 1,000-minor-unit PHP deposit and zero withholding. Preparation leaves **Withholding receivable account** unselected; independent review requests a **Review reason** without certificate fields. Posting retains cash debit and receivable credit of PHP 10.00, with one payment allocation and zero open balance. The earlier withholding example remains separate. These conditional controls do not determine legal withholding treatment or authenticate a real deposit; the matching file is a synthetic fixture rather than a demonstrated Clinic export.

## Current collection and refund status lookup

The [integration-status guides](../decks/04-persona-feature-library.md) read exact fictional collection and refund sources on `/admin/integration-status`. **No receipt**, **Received**, **Posted**, **Reconciled** and **Reversed** are separate current observations. **Posted** describes a linked posted journal with bank reconciliation pending; **Reconciled** describes bank lines of that linked journal matched to a reconciled statement. **Reversed** directs the reader to Accounting journal history after a separate fictional correction.

A refund uses its numeric source ID or `manual-refund:` reference; a collection uses its numeric ID or `manual-payment:` reference. Local prefix validation and recovery after a simulated temporary destination failure have separate guides. Lookup does not execute a refund, record payment, post or replace a journal, perform bank reconciliation or independently authenticate a real bank transfer. The captured account’s administrator, coordinator and professional grants are explicit.

## Native book-configuration guides for two distinct access scopes

Fourteen [configuration guides](../decks/04-persona-feature-library.md) use an organization owner without additional book-role grants and a different member with only a Finance administrator grant for the selected book. Both native access views permit configuration and have no ledger-reading grant in these examples. The owner saves the initial training configuration; the later Finance administrator sequence updates that same book. Their captured revisions are successive current states, not independent historical snapshots.

Separate guides cover unsaved settings preparation, rejected time-zone feedback and explicit settings save/reopened values. The rejected attempt preserves its draft and current revision. Branches, future-reference numbering, reporting dimensions and the declared filing profile each have their own native prepared form, record receipt and retained-value check for each account scope.

The owner example uses a July fiscal start and 1 July 2026 books start, while the administrator example uses January and 1 January 2026. Both retain PHP, Asia/Manila and English after reopening. Fictional branch, numbering and category values are configuration examples rather than choices for real books. Accounting branches are separate from Clinic brands. Numbering examples do not issue an invoice, dimensions do not classify existing transactions, and filing declarations do not independently verify registration, submission, acceptance or legal compliance.

The library also maps the owner’s source-discovered creation and role-grant controls to the existing checked first-book creation and Bookkeeper-only grant tasks. That mapping does not infer Finance administrator creation or other role-grant scenarios.

## Native posting-rule authorship and independent publication

Twenty [posting-rule guides](../decks/04-persona-feature-library.md) verify an organization owner without additional book-role grants, a Finance administrator-only author on a separate book and a Finance approver-only reviewer without ownership. The author scopes permit drafts without ledger reading or publication; the reviewer permits independent publication and ledger reading without draft authorship. Book settings and access are configured as prerequisites. Native field close-ups use separate synthetic unsaved replays so the threshold/date and provenance/save regions stay legible.

Each author prepares an unsaved fictional proposal, saves and reopens Draft, reads the independent-publication boundary, compares samples below and at the threshold, and withdraws the initial proposal with a retained reason. A separate later proposal with the same threshold is published by the reviewer. The owner and administrator examples use separate training books; neither initial withdrawn proposal becomes the published replacement.

The owner examples use 5,000 PHP minor units (PHP 50.00), with samples of 4,999 and 5,000. The administrator examples use 7,000 PHP minor units (PHP 70.00), with samples of 6,999 and 7,000. At-threshold comparisons require draft approval, while below-threshold comparisons do not. All captured comparisons precede publication and report no published rule on the proposed date. These values are fictional policy examples and do not create or post journals.

The reviewer’s own guides inspect withdrawn history, compare the owner-book replacement, publish it with a separate review reason, inspect retained Published evidence and distinguish the current empty review queue from All versions. Each author and the reviewer also load a dated published-rule summary. Those current reads are not immutable historical snapshots or external certification; dates, sources and reasons do not establish a real finance policy. Native version history labels recorded timestamps in [Coordinated Universal Time (UTC)](../GLOSSARY.md); guide revision and capture dates use Philippine Time.

## Chart configuration and exact-role ledger access

Nine [chart and access guides](../decks/04-persona-feature-library.md) use Synthetic Ledger Access Training with five separate actors. The organization owner has no additional book grants. Finance administrator, Bookkeeper, Finance approver and Auditor each have only their named book role. Book creation and grants are prerequisites; public member IDs are hidden.

The owner adds **SYN100 · Synthetic training cash** with Asset category and Debit normal balance. A separate Finance administrator adds **SYN600 · Synthetic training expense** with Expense category and Debit normal balance. Both leave the optional semantic alias blank, select **Add account**, read **Account added.** and reopen to verify **Active**. These are fictional chart examples, not accounting-policy advice; neither save creates a journal.

A separate Finance administrator guide opens 1–30 April 2027 and verifies **Accounting period opened.** followed by the retained **Open** period. These fictional dates are not the current period or a reporting deadline. Review close readiness and period closing remain separate tasks.

Bookkeeper, Finance approver and Auditor each have a chart-reading guide: the two existing active accounts are visible, and **Journals** reports that no journals are recorded for this book. Their isolated views do not offer account, period or health maintenance organization ([HMO](../GLOSSARY.md)) mapping configuration. The Bookkeeper boundary guide shows the mapping explanation without mapping inputs and a separate blank **Prepare a journal** form. Its native currency prerequisite must be completed before guided amounts; no journal preview is performed here.

The Finance approver boundary guide shows **Recent journals** and **Needs my approval** without preparation controls. It does not select an approval view or approve a journal. Auditor sees the empty recent list without preparation, approval-navigation or transaction-confirmation controls. These empty-book inspections do not establish how populated journal rows look. Journal preview, eligible review, posting and a posted register remain separate lifecycle paths.

## Isolated-role opening journal and register paths

Thirteen [journal and register guides](../decks/04-persona-feature-library.md) use separate Bookkeeper, Finance approver and Auditor actors, each with only its named book grant and no ownership. The synthetic book’s PHP currency, 30 November 2026 start date, numbering, two chart accounts, open period and independently published fictional posting rule are prerequisites. This fictional rule requires independent review for the illustrated PHP 100.00 opening journal; its threshold is not accounting-policy advice.

The Bookkeeper’s native editor separates missing-line feedback, a PHP 0.01 difference and corrected balanced previews from explicit saving. Changing the memo clears the previous preview and **Save balanced draft** control. A fresh preview still creates no journal. **Save balanced draft** has its own receipt and reopened draft readback, with independent approval still required.

The separate Finance approver opens **Needs my approval**, expands **View journal lines**, checks the exact fictional accounts and amounts, and prepares a reason for that journal. **Approve journal** records an explicit review. The reopened journal retains the approval and reason while remaining draft. The Bookkeeper separately opens **Ready to post**, checks **Confirm posting**, posts explicitly and reopens the same posted journal with two lines and separate author/reviewer history. Empty review and posting queues are scoped to those current views.

Bookkeeper, Finance approver and Auditor each have a native **Posted journal register** guide with explicit 30 November 2026 boundaries. The current row identifies the existing posted fictional journal and its PHP 100.00 journal total. No register read changes the financial record. An earlier range is empty; restoring the date returns the same journal. Reversed dates clear the prior result and require a start on or before the end before a request is sent.

Register row and empty-message close-ups use a separate exact-role fictional replay with matching dates, memo, amounts and query scope. Original full-context captures remain available. The account-filter example selects the fictional cash account and returns a journal that contains it. The displayed total belongs to the journal, not just the selected account’s lines, and is not an account balance. These paths do not demonstrate bank settlement, customer issuance or statutory filing. Earlier examples with ownership or combined grants remain distinct from these isolated-role captures.

The opening journal passes between two separately authorized roles. Follow the step that matches your book grant.

1. Bookkeeper · [Preview the opening journal](../decks/persona-features/0466-bookkeeper-preview-an-opening-journal-with-isolated-bookkeeper-access.md).
2. Finance approver · [Approve the reviewed opening journal](../decks/persona-features/0471-finance-approver-approve-an-opening-journal-with-isolated-finance-approver-access.md).
3. Bookkeeper · [Post the approved opening journal](../decks/persona-features/0472-bookkeeper-post-an-approved-opening-journal-with-isolated-bookkeeper-access.md).

## Five financial report types with isolated book access

Twenty-two [report and preview guides](../decks/04-persona-feature-library.md) use separate Bookkeeper, Finance approver and Auditor actors, each with only its named book grant and no ownership. A PHP book, two chart accounts, an open period and an independently published fictional policy are prerequisites. One independently reviewed opening journal already records cash debit and opening-equity credit of PHP 100.00 each on 30 November 2026. No income or expense journals exist in this fixture, and the cash account already has the `CASH` semantic alias.

Each role has a separate guide for each report type:

| Report | Training scope | Checked fictional result |
| :--- | :--- | :--- |
| **General ledger** | **From** and **Through**: 30 November 2026; all branches and accounts | Two posted PHP 100.00 opening lines, with a separate account-balance table |
| **Trial balance** | **As of** 30 November 2026; all branches | PHP 100.00 debits and PHP 100.00 credits agree |
| **Income statement** | **From** and **Through**: 30 November 2026; all branches | Zero income and expense totals; no posted activity in the detail table |
| **Balance sheet** | **As of** 30 November 2026; all branches | Assets PHP 100.00; liabilities PHP 0.00; total equity PHP 100.00; difference PHP 0.00 |
| **Cash flow** | **From** and **Through**: 30 November 2026; all branches | Opening cash PHP 0.00; opening adjustments and net change PHP 100.00; ending cash PHP 100.00 |

Report agreement describes the selected scope and its arithmetic. It does not certify a real valuation, establish bank settlement, close a period or submit a filing. Each reader also has an earlier-period guide: 1–2 January 2001 has no posted lines, and restoring 30 November 2026 returns the existing two lines without changing the journal.

The isolated Finance approver and Auditor views offer **Financial reports** without **Guided transactions** preparation. A separate Bookkeeper example prepares **Capital contribution**, date 30 November 2026, cash debit, equity credit, and 2500 PHP minor units, or PHP 25.00. Optional supplied-tax fields stay blank in this fictional preview; this does not decide real tax treatment. **Preview transaction** returns two balanced lines without saving a draft. Changing the memo clears the prior preview and save control; the refreshed preview still creates no journal.

Downloads, report comparisons, branch/account drilldowns, additional guided recipes and operational income or expense examples remain separate paths. These report guides run native reads; their offered export controls are not used to download a file.

## Exact-reader subledger and invoice paths

Eight [reader guides](../decks/04-persona-feature-library.md) use separate isolated Auditor and Finance approver grants without ownership. PHP settings, numbering, accounts receivable/payable control accounts, an open period and a published fictional posting policy are prerequisites. A separate Bookkeeper has posted and registered a PHP 17.00 receivable for Synthetic customer and a PHP 15.00 payable for Synthetic supplier on 30 November 2026. Both documents are due that day, have their original amounts open and have no settlements.

The Auditor’s current cutoff read shows matching subledger and general-ledger control amounts, zero differences and both aging amounts in **Current**. An earlier 1 January 2001 cutoff is empty; restoring the training date returns the documents. Separate reader-boundary guides show the available information without **Register document** or **Allocate settlement** controls. Agreement here concerns this selected fictional scope; it is separate from bank reconciliation, payments or document registration.

Each reader has separate unrecorded-draft and retained-internal-copy guides. Before numbering, **Sales invoice draft** says the document has not been issued and offers no **Record internal invoice** control to either exact reader. After a separate Bookkeeper records the internal copy, the same reader sees **Internal sales invoice**, internal number **INV-0001** and Original total PHP 17.00. Returning to the receivable retains its original and open PHP 17.00 amounts with no settlements. The offered print controls are inspected without printing; this sequence does not establish a download or customer issuance. Confirm statutory issuance requirements with a lawyer or the Data Protection Officer.

CRM handoffs, settlement creation, customer delivery and additional role combinations remain separate tasks.

## Payroll core with exact nonowner grants

Sixteen [payroll-core guides](../decks/04-persona-feature-library.md) use an isolated **Payroll operator**, a reviewer with both **Finance approver** and **Payroll operator**, and an isolated **Bookkeeper**. None of these actors owns the book. The operator has payroll preparation access without journal approval. The combined reviewer reads another author’s draft and records an independent review. An isolated Bookkeeper cannot open the illustrated Payroll content or cutoff, while its **Chart and journals** entrance remains available.

The fictional book’s PHP settings, chart accounts, open period and separately published training policy are prerequisites. **SYN-EMP-01 · Synthetic payroll employee** is entered with hire date 30 November 2026. Recording that same date as the employment end persists the date, while **Active** remains correct for the same inclusive cutoff. The employee is not deleted.

The pay-line example uses salary **1000**, allowance **250** and deduction **0** minor units: gross and net **1250**, or PHP 12.50. The chosen accounts are **SYN500 · Synthetic payroll expense** and **SYN210 · Synthetic net pay liability**, with **None** for the optional deduction-liability account. These are manually entered fictional amounts; the example does not calculate real wages, tax or contributions.

A first draft is retained. Repeating the overlapping employee and period produces conflict feedback without changing that draft. An explicit **Discard pay draft** command retains the original as discarded with a reason. A replacement for the same fictional period creates a new draft while the discarded history remains. The reviewer separately checks **Employee pay**, **Journal preview** and the retained independent review.

An approved payroll preview is distinct from a posted journal. The missing-match guide keeps the link unrecorded. A separate Bookkeeper then posts the exact expense-debit and net-pay-liability-credit evidence as a prerequisite; the reviewer selects it through **Matching posted journal** and records the link. The retained payroll state is **linked**, with its original amounts. The operator’s **Year-to-date posted pay** agrees with the one linked run; the offered statement controls are inspected without printing or downloading.

Both payroll actors have separate earlier-cutoff recovery guides. Selecting 1 January 2001 leaves the pay-run and annual-total lists empty while the employee remains listed. Restoring 30 November 2026 returns the same discarded and linked runs without a payroll recording command. Linked journal evidence does not establish wage payment, bank settlement or agency remittance.

Seven selected audit, employee-pay and annual-total close-ups come from a separately verified wider fictional replay of the same inputs and grants. Original form and status images remain unchanged. The overlap and missing-match guides explicitly identify short summaries captured at earlier retained readbacks, supported by unchanged before-and-after run reads; expanded context images remain available. Audit times are displayed in the captured browser’s stated time zone, without an asserted conversion.

## Supplied contribution previews and remittance evidence

Twelve [short contribution and remittance guides](../decks/04-persona-feature-library.md) use an isolated **Payroll operator**, an isolated **Finance approver** and an explicitly combined **Finance approver / Payroll operator** reviewer. None owns the book. Finance approver alone cannot open the illustrated Payroll content; its supported **Chart and journals** entrance does not add Payroll access. The successful saved-receipt reconciliation explicitly uses the combined reviewer.

**Preview contributions** accepts a supplied fictional schedule. The example JSON is `{"mode":"rate","floorMinor":"10000","capMinor":"50000","employeeBps":250,"employerBps":250}`. With monthly earnings **5000** minor units and preview currency **PHP**, the floor yields **250 employee**, **250 employer** and **500 total** minor units. A separate recovery guide shows invalid JSON feedback before any preview request and then a corrected preview. No employee, pay run, journal or receipt is saved by these previews. This is distinct from a reviewed statutory schedule; confirm applicable legal or regulatory requirements with a lawyer or the DPO.

The remittance examples have native fictional prerequisites: PHP settings, chart accounts, an open period and a separately published training policy. An operator prepares **SYN-EMP-02 · Synthetic deduction employee** with salary **1000**, allowance **250** and deduction **100** minor units, giving gross **1250** and net **1150**. A separate combined reviewer records independent review; a separate Bookkeeper posts the exact expense **PHP 12.50** debit, net-pay liability **PHP 11.50** credit and deduction liability **PHP 1.00** credit; the reviewer explicitly links that evidence. The deduction account is **SYN220 · Synthetic deduction liability**. These amounts are manually entered fictional data, not a statutory calculation.

**Compare payroll remittance** is separate from recording a receipt. An earlier 1 January 2001 comparison has zero matching linked runs and posted deductions; entered remittance **125** produces **-125** posted less remitted. The current one-day comparison for 30 November 2026 has one linked run, **100** posted deductions, **90** entered remittance and difference **10**, all in minor units. Both are scoped account, date and currency comparisons.

**Compare agency remittance** initially shows **100 unallocated** minor units and an unavailable difference. **Allocate posted deductions** records source **Synthetic allocation worksheet** with **SSS 40**, **PhilHealth 30**, **Pag-IBIG 20** and **Other 10**. The retained **Deduction allocation** totals the posted **100**. The run is no longer offered for another new allocation. The subsequent SSS comparison reads **40 allocated**, **35 entered**, **0 unallocated** and **5 difference**. Allocation is not a payment or a calculation of legally applicable contributions.

**Record agency remittance evidence** saves fictional **SYN-AGENCY-01**, SSS **40 posted / 35 remitted / 5 difference**. The combined reviewer’s **Reconcile recorded agency receipts** reads that exact account, period, currency and agency: **40 allocated / 35 recorded / 1 receipt / 0 unallocated / 5 difference**, without creating another receipt or changing payroll records.

**Record remittance evidence** separately saves **SYN-COMBINED-01**, Combined **100 posted / 90 remitted / 10 difference**. The Combined and SSS examples have different scopes; do not add them together as separate payments. **Correct remittance amount** changes the saved Combined evidence to **95**, with reason **Synthetic receipt rechecked** and retained **Originally recorded: 90 minor units** history. Posted deductions remain **100** and the corrected difference is **5**. The original linked payroll run and posted journal remain unchanged. Saving, comparing, allocating, reconciling or correcting synthetic evidence sends no bank transfer or agency submission and establishes no external receipt acceptance.

Seven focused form-field close-ups come from a separately verified native replay of the same fictional inputs and grants. They make the slide fields readable; original full prepared forms remain supporting context and original result images remain unchanged.

## Reviewed contribution previews and current designation

Twelve [reviewed-contribution guides](../decks/04-persona-feature-library.md) use an isolated **Finance administrator**, an isolated **Finance approver** and an isolated **Payroll operator**, without ownership. The same Finance approver later acts as designated statutory reviewer after a separate owner records a synthetic qualification reference and current designation. This designation is distinct from the book grant; no standalone statutory-reviewer grant or Payroll operator grant is added to the reviewer account. No real professional qualification is established by the fictional references.

The Finance administrator creates **SSS · Synthetic contribution training edition** with **Synthetic training source only**, verification and effective-from date **30 November 2026**, no end date and applicability **Fictional preview training only**. The retained draft first requires a contribution schedule. The same author attaches `{"mode":"rate","floorMinor":"10000","capMinor":"50000","employeeBps":250,"employerBps":250}` before independent review. The native saved-rate value column wraps the final zero of **10000** and **50000** onto a second line; captions give the complete integers and the saved numbers are unchanged. The retained **Contribution rate** values remain fictional inputs; saving source text does not verify an official source or determine legally applicable contributions. Confirm applicable legal or regulatory requirements with a lawyer or the DPO.

The separate Finance approver records **Synthetic independent configuration review** for the other author’s draft. The draft still requires current accountant signoff, and the signoff control is absent until the owner separately designates this account. A retained configuration review does not supply the designation or accountant signoff. After designation, **Record accountant signoff** saves **Synthetic designated accountant signoff**. The draft then says **Confirm module acceptance and release evidence**, while SSS **Module status** still says **No active edition**.

At **Payroll as of 30 November 2026**, the separate Payroll operator can select **sss · Synthetic contribution training edition** in **Preview reviewed contributions**. Earnings **5000** minor units uses the fictional **10000** floor, returning **250 employee**, **250 employer** and **500 total** minor units. The preview changes no saved payroll records, creates no pay run and sends no payment. This eligible reviewed preview does not require module activation or acceptance; those are separate states. Before current designated signoff, the reviewed-preview form remains unavailable even after configuration review, while the supplied-schedule **Preview contributions** form is separate.

An earlier cutoff of **1 January 2001** removes this edition from reviewed-preview availability because the edition starts on 30 November 2026. Restoring the current cutoff returns the same edition without a payroll recording command or another calculation. The date view does not delete the schedule or remove the operator’s grant.

The designated reviewer separately records **Synthetic contribution preview results checked** through **Record module acceptance**. Readiness becomes **Acceptance recorded · awaiting release**, with **No active edition** still retained for SSS. Acceptance does not activate the edition or establish filing, agency acceptance, payment or legal compliance.

When the owner revokes the separate reviewer’s designation, the Payroll operator loses the reviewed-preview form while retaining its own single grant. Historical review evidence remains recorded, but the draft again needs current accountant signoff. A new owner designation alone does not renew that old signoff. The reviewer records **Synthetic fresh signoff after designation renewal**; the same edition then returns to Payroll, and the same fictional earnings produce **250 / 250 / 500** again. No module activation, pay run or payment is created. The initial grant-card captures, later current-designation forms, revocation reads and renewed signoff remain explicitly distinguished in captions and task scopes. Thirteen selected wider saved-rate and readiness/evidence close-ups come from a separately verified native replay of the same fictional inputs and grants; original form and payroll-preview images remain unchanged.

## Book-income and tax-review prerequisites

Twelve [short tax-review guides](../decks/04-persona-feature-library.md) use a separate **Finance approver** and **Bookkeeper**, each with only its named book grant and no ownership. The owner separately records a fictional statutory reviewer designation for the Finance approver. This designation adds no book grant and proves no real professional qualification. The new fictional PHP book uses Asia/Manila, a January fiscal-year start and **30 November 2026** as its opening date. It contains no journals, customer receipts or certificates. Report and local worksheet examples do not determine tax treatment, registration, filing obligations or tax due; confirm applicable legal or regulatory requirements with a lawyer or the DPO.

**Review fiscal-year book income** with **Book-income cutoff 30 November 2026** shows Current fiscal year and Prior fiscal year, each with zero revenue, cost of sales, operating expenses and net book income in minor units. Both rows say **Starts before book opening**. The report covers available activity, not a complete historical ledger. An earlier cutoff of **1 January 2001** yields the earlier zero periods with the same coverage warning. Restoring the current cutoff restores the original rows without changing a journal or statutory record.

The local **Book-to-tax adjustment worksheet** initially has no rows. **Preview adjustments** then returns **Add at least one adjustment and complete each workpaper reference.** Fictional **Add 1000 / Synthetic add-back worksheet** and **Subtract 250 / Synthetic deduction worksheet** produce **Book income 0 / Net adjustment 750 / Adjusted book income 750**. Changing the subtraction to **300** immediately clears the result; explicit preview then produces **0 / 700 / 700**. Removing the subtraction row leaves the original addition and clears the result again. These local operations send no statutory request, record no adjustment and save no journal; the supplied inputs establish no allowable deduction or applicable tax rate.

**Review quarterly recorded tax** for **2026 Q4** returns **No quarterly recorded tax recorded.** and **No tax-account movements outside guided totals recorded.** The displayed **Current book filing setup** is **Registration status missing · Review Book settings**; it can differ from the setup during the selected quarter. Reviewing **2001 Q1**, then restoring **2026 Q4**, changes no journal or statutory record. The isolated reviewer has no export control in these examples. Empty results establish no historical completeness or filing conclusion.

For **Review posted supplier withholding**, the same-day period **30 November 2026** has no posted supplier withholding and no linked evidence by tax identifier and classification. For **Reconcile received withholding by period**, the same certificate-period boundaries and ledger cutoff produce no period totals because the book has no received certificates. The period selects certificate end dates, while the ledger cutoff governs usage and reversal evidence. Neither review records a certificate, links evidence, settles Payables or applies a tax credit.

In **Link posted withholding credit usage**, the separate Finance approver can expand **Find an older certificate**. Exact fictional payer **SYN-PAYER-MISSING** and certificate **SYN-CERT-MISSING** return **No eligible certificate matched those references.** No certificate is selected and no usage is linked. The isolated Bookkeeper has no usage-link or older-certificate lookup controls. Its separate **Record received withholding certificate** form requires a posted customer receipt; the empty selector leaves recording disabled. **Find receipts** with fictional receivable **SYN-RECEIPT-MISSING** returns **No matching receipts on this page.** The two lookups have different prerequisites and do not prove successful certificate recording or credit use. Populated tax, supplier links, Payables application, certificate recording, credit usage and exports remain distinct workflows. Three focused remaining-row and certificate-period field close-ups come from separate full verified native replays of the same fictional inputs and grants; the original full worksheet and period form remain supporting context.

## Published-rule readers and separate organization scope

Eight [short guides](../decks/04-persona-feature-library.md) distinguish exact nonowner **Bookkeeper** and **Auditor** views from a standalone **Finance administrator** account’s separate organization creation. The original fictional PHP book has a **5000-minor-unit** independent-approval threshold, effective and verified on **30 November 2026**, with source **Synthetic reader training policy**. An owner separately drafted it and a distinct Finance approver independently published it. Reading it does not create, review or post a journal.

Each reader checks its own **Your access to this book** card, then opens **Posting rules** for the intended book. **As-of date 30 November 2026 / View published rule** returns the published threshold, dates and source. Neither exact reader has **Compare sample**, **Save rule draft** or **Publish rule**. The unavailable comparison is documented separately for each grant; no sample-comparison request or rule change is sent. These source-derived action candidates are not an authorization matrix.

Each reader also has its own earlier-date recovery. **1 January 2001** returns **No published rule applies on 2001-01-01.** because the fictional rule begins later. Restoring **30 November 2026** returns the original threshold and source. The current rule and empty journal list remain unchanged; a date-scoped absence is not a withdrawal, deletion or posting authorization.

The standalone Finance administrator starts with only **Finance administrator** and no ownership in the original book. In **Set up an organization**, an organization name containing only accidental spaces is empty after trimming. With **Synthetic Separate Book** entered as the legal entity, **Create organization and book** returns **Enter both names.** locally, with no creation request and no changed book list. Replacing the organization name with **Synthetic Separate Organization** prepares the form for a separate explicit save.

Successful creation returns **Organization and first book created.** and adds exactly one separate organization and book. Opening **Synthetic Separate Book** shows the same account as **Organization owner** there. A later return to the original book retains only Finance administrator and no ownership; the new ownership does not expand the original grant. Captions distinguish the original grant card, prepared names, creation receipt, new-book ownership and later original-book readback. New-book settings, chart preparation, journal history and additional grants are separate setup work.

## Standalone Accounting password recovery

Eighteen [short guides](../decks/04-persona-feature-library.md) separate three tasks for each of six independently verified personas: **Accounting book owner**, **Finance administrator**, **Bookkeeper**, **Finance approver**, **Auditor** and **Payroll operator**. Each uses a fictional verified standalone Accounting account with its original access to **Synthetic Recovery Training**. The owner has Organization owner access without an additional book role; the other five have only their respective role and no ownership.

At **Sign in to Accounting**, select **Forgot your password?**, enter **Accounting email**, then select **Send reset link**. The acknowledgement is conditional: **If your verified account is eligible**. It does not prove account existence or real inbox delivery. These captures use a synthetic email relay; actual inbox delivery is not established. Requesting a link does not itself change the password or book grant.

From a fresh link for that account, enter **New password** and **Confirm new password** with at least **15 characters** each. A deliberately different confirmation returns **The passwords must match.** locally, without a password-reset request. Re-entering a matching confirmation only prepares the form; it requires a separate **Save new password**. Password values are concealed in every illustration, and no usable reset link, token or password is published.

After the explicit save, check **Password saved. Sign in with your new password.** Select **Back to sign-in**, use the same Accounting address and the new password, then select **Sign in**. Open the same fictional book and inspect **Your access to this book**. Each independent sequence verifies that the earlier session ends and the original grant stays unchanged after the new sign-in. Password recovery adds no book role or ownership. This standalone recovery does not change a Clinic sign-in password; unavailable email, expired links and actual inbox delivery are outside these illustrated successful sequences.

## Book invitations and explicit member-role grants

Seven [short guides](../decks/04-persona-feature-library.md) separate an isolated **Finance administrator** account’s explicit **Bookkeeper** grant from **Organization owner** and Finance administrator invitation workflows. The fictional book is **Synthetic Invitation Training**. The owner has Organization owner access without an additional book role; the Finance administrator has only Finance administrator and no ownership. Captures use the native responsive layout with invitation expiry in Philippine Time.

For an existing verified standalone recipient, **Show my Accounting member ID** displays the ID to share with the intended book administrator. The separate recipient initially has no assigned books. In **Grant a role to an existing Accounting member**, the Finance administrator enters that ID, selects **Bookkeeper**, chooses **Review and grant role**, and confirms the intended member, role and book. Check **Role grant recorded.** and the active-grant roster. The recipient then opens the same fictional book and checks **Bookkeeper** only, without ownership. Captions distinguish the grantor, the recipient before the grant and the recipient after it; IDs are concealed. The Finance administrator’s own access stays unchanged.

For a person who still needs a standalone account, open **Invite an Accounting user**, review the panel’s explanation, enter **Recipient email**, then choose **Send invitation**. Each inviter has its own **Invitation accepted by the email relay.** receipt and pending row with the fictional address and displayed expiry. These examples use a synthetic email relay; actual inbox delivery, recipient account completion and book-role assignment are separate. Sending an invitation changes no existing book grant.

Each inviter also has a separate repeated-send guide. Repeating the same already-pending fictional address returns **An active invitation exists or this book reached its daily limit.** The original record stays unchanged and no second synthetic-relay message is sent. In this known sequence the active invitation explains the rejection; the UI message lists more than one possible cause, and a daily-limit case is not illustrated. Review the existing pending record instead of repeatedly issuing it.

To revoke that selected pending invitation, use its **Revoke invitation** button, check **Invitation revoked.**, reload Book home and reopen the panel. The selected row remains absent and the illustrated list is empty. The old link cannot complete account setup in the checked synthetic sequence. Existing book grants and each inviter’s access stay unchanged, and neither invitation flow sends a financial command. Role revocation is a separate action. No usable invitation link, token, password or full member ID is published.

## Clinic connected entry and standalone continuity

Fourteen [short guides](../decks/04-persona-feature-library.md) use **Synthetic Clinic Entry Training** to separate book settings, destination handoff and standalone access. The owner enables **Allow approved Clinic mappings** and reads **This book accepts approved Clinic access mappings.** This book setting does not approve a source-side mapping or grant a role. Standalone Finance administrator setting actions are illustrated separately below; owner captures do not establish those actions for another persona.

Five destination entry guides independently check Finance administrator, Bookkeeper, Finance approver, Auditor and Payroll operator mappings. The supplied synthetic link briefly shows **Checking your Clinic access…**, then opens the selected book with the matching explicit role and no ownership or role management. The pending screenshot illustrates a request before its response, not normal latency. Finance administrator book configuration remains offered; the other four checked connected roles do not have that configuration access. No settings save or financial operation is demonstrated. A used entry link cannot be replayed in the checked sequence. Each original standalone grant remains unchanged.

The owner-only mismatch guide supplies a Bookkeeper mapping to an account with ownership but no explicit Bookkeeper grant. Entry fails with **Could not open the connected workspace. Return to Clinic and try again.** Ownership alone does not supply that missing role. This does not establish that owners with a matching explicit grant cannot connect. Review the intended member, role and book with the authorized administrators before starting again with a fresh authorized Clinic link.

Six missing-handoff guides start with each persona’s existing standalone session. Opening the destination page without a Clinic handoff shows **Open Accounting again from your Clinic workspace.** No connected exchange request is sent. **Return to Accounting** and reopening the same book retain the original exact grant. This return does not create connected access or approve a mapping.

The owner disconnect guide checks **Connected access is off. Members can sign in to Accounting directly.** Its supporting image explicitly identifies the separate connected Payroll operator viewer, which sees **Clinic access expired or was revoked.** That viewer’s connected book read is rejected while all six original standalone grants remain unchanged. Re-enabling behavior and permanent ticket deletion are not demonstrated. Opt-in and disconnect are explicit book-setting changes, with no financial transaction sent in the checked sequence.

All these synthetic illustrations begin at Accounting’s destination entry link. The Clinic source-side launcher, mapping approval and identity challenges are not pictured. Similar-looking sanitized role cards do not establish identical session scope; each actor’s scope was checked independently. No usable entry link, ticket, password or full member ID is published.

## Standalone Finance administrator Clinic book settings

Two [short setting guides](../decks/04-persona-feature-library.md) use **Synthetic Clinic Settings Training** and a standalone **Finance administrator** account without ownership. Check that exact grant and the intended book before changing **Connected Clinic access**. The two Finance administrator setting candidates identified above now have their own native action evidence; they do not rely on the owner captures.

For opt-in, read **Connected access is off. Members can sign in to Accounting directly.**, select **Allow approved Clinic mappings**, and check **This book accepts approved Clinic access mappings.** Reload Book home and confirm the enabled state remains. This enables book acceptance without creating a source-side mapping or granting a member role. Connected entry is a separate task.

For disconnect, identify the same book’s enabled state, select **Disconnect Clinic access**, and check the off-state message. Reload and confirm that state remains, then inspect the retained Finance administrator-only access. The original administrator and owner grants remain unchanged, and neither setting action sends a financial transaction. These sequences do not open a connected viewer, show a new viewer revocation outcome, or establish re-enabling behavior. The separate owner disconnect guide contains the checked connected Payroll viewer outcome. Clinic source launch, mapping approval and identity challenges are outside these setting walkthroughs.

## Standalone invitation recipient identity setup

Five [short guides](../decks/04-persona-feature-library.md) use an **Accounting invitation recipient (no book role)** persona. Account setup precedes book-role assignment, so the six earlier role-labeled candidates for **Set up your Accounting account** map to one shared identity task. The coverage decision retains all six original persona labels for traceability. The new recipient has no ownership or finance role; the shared identity task is not permission evidence for those future roles.

A valid synthetic invitation opens **Set up your Accounting account** with **Choose a password**, **Confirm your password** and **Set password**. Enter your own matching password, with the form’s 15–128-character requirement, then submit explicitly. **Account created. Sign in, then share your Accounting member ID with your administrator.** hides the form. This creates the identity without automatically signing it in, changing book grants or opening the inviting book. These examples use a synthetic email relay and begin at the destination page; real inbox delivery is not illustrated. No usable invitation link, token or password is published.

A separate mismatch task shows **The passwords must match.** after deliberately different values. That feedback sends no acceptance request. Correcting the confirmation also sends no request until the later explicit submission. The correction guide ends at matching preparation; the successful setup guide contains the account-created receipt.

For the next task, **Go to Accounting sign-in**, enter the new fictional email and your own just-set password, and choose **Sign in**. The checked standalone session reads **No books are assigned to this account.** It cannot open the inviting book. **Show my Accounting member ID** displays the ID to share with the intended administrator, but reading it still leaves the account without a book. The illustration conceals the ID. Account setup, member-ID reading and an authorized administrator’s separate explicit book-role grant are distinct steps.

The missing-link task opens the destination without a token, reads **Open the invitation link in your email.**, and confirms that the password form is hidden. **Go to Accounting sign-in** navigates to sign-in without creating an account or authenticating it. Use the intended recipient’s valid invitation for new-account setup.

The used-link task reopens the same invitation after its successful acceptance. The form remains visible before submission, but a repeated acceptance returns **Could not accept this invitation. Ask your Accounting administrator for help.** The message is generic; this known sequence identifies the link as already used. **Go to Accounting sign-in** remains available for the account created earlier. This task does not illustrate an expired or revoked link, does not sign the repeated-attempt browser session in, and does not establish book access. All original inviting-book grants remain unchanged, and these recipient workflows send no financial transaction.

## Exact-role reconciliation entry in a fresh book

Three [short entry guides](../decks/04-persona-feature-library.md) independently use **Bookkeeper**, **Finance approver** and **Auditor** accounts in **Synthetic Controls Entry Training**, each with only its named role and no ownership. The organization, book and explicit grants are prerequisites. These walkthroughs add no bank account, statement or accounting period.

Check **Your access to this book**, then open **Reconciliation and close** and read **Accounting controls loaded.** In **Bank statements**, **Statement** contains only **Choose a statement** and the page reports **No bank statements have been imported.** The checked book also has no configured bank account. The Bookkeeper retains preparation permission, but its import form is hidden until the bank-account prerequisite is met; the native message directs setup to **Chart and journals**. Coordinate that setup with the authorized book administrator. This missing-account state must not be mistaken for removal of preparation permission.

In **Period close**, **Accounting period** contains only **Choose a period** and the page says **Choose a configured accounting period.** No period is selected or configured in this fresh book. No close/reopen command, close-evidence link or encrypted-pack form is shown. Those absences do not establish the same role’s availability for a configured or closed period.

Reload retains both empty states and each account’s original exact grant. The inspections send no financial command. Empty selections are not proof of reconciled statements, period readiness, a closed period or export authority. Import, matching, outstanding-movement decisions, independent reconciliation review, period changes and downloads remain separate tasks. Earlier combined-grant action examples are not used as proof for these isolated-role reads.

## CRM party references on selected receivables

Five [short reference guides](../decks/04-persona-feature-library.md) use exact standalone **Bookkeeper** and **Auditor** grants, without ownership, in **Synthetic Ledger Book**. Its configuration, explicit grants and two posted receivables are prerequisites. Synthetic reference inputs begin at Accounting; the walkthroughs do not show CRM source launch, reference issuance or a real customer handoff. Identifiers and usable references are concealed in the images.

As **Bookkeeper**, open **Receivables and payables** and select the intended **Receivable document** under **CRM party reference**. For the unlinked **SYN-PARTY-A**, read **No CRM party is linked.** Enter the supplied **Handoff reference**, recheck the selected receivable and select **Link CRM party**. Check **Linked · CRM contact** and **Handoff**. The entry form disappears for the linked record. Reload and select it again to check retention; the separate **SYN-PARTY-B** remains unlinked.

The selection-only example pastes a reference for **SYN-PARTY-A**, then switches to **SYN-PARTY-B**. The field clears and both remain unlinked without any submitted request. Recheck the new selection and obtain its appropriate reference before a separate link action. The deliberately invalid-input example submits **synthetic-invalid-reference** and receives **The handoff reference is invalid or expired.** Its entered value remains and no link is created. This example demonstrates invalid input, not an independently exercised expired-reference workflow or successful correction.

Four focused form/feedback close-ups use a separately labeled native replay of this synthetic workflow. The initial full-card originals remain supporting evidence in the gallery.

The **Auditor** separately reads the known selected unlinked receivable with no entry form or **Link CRM party** control. After the Bookkeeper’s separate action, the Auditor reads the retained link and checks it again after reload. These are selected-record reads, not inferences from an empty book. The Auditor sends no write; no direct write-request denial is claimed. Link and read walkthroughs preserve posted financial evidence, document balances and original grants. A party association is separate from invoice issuance, settlement, customer notification and any CRM source workflow.

## Statement review and closed-period access by exact grant

Five [short guides](../decks/04-persona-feature-library.md) use **Synthetic Controls Authority Training**, with the bank account, imported statement and previously closed period prepared as separate prerequisites. Each account is checked in **Your access to this book**. Owner-only examples have no additional explicit role; Bookkeeper, Finance administrator and Auditor examples have only the named role and no ownership. They do not establish the behavior of an account with additional grants.

| Exact account in this example | Checked record and result |
| :--- | :--- |
| Bookkeeper only | Selects an existing open, zero-movement bank statement. Preparation access is retained, but **Record timing decision** is not offered. |
| Organization owner only | Cannot load the controls workspace for a known closed period; its separate close-pack request is refused. |
| Finance administrator only | Cannot load that known closed period’s controls. No period-status action is offered or submitted; its separate close-pack request is refused. |
| Auditor only | Reads the closed period and downloads **accounting-close.crewpack** through the offered form. |

The Bookkeeper’s selected statement has zero opening and closing balances and **No movements on this statement.** Reload retains the selected open record. This is a reviewer-authority boundary, not a recorded timing decision or proof that any particular outstanding posted movement is eligible. The supporting full workspace image preserves the observed absence of the timing control.

The Owner and Finance administrator accounts read **Accounting record not found or unavailable for this action.** for a closed period whose existence is separately verified by an authorized reader. Their controls workspace remains unavailable after reload. This must not be described as an empty book, missing period, successful close/reopen or successful export. Opening a period through **Chart and journals** is a separate configuration task. Ask the authorized book administrator to review the access needed for the intended task.

The Auditor checks the **Accounting period** selection and **Closed · posting is locked**, enters a **Recovery passphrase**, and selects **Download encrypted close pack**. The native result is **Encrypted close pack ready.** and a browser download named **accounting-close.crewpack**. The passphrase field resets. Keep the recovery passphrase separately from the file as the form instructs; public images mask it. The captured file’s contents and integrity are independently checked for the expected fictional book and period. This does not illustrate restore/import, a statutory filing or a live production backup.

Reload preserves the closed state. The checked journal records, accounting periods, close history and original grants remain unchanged; the successful export records a pack release. The closed-period prerequisite was prepared separately with explicit appropriate access. No Owner-only closing success, Finance administrator status change or Bookkeeper timing entry is inferred from those prerequisites.

## Supplier withholding: evidence links and Payables application

Six [short guides](../decks/04-persona-feature-library.md) use **Synthetic Supplier Withholding Training**. The book, registered bills and posted payment journals are separately prepared prerequisites. The reviewer is a nonowner with **Finance approver** only and an explicit statutory-reviewer designation, independent of the payment journals’ author and poster. The separate Bookkeeper is also a nonowner. The designation and fictional qualification reference do not establish professional or legal eligibility.

| Distinct task | Native check |
| :--- | :--- |
| Single-bill evidence link | **Record saved.**; the retained group has 1000 gross, 900 cash and 100 withheld minor units. The bill stays open. |
| Inconsistent batch rejection | **Check the submitted fields, current status, and review requirements.**; entered rows remain, and no batch evidence group is added. |
| Corrected multi-bill link | Two checked rows produce a retained group with 3000 gross, 2700 cash and 300 withheld minor units. The bills stay open. |
| Single-bill application | **Cash and withholding allocations saved.**; two allocations reduce **SYN-BILL-A** to **Open PHP 0.00**, leaving the other bills open. |
| Multi-bill application | Four allocations reduce **SYN-BILL-B** and **SYN-BILL-C** to **Open PHP 0.00**; all illustrated Payables now agree with the posted ledger. |
| Already-applied repeat | **This withholding journal is already fully applied.**; zero new allocations, no duplicate and unchanged balances. |

Use **Link supplier withholding evidence** for the single-bill journal. Enter its **Posted withholding journal ID**, **Payable bill reference**, **Supplier tax identifier** and **Withholding classification**. Select the matching date range in **Review posted supplier withholding**, then check **Linked supplier withholding by tax identifier and classification**. Public images conceal private journal identifiers. The illustrated group amounts use minor units: 1000 is PHP 10.00, 900 is PHP 9.00 and 100 is PHP 1.00.

Use **Link multi-bill withholding evidence** for the existing batch journal. **Bill allocations** accepts one tab-separated row per bill: bill reference, tax identifier, classification, gross minor units, cash minor units, withheld minor units. The deliberately invalid first row uses 1200 / 1079 / 120, where 1079 + 120 = 1199, not 1200. The native general feedback does not identify that arithmetic error. No batch group or allocation is saved. A separate fresh submission uses **SYN-BILL-B / SYN-TAX-B / SYN-CLASS / 1200 / 1080 / 120** and **SYN-BILL-C / SYN-TAX-B / SYN-CLASS / 1800 / 1620 / 180**. Each gross equals cash plus withheld; totals are 3000 / 2700 / 300. Reload and run the same review to check the retained evidence.

Linking evidence does not apply it to Payables. Bookkeeper uses **Apply reviewed withholding to Payables**, enters the existing **Reviewed withholding journal ID**, and checks **Withholding settlement applied.** and the receipt. **Review Payables** opens the bill balances; reload retains the zero-open results. No extra **View settlements** expansion is illustrated. The checked single application creates two allocations, and the batch creates four: cash payment and withholding credit for each bill. The repeated fully applied batch creates none. The original posted journals, grants and reviewer designation remain unchanged.

Application is not tax-authority remittance or return filing. The withholding liability remains in the unchanged posted journal. The fictional tax identifiers, classifications and qualification references are training inputs, not legal or professional eligibility evidence. Confirm legal or regulatory treatment with a lawyer or the Data Protection Officer. Partial applications and reversals are outside these six examples.

## Received withholding certificates and posted credit usage

Four [short guides](../decks/04-persona-feature-library.md) use **Synthetic Inbound Withholding Training**. The nonowner **Bookkeeper** records received evidence. A different nonowner with **Finance approver** only and a separately recorded statutory-reviewer designation reviews and links the posted usage. The designation and fictional qualification reference do not establish professional or legal eligibility.

The registered **SYN-RECEIPT-INVOICE** receivable is PHP 10.00. Its existing posted customer receipt contains PHP 9.00 cash, PHP 1.00 tax-credit asset debit and PHP 10.00 receivable credit. Separate prerequisite allocations use PHP 9.00 payment and PHP 1.00 withholding credit, leaving the receivable at zero open. The existing usage journal separately credits the tax-credit asset by PHP 1.00 on line 2. These prerequisite postings and allocations are not performed by the certificate-recording or usage-link tasks.

| Distinct task | Checked native outcome |
| :--- | :--- |
| Record received certificate | One retained **SYN-CERT / SYN-PAYER** record, **Amount PHP 1.00**, **Used PHP 0.00**, **Remaining PHP 1.00**. |
| Repeat the same payer/certificate reference | Refused; one original record and its unused balance remain. |
| Request 101 minor units of credit usage | Refused against the 100-minor-unit certificate balance and existing posted line; no usage is added. |
| Independently link 100 minor units | **Used PHP 1.00**, **Remaining PHP 0.00**; **Recorded credit usage** shows **PHP 1.00**, **Line 2**, **Posted**. |

In **Statutory preparation**, Bookkeeper opens **Record received withholding certificate** and chooses the existing **Posted customer receipt** for **SYN-RECEIPT-INVOICE** and **Synthetic certificate payer**. The fictional inputs are **Payer reference SYN-PAYER**, **Certificate reference SYN-CERT**, the illustrated **Certificate period end**, and **Withholding in minor units 100**. Check the received source evidence, submit, and read **Record saved.** Check the row in **Received withholding certificates** and reload to confirm retention. Recording the certificate does not link usage automatically.

The deliberate repeated certificate uses the same payer, reference, receipt, period and amount. It reports **The request conflicts with a saved record. Refresh before retrying.** The reference remains entered, and the register retains one record. Refresh and review the original; do not assume a second record was saved.

The independent reviewer opens **Link posted withholding credit usage**, chooses **Received certificate SYN-CERT · SYN-PAYER**, enters the existing **Posted usage journal ID** and **Tax-credit line position 2**, then verifies the posted asset-credit evidence. The deliberately excessive **Credit used in minor units 101** reports **Check the submitted fields, current status, and review requirements.** The general message does not identify the precise arithmetic limit; this controlled example checks it separately. No usage is added, and **Used PHP 0.00 / Remaining PHP 1.00** remain.

A separate fresh submission uses **Credit used in minor units 100**, representing PHP 1.00. Read **Record saved.**, check the amount/used/remaining totals, then open **Credit usage history** to inspect **Recorded credit usage**. The row shows the existing posted journal on **Line 2** and **Posted**. Reload preserves the resulting **Used PHP 1.00 / Remaining PHP 0.00**. This walkthrough does not cover reversals, partial usage, older-certificate lookup or every eligibility combination.

Original journal records, the receivable and its two allocations, original grants and reviewer designation stay unchanged through certificate recording and evidence linking. These tasks do not post another journal, allocate another payment, file a return or remit tax. All references are fictional; no legal eligibility or qualification is established. Confirm legal or regulatory treatment with a lawyer or the Data Protection Officer.

---

← Previous: [Manual 07: Anonymous Helpline, Learning Hub & AI Virtual Coordinator (`WP-31` & `WP-32`)](07-helpline-learning-hub-and-ai-coordinator.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 09: CRM, Inquiries, Outreach & Corporate Events](09-crm-inquiries-and-outreach.md) →
