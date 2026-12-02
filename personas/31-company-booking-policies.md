# Persona Guide 31: Company Administrator Booking Policies

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Equipment](30-company-equipment.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-31` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use your existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md). Open `/admin/booking-policies` and find the intended fictional brand under **Booking policies**. Other company brands also appear; your administrator grant remains company-wide.

This editor sets booking and cancellation-notice windows and a policy currency. Philippine peso (`PHP`) and United States dollar (`USD`) are currency codes used in these fictional examples; see the [Glossary](../GLOSSARY.md). They do not establish payment-provider support or currency conversion. Staff confirmation is required and is not editable here. Refund decisions and service prices remain separate.

## 1. Read brand booking-policy defaults and empty history

1. Open **Booking policies** using your verified Company administrator account. Find the intended fictional brand. Other company brands also appear; selecting this policy does not narrow your company-wide administrator grant.

2. Read the initial defaults: 24 hours minimum lead time, 30 days maximum booking horizon, four hours online / teleconsult cancellation notice, eight hours in-person notice and Philippine peso (PHP) currency. Staff confirmation remains required and is not editable here.

3. Reload and find the same brand. The five defaults remain and **Saved change history (0)** has no recorded changes. Reading does not configure a policy, book an appointment or move money. Reads create access-audit entries.

The unconfigured brand retains its default windows and PHP currency after reload, with no policy command or recorded policy change. The empty native history shown here belongs to that default baseline.

This is one fictional brand with empty appointment and clinical tables. Actual booking eligibility, appointment cancellation, service-level notice overrides and populated historical preservation are not exercised.

## 2. Identify an invalid booking horizon without saving

1. Find the intended brand and read **Maximum booking horizon (days)**. The fictional default is 30 days; the editor accepts whole days from 1 to 366.

2. For this deliberate validation example, enter 0 in **Maximum booking horizon (days)**. Keep the other saved defaults. This changes only the local draft.

3. Select **Review policy changes**. Read the field-error summary and linked maximum-horizon error. No review confirmation opens and the zero remains in the draft. Correct the invalid field before attempting another review.

Validation retains the entered invalid value and blocks review without a policy submission or command. The empty-history illustration shows the unchanged saved baseline; the error itself is pictured in the walkthrough.

The native example checks zero days only. Other out-of-range values, decimals, currency errors, access rejection and server-side conflicts are separate cases. The correction itself is not pictured as a separate result.

## 3. Identify lead time beyond the booking horizon without saving

1. At the intended fictional brand, enter 49 in **Minimum lead time (hours)**. This is a deliberate unsaved validation example.

2. Set **Maximum booking horizon (days)** to 1. One day is 24 hours, so this draft cannot contain its 49-hour lead time even though each number is individually within its field range.

3. Select **Review policy changes**. Read the two linked errors: lead time must fit within the horizon, and the horizon must cover the lead time. Both entered values remain; no review confirmation opens. Correct the relationship before reviewing again.

Cross-field validation retains the 49-hour / one-day draft without a policy submission or command. The illustrated empty history is the unchanged saved baseline. The walkthrough shows the actual linked errors.

This checks one inconsistent pair, not all boundaries. Correcting fields, actual appointment eligibility, rejected server saves and conflict or uncertain-result recovery require separate checked examples.

## 4. Return from booking-policy review to editing without saving

1. At the intended brand, enter 36 hours minimum lead time, 45 days maximum horizon, six hours online / teleconsult notice and ten hours in-person notice. Keep **Currency** as Philippine peso (PHP). These are fictional unsaved examples, not recommended operating settings.

2. Select **Review policy changes**. Check the intended company and brand and every before-and-after window. Opening this review does not save the policy.

3. Select **Keep editing**. The review panel closes while all four entered window values remain in the editor. In particular, the minimum lead time remains 36 and the maximum horizon remains 45. No policy submission or command occurs.

**Keep editing** returns to the retained unsent draft. It does not discard the edited windows or save a policy. The illustration shows the retained 45-day draft; the walkthrough also shows the retained 36-hour lead time.

This is a pre-submission return to editing. Leaving a dirty page, Escape dismissal, unknown saves, replayed commands and comparison actions are separate workflows.

## 5. Review and save brand booking and notice windows

1. At the intended brand, enter 36 hours minimum lead time, 45 days maximum horizon, six hours online / teleconsult notice and ten hours in-person notice. Leave **Currency** as Philippine peso (PHP). These are fictional examples, not recommended operating settings.

2. Select **Review policy changes**. Check the intended company and brand and the four before-and-after differences. Staff confirmation remains fixed; refund decisions use a separate editor and service-level notice overrides still apply.

3. Select **Confirm save policy** and wait for **Saved**. Reload the page and inspect the retained windows and **Saved change history (1)**. The native client matches the reviewed command receipt before marking the policy saved.

The reviewed brand windows remain after a full reload, with PHP currency unchanged and one saved history entry. The retained lead-time field is illustrated; all four saved values are checked independently. Existing appointment and clinical tables stay empty.

This saves configuration only. It does not book, confirm or cancel an appointment, change a service price, exercise actual notice enforcement or demonstrate preservation of populated appointment history.

## 6. Review a policy-currency change while retaining booking windows

1. At the intended brand with the previously saved 36-hour / 45-day / six-hour / ten-hour windows, enter usd in **Currency**. The native field normalizes it to United States dollar (USD). This is a fictional policy example; it does not establish a supported payment or settlement currency.

2. Select **Review policy changes**. Check the intended company and brand. The proposed difference is **Currency** from Philippine peso (PHP) to USD; the four saved windows remain unchanged.

3. Select **Confirm save policy** and wait for **Saved**. Reload to inspect **Currency** as USD and the same four windows. **Saved change history (2)** now contains the earlier window change and this separate currency change.

USD remains in the policy field after reload and the four booking windows are unchanged. Two policy history entries are retained. The saved **Currency** field is illustrated; no appointment, charge, payment, refund or conversion is performed.

The editor checks three uppercase letters. This does not verify an exchange rate, pricing conversion, service-catalog currency compatibility, a payment provider or any financial transfer. Other currencies, errors and recovery paths remain separate.

## 7. Evidence limits

The fictional account has one company-wide administrator grant, native password/authenticator verification and no clinical qualification. Its directory includes multiple brands and the native review target identifies the intended company and fictional brand.

An unconfigured brand starts with 24-hour minimum lead time, a 30-day maximum horizon, four-hour online notice, eight-hour in-person notice and Philippine peso currency. Reading and reloading retain that baseline with no policy command or recorded change. Reads create access-audit entries.

Zero-day horizon and inconsistent 49-hour / one-day drafts retain their entered values and show linked errors without a review confirmation or submission. Returning with **Keep editing** closes the review and retains all unsent windows. It does not discard the draft. The empty-history illustrations in the validation guides explicitly show the unchanged saved baseline; correction results are not separately pictured.

Two explicit reviewed saves have native receipt-matched **Saved** state, matched full stored commands/receipts, newer numeric revisions, independent fresh directory reads and full reloads. The first changes four windows while retaining Philippine peso currency. The second changes only policy currency to United States dollar, retaining all four windows. History contains one and then two recorded changes after reloading. The client matches receipts before showing **Saved**; submission response bodies are not inspected directly by the capture. There is no editable reason field.

Other brand policies, parent locations, rooms, equipment, grants, schedules, clinical snapshots and landing publications stay unchanged. Note, note-version and appointment tables remain empty. These examples do not book, confirm or cancel appointments, exercise service-level notice overrides or preserve populated historical appointments. They do not verify service-price conversion, exchange rates, payment support, financial transfers or refunds.

Other boundaries, field corrections, dirty-page exits, access rejection, conflicting updates, unknown outcomes, original-command retries, replay and explicit comparison recovery require separate checked examples. These paths exist in source but are not demonstrated by this batch. Authentication setup values are omitted. These examples do not establish exhaustive Company administrator coverage.

For separate recommendation rules, use [Company Administrator Cancellation Policies](32-company-cancellation-policies.md). Booking-notice windows and cancellation recommendations do not demonstrate actual financial outcomes.

## 8. Short task guides

- [Read brand booking-policy defaults and empty history](../decks/persona-features/0767-company-administrator-read-brand-booking-policy-defaults-and-empty-history.md)
- [Identify an invalid booking horizon without saving](../decks/persona-features/0768-company-administrator-identify-an-invalid-booking-horizon-without-saving.md)
- [Identify lead time beyond the booking horizon without saving](../decks/persona-features/0769-company-administrator-identify-lead-time-beyond-the-booking-horizon-without-saving.md)
- [Return from booking-policy review to editing without saving](../decks/persona-features/0770-company-administrator-return-from-booking-policy-review-to-editing-without-saving.md)
- [Review and save brand booking and notice windows](../decks/persona-features/0771-company-administrator-review-and-save-brand-booking-and-notice-windows.md)
- [Review a policy-currency change while retaining booking windows](../decks/persona-features/0772-company-administrator-review-a-policy-currency-change-while-retaining-booking-windows.md)

---

← Previous: [Company Administrator Location Equipment](30-company-equipment.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Cancellation Policies](32-company-cancellation-policies.md) →
