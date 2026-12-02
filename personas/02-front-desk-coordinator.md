# Persona Guide 02: Front Desk Coordinator

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Scheduling & HMO Operations](../manuals/02-scheduling-and-hmo-operations.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-02` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Front Desk Coordinator** (`FRONT_DESK`) is the operational hub for patient intake, appointment scheduling, waitlist backfill, arrival check-in, HMO eligibility verification, and checkout coordination.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/staff/appointments`, `/staff/waitlist`, `/staff/clients`, `/staff/payments` |
| **Core Work Packages** | `WP-12` Scheduling & 8-Gate Engine, `WP-15` Aventus HMO Workflow, `WP-25` Self-Pay & Senior/PWD, `WP-27` Waitlist Backfill |
| **MFA & Session Policy** | Mandatory MFA; 15-minute idle timeout at shared reception workstations |
| **Data Visibility** | Demographics, appointments, billing/HMO status, consent status; **no access** to clinical SOAP notes or sensitive psychotherapy details |

---

## 2. Core Workflows

### 2.1 Booking an Appointment Through the 8-Gate Engine
1. Open **`/staff/appointments`** and click **New Appointment**.
2. Select **Patient** (or create a synthetic/new intake record at `/staff/clients` with Consent to Care + RA 10173 Privacy Notice).
3. Choose **Branch**, **Service SKU**, **Clinician**, and **Modality** (`IN_PERSON` or `TELEHEALTH`).
4. The **8-Gate Simulator** validates:
   1. Branch operating hours
   2. Clinician shift & leave calendar
   3. Room / telehealth license capacity
   4. Service-to-clinician credential match
   5. Buffer & turnover time
   6. Existing patient double-booking guard
   7. Payor / HMO branch eligibility
   8. Age / guardian consent requirement
5. Confirm booking; the system dispatches appointment confirmation and telehealth link (if virtual).

### 2.2 Managing Waitlist & Same-Day Backfill (`WP-27`)
1. Open the exact cancelled appointment and select **Review cancellation waitlist** when available.
2. Review **Matching clients** for the opening. In Appointments, **Manage waitlist preferences** opens preferences for the selected client and service.
3. Choose **Record offer window** for the exact candidate. Check the 15-minute window.
4. When the linked adult chooses **Request this time**, the new appointment request displays **Awaiting clinic confirmation**. Use **Review the appointment request** to follow the clinic’s confirmation process.

[Checked waitlist guides](../manuals/02-scheduling-and-hmo-operations.md#checked-waitlist-preferences-offers-and-confirmation).

### 2.3 Executing the 7-Step Aventus HMO Intake (`WP-15`)
1. Verify **Member ID** and **Active Coverage** against Aventus eligibility rules.
2. Check **Consultation Cap / Benefit Limit** for Mental Health or Specialty visits.
3. Capture **LOA (Letter of Authorization)** reference number and expiration date.
4. Attach LOA scan/reference to the appointment record.
5. Collect any **co-pay / excess** if applicable.
6. Mark appointment **HMO Verified** before check-in.
7. Trigger claim-ready handoff to Billing upon clinician encounter sign-off.

### 2.4 Check-In, Senior/PWD Verification & Checkout
1. At arrival, verify identity (2 identifiers: Full Name + Date of Birth).
2. Confirm **Informed Consent** and **RA 10173 Privacy Consent** are signed.
3. If applying **Senior Citizen (`RA 9994`)** or **PWD (`RA 10754`)** benefits, record the ID number and expiration so Billing applies the **20% discount + VAT exemption**.
4. Transition status to `CHECKED_IN` to notify the clinician's queue.


### Checked coordinator workspaces and reference limits

Use these three-step guides to find the checked coordinator workspace, read its scope and recognize unavailable routes. Keep appointment, inquiry, billing and clinical handoffs in their own workspaces.

- Front desk coordinator · [Find work that needs attention in the staff workspace](../decks/persona-features/1614-coordinator-find-work-that-needs-attention-in-the-staff-workspace.md)
- Front desk coordinator · [Read the appointment workspace and booking scope](../decks/persona-features/1615-coordinator-read-the-appointment-workspace-and-booking-scope.md)
- Front desk coordinator · [Find the client list for an authorized clinic brand](../decks/persona-features/1616-coordinator-find-the-client-list-for-an-authorized-clinic-brand.md)
- Front desk coordinator · [Read the assessment catalog reference as coordinator](../decks/persona-features/1617-coordinator-read-the-assessment-catalog-reference-as-coordinator.md)
- Front desk coordinator · [Read encounter outcomes for the selected clinic brand](../decks/persona-features/1618-coordinator-read-encounter-outcomes-for-the-selected-clinic-brand.md)
- Front desk coordinator · [Find the current appointment billing and payment evidence workspace](../decks/persona-features/1619-coordinator-find-the-current-appointment-billing-and-payment-evidence-workspace.md)
- Front desk coordinator · [Find the inquiry capture form for the selected brand](../decks/persona-features/1620-coordinator-find-the-inquiry-capture-form-for-the-selected-brand.md)
- Front desk coordinator · [Find prescription drafts for a specific client](../decks/persona-features/1621-coordinator-find-prescription-drafts-for-a-specific-client.md)
- Front desk coordinator · [Find professionals by brand and verified professional type](../decks/persona-features/1622-coordinator-find-professionals-by-brand-and-verified-professional-type.md)
- Front desk coordinator · [Check DSM-5-TR measure availability as coordinator](../decks/persona-features/1623-coordinator-check-dsm-5-tr-measure-availability-as-coordinator.md)
- Front desk coordinator · [Check corporate event workspace availability as coordinator](../decks/persona-features/1624-coordinator-check-corporate-event-workspace-availability-as-coordinator.md)
- Front desk coordinator · [Check which connected workspaces are available to the coordinator](../decks/persona-features/1625-coordinator-check-which-connected-workspaces-are-available-to-the-coordinator.md)
- Front desk coordinator · [Read the HMO pricing preview when there are no Accounting drafts](../decks/persona-features/1626-coordinator-read-the-hmo-pricing-preview-when-there-are-no-accounting-drafts.md)

---

### Checked booking diagnostics and guardian handoff

Use **Why can’t I book?** in the intended brand’s Appointments workspace. **Run booking checks** can explain a prerequisite. The checked minor scenario pointed to staff-assisted guardian enrollment. In Inquiries, use Save inquiry to create the entry and the row’s Save to update an existing follow-up.

- Front desk coordinator · [Run booking checks and find the staff-assisted guardian path](../decks/persona-features/1678-coordinator-run-booking-checks-and-find-the-staff-assisted-guardian-path.md)
- Front desk coordinator · [Save a new inquiry and check its follow-up owner](../decks/persona-features/1679-coordinator-save-a-new-inquiry-and-check-its-follow-up-owner.md)
- Front desk coordinator · [Save a follow-up status and due date on an inquiry](../decks/persona-features/1680-coordinator-save-a-follow-up-status-and-due-date-on-an-inquiry.md)
- Front desk coordinator · [Recognize an unchanged inquiry status save](../decks/persona-features/1681-coordinator-recognize-an-unchanged-inquiry-status-save.md)

### Checked HMO referral capture and held slot confirmation

Open the HMO consultation follow-up board for the intended brand. The incoming referral, any hold, required authorization and the final appointment each have a separate status to check.

- Front desk coordinator · [Open the clinic’s HMO consultation follow-up queue](../decks/persona-features/1689-coordinator-open-the-clinic-s-hmo-consultation-follow-up-queue.md)
- Front desk coordinator · [Save an incoming HMO referral to the queue](../decks/persona-features/1690-coordinator-save-an-incoming-hmo-referral-to-the-queue.md)
- Front desk coordinator · [Prepare HMO follow-up when required authorization is missing](../decks/persona-features/1691-coordinator-prepare-hmo-follow-up-when-required-authorization-is-missing.md)
- Front desk coordinator · [Verify the authorization and confirm the exact HMO held slot](../decks/persona-features/1692-coordinator-verify-the-authorization-and-confirm-the-exact-hmo-held-slot.md)

### Checked statutory benefit evidence and event access

Open statutory evidence from the exact client in the selected brand. Check the saved revision and masked number. Send corporate event work to the company administrator for the intended branch.

- Front desk coordinator · [Open the client’s statutory benefit evidence workspace](../decks/persona-features/1702-coordinator-open-the-client-s-statutory-benefit-evidence-workspace.md)
- Front desk coordinator · [Record verified eligibility evidence for a client](../decks/persona-features/1703-coordinator-record-verified-eligibility-evidence-for-a-client.md)
- Front desk coordinator · [Revoke previously verified statutory benefit evidence](../decks/persona-features/1704-coordinator-revoke-previously-verified-statutory-benefit-evidence.md)
- Front desk coordinator · [Recognize when corporate event controls are unavailable](../decks/persona-features/1705-coordinator-recognize-when-corporate-event-controls-are-unavailable.md)

### Checked appointment payment evidence and add-ons

Select the intended appointment and branch. Use **Record evidence** for an external receipt and **Reverse tracking entry** for a reviewed correction. Review additional services in their separate section.

- Front desk coordinator · [Record evidence of an external payment for the selected appointment](../decks/persona-features/1724-coordinator-record-evidence-of-an-external-payment-for-the-selected-appointment.md)
- Front desk coordinator · [Reverse an incorrect payment tracking entry](../decks/persona-features/1725-coordinator-reverse-an-incorrect-payment-tracking-entry.md)
- Front desk coordinator · [Save and check an additional service on an appointment](../decks/persona-features/1726-coordinator-save-and-check-an-additional-service-on-an-appointment.md)
- Front desk coordinator · [Void a previously saved additional service](../decks/persona-features/1727-coordinator-void-a-previously-saved-additional-service.md)

### Checked sponsored no-show handoff

Use the intended appointment to record attendance first. Then save the reviewed sponsor decision and reopen the same record to confirm whether the visit was counted.

- Front desk coordinator · [Record and count an unexcused sponsored specialty no-show](../decks/persona-features/1778-coordinator-record-and-count-an-unexcused-sponsored-specialty-no-show.md)

## 3. Visual Workspace Reference

![8-Gate Booking Simulator and 7-Step Aventus HMO Workflow](../assets/visuals/eight-gate-booking-flow.svg)

![Appointment detail panel displaying MindWell.PH brand, booking channel, inherited rules, and confirm, reschedule, and cancel actions](../assets/screenshots/appointment-details-panel.png)

*Synthetic operator-training capture, November 2026. Check the brand, booking channel, and payment status before confirming or rescheduling.*

![Guardian-assisted enrollment workspace separating child and parent or guardian details under MindWell.PH](../assets/screenshots/guardian-enrollment-form.png)

*Synthetic operator-training capture, November 2026. Record child and guardian details separately and confirm safe contact before messaging.*

![HMO payer consultation hold showing temporary Manila time slot, expiry, and Release selected time action](../assets/screenshots/hmo-initial-time-held.png)

*Synthetic payer-training capture, November 2026. A held time remains provisional until confirmed by clinic staff.*

### Checked guardian enrollment for the front desk

Open a guardian enrollment case in the selected brand and check the **Awaiting review** status. To pause work, use **Place on hold** and confirm the case action. Ask the authorized reviewer for the brand to handle authority and consent review.

- Front desk coordinator · [Open Guardian-assisted enrollment for your clinic brand](../decks/persona-features/1583-coordinator-open-guardian-assisted-enrollment-for-your-clinic-brand.md)
- Front desk coordinator · [Open a child enrollment case at the front desk](../decks/persona-features/1584-coordinator-open-a-child-enrollment-case-at-the-front-desk.md)
- Front desk coordinator · [Place a guardian enrollment case on hold](../decks/persona-features/1585-coordinator-place-a-guardian-enrollment-case-on-hold.md)
- Front desk coordinator · [Hand a held guardian case to an authorized reviewer](../decks/persona-features/1586-coordinator-hand-a-held-guardian-case-to-an-authorized-reviewer.md)

---

### Checked unsigned prescription drafts

Use the exact client record ID and the editor for your draft type. Reopen the saved draft and check its unsigned status for psychiatrist review.

- Front desk coordinator · [Save an unsigned prescription text draft for psychiatrist review](../decks/persona-features/1895-coordinator-save-an-unsigned-prescription-text-draft-for-psychiatrist-review.md)
- Front desk coordinator · [Save a structured prescription draft for psychiatrist review](../decks/persona-features/1896-coordinator-save-a-structured-prescription-draft-for-psychiatrist-review.md)

### Checked private payment and care workspace access

The checked front desk role could review current care access. Membership payment, bundle beneficiary and refund actions required a separate administrative handoff.

- Front desk coordinator · [Recognize the front desk access boundary for membership payments](../decks/persona-features/1910-coordinator-recognize-the-front-desk-access-boundary-for-membership-payments.md)
- Front desk coordinator · [Recognize the front desk access boundary for prepaid bundle beneficiaries](../decks/persona-features/1911-coordinator-recognize-the-front-desk-access-boundary-for-prepaid-bundle-beneficiaries.md)
- Front desk coordinator · [Recognize the front desk access boundary for a prepaid bundle refund](../decks/persona-features/1912-coordinator-recognize-the-front-desk-access-boundary-for-a-prepaid-bundle-refund.md)
- Front desk coordinator · [Review current client care access for an assigned brand](../decks/persona-features/1913-coordinator-review-current-client-care-access-for-an-assigned-brand.md)

### Checked scoped return from connected workspaces

Use the current return link for the original Clinic brand. Ask the clinic administrator which connected workspace is approved if the picker shows no available choices.

- Front desk coordinator · [Return to the scoped Clinic workspace without an active mapping](../decks/persona-features/1939-coordinator-return-to-the-scoped-clinic-workspace-without-an-active-mapping.md)

### Checked client and participant saves

Use the exact Clinic brand when creating a client. When saving the roster, choose the format whose required count matches the participants.

- Front desk coordinator · [Save a new client in the selected Clinic brand](../decks/persona-features/1943-coordinator-save-a-new-client-in-the-selected-clinic-brand.md)
- Front desk coordinator · [Save the exact participants for a couples appointment](../decks/persona-features/1944-coordinator-save-the-exact-participants-for-a-couples-appointment.md)

## 4. Do's and Don'ts at Reception

| Do | Don't |
| :--- | :--- |
| Use two patient identifiers before confirming details | Discuss diagnosis or clinical notes aloud at the counter |
| Verify LOA before transitioning HMO visits to `CHECKED_IN` | Override 8-Gate credential blocks without Supervisor approval |
| Lock workstation (`Ctrl+L` / app lock) when stepping away | Share MFA tokens or stay logged in across shift handovers |

---

## 5. Practice & Verification
- Complete **Lab 02** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full scheduling rules in [Manual 02: Scheduling & HMO Operations](../manuals/02-scheduling-and-hmo-operations.md).

## Appointment-scoped outreach requests

Seven [outreach-request guides](../decks/04-persona-feature-library.md) separate returning from a page with no selected appointment, reading an empty history, preparing without recording, and retaining fictional **Follow-up session** and **Other client contact** entries. A distinct **Rescheduling** example loses the response after a real training save, then uses **Retry same request** to retain one entry after reload. The captured account has coordinator and professional staff grants; these are not isolated-role examples.

Confirm **Appointment brand** and the intended appointment before recording. Keep contact details and clinical notes in their own records. **Recorded in Clinic** does not establish downstream delivery, attempted contact or client contact, and these examples leave appointment fields unchanged. A separate unavailable-scope recheck preserves the denied state rather than demonstrating restored access; exported training references are minimized and are not values to copy.

## Current outreach status and closed-appointment boundaries

Nine [separate current-status guides](../decks/04-persona-feature-library.md) extend the earlier request-record examples with a different account combination: administrator, coordinator and professional staff grants. They distinguish unconfirmed delivery, destination receipt, a recorded contact attempt with an exact fictional next follow-up date, and a recorded client-reached outcome with CRM task closure. These are not isolated-role tests or independent proof of contact or clinical care.

A held read replaces the earlier result and date with **Checking CRM status**. A simulated failed browser read clears the old result and recovers through the same existing request’s status control; it is distinct from retrying an uncertain record save. Separate brand setup-required and preconfigured cancelled-appointment examples preserve their boundaries. The cancelled appointment retains history without a new-record control, while reading that existing request’s status does not reopen it.

---

← Previous: [Persona Guide 01: Company & Branch Administrator](01-company-and-branch-administrator.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 03: Psychiatrist & Prescriber](03-psychiatrist-and-prescriber.md) →
