# Persona Guide 09: Client, Patient & Guardian

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Getting Started & MFA](../manuals/01-getting-started-and-mfa.md) · [Helpline & Learning Hub](../manuals/07-helpline-learning-hub-and-ai-coordinator.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-09` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Client, Patient & Authorized Guardian** (`PATIENT` / `GUARDIAN`) accesses MH-Clinic through **Client Sign-In** (`/client-access/[brand]`), the **Client Portal** (`/client/[brand]`), the **Telehealth room** (`/telehealth/[appointmentId]`), the **Learning Hub** (`/learn`), and the entitlement-gated **Anonymous Helpline** (`/helpline`) — designed for privacy, low friction, and clarity.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/client-access/[brand]`, `/client/[brand]`, `/client/[brand]/appointments/[appointmentId]/prepare`, `/client/[brand]/certificate-verifications`, `/client/[brand]/evaluation-reports`, `/client/[brand]/lifestyle-rx`, `/telehealth/[appointmentId]`, `/learn`, `/helpline` |
| **Core Work Packages** | `WP-18` Client Portal, `WP-32` Telehealth, `WP-24` Pre-Visit Assessments, `WP-26` Lifestyle Rx, `WP-31` Helpline & `/learn` |
| **Privacy Rights** | Full `RA 10173` consent controls, proxy/guardian linkage for minors or incapacitated adults, zero clinician-only note leakage |

---

## 2. What Clients & Guardians Can Do

### 2.1 Manage Appointments & Join Telehealth (`/client/[brand]`, `/client/[brand]/appointments/[appointmentId]/prepare`)
1. View upcoming in-person and telehealth visits.
2. Complete digital **Consent to Care** and **RA 10173 Privacy Notice** before the first session.
3. Use the visit instructions from your clinic. The checked January 2027 pilot shows an unavailable notice for the native telehealth route. Contact the clinic to confirm how to attend. [Check the pilot notice](../decks/persona-features/0023-adult-client-not-available-in-the-january-2027-pilot.md).

### 2.2 Complete Pre-Visit Assessments (`/client/[brand]`)
1. Open assigned **DSM-5-TR** / **PHQ-9** / **GAD-7** / **Pediatric** questionnaires prior to the visit.
2. Save progress or submit directly so your clinician sees longitudinal trends before you even enter the room.

### 2.3 Access Prescriptions, MedCerts & Lifestyle Plans (`/client/[brand]/certificate-verifications`, `/client/[brand]/lifestyle-rx`)
- Download signed **RA 6675 Electronic Prescriptions** and **QR-Verified Medical Certificates**.
- Follow daily **6-Pillar Lifestyle Rx** habits (sleep, nutrition, movement, mindfulness) and log check-ins.

#### Checked certificate sharing for an adult client

Open Certificate sharing to read the requested recipient and purpose. Decline the request if you do not agree. You can reconsider while Allow verification is available. A recorded permission allows the issuer to issue a verification link. After you withdraw permission, the portal displays Permission declined and the link reports that verification permission was revoked.

- [Allow verification of an issued certificate in your client portal](../decks/persona-features/1423-adult-client-allow-verification-of-an-issued-certificate-in-your-client-portal.md)
- [Withdraw certificate verification permission in your client portal](../decks/persona-features/1424-adult-client-withdraw-certificate-verification-permission-in-your-client-portal.md)
- [Decline a certificate verification request](../decks/persona-features/1427-adult-client-decline-a-certificate-verification-request.md)
- [Allow certificate verification after declining the request](../decks/persona-features/1428-adult-client-allow-certificate-verification-after-declining-the-request.md)

#### Checked certificate links shared with an adult client

A linked adult client opened a verification link through the browser and saw the limited proof of issuance. Certificate sharing displayed current requests in the checked account.

- [Check a certificate verification link shared with you](../decks/persona-features/1431-adult-client-check-a-certificate-verification-link-shared-with-you.md)

### 2.4 Guardian / Proxy Access Rules
- The clinic verifies guardian authority and explains the supported scheduling, consent, and assessment process for the child.
- Adolescent confidentiality rules allow age-appropriate privacy boundaries where clinically and legally required.

#### Checked guardian enrollment and portal access

The clinic verified authority and linked the guardian case to the child record in the checked example. The parent’s signed-in portal still showed adult self-registration and the clinic-issued claim link guidance. Contact the clinic for the next access step for the child.

- Parent or guardian · [Check portal access after guardian authority has been recorded](../decks/persona-features/1572-guardian-check-portal-access-after-guardian-authority-has-been-recorded.md)

#### Checked access to specific features in the guardian portal

The checked staff-assisted family case had no separate portal access. If you see **This page isn’t available** on one of these feature pages, use your clinic’s usual contact channel to ask about the child’s task. **Online self-registration is for adults.**

- Parent or guardian · [Check certificate sharing for a guardian](../decks/persona-features/1573-guardian-check-certificate-sharing-for-a-guardian.md)
- Parent or guardian · [Check evaluation report access for a guardian](../decks/persona-features/1574-guardian-check-evaluation-report-access-for-a-guardian.md)
- Parent or guardian · [Check group appointment access for a guardian](../decks/persona-features/1575-guardian-check-group-appointment-access-for-a-guardian.md)
- Parent or guardian · [Check lifestyle plan access for a guardian](../decks/persona-features/1576-guardian-check-lifestyle-plan-access-for-a-guardian.md)
- Parent or guardian · [Check nutrition summary access for a guardian](../decks/persona-features/1577-guardian-check-nutrition-summary-access-for-a-guardian.md)
- Parent or guardian · [Check post-session feedback access for a guardian](../decks/persona-features/1578-guardian-check-post-session-feedback-access-for-a-guardian.md)
- Parent or guardian · [Check referral sharing access for a guardian](../decks/persona-features/1579-guardian-check-referral-sharing-access-for-a-guardian.md)
- Parent or guardian · [Check appointment offers for a guardian](../decks/persona-features/1580-guardian-check-appointment-offers-for-a-guardian.md)
- Parent or guardian · [Check whether a guardian can request a copy of records](../decks/persona-features/1581-guardian-check-whether-a-guardian-can-request-a-copy-of-records.md)

#### Checked appointment offers for a linked adult

In your linked clinic portal, open **Appointment offers** while the offered time is active. After selecting **Request this time**, check **Awaiting clinic confirmation**. Follow the clinic’s confirmation process.

- Adult client · [Open an active appointment offer in the adult client portal](../decks/persona-features/1633-adult-client-open-an-active-appointment-offer-in-the-adult-client-portal.md)
- Adult client · [Request a waitlist time and verify the clinic confirmation status](../decks/persona-features/1634-adult-client-request-a-waitlist-time-and-verify-the-clinic-confirmation-status.md)

#### Checked service catalog and available times

If the clinic shows services, choose the service, session type and location before selecting **Continue to available times**. If none are published, a signed-in adult can still choose **Open your client account**. In either example, opening the account left existing appointments as they were.

- Adult client · [Carry a clinic service selection to available times](../decks/persona-features/1645-adult-client-carry-a-clinic-service-selection-to-available-times.md)
- Adult client · [Open your linked account when the clinic publishes no bookable services](../decks/persona-features/1646-adult-client-open-your-linked-account-when-the-clinic-publishes-no-bookable-services.md)

#### Checked booking decisions in the linked adult portal

In **Choose a service and time**, select the intended service, professional and time. If you decline the booking conditions, the portal records your decision and says no time was reserved. You can return and check availability again. When you accept and reserve a time, check whether the clinic still needs to confirm it. For a booked visit’s questionnaire, follow the separate appointment intake guide.

- Adult client · [Find the booking panel in your linked adult clinic account](../decks/persona-features/1635-adult-client-find-the-booking-panel-in-your-linked-adult-clinic-account.md)
- Adult client · [Decline booking conditions without reserving the time](../decks/persona-features/1636-adult-client-decline-booking-conditions-without-reserving-the-time.md)
- Adult client · [Return and request the same time after declining booking conditions](../decks/persona-features/1637-adult-client-return-and-request-the-same-time-after-declining-booking-conditions.md)
- [Review and submit the assigned appointment intake](../decks/persona-features/1566-adult-client-review-and-submit-the-assigned-appointment-intake.md)

#### Checked resources in the linked adult portal

These guides show the sections offered to the linked adult and the messages displayed before the clinic shares the corresponding resources.

- Adult client · [Check whether an evaluation report has been shared](../decks/persona-features/1638-adult-client-check-whether-an-evaluation-report-has-been-shared.md)
- Adult client · [Check whether group appointments have been shared](../decks/persona-features/1639-adult-client-check-whether-group-appointments-have-been-shared.md)
- Adult client · [Find lifestyle plans before your clinician shares one](../decks/persona-features/1640-adult-client-find-lifestyle-plans-before-your-clinician-shares-one.md)
- Adult client · [Check whether a nutrition summary has been shared](../decks/persona-features/1641-adult-client-check-whether-a-nutrition-summary-has-been-shared.md)
- Adult client · [Find the request form for a copy of your records](../decks/persona-features/1642-adult-client-find-the-request-form-for-a-copy-of-your-records.md)
- Adult client · [Check Referral sharing for requests](../decks/persona-features/1643-adult-client-check-referral-sharing-for-requests.md)
- Adult client · [Handle an unavailable post-session feedback page](../decks/persona-features/1644-adult-client-handle-an-unavailable-post-session-feedback-page.md)

#### Checked institutional post-session feedback

If your linked clinic account offers **Post-session feedback**, open it and check the visits listed there. You can skip the rating. In the GCP example, a visit appeared after it was marked served. After submitting a rating, reopen feedback and check **Rating submitted**.

- Adult client · [Check optional feedback when there are no eligible institutional visits](../decks/persona-features/1657-adult-client-check-optional-feedback-when-there-are-no-eligible-institutional-visits.md)
- Adult client · [Submit an optional rating for a served individual institutional visit](../decks/persona-features/1658-adult-client-submit-an-optional-rating-for-a-served-individual-institutional-visit.md)

#### Checked request and download clinic records

In the linked clinic account, use **Request my records**. Check the exact clinic and the pending or approved state. When the clinic approves your request, use **Download encrypted records** and keep the export passphrase securely.

- Adult client · [Submit a request for a copy of your clinic records](../decks/persona-features/1667-adult-client-submit-a-request-for-a-copy-of-your-clinic-records.md)
- Adult client · [Download your approved encrypted clinic records](../decks/persona-features/1669-adult-client-download-your-approved-encrypted-clinic-records.md)

### 2.5 Anonymous Helpline & Learning Hub (`/helpline`, `/learn`)
- **Check helpline availability at `/helpline`** (`WP-31`). If the page says the helpline is unavailable, it shows public crisis-support information and has no passcode form. Where anonymous sessions are enabled, an issued corporate passcode or blinded member token opens the entitlement flow.
- **Want self-guided psychoeducation?** Browse **`/learn`** for evidence-based articles, breathing/grounding exercises, and Filipino/English mental health resources. The library does not require a clinic login.

---

## 3. Visual Guide to Your Client Experience

![Linked MindWell.PH client portal account dashboard showing verified mobile status, care checklist, and self-service links](../assets/screenshots/client-portal-dashboard.png)

*Synthetic client-training capture, November 2026. Your brand portal shows only your own appointments, care checklist, evaluation reports, and lifestyle plans.*

![Client portal assessment task form displaying sample question and Submit assessment button](../assets/screenshots/assessment-client-task.png)

*Synthetic client-training capture, November 2026. Complete assigned questionnaires prior to your session so your clinician can review progress.*

![Public Psychoeducation Library and Self-Reading Hub featuring CBT Thought Record, CBT-I Sleep Reset, and 5-4-3-2-1 Sensory Grounding](../assets/screenshots/learning-hub-public.png)

*Synthetic public-access training capture, November 2026. Browse self-guided psychoeducation articles at `/learn` anytime without logging in.*

![Entitlement-Gated Anonymous Helpline showing passcode gate and Immediate Public Crisis Support deflection numbers](../assets/screenshots/helpline-public-deflection.png)

*Synthetic training capture, November 2026. This is the feature-enabled view: look for the passcode field. If `/helpline` shows an unavailable notice instead, no session can be started there; the page shows public crisis-support information.*

---

### Checked referral sharing decisions

Review the intended packet in Referral sharing. Select the desired choice and then Confirm decision. If you have already allowed sharing and the packet is still unissued, the checked portal provides Withdraw permission before issue.

- Adult client · [Decline sharing of the exact referral packet](../decks/persona-features/1818-adult-client-decline-sharing-of-the-exact-referral-packet.md)
- Adult client · [Allow sharing of the reviewed referral packet](../decks/persona-features/1819-adult-client-allow-sharing-of-the-reviewed-referral-packet.md)
- Adult client · [Withdraw referral sharing permission before issue](../decks/persona-features/1820-adult-client-withdraw-referral-sharing-permission-before-issue.md)

### Checked sponsor benefits and guardian portal access

Use the exact linked clinic account for sponsor benefits and weekly check-ins. Staff-assisted guardian review and portal linking are separate. The public learning hub, clinic entry and brand directory have their own visitor paths.

- Adult client · [Apply a sponsor voucher in the linked client account](../decks/persona-features/1868-adult-client-apply-a-sponsor-voucher-in-the-linked-client-account.md)
- Adult client · [Check a voucher when the result could not be confirmed](../decks/persona-features/1869-adult-client-check-a-voucher-when-the-result-could-not-be-confirmed.md)
- Adult client · [Confirm a work email from the original message](../decks/persona-features/1870-adult-client-confirm-a-work-email-from-the-original-message.md)
- Adult client · [Check a verified work email with no eligible benefit](../decks/persona-features/1871-adult-client-check-a-verified-work-email-with-no-eligible-benefit.md)
- Adult client · [Claim an eligible sponsored benefit after work-email verification](../decks/persona-features/1872-adult-client-claim-an-eligible-sponsored-benefit-after-work-email-verification.md)
- Adult client · [Check a sponsored benefit after it closes to new bookings](../decks/persona-features/1873-adult-client-check-a-sponsored-benefit-after-it-closes-to-new-bookings.md)
- Adult client · [Save a weekly check-in for your shared lifestyle plan](../decks/persona-features/1880-adult-client-save-a-weekly-check-in-for-your-shared-lifestyle-plan.md)
- Adult client · [Read a recorded check-in for the same week](../decks/persona-features/1881-adult-client-read-a-recorded-check-in-for-the-same-week.md)
- Parent or guardian · [Check consent access in a guardian’s unlinked portal](../decks/persona-features/1874-guardian-check-consent-access-in-a-guardian-s-unlinked-portal.md)
- Parent or guardian · [Check intake preparation in a guardian’s unlinked portal](../decks/persona-features/1875-guardian-check-intake-preparation-in-a-guardian-s-unlinked-portal.md)
- Parent or guardian · [Check sponsor voucher access in a guardian’s unlinked portal](../decks/persona-features/1876-guardian-check-sponsor-voucher-access-in-a-guardian-s-unlinked-portal.md)
- Parent or guardian · [Check weekly lifestyle access in a guardian’s unlinked portal](../decks/persona-features/1877-guardian-check-weekly-lifestyle-access-in-a-guardian-s-unlinked-portal.md)
- Parent or guardian · [Check encrypted record access in a guardian’s unlinked portal](../decks/persona-features/1878-guardian-check-encrypted-record-access-in-a-guardian-s-unlinked-portal.md)
- Parent or guardian · [Recognize an incomplete work-email link in the guardian portal](../decks/persona-features/1879-guardian-recognize-an-incomplete-work-email-link-in-the-guardian-portal.md)
- Prospective client or visitor · [Open the clinic access screen from the signed-out home page](../decks/persona-features/1882-visitor-open-the-clinic-access-screen-from-the-signed-out-home-page.md)
- Prospective client or visitor · [Find and read a guide in the public learning hub](../decks/persona-features/1883-visitor-find-and-read-a-guide-in-the-public-learning-hub.md)
- Prospective client or visitor · [Recover from an empty search in the public learning hub](../decks/persona-features/1884-visitor-recover-from-an-empty-search-in-the-public-learning-hub.md)
- Prospective client or visitor · [Recognize the staff sign-in boundary on the referrals route](../decks/persona-features/1885-visitor-recognize-the-staff-sign-in-boundary-on-the-referrals-route.md)
- Prospective client or visitor · [Recover when a published clinic page is unavailable](../decks/persona-features/1886-visitor-recover-when-a-published-clinic-page-is-unavailable.md)
- Prospective client or visitor · [Choose a brand from the published clinic directory](../decks/persona-features/1887-visitor-choose-a-brand-from-the-published-clinic-directory.md)

### Checked direct appointment access for an unlinked guardian

Use the exact clinic account and appointment link. The checked guardian was signed in but remained unlinked after staff review.

- Parent or guardian · [Check direct appointment intake access in an unlinked guardian portal](../decks/persona-features/1908-guardian-check-direct-appointment-intake-access-in-an-unlinked-guardian-portal.md)
- Parent or guardian · [Check direct preparation access in an unlinked guardian portal](../decks/persona-features/1909-guardian-check-direct-preparation-access-in-an-unlinked-guardian-portal.md)

### Checked institutional intake preparation before booking

Prepare the form for the selected institutional service after reviewing the current consent. The saved answers can be reopened separately from the appointment reservation.

- Adult client · [Save institutional intake preparation before booking](../decks/persona-features/1915-adult-client-save-institutional-intake-preparation-before-booking.md)

### Checked released evaluation reports

Open the linked adult portal after the professional confirms feedback and releases the report. Use the report’s print action for the authorized copy.

- Adult client · [Open a released psychological evaluation report](../decks/persona-features/1935-adult-client-open-a-released-psychological-evaluation-report.md)

### Checked guardian appointment and verification handoffs

For a guardian case, use the reviewing clinic’s assisted process when appointment forms remain unavailable. A separately issued verification link shows the current issuance status for its intended recipient.

- Parent or guardian · [Ask the clinic to record a child’s intake decline](../decks/persona-features/1958-guardian-ask-the-clinic-to-record-a-child-s-intake-decline.md)
- Parent or guardian · [Ask the clinic how to submit a child’s appointment intake](../decks/persona-features/1959-guardian-ask-the-clinic-how-to-submit-a-child-s-appointment-intake.md)
- Parent or guardian · [Ask the clinic how to record a child’s appointment preparation](../decks/persona-features/1960-guardian-ask-the-clinic-how-to-record-a-child-s-appointment-preparation.md)
- Parent or guardian · [Use the public service chooser before continuing with a guardian case](../decks/persona-features/1961-guardian-use-the-public-service-chooser-before-continuing-with-a-guardian-case.md)
- Parent or guardian · [Check an issued certificate link as its intended recipient](../decks/persona-features/1966-guardian-check-an-issued-certificate-link-as-its-intended-recipient.md)

## 4. Practice & Verification
- Complete **Lab 09** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review portal and helpline details in [Manual 07: Helpline, Learning Hub & AI Coordinator](../manuals/07-helpline-learning-hub-and-ai-coordinator.md).

---

← Previous: [Persona Guide 08: HMO Billing & Finance Officer](08-hmo-billing-and-finance-officer.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 10: Corporate Sponsor & HR Viewer](10-sponsor-and-hr-viewer.md) →
