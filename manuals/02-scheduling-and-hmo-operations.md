# Manual 02: Scheduling, Waitlist & 7-Step Aventus HMO Operations

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Coordinator Guide](../personas/02-front-desk-coordinator.md)
>
> **Doc ID:** `MHD-MAN-02` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

![8-Gate Booking Simulator and 7-Step Aventus HMO Referral-to-Settlement Lifecycle](../assets/visuals/eight-gate-booking-flow.svg)

## 1. 8-Gate Booking Simulator & Planned Hours (`WP-12`)
Before confirming any appointment, the **8-Gate Booking Simulator** evaluates:
1. Active company & brand scope
2. Active service & delivery mode (`in_person` vs. `teleconsult`)
3. Active location, room, and equipment availability (buffer-aware)
4. Clinician 6/6 readiness & brand assignment
5. Published planned hours / calendar capacity block
6. Time-off & holiday exclusions
7. Booking notice & cutoff windows (`24h` default, policy-driven)
8. Payer / referral / bundle / statutory eligibility

Administrators can promote draft planned hours to bookable calendar capacity in 1 click from `/admin/professional-schedules`, run the **8-Gate Booking Simulator** at `/admin/configuration#booking-simulator`, and test sample booking matches under `/admin/workflows`.

### Testing a care pathway and booking match

![Care pathways workspace showing brand, service, booking channel, and payer selectors for testing a sample booking match](../assets/screenshots/admin-workflows-pathways.png)

*Synthetic administrator-training capture, November 2026. Use the sample matcher to verify which care pathway and intake bundle apply before publishing a new service or channel.*

### Record an unexcused sponsored no-show decision

The GCP example used an authorized staff operator with company administrator and coordinator grants. After the staff member recorded the synthetic no-show, **Sponsored benefit review** offered the benefit decision. The selected unexcused decision counted one visit in the fictional benefit balance. The alternate excused outcome needs its own walkthrough. [Saved staff outcome](../assets/screenshots/short-guides/sponsor-encounter-boundary-staff-benefit-reload-2026-12-02.png) · [Record an unexcused sponsored no-show decision](../decks/persona-features/1084-company-administrator-record-an-unexcused-sponsored-no-show-decision.md).

### Checked appointment intake for an adult client

On the linked client checklist, find the correct appointment and select Open intake. On Appointment intake, check the assigned form title. After entering the required information, select Review your answers and then Submit intake. The checked adult client saw Your intake response was saved. The clinic completed appointment confirmation separately using that saved response.

- Adult client · [Open the intake assigned to an appointment](../decks/persona-features/1565-adult-client-open-the-intake-assigned-to-an-appointment.md)
- Adult client · [Review and submit the assigned appointment intake](../decks/persona-features/1566-adult-client-review-and-submit-the-assigned-appointment-intake.md)

### Checked booking consent and time reservation

In the checked linked adult portal, **Record decline** saved the consent decision without holding the time. **Accept and reserve selected time** created a request that showed **Awaiting clinic confirmation**. The booked visit’s assigned intake is a separate step.

[Linked adult booking decision guides](../personas/09-client-patient-and-guardian.md#checked-booking-decisions-in-the-linked-adult-portal).

### Reviewing an appointment detail panel

![Appointment detail drawer showing MindWell.PH brand, booking channel, inherited policy rules, and confirm, reschedule, and cancel actions](../assets/screenshots/appointment-details-panel.png)

*Synthetic operator-training capture, November 2026. Confirm the visible brand, delivery mode, booking channel, and payment status before confirming or rescheduling a visit.*

### When the booking panel shows no published hours

![Staff booking panel showing a disabled Book pending confirmation button and a no-published-hours notice](../assets/screenshots/booking-unpublished-hours.png)

*Synthetic operator-training capture, November 2026. If this notice appears, check your selected brand, professional and booking method. Choose another option or ask an administrator to review published hours.*

![Client portal notice explaining that no published online hours are listed for the selected professional](../assets/screenshots/client-unpublished-hours.png)

*Synthetic client-training capture, November 2026. Clients see a matching explanation when a professional has no published online hours for self-booking.*

## 2. Smart Waitlist Backfill (`WP-27`, `R29`)
- When a confirmed appointment is cancelled, `/staff/waitlist` surfaces ranked waitlisted clients matching the clinician, service, mode, and time preference.
- Staff (or the `WP-32` AI Coordinator in `HITL` mode) can offer the vacated slot with a bounded hold expiry, tracked by `R29` Waitlist Backfill & Recovery.

### Checked waitlist preferences, offers and confirmation

Start from **Manage waitlist preferences** for the exact client and service or from **Review cancellation waitlist** on the cancelled appointment. Check the client’s stated preference. A recorded 15-minute offer lets the linked adult request the time. The new request awaits clinic confirmation. The checked source appointment remained cancelled.

- Front desk coordinator · [Open waitlist preferences for the chosen client and service](../decks/persona-features/1627-coordinator-open-waitlist-preferences-for-the-chosen-client-and-service.md)
- Front desk coordinator · [Add a client’s waitlist preferences and verify the saved entry](../decks/persona-features/1628-coordinator-add-a-client-s-waitlist-preferences-and-verify-the-saved-entry.md)
- Front desk coordinator · [Withdraw a client’s waitlist entry and verify the result](../decks/persona-features/1629-coordinator-withdraw-a-client-s-waitlist-entry-and-verify-the-result.md)
- Front desk coordinator · [Open the waitlist for an eligible cancellation](../decks/persona-features/1630-coordinator-open-the-waitlist-for-an-eligible-cancellation.md)
- Front desk coordinator · [Record a 15-minute waitlist offer for a matching client](../decks/persona-features/1631-coordinator-record-a-15-minute-waitlist-offer-for-a-matching-client.md)
- Front desk coordinator · [Find the appointment request after a client uses a waitlist offer](../decks/persona-features/1632-coordinator-find-the-appointment-request-after-a-client-uses-a-waitlist-offer.md)

## 3. 7-Step Aventus HMO Workflow (`WP-15`)
1. **Referral Capture (`/staff/hmo-requests`):** Paste the 8-field Aventus referral slip; system validates LOA number, validity window, and covered service.
2. **Slot Hold & Clinic Confirmation:** Link the referral to a calendar slot and confirm attendance.
3. **10-Column Inventory Ledger:** Tracks referral $\rightarrow$ LOA $\rightarrow$ encounter $\rightarrow$ closeout status (`R22` HMO LOA-to-Encounter Conversion).
4. **LOA Amendment Loop:** Request/record payer-approved schedule or clinician changes without losing audit lineage (`/staff/hmo-requests`).
5. **Encounter & Clinical Output:** Clinician attests `served` and completes `SOAP` + `MedCert`/`eRx`; HMO staff see completion booleans only.
6. **Branded `SOA` & `Sales Invoice` (`/hmo/statements`):** Generates 100% Brand-Identity-driven `Statement of Account` (privacy-safe client initials) and `Sales Invoice` with **10% Withholding Tax (`WTax`)** and `Net Payable`.
7. **Settlement & `BIR 2307`:** Record AUB deposit slip + `BIR Form 2307` certificate; feeds `R25` Tiered Volume (`1–20`, `21–30`, `31+`) and `R28` AR Aging.

### Holding an initial HMO consultation time

![HMO payer consultation picker showing an active temporary hold in Manila time with expiry and a Release selected time button](../assets/screenshots/hmo-initial-time-held.png)

*Synthetic payer-training capture, November 2026. A selected slot is a temporary shared-calendar hold with an explicit expiry, not a confirmed appointment until the clinic confirms.*

### When an HMO availability lookup returns empty or fails

![HMO availability screen showing a completed lookup with no eligible times listed for the selected date](../assets/screenshots/hmo-empty-availability.png)

*Synthetic payer-training capture, November 2026. An empty completed lookup means no eligible slots match the selected date and category; try another date or coordinate with the clinic.*

![HMO availability screen with a simulated lookup error and a Refresh available times button](../assets/screenshots/hmo-availability-retry.png)

*Synthetic operator-training capture, November 2026. Select **Refresh available times** and wait for a current result before proceeding. A failed lookup does not mean that all times are booked. The request’s original expiry still applies.*

## 4. Self-Pay Memberships, Bundles & Senior/PWD Statutory Discounts (`WP-25`)
- `/staff/clients/[clientId]/memberships` manages recurring memberships and prepaid care bundles (deferred revenue rollforward in `R27`).
- **PH Senior Citizen (`RA 9994`) & PWD (`RA 10754`):** Built-in statutory calculator applies **20% discount + 12% VAT exemption** with verified ID evidence at checkout.

## Coordinator entry and program selection

The [five entrance guides](../decks/04-persona-feature-library.md) distinguish the fallback corporate-care information page, a published fictional branch’s coordinator link, alternative sign-in options, an assigned program and recovery from an unmatched branch. Published coordinator and client entrances remain separate. In the synthetic replay, an unmatched branch leaves **HMO program** empty; returning through the intended authorized branch link restores its exact contract selection. These examples do not complete Google authentication, submit a request, reserve a slot or confirm a consultation. Public branch configuration and the account’s assigned active contracts determine the available path.

## Referral preparation, recorded requests and board recovery

The [request guides](../decks/04-persona-feature-library.md) separate paste preview and explicit field application from submission. The fictional date-only attempt stops at native validation; correcting the Manila date-and-time pair leaves an unsent form until **Submit consultation request** is selected. The successful example retains one **Requested** record with no attached appointment after reload. It does not send invitations, reserve a slot or establish **Confirmed** status. Clearing a nonmatching search and refreshing recovers that same record. The separate statement-page example asks for the clinic-provided statement link and does not load, download or confirm a statement.

## Statement preparation and separate payer confirmation

Nine [statement guides](../decks/04-persona-feature-library.md) distinguish a selected period with no completed visits from a different two-visit period, a fictional rate preview, the printable draft download, a review that performs no save, recovery of the same uncertain save and explicit submission. The clinic account has combined administrator, coordinator and professional grants. Completed visits are prerequisites prepared outside these guides; their clinical steps are not illustrated. The sample PHP 1,250.35 rate is fictional and does not establish a real commercial approval.

A separate account with an assigned synthetic contract and no active staff grants opens the exact clinic-provided link. It checks the period, revision, grouped charges and PHP 2,500.70 total. The native statement download uses client initials. **Confirm statement** is separate from reading or downloading; reload retains the confirmed revision. Neither this confirmation nor the earlier preview issues an invoice, records payment or establishes an Accounting posting. The earlier missing-link guide remains a separate boundary case.

## Invoice issuance and remittance evidence

Seven [invoice and evidence guides](../decks/04-persona-feature-library.md) distinguish **Payer confirmed** from **Invoice issued**. A missing-terms result has no issuance-review control; once fictional terms are configured as a background prerequisite, a separate review shows gross PHP 2,500.70, withholding PHP 250.07 and net payable PHP 2,250.63. Opening that review does not issue an invoice. The explicit issuance action retains one fictional invoice; its native browser-viewable download remains separate from the earlier draft and statement documents. Terms setup and independent approval are outside these guides.

The evidence examples separate expected amounts, chosen synthetic training files, review without a save, explicit recording and retained readback after reopening. Native downloads match each original training upload. These illustrative files do not establish a genuine deposit or certificate, real withholding treatment, tax-credit eligibility, bank settlement or an Accounting posting. The captured clinic account has combined administrator, coordinator and professional grants.


The simplified remittance uploads demonstrate retention; readable PDF contents are not illustrated.
## Separate service-rate and document-terms proposals

Eight [terms guides](../decks/04-persona-feature-library.md) demonstrate native service-rate and invoice-document proposals independently. The flat-rate example corrects an incompatible contract-term date without sending a proposal, then saves fictional PHP 4,150.00 and PHP 50.00 revenue share per visit with a reason. It includes only the intended service in this example; it does not demonstrate tier pricing or calculate a final invoice quote. The author sees the separate-administrator requirement without an exact-review control. Another administrator supplies an independent reason, acts on the exact draft and reloads revision 1 with its retained values.

The document-terms example rejects an out-of-range 101-percent input without a save, then uses a fictional ten-percent training value. It separately proposes a fictional issuer/address, DEMO- invoice series, SYN-SOA statement series, continuous company numbering and seven-day payment term. Another administrator reviews that draft; reload retains its own document revision 1. Optional cutoff, payment/signatory details and real tax treatment are outside these examples. Earlier invoice guides still use configured terms as a prerequisite; these new guides separately illustrate native proposal and review, with both accounts’ access already configured. The preparer has combined administrator, coordinator and professional grants; the separate reviewer has administrator-only active staff grants.

---

← Previous: [Manual 01: Getting Started, Authentication & Mandatory MFA](01-getting-started-and-mfa.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 03: Clinical Workflows, 14-Domain MSE, `eRx` & Certificates](03-clinical-workflows-and-prescribing.md) →
