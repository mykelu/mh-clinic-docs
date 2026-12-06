# Correct reversed posted-register dates as isolated Bookkeeper — Accounting bookkeeper

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md)
>
> **Doc ID:** `MHD-DCK-477` · **Type:** Explanation · **Audience:** Accounting bookkeeper · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Accounting · **Workspace:** `/ledger` · **Path:** action

[HTML presentation](formats/0477-bookkeeper-correct-reversed-posted-register-dates-as-isolated-bookkeeper.html) · [PDF](formats/0477-bookkeeper-correct-reversed-posted-register-dates-as-isolated-bookkeeper.pdf) · [PowerPoint](formats/0477-bookkeeper-correct-reversed-posted-register-dates-as-isolated-bookkeeper.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct reversed posted-register dates as isolated Bookkeeper

Use this short guide as accounting bookkeeper.

This standalone Accounting example uses Synthetic Isolated Journal Training. **Bookkeeper**, **Finance approver** and **Auditor** are three separate actors with only their named book role and no organization ownership. Settings, PHP currency, 30 November 2026 book start, two fictional chart accounts, an open period and an independently published fictional posting policy are prerequisites. The fictional policy requires independent review for this PHP 100.00 opening journal; its threshold is not accounting-policy advice. Public member and policy IDs are hidden. Register row and empty-message close-ups use a separate exact-role fictional replay with the same training dates, memo, amounts and query scope; the original full-context captures remain available.

![The native selected-book access card identifies the single named role and hidden training member ID.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-access-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Prepare the reversed date boundaries

In **Posted journal register**, set the start to 30 April 2027 and end to 1 April 2027. These are intentionally reversed fictional dates.

![The native form intentionally sets a later start than end date for date-order validation.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-reversed-prepared-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Read the local date-order feedback

Select **Run posted register** and read Choose a start date on or before the end date. The prior results are cleared; this date-order validation sends no register request.

![The native local validation requires a start date on or before the end date.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-reversed-feedback-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Set valid dates and rerun the intended account scope

Set both dates to 30 November 2026 and select SYN100 · Synthetic isolated cash as the intended account. Select **Run posted register** again and check the one matching posted journal.

![The separate exact-role replay’s native result row returns the existing fictional journal for the valid cash-account scope.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-account-filter-closeup-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role fictional readback replay capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The valid date-and-account scope returns the existing journal without changing it. This recovery explicitly narrows to the cash account; it does not display an account balance.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The separate exact-role replay’s native result row returns the existing fictional journal for the valid cash-account scope.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-account-filter-closeup-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role fictional readback replay capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Correct reversed posted-register dates as isolated **Bookkeeper**: confirm the recorded outcome above before leaving the selected fictional accounting book and isolated named role.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The native selected-book access card identifies the single named role and hidden training member ID.](../../assets/screenshots/short-guides/accounting-isolated-journal-bookkeeper-access-2026-11-30.png)

*Synthetic standalone Accounting Bookkeeper only; separate exact-role actor capture, 30 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../manuals/08-accounting-invoicing-and-payouts.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../manuals/08-accounting-invoicing-and-payouts.md) →
