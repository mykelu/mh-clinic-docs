# Glossary

> **Navigation:** [Knowledge Base Home](README.md) · [Master Index](INDEX.md) · [Visual Guide](VISUAL_GUIDE.md)
>
> **Doc ID:** `MHD-REF-01` · **Type:** Reference · **Audience:** All platform personas · **Revised:** 1 December 2026 · All examples use synthetic data.

Terms used across the manuals, persona guides, training labs, and decks. Route paths match the application on `mh-clinic` `main` (`cf52f970`).

## A–C

| Term | Meaning |
| :--- | :--- |
| **5Ps** | Formulation lens (presenting, precipitating, predisposing, perpetuating, protective) paired with `SOAP` in institutional notes. |
| **8-Gate Simulator** | Pre-booking validator for hours, shift, room, credential match, buffer, double-booking, HMO eligibility, and age/consent. Administrators run it from `/admin/configuration#booking-simulator`; live booking is at `/staff/appointments`. |
| **Accountant signatory** | A task persona using Finance approver access plus a current owner-recorded statutory reviewer designation in the selected book. The signoff example uses another person’s draft and current configuration review; the designation does not verify a real licence by itself. |
| **ADIME** | Nutrition Care Process note: assessment, diagnosis, intervention, monitoring, and evaluation. Documented in `/professional/appointments/[appointmentId]/nutrition-chart`. |
| **AG-UI** | Human-in-the-loop AI coordinator workspace at `/staff/ai-coordinator`. |
| **ANON-xxxx** | Ephemeral helpline session identifier issued after a valid entitlement token. It is not a legal name or login account. |
| **Aventus** | HMO / payer workflow covering LOA, visit verification, SOA/SI, and BIR 2307 remittance. |
| **Brand portal** | White-label public site at `/sites/[company]/[target]`. Clients sign in at `/client-access/[brand]` and work in `/client/[brand]`. |
| **C-SSRS** | Columbia-Suicide Severity Rating Scale. Positive screens feed `/staff/risk-triage` and `/professional/safety-followup`. |
| **CAS / `expectedRevision`** | Compare-and-swap revision token used to prevent conflicting clinical writes. |
| **CRM** | Customer relationship management. The separate CRM workspace can provide reviewed party references; a party link is distinct from registering posted document evidence in Accounting. |
| **CMA** | Certified Medical Acupuncturist — the acupuncture specialty track (`WP-28`) in the specialty manuals. |

## D–I

| Term | Meaning |
| :--- | :--- |
| **DPO** | Data Protection Officer. The privacy contact for this knowledge base is `dpo@cml-intl.com`; legal conclusions require confirmation with a lawyer or the DPO. |
| **DSM-5-TR catalog** | The 68-measure APA Section III catalog at `/staff/assessments/dsm5tr`. Assignment and review use `/staff/assessments` and `/professional/assessments`. |
| **Entitlement gate** | Helpline access control at `/helpline`. A corporate passcode or blinded member token opens an `ANON-xxxx` session. Unentitled visitors see the national crisis deflection card only. |
| **eRx** | Electronic prescription under RA 6675 (Generics Act), prepared from the professional appointment note or `/staff/prescription-drafts`. |
| **FDA** | Food and Drug Administration. The formulary preparation uses a product-reference field; a fictional training reference does not verify a real regulatory record or product classification. |
| **GAD-7** | Generalized Anxiety Disorder 7-item questionnaire. The patient-portability training guides use an original-item synthetic compatibility fixture; its visible panel label and numeric fixture score do not establish real clinical validity. |
| **GL** | General ledger. Accounting subledger comparisons show posted control balances alongside recorded receivable/payable evidence at the selected cutoff. Agreement does not establish completeness of real-world records. |
| **IHC** | In-house counseling (institutional, typically non-billable). Counselors use `/professional/ihc`; coordinators use `/staff/ihc`. |

## J–L

| Term | Meaning |
| :--- | :--- |
| **HMO** | Health maintenance organization. The synthetic settlement example separates a posted receivable, draft preparation, independent evidence review and posting; fictional references do not establish real deposit or tax-credit evidence. |
| **JSON** | JavaScript Object Notation, a structured text format. The statutory schedule input accepts a reviewed JSON object; amounts labeled minor units must use the selected currency’s minor units. |
| **k-anonymity** | Disclosure floor for sponsor and institutional reports (`k ≥ 5` unless a higher clinic floor applies). Small cells are suppressed. |
| **L1–L4** | Helpline acuity bands. `L1` is imminent life safety; `L4` is informational or self-guided. After an `L1` session the responder desk enforces a 15-minute cooldown. |
| **LOA** | Letter of authorization from an HMO payer, tracked through `/staff/hmo-requests`. |

## M–R

| Term | Meaning |
| :--- | :--- |
| **MBC** | Measurement-based care: repeated scored instruments such as PHQ-9 and GAD-7. |
| **MDT** | Multidisciplinary team coordination, managed as case episodes at `/case-manager/episodes`. |
| **MedCert** | QR-verified medical or fit-to-work certificate. Public authenticity checks use `/verify/document/[token]`. |
| **MFA** | Multi-factor authentication. Required account roles use the offered authenticator setup and verification flows. Staff passkeys are managed separately at `/mfa/passkeys`; a passkey alone does not establish that every account has enrolled an authenticator. See [Getting Started](manuals/01-getting-started-and-mfa.md) for checked role-specific flows. |
| **MSE** | Mental status examination. The 14-domain structured exam lives in `/professional/appointments/[appointmentId]/notes`. |
| **PDF** | Portable Document Format, used for printable guides and uploaded evidence documents. A file’s format alone does not establish its authenticity. |
| **PES** | Problem, etiology, and signs and symptoms. The nutrition chart requires this statement plus intervention and monitoring content before enabling its signing control. |
| **PHI** | Personal health information. Training materials in this repository use synthetic data only. |
| **OTC** | Over-the-counter. One selectable formulary classification; the synthetic preparation example does not establish a real product’s classification. |
| **PHP** | Currency code for the Philippine peso. Fictional training amounts do not establish real rates, tax treatment or payment. |
| **Philippine National Crisis Hotlines** | Public 24/7 crisis deflection directory (`911`, `NCMH 1553`, `In Touch`, `Hopeline PH`) shown to unentitled `/helpline` visitors. Numbers last verified against official sources on 25 November 2026 PHT (clinical reviewer confirmation required before live clinical deployment); see [Manual 07](manuals/07-helpline-learning-hub-and-ai-coordinator.md#verified-philippine-national-crisis-hotlines-checked-25-november-2026-pht). |
| **PRC / PTR / S2** | Professional license, tax receipt, and dangerous-drug authority records, maintained at `/admin/professional-credential-validity`. |
| **RA 10173** | Philippine Data Privacy Act of 2012. |
| **RA 10029** | Philippine Psychology Act: dual `RPm` + `RPsy` evaluation release rules. |
| **RA 6675** | Philippine Generics Act: generic-first prescribing. |
| **RLS** | PostgreSQL row-level security isolating company and brand data. |
| **R01–R30** | Turnkey operational and institutional reports, opened from `/staff/reports` or `/admin/reports-studio`. |
| **RPm / RPsy** | Registered Psychometrician and Registered Psychologist. |
| **RND** | Registered Nutritionist-Dietitian. |

## S–Z

| Term | Meaning |
| :--- | :--- |
| **SOAP** | Subjective, objective, assessment and plan: structured sections for a session note. Saving a draft, finalizing and appending a reasoned correction are distinct actions with retained versions. |
| **SOA / SI / BIR 2307** | Statement of account, sales invoice, and withholding tax certificate in the HMO settlement path. |
| **Sponsor portal** | Employer or HR aggregate view at `/sponsor-access/[company]/[brand]`. It does not expose individual clinical charts. |
| **SSS** | Social Security System. The statutory-preparation examples use a fictional contribution schedule; they do not provide current official rates or demonstrate a completed filing. |
| **Statutory configuration reviewer** | A task persona using Finance approver access in the selected book to review another author’s statutory configuration. Accountant signoff additionally requires a current statutory reviewer designation. |
| **Statutory reviewer designation** | A book-scoped record made or ended by the book owner for a separate eligible reviewer, with qualification evidence. It is distinct from the reviewer’s Finance approver grant. |
| **Staff SOP** | Day-to-day staff procedures live in the internal operator documentation. This public knowledge base is the showcase manual set. |
| **Synthetic data** | Invented training records such as `patient.demo@example.test` or `ANON-9042`. Never use real patient or live credential data here. |
| **Telehealth room** | Appointment-scoped session at `/telehealth/[appointmentId]`. Clients also prepare from `/client/[brand]/appointments/[appointmentId]/prepare`. |
| **CSV** | Comma-separated values: a text-table file format. Opening imports use the named template headers; a successful row check does not save a journal. |
| **USD** | Currency code for the United States dollar. A fictional policy-currency setting does not verify exchange rates, service-price conversion, payment support or financial transfers. |
| **XLSX** | Excel workbook file format (`.xlsx`). The opening-import example uses an `Opening balances` worksheet and reviewed cell values instead of formulas. |
| **TSV** | Tab-separated values. The formulary worksheet uses a tab-separated header and product rows. Local preview does not save them, and preparation is separate from clinical publication. |
| **URL** | Uniform resource locator: a web address. A syntactically accepted example address does not verify the referenced evidence. |
| **UTC** | Coordinated Universal Time. Used as a location time-zone value and to label the specialty credential review’s valid-through date. |
| **WP-01–WP-32** | Work packages delivered across six waves. See the [Master Index](INDEX.md). |

---

← Previous: [FAQ](FAQ.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · Next: [Master Index](INDEX.md) →
