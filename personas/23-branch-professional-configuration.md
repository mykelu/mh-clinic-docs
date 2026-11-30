# Persona Guide 23: Branch Professional Rates and Hours

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Formulary Preparation](22-branch-formulary-preparation.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-23` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and the intended explicit branch grant. Open `/branch-administration/professionals` and check **Professional rates and hours**, the selected brand and the already-assigned professional. This fictional branch account has no company-wide or professional role and no clinical qualification.

The professional’s assignment, profile, fictional counselor qualification, global schedule and calendar identity are setup prerequisites. These guides do not demonstrate creating them or verifying a real credential. The fictional amounts use [Philippine pesos (PHP)](../GLOSSARY.md).

## 1. Read an assigned professional with unconfigured branch rates

1. Open Professional rates and hours. Check Professional configuration brand and Configured professional. This example has one fictional assigned counselor; the Branch administrator has only this branch grant and no professional qualification.

2. Read No local configuration yet. Both amounts require an explicit value; blank is not zero. The global profile time zone is company-controlled. Weekly hours use the selected location’s time zone.

3. Reload the page and check the same selected brand and professional. Edit brand configuration is available because the fictional profile, global schedule and calendar identity were prepared as setup. Reading creates no configuration command.

The same assigned professional remains unconfigured after reload. No rate, selected specialization, location or weekly hour is saved. The account’s branch grant and global/other-scope snapshots stay unchanged.

Professional assignment, profile, fictional counselor qualification, global schedule and calendar identity are fixture setup, not native branch actions. This task does not grant access or verify a real credential.

## 2. Review and discard an unsent professional configuration

1. Select Edit brand configuration. Enter a fictional client-rate reference of 100 and professional payout of 50 in Philippine pesos (PHP). Select Counselor and Online, then add Monday regular hours from 09:00 to 10:00 and a change reason.

2. Select Review professional change. Read the proposed amounts, selections and hours. Select Back to draft and check that your local entries remain. Review alone sends no save command.

3. Select Discard draft and accept the discard prompt for this unsent example. Reload and check No local configuration yet. The entered values do not become a saved rate or schedule.

The draft returns from review with its values, then is discarded. No save request or recorded configuration command occurs. The assigned professional stays unconfigured after reload.

The observed native discard dialog is not pictured. This checks an unsent draft; retry after an attempted save or an uncertain result requires a separate checked task.

## 3. Save explicit professional rates and regular online hours

1. At the intended brand and professional, select Edit brand configuration. Enter fictional reference amount 100 and payout 50 in Philippine pesos (PHP). Select the existing Counselor type and Online location. The reference amount does not set the service’s client charge.

2. Add Monday regular hours 09:00–10:00 and Tuesday 11:00–12:00. These weekly hours use Online’s Asia/Manila time zone. Enter a change reason, select Review professional change and read both rates, selections and all hours.

3. Select Confirm reviewed professional change once. Check the verified-save notice. Reload and check the retained rates, Counselor, Online and both regular intervals. Reload current configuration before starting another edit.

One native command records the configuration and a matching receipt. A fresh read and page reload retain the exact fictional rates, selected type/location and two regular intervals. Global settings and other branches stay unchanged.

These amounts are fictional training examples, not pricing guidance or actual payouts. Credential verification and assignment are existing setup; no booking, client charge or payment is created.

## 4. Set an explicit zero professional payout

1. Reload the intended brand/professional and select Edit brand configuration. Change Professional payout per session to 0. Leave the fictional reference amount, currency, Counselor, Online and regular hours unchanged.

2. Enter a reason and select Review professional change. Check that the payout is explicitly zero and the reference amount remains 100 Philippine pesos (PHP). A blank amount is not a request for zero.

3. Select Confirm reviewed professional change. Check the verified-save notice, reload and reopen the editor. The payout reads 0.00; the reference remains 100.00 and the hours stay the same.

A separate recorded command retains an explicit zero payout after reload and reopening. The reference amount, selected type/location and hours remain unchanged. No actual payout or client charge is made.

The reference amount, professional payout, service client charge and payer contract rate are separate concepts. This example does not change a service price, payer contract or payment record.

## 5. Add by-appointment online hours without reserving a booking

1. Open the current brand/professional configuration. Select Add by-appointment hours. Keep Teleconsult / online and Online; choose Monday 14:00–15:00. Keep the existing regular intervals, rates and selections.

2. Read that professional confirmation is required before reserving requested times. Enter a reason and select Review professional change. Check regular hours and by-appointment hours together; this interval does not overlap Monday’s regular hours.

3. Select Confirm reviewed professional change. Check the verified-save notice, reload and inspect the separate By-appointment hours summary. Monday 14:00–15:00 remains alongside the earlier regular hours.

One separate command retains the by-appointment interval and preserves regular hours and rates. No appointment request, acceptance, reservation or payment occurs.

Professional acceptance, request expiry, actual slot selection, in-clinic hours and overlapping or rejected intervals remain separate checked workflows.

## 6. Copy regular hours while keeping occupied target days

1. Open the current configuration and find Copy weekly hours. Choose Regular hours, Teleconsult / online, Online and Monday. Select Tuesday and Wednesday as targets. Keep Keep existing hours (skip occupied days). Tuesday already has 11:00–12:00.

2. Select Copy hours to draft. Read the copy notice: Wednesday receives Monday’s 09:00–10:00; occupied Tuesday keeps 11:00–12:00. Copying alone sends no save. Enter a reason, select Review professional change and check both schedule kinds.

3. Select Confirm reviewed professional change. Check the verified-save notice, reload and inspect Regular hours. Monday and Wednesday have 09:00–10:00, Tuesday retains 11:00–12:00, and Monday by-appointment hours remain 14:00–15:00.

Local copying creates no command. The separate confirmed save records the copied Wednesday interval while keeping occupied Tuesday and preserving by-appointment hours, rates and other branches.

This checks regular online hours for one source interval. Copying all-occupied targets, multiple source intervals, by-appointment or in-clinic hours, invalid targets and overlap recovery need separate checked examples.

## 7. Replace matching target-day regular hours with a copied interval

1. Open the current configuration. In Copy weekly hours choose Regular hours, Teleconsult / online, Online and Monday. Select Tuesday only and choose Replace matching target-day hours. Tuesday currently has 11:00–12:00.

2. Select Copy hours to draft. Check that Tuesday’s regular interval changes to Monday’s 09:00–10:00. Monday, Wednesday and the separate Monday by-appointment interval remain. Enter a reason and select Review professional change; copying is still local.

3. Select Confirm reviewed professional change. Check the verified-save notice and reload. The regular summary now shows Monday, Tuesday and Wednesday 09:00–10:00. By-appointment hours still show Monday 14:00–15:00.

A separate confirmed command replaces only the matching regular target-day interval. The retained by-appointment interval, rates, global settings, existing records and other brands stay unchanged.

Replace is scoped to the chosen schedule kind, mode, location and target day. This example does not exercise a conflicting save, uncertain-result retry, actual booking or physical-location schedule.

## 8. Evidence limits

The fictional account has one branch grant and real native password/authenticator verification. The checked sequence records five configuration commands: initial explicit rates and regular hours, explicit zero payout, a by-appointment interval, copy while keeping an occupied day, and copy replacing its matching interval. The application verifies save receipts and reads the current configuration again; recorded commands and receipts match the submitted fields, and page reload retains the values. The capture does not inspect submission response bodies directly.

Review, **Back to draft**, discard and **Copy hours to draft** do not submit a configuration. Copying is scoped to a schedule kind, mode, selected location, source day and target days. The existing by-appointment interval remains when regular hours are copied. A recorded receipt describes a past result; reload current configuration before another edit.

Global profiles, schedules, qualifications, calendar identities, time off, existing calendar blocks, service prices, access grants and other branches’ configuration snapshots remain unchanged. Note, note-version and appointment tables stay empty, so populated historical clinical records are not exercised. These tasks do not create an appointment, reserve capacity, charge a client or pay a professional.

In-clinic and specialty variants, multiple source intervals, all-occupied/no-copy results, removal, archived or invalid selections, missing prerequisites, overlap, conflicting saves and uncertain-result retry/recovery remain separate checked workflows. The observed unsent-discard dialog is not pictured; private authentication values are omitted. The initial source candidates do not establish exhaustive variant coverage.

The separate [Branch Coordinator Access guide](24-branch-coordinator-access.md) covers an eligible existing staff account’s coordinator grant, revoke and reactivation. It does not invite staff or change professional qualifications.

## 9. Short task guides

- [Read an assigned professional with unconfigured branch rates](../decks/persona-features/0721-branch-administrator-read-an-assigned-professional-with-unconfigured-branch-rates.md)
- [Review and discard an unsent professional configuration](../decks/persona-features/0722-branch-administrator-review-and-discard-an-unsent-professional-configuration.md)
- [Save explicit professional rates and regular online hours](../decks/persona-features/0723-branch-administrator-save-explicit-professional-rates-and-regular-online-hours.md)
- [Set an explicit zero professional payout](../decks/persona-features/0724-branch-administrator-set-an-explicit-zero-professional-payout.md)
- [Add by-appointment online hours without reserving a booking](../decks/persona-features/0725-branch-administrator-add-by-appointment-online-hours-without-reserving-a-booking.md)
- [Copy regular hours while keeping occupied target days](../decks/persona-features/0726-branch-administrator-copy-regular-hours-while-keeping-occupied-target-days.md)
- [Replace matching target-day regular hours with a copied interval](../decks/persona-features/0727-branch-administrator-replace-matching-target-day-regular-hours-with-a-copied-interval.md)

---

← Previous: [Branch Formulary Preparation](22-branch-formulary-preparation.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Coordinator Access](24-branch-coordinator-access.md) →
