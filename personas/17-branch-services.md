# Persona Guide 17: Branch Services

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Branch Configuration](16-branch-configuration.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-17` · **Type:** How-to guide · **Audience:** Branch administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

## 1. Check the assigned branch and current catalog

Use an existing **Branch administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) and an explicit branch grant. This fictional account has one assigned branch, no company-wide role and no clinical qualification. At `/branch-administration/services`, check **Branch services**, the exact branch heading and **Brand** selection.

This example starts with **No services configured for this brand**. Select **Reload current services** and check the native reload notice and unchanged empty catalog. This read creates no service submission or recorded save command. Other branches can have a populated catalog.

## 2. Return to an unsaved draft

1. Select **Add service** and enter the fictional service fields and **Change reason**. The example uses a 45-minute duration, 5/10-minute before/after buffers, [Philippine peso (PHP)](../GLOSSARY.md) 100.00 **Client charge**, **Full payment**, **Teleconsult** and **Counselor**. It leaves cancellation overrides blank.
2. Select **Review service change**, check the branch and values, then select **Back to draft**. The entered name, charge, reason and Counselor selection remain without a save request.
3. To discard this unsent draft, select **Reload current services** and confirm the native discard prompt. That prompt is observed but not pictured. Check that the original empty catalog remains; no save command is recorded.

## 3. Confirm a new service

Select **Add service** for the intended branch. Enter the name, code, duration, buffers, currency, client charge, billing rule, delivery modes, eligible professional roles, active status and reason. Use your intended values; the synthetic amounts in these guides are examples.

Select **Review service change**. Check the target branch and before/after values, then select **Confirm reviewed service change**. Check **Save receipt verified; the current catalog revision matches** and the new service. Reload the page and check the retained name and summary. This example retains one active, full-payment, Teleconsult/Counselor service with PHP 100.00 charge and 45-minute duration. Blank cancellation overrides inherit the brand rule.

The matched native receipt records a newer catalog revision and the recorded command retains the reason. An entered draft or review alone does not save a service. No new appointment or booking-eligibility outcome is demonstrated.

## 4. Edit charge, duration and cancellation overrides

After reloading current services, select **Edit** for the intended service. This example changes PHP 100.00 to PHP 125.00 and 45 to 50 minutes. It enters **Online cancellation notice override** 0 and **In-clinic cancellation notice override** 6 with a new reason. A blank override inherits the branch rule; zero is an explicit value.

Select **Review service change** and check the exact before/after values, including inherited rules changing to 0 and 6 hours. Select **Confirm reviewed service change**. Check the native verified receipt notice, reload and reopen **Edit** to check the charge and both retained overrides. **Change reason** is empty for a new edit. The submitted reason remains in the recorded command; this is not an on-screen reason-history demonstration.

## 5. Archive the service

Open **Edit** for the intended current service. Clear **Active for future bookings** and enter a reason. Select **Review service change**, check the **Active** to **Archived** change and confirm with **Confirm reviewed service change**.

Check the verified receipt notice and the service heading marked **(archived)**. Reload and check that the archived heading remains. The service stays listed with its definition values; it is not deleted. Reactivation and actual future-booking exclusion need separate checked tasks.

## 6. Evidence limits

The five tasks use one actual assigned-branch identity with native password and authenticator verification. Only three service submissions and recorded commands occur: create, edit and archive. Their receipts match the actor, branch, submitted command and newer catalog revisions. The unsent-draft task creates no submission or recorded command.

Existing appointments, professional rates, other branches’ services and the account grant remain unchanged. No appointment is created, repriced, cancelled or clinically documented by these tasks. Cancellation outcomes, payer invoicing, no-charge policy, specialty-service eligibility, reactivation, invalid fields, revision conflicts and uncertain-save recovery need separate checked examples. The native discard dialog and private authentication values are not pictured.

The separate [Branch Locations guide](18-branch-locations.md) checks location definitions and retained create/edit/archive outcomes. It does not grant service or clinical access.

## 7. Short task guides

- [Read and reload the service catalog for your assigned branch](../decks/persona-features/0691-branch-administrator-read-and-reload-the-service-catalog-for-your-assigned-branch.md)
- [Return a reviewed service to an unsaved draft and discard it](../decks/persona-features/0692-branch-administrator-return-a-reviewed-service-to-an-unsaved-draft-and-discard-it.md)
- [Create a reviewed branch service with full-payment billing](../decks/persona-features/0693-branch-administrator-create-a-reviewed-branch-service-with-full-payment-billing.md)
- [Update a branch service charge and explicit cancellation overrides](../decks/persona-features/0694-branch-administrator-update-a-branch-service-charge-and-explicit-cancellation-overrides.md)
- [Archive a branch service through a reviewed activation change](../decks/persona-features/0695-branch-administrator-archive-a-branch-service-through-a-reviewed-activation-change.md)

---

← Previous: [Branch Configuration](16-branch-configuration.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Branch Locations](18-branch-locations.md) →
