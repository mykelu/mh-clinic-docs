# Persona Guide 33: Company Administrator Cancellation Financial Cases

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Cancellation Policies](32-company-cancellation-policies.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-33` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/cancellation-refunds` and identify each intended appointment in the company-wide financial queues. **Brand** and **Service scope** select recommendation policies; they do not filter financial cases.

The examples use three preconfigured cancelled full-payment appointments and their pending financial cases. Their creation and cancellation are operator setup, not demonstrated native workflows. Native financial decisions and manual tracking start after that setup. All amounts use [Philippine peso (PHP)](../GLOSSARY.md); all pictured dates/times use Philippine Time (PHT).

All funding, external-action and reconciliation evidence is fictional training data. The app records manual findings and tracking; these examples do not demonstrate actual bank/provider settlement, money transfer, invoice adjustment or credit restoration. Make an attestation only when the underlying evidence supports it.

## 1. Read pending cancellation financial cases

1. Open **Cancellation refund policies** with your verified Company administrator account. In **Awaiting financial review**, identify the intended appointment by its brand, service and appointment number. The financial queues are company-wide; the policy **Brand** and **Service scope** controls do not filter them.

2. Read the saved full-payment quote, cancellation reason and **Manual review required** recommendation. The example has a saved Philippine peso (PHP) 100.00 quote and **Client requested** cancellation. A recommendation is not a recorded financial decision.

3. Read **Manual review required**, then check the **Awaiting financial review** count. This fixture starts with three pending cases and no approved tracking actions. Read each selected case before deciding; the queue count alone does not establish an individual outcome.

All three synthetic cases remain pending review. Reading the queue records access audits but submits no decision, funding review or tracking action.

The three cancelled appointments and their automatically captured pending cases are preconfigured operator fixtures. Appointment creation and cancellation are not native steps in this guide.

## 2. Discard an unsent cancellation decision draft by reloading

1. Identify the intended pending case by its brand, service and appointment number. Start with blank **Decision reason** and **Approved refund share (%)** fields.

2. Enter Demo draft under **Decision reason**. Leave both **No refund** and **Approve refund for execution** unselected. Entering a reason changes only the local draft.

3. Reload the page before either decision button is selected. Locate the same appointment again. **Decision reason** and **Approved refund share (%)** are blank; the case remains pending.

The unsent draft disappears on reload. No decision submission, case-history change or financial command is created.

Reloading an unsent draft is different from recovering an uncertain save. This example does not exercise an interrupted submission or command replay.

## 3. Record a no-refund decision for a pending cancellation

1. Identify the intended pending case by its brand, service and appointment number. Read its saved quote, cancellation reason and recommendation. This separate fictional appointment starts at **Manual review required**.

2. Enter Demo close under **Decision reason** after reviewing the fictional case. Do not enter clinical details or credentials in a financial decision reason.

3. Select **No refund**. Read the **Saved** notice and refreshed queue. Reload and confirm that the case no longer awaits review. The two other pending cases remain; the approved tracking view stays empty.

The checked case stores a closed no-refund decision, its reason and actor, with one new case-history entry. The pending count drops from three to two. It creates no funding review or external-action record.

A no-refund decision is distinct from an approved refund whose verified funding is zero. This fictional decision does not establish real refund terms or a legal conclusion.

## 4. Approve a cancellation refund decision for later execution

1. Identify the intended pending case and read its saved quote, cancellation reason and **Manual review required** recommendation. The fictional full-payment quote is Philippine peso (PHP) 100.00.

2. Enter 50 under **Approved refund share (%)** and Demo review under **Decision reason**. This example proposes a PHP 50.00 entitlement; it does not establish available client funds.

3. Select **Approve refund for execution** and read the **Saved** notice. Reload and identify the same appointment in **Approved actions and manual execution tracking**. Its status is **Pending external action**; funding remains review_required and the remaining refundable cap is **Not verified**.

The approved 50% decision and reason persist. The case moves out of the pending-review queue into tracking. Available funding remains unknown even though net manual receipt evidence reads PHP 0.00.

Missing receipt records are not verified zero funding. No funding review, external action or money transfer occurs in this decision task.

## 5. Record a positive verified external-total funding review

1. In tracking, identify the intended approved appointment. This example starts with a Philippine peso (PHP) 100.00 saved quote, 50% approved share and **Not verified** refundable cap. Funding status is review_required.

2. Under **Company-administrator funding verification**, choose **Verified external / legacy total**. Enter 80.00 as **Total settled client payments BEFORE prior refunds (PHP)**, DEMO-FUNDS as **Funding verification reference** and Demo funds as **Verification reason**. Supply the actual evidence date/time in your local time. The pictured values represent fictional training evidence.

3. Read and select the TOTAL-funding attestation only after the evidence supports it. Select **Save verified funding review**. Check the original-receipt-verified notice, then reload the same case. Funding is current, the remaining refundable cap is PHP 50.00 and **Funding review history (1)** is retained.

The fictional review retains a PHP 80.00 total and a PHP 50.00 cap: the smaller of the approved entitlement and available verified funding. The total is not an additional payment. No manual payment or external-action record is created.

This checks the external-total source using synthetic attestations. It does not verify real bank/provider settlement or exercise the recorded-receipts source, stale evidence or conflicting funding reviews.

## 6. Record external refund action evidence for an approved case

1. Identify the intended approved appointment with current funding and a Philippine peso (PHP) 50.00 remaining refundable cap. Choose **Record external action evidence** under **Tracking action**.

2. Enter Demo evidence under **Reason** and DEMO-REFUND under **External payment / invoice reference**. Supply the actual **External action date/time (your local time)**. In this synthetic guide, the reference and supporting evidence are fictional; the app does not perform that external action.

3. Read and select the external-evidence attestation only when supported. Select **Record external action evidence**. Read the original-receipt-verified notice, then reload the same case. Check **Evidence recorded; awaiting reconciliation**, retained DEMO-REFUND reference/time and **Execution history (1)**.

One PHP 50.00 external-action record is retained and the remaining refundable cap becomes PHP 0.00. Reconciliation is still pending. The app records manual evidence; it does not transfer money or change an invoice or credit.

No actual bank, payment-provider, refund or invoice action is demonstrated. Keep clinical details, credentials and account numbers out of the reference and reason.

## 7. Record failed follow-up while retaining external refund evidence

1. Identify the same approved appointment with **Evidence recorded; awaiting reconciliation**. Read the retained DEMO-REFUND external reference and date/time. The fictional Philippine peso (PHP) 50.00 action is already recorded.

2. Choose **Record failed follow-up** under **Tracking action**. Enter Demo followup under **Reason**. This records a follow-up problem; it does not repeat the external refund or invoice adjustment.

3. Select **Record failed follow-up**. Read the original-receipt-verified notice, reload and inspect **Tracking failed; follow-up required**. **Execution history (2)** and the original reference, date/time and amount remain. Read the warning that resuming returns to reconciliation.

Failed follow-up retains the previously recorded external evidence. It adds one tracking-history event and does not count a second refund. Resuming this case should continue reconciliation.

This is failure recorded after evidence exists. A failed action before any external evidence and uncertain-save recovery are separate scenarios.

## 8. Resume failed refund tracking without repeating the external action

1. Identify the intended failed tracking case. Read the warning: external evidence is retained, and resuming returns to reconciliation. Do not repeat the external refund or invoice adjustment.

2. Choose **Resume tracking** under **Tracking action** and enter Demo resume under **Reason**. The original DEMO-REFUND reference, date/time and Philippine peso (PHP) 50.00 amount remain attached to the case.

3. Select **Resume tracking**. Read the original-receipt-verified notice and reload the case. Its status returns to **Evidence recorded; awaiting reconciliation** with **Execution history (3)**. Check the retained external evidence again.

Tracking resumes at reconciliation while retaining the original external evidence and single recorded refund amount. It adds one new business-history event, not a second external action.

**Resume tracking** is a new business command. It is not replaying an unknown original save; uncertain-result recovery is not exercised here.

## 9. Record reconciliation of retained external refund evidence

1. Identify the intended case awaiting reconciliation. Read its retained DEMO-REFUND reference, date/time and Philippine peso (PHP) 50.00 amount. Reconcile the existing evidence rather than recording the refund again.

2. Choose **Record reconciliation** under **Tracking action**. Enter Demo reconcile under **Reason**, DEMO-RECON under **Reconciliation reference** and the actual **Reconciliation date/time (your local time)**. The pictured reconciliation evidence is fictional training data.

3. Read and select the reconciliation attestation only when supported. Select **Record reconciliation** and read the original-receipt-verified notice. The case leaves **Open follow-up**. Choose **All approved actions**, identify the same appointment and reload to inspect **Manually reconciled** and **Execution history (4)**.

The case retains its original external reference and single PHP 50.00 refund record. DEMO-RECON belongs to the reconciliation history entry. The original refund decision and cancellation remain; the case stays available in **All approved actions**.

An empty **Open follow-up** view does not mean the case was deleted. This records a synthetic manual reconciliation finding; it does not demonstrate real bank or provider settlement.

## 10. Record an explicitly verified zero external funding total

1. Use the separate intended pending appointment, not the previously reconciled one. Read its Philippine peso (PHP) 100.00 quote, enter 50 under **Approved refund share (%)** and Demo zero review under **Decision reason**, then select **Approve refund for execution**. Read **Saved** and identify its tracking header. Funding initially remains review_required with a **Not verified** cap.

2. Choose **Verified external / legacy total** under **Company-administrator funding verification**. Enter 0.00 as **Total settled client payments BEFORE prior refunds (PHP)**, DEMO-ZERO as **Funding verification reference** and Demo zero as **Verification reason**. Supply the actual evidence date/time in your local time. These are fictional training findings.

3. Read and select the explicit TOTAL-funding attestation only after verifying the evidence. Select **Save verified funding review** and check the original-receipt-verified notice. Reload the same case: funding is current, the remaining refundable cap is PHP 0.00 and **Funding review history (1)** remains.

The separate case now has an explicitly recorded verified-zero total and zero refundable cap. **Close as no external action due** becomes available. Its approved refund decision remains; it is not a **No refund** decision.

Absent payment records alone do not establish zero funding. This example records fictional reviewed evidence through the external-total source and does not prove a real settlement finding.

## 11. Close an approved case as no external action due after verified zero

1. Identify the intended approved appointment with current verified-zero funding and a Philippine peso (PHP) 0.00 refundable cap. Choose **Close as no external action due** under **Tracking action**. Do not use missing or unverified receipt records as proof of zero funding.

2. Enter Demo zero close under **Reason**. This action relies on the linked current zero-funding review; it does not require an external refund reference or external-action date/time.

3. Select **Close as no external action due**. Read the original-receipt-verified notice. The case leaves **Open follow-up**. Choose **All approved actions**, identify the same appointment and reload to inspect **Verified no external action due**, zero cap and **Execution history (1)**.

The case retains the approved refund decision and linked verified-zero funding review, with a zero-amount closure event and no external-action reference. Its cancellation remains. No external refund is recorded.

This differs from recording **No refund** at decision time. Future stale or changed funding may require renewed follow-up; that scenario is not exercised here.

## 12. Filter and refresh retained approved financial actions

1. In **Approved actions and manual execution tracking**, choose **All approved actions**. This completed fixture has two approved cases: one **Manually reconciled** and one **Verified no external action due**. The earlier **No refund** case does not appear in approved tracking.

2. Choose **Manually reconciled** to show the single reconciled case. **Awaiting reconciliation** and **Open follow-up** have no matching cases in this fixture. Changing these views does not change a case or its history.

3. Select **Refresh tracking**, then return to **All approved actions**. Both retained approved cases remain. The heading still reads 2 approved cases: this is the total approved count, not the number visible under each filter.

Filtering and refreshing read current tracking data without submitting a decision or financial command. The retained cases and their funding/execution histories stay unchanged.

These are company-wide case views. **Brand** and **Service scope** select policy configuration and do not filter financial queues. Other billing modes, stale/conflicting evidence and uncertain-result recovery remain separate.

## 13. Evidence limits and retained outcomes

The fictional actor has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. The three preconfigured cancelled appointments have distinct appointment numbers and PHP 100.00 saved quotes. Their cancellation details remain unchanged during the financial tasks.

Ten native submissions comprise three plain case decisions, two funding reviews and five execution-tracking commands. The plain decisions have matched stored case rows and case-history entries. The seven funding/execution commands have matched normalized versioned payloads and receipts, source-client verified notices, independent fresh reads and full reloads. Submission response bodies are not inspected directly. Raw actor identifiers and frozen command documents are not pictured.

The first case closes with a **No refund** decision and creates no approved tracking case. The second retains a 50% refund decision, PHP 80.00 verified external total and PHP 50.00 cap. Recording external evidence, failed follow-up, resume and reconciliation produces four execution-history events while retaining one PHP 50.00 recorded refund. The original external reference remains **DEMO-REFUND**; **DEMO-RECON** belongs to the reconciliation entry.

The third case separately receives a 50% refund decision and an explicit verified-zero external-total funding review. Its zero-amount **Verified no external action due** closure retains that approved decision and linked funding review. Missing receipt records alone never establish zero funding. Both completed approved cases remain in **All approved actions** after leaving **Open follow-up**. The heading counts all approved cases rather than the filtered visible list.

The unsent decision draft, filters and refresh create no financial submission. Reads record access audits. **Resume tracking** is a new business command; it is not replaying an uncertain original save. Funding forms and dated external/reconciliation forms are retained in the image gallery, with readable field crops used in the decks. The expanded safe execution history retains all four events.

Appointments, cancellation details, clients, services, clinical notes/versions, schedules, policies, profiles, qualifications, grants and manual payments remain unchanged during the native financial actions. The fixture has three appointments, zero notes/versions and zero manual-payment events. This does not describe a production patient or an actual payment-provider action.

The recorded-receipts funding source, other billing modes including health maintenance organization cases, stale/discrepant funding, rejected or conflicting decisions, unknown-save recovery, original-command replay and changed funding after closure need separate checked examples. These twelve tasks do not establish exhaustive Company administrator coverage.

For a separate administrator feature, use [Company Administrator Staff-Domain Eligibility](34-company-staff-domain-eligibility.md). Those tasks configure eligibility for later explicit grants; they do not create staff or clinical access.

## 14. Short task guides

- [Read pending cancellation financial cases](../decks/persona-features/0780-company-administrator-read-pending-cancellation-financial-cases.md)
- [Discard an unsent cancellation decision draft by reloading](../decks/persona-features/0781-company-administrator-discard-an-unsent-cancellation-decision-draft-by-reloading.md)
- [Record a no-refund decision for a pending cancellation](../decks/persona-features/0782-company-administrator-record-a-no-refund-decision-for-a-pending-cancellation.md)
- [Approve a cancellation refund decision for later execution](../decks/persona-features/0783-company-administrator-approve-a-cancellation-refund-decision-for-later-execution.md)
- [Record a positive verified external-total funding review](../decks/persona-features/0784-company-administrator-record-a-positive-verified-external-total-funding-review.md)
- [Record external refund action evidence for an approved case](../decks/persona-features/0785-company-administrator-record-external-refund-action-evidence-for-an-approved-case.md)
- [Record failed follow-up while retaining external refund evidence](../decks/persona-features/0786-company-administrator-record-failed-follow-up-while-retaining-external-refund-evidence.md)
- [Resume failed refund tracking without repeating the external action](../decks/persona-features/0787-company-administrator-resume-failed-refund-tracking-without-repeating-the-external-action.md)
- [Record reconciliation of retained external refund evidence](../decks/persona-features/0788-company-administrator-record-reconciliation-of-retained-external-refund-evidence.md)
- [Record an explicitly verified zero external funding total](../decks/persona-features/0789-company-administrator-record-an-explicitly-verified-zero-external-funding-total.md)
- [Close an approved case as no external action due after verified zero](../decks/persona-features/0790-company-administrator-close-an-approved-case-as-no-external-action-due-after-verified-zero.md)
- [Filter and refresh retained approved financial actions](../decks/persona-features/0791-company-administrator-filter-and-refresh-retained-approved-financial-actions.md)

---

← Previous: [Company Administrator Cancellation Policies](32-company-cancellation-policies.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Staff-Domain Eligibility](34-company-staff-domain-eligibility.md) →
