# Manual 07: Anonymous Helpline, Learning Hub & AI Virtual Coordinator (`WP-31` & `WP-32`)

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Glossary](../GLOSSARY.md) · [Client Guide](../personas/09-client-patient-and-guardian.md)
>
> **Doc ID:** `MHD-MAN-07` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 7 December 2026 · All examples use synthetic data.

![WP-31 Zero-PII Anonymous Helpline and WP-32 AG-UI AI Coordinator Safety Guardrails](../assets/visuals/helpline-ai-guardrails.svg)

## 1. Entitlement-Gated Anonymous Helpline (`/helpline` & `/staff/helpline-desk`)
- **Zero-PII Gatekeeper:** Validates corporate passcodes or blinded member tokens against `clinic.helpline_access_policies` without collecting legal names, emails, or phone numbers.
- **Anonymous Alias & PIN:** Issues a deterministic `ANON-xxxx` alias and 4-digit recovery PIN for repeat continuity.
- **Public Deflection Card:** Unentitled visitors are immediately shown Philippine National Crisis Hotlines (**NCMH 1553**, **Hopeline PH**, **In Touch**, and **911** — see the verified directory below).
- **Responder Welfare Guardrail:** Closing an `L1` (Imminent Life Safety) encounter automatically places the responder into a **15-minute mandatory post-`L1` cooldown** (`helpline_responder_cooldowns`).
- **Zero-PII Scrubber:** `scrubHelplinePii` redacts accidental emails and PH mobile numbers before storage.

### Verified Philippine National Crisis Hotlines (checked 25 November 2026 PHT; confirmed 7 December 2026 PHT)

> [!NOTE]
> **Clinical review confirmed (7 December 2026 PHT):** Numbers below were verified against official provider and government pages on **25 November 2026 (PHT)** and confirmed by the Product Owner / Clinical Reviewer (**7 December 2026 PHT**; editable if official numbers change).

| Service | Verified numbers (24/7) | Official source checked (25 November 2026 PHT) |
| :--- | :--- | :--- |
| **National Emergency Hotline** | `911` (nationwide police, fire, and medical emergency) | [PH eHotlines (`ehotlines.e.gov.ph`)](https://ehotlines.e.gov.ph/) · [DILG NCR Unified 911](https://ncr.dilg.gov.ph/dilg-leads-nationwide-campaign-for-unified-911-emergency-hotline/) |
| **DOH — National Center for Mental Health (`NCMH`) Crisis Hotline** | `1553` (toll-free landline), `1800-1888-1553` (toll-free), `0919-057-1553` (Smart/TNT), `0917-899-8727` (Globe/TM) | [DOH Mental Health Program (`ro2.doh.gov.ph`)](https://ro2.doh.gov.ph/mental-health-program/) · [PH eHotlines](https://ehotlines.e.gov.ph/) |
| **In Touch Community Services Crisis Line** | `+63 2 8893 7603` (landline), `+63 919 056 0709` (Smart), `+63 917 800 1123` (Globe), `+63 917 108 5412` (Globe) | [In Touch Contact Us (`in-touch.org/contact-us/`)](https://in-touch.org/contact-us/) |
| **Hopeline Philippines (Natasha Goulbourn Foundation)** | `(02) 8804-4673` (PLDT/landline), `0917-558-4673` (Globe), `0918-873-4673` (Smart), `2919` (toll-free Globe/TM) | [DSWD WiSupport Directory (`ekwentomo.dswd.gov.ph/faqs/`)](https://ekwentomo.dswd.gov.ph/faqs/) |

### Public entitlement gate & Philippine National Crisis Hotline deflection

If `/helpline` displays an unavailable notice, public crisis-support information is visible and there is no passcode form. The screenshot below applies only where anonymous sessions are enabled.

![Entitlement-Gated Anonymous Helpline showing the passcode gate and Immediate Public Crisis Support deflection with NCMH 1553, Hopeline PH, In Touch, and 911](../assets/screenshots/helpline-public-deflection.png)

*Synthetic training capture, November 2026. Feature-enabled view with a passcode field and public crisis-support information. An unavailable screen has no passcode field.*

### `L1–L4` Crisis Helpline Responder Desk (`/staff/helpline-desk`)

![L1–L4 Crisis Helpline Responder Desk showing brand-scoped helpline endpoints and 15-minute post-L1 responder cooldown reminder](../assets/screenshots/staff-helpline-desk.png)

*Synthetic responder-training capture, November 2026. Shows brand-scoped responder endpoints and welfare guardrails without exposing caller transcripts or identifying records.*

## 2. Psychoeducation & Self-Reading Blog Hub (`/learn` & `/admin/learning-hub`)
- Clinicians and administrators publish reviewed guides organized by clinical domain in `/admin/learning-hub`.
- Public self-reading guides (CBT Thought Records, CBT-I Sleep Reset, 5-4-3-2-1 Grounding) are accessible at `/learn`.

### Public self-reading library & administrator publisher

![Public Psychoeducation Library and Self-Reading Hub displaying CBT Thought Record, CBT-I Sleep Reset, and 5-4-3-2-1 Sensory Grounding guides](../assets/screenshots/learning-hub-public.png)

*Synthetic public-access training capture, November 2026. Unauthenticated visitors can read clinically reviewed psychoeducation guides immediately at `/learn`.*

![Psychoeducation and Self-Reading Hub Publisher workspace listing authorized company brands for publishing reviewed guides](../assets/screenshots/admin-learning-hub.png)

*Synthetic administrator-training capture, November 2026. Administrators review authorized brand scopes before publishing new psychoeducation articles.*

## 3. Omnichannel `AG-UI` AI Virtual Care Coordinator (`/staff/ai-coordinator`)
- **Autonomy Modes:** `off`, `copilot_draft_only` (default — human staff click *Approve*), `bounded_autonomous`, and `after_hours_and_short_handed_overflow`.
- **Hard RLS Boundary:** The AI Coordinator is strictly blocked (`403`) from reading `session_notes`, `5Ps`, `eRx`, or `MedCert` bodies.
- The crisis hard-stop is designed to pause booking and signal a handoff to the helpline desk when available. Confirm that the desk is active, the responder is authorized, and the responder has received the handoff. Use the clinic’s established safety procedure if receipt remains unconfirmed.

### Human-in-the-loop `AG-UI` AI Coordinator workspace

![Omnichannel AG-UI AI Virtual Care Coordinator workspace showing HITL co-pilot scope for Aventus/HMO intake, waitlist backfill, and the selected brand workspaces](../assets/screenshots/staff-ai-coordinator.png)

*Synthetic operator-training capture, November 2026. The image shows the coordinator workspace and brand choices. Check the separate responder workflow for desk access and receipt.*

## 4. Native Telehealth Room & Ambient Clinical Scribe (`/telehealth/[appointmentId]`)
- Logs participant join/leave timestamps for HMO/IHC duration audits.
- **Dual-Consent Lock:** Ambient scribing is blocked by PostgreSQL (`CHECK (ambient_draft_status = 'none' OR dual_scribe_consent = true)`) unless both clinician and client explicitly consent, and outputs are watermarked `unverified_ai_draft` until signed by the clinician.

---

← Previous: [Manual 06: BI Dashboards, `R01`–`R30` Turnkey Reports & Report Studio (`WP-30`)](06-reporting-and-analytics-guide.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 08: Accounting, Invoicing & Journal Mapping](08-accounting-invoicing-and-payouts.md) →
