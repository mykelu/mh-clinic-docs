# Manual 09: CRM, Inquiries, Outreach & Corporate Events

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Scheduling & HMO Operations](02-scheduling-and-hmo-operations.md) · [Front-Desk Guide](../personas/02-front-desk-coordinator.md) · [Case Manager Guide](../personas/07-case-manager-and-safety-responder.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-MAN-09` · **Type:** Reference · **Audience:** All roles; see the persona guides for task paths · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Scope of MH-Clinic CRM & Outreach

MH-Clinic includes built-in **front-of-funnel inquiry management, clinician matching, waitlist/outreach queues, and corporate event intake** so prospective clients and institutional partners convert smoothly into booked care without external spreadsheets.

| Module | Primary Route | Primary Owners |
| :--- | :--- | :--- |
| **Inquiry & Lead Queue** | `/staff/inquiries` | `FRONT_DESK` / `COORDINATOR` |
| **Professional Matching** | `/staff/professional-matching` | `FRONT_DESK` / `CASE_MANAGER` |
| **Outreach & Follow-Up Queue** | `/staff/outreach` | `FRONT_DESK` / `CASE_MANAGER` |
| **Waitlist Backfill (`WP-27`)** | `/staff/waitlist` | `FRONT_DESK` |
| **Corporate Events & Group Intake** | `/staff/corporate-events` | `COORDINATOR` / `IHC_SPECIALIST` |
| **AI Virtual Care Coordinator (`WP-32`)** | `/staff/ai-coordinator` | `COORDINATOR` / `STAFF` |

---

## 2. Inquiry-to-Appointment Pipeline (`/staff/inquiries`)

```mermaid
flowchart LR
    A["1. New Inquiry<br/>(Web / Phone / AI Coordinator)"] --> B["2. Inquiry Manager<br/>(/staff/inquiries)"]
    B --> C["3. Professional Matching<br/>(/staff/professional-matching)"]
    C --> D["4. 8-Gate Booking or Waitlist<br/>(/staff/appointments or /staff/waitlist)"]
    D --> E["5. Outreach Follow-Up<br/>(/staff/outreach)"]
```

1. **Capture & Triage (`/staff/inquiries`):**
   - Incoming leads from brand landing pages, phone intake, or the `WP-32` AI Coordinator land in the **Inquiry Manager**.
   - Staff record preferred branch, modality (`IN_PERSON` / `TELEHEALTH`), payor type (`SELF_PAY` / `HMO` / `SPONSOR`), and urgency.
2. **Clinician Matching (`/staff/professional-matching`):**
   - Filters available clinicians by **Specialty Track** (`MD`, `RPsy`, `RPm`, `RND`, `CMA`, `IHC`), language, credential gate, and next open slot.
3. **Conversion or Waitlist:**
   - Book directly through the **8-Gate Simulator** or place the prospect onto the ranked **Waitlist (`/staff/waitlist`)** for automated cancellation backfill.

### Working the connected CRM lead pipeline and contact import

![Connected CRM lead pipeline workspace showing follow-up queue, overdue indicator, stage configuration, and inactive lead-owner warning](../assets/screenshots/crm-lead-queue.png)

*Synthetic operator-training capture, November 2026. Review overdue leads and reassign any inactive lead owner before saving stage or follow-up updates.*

![Connected CRM contact CSV import preview showing column mapping with 1 ready row and 1 skipped existing-email row](../assets/screenshots/crm-contact-import-preview.png)

*Synthetic operator-training capture, November 2026. Preview CSV contact imports first so duplicate workspace emails are skipped cleanly before importing ready rows.*

---

## 3. Proactive Outreach Queue (`/staff/outreach`)

The **Outreach** workspace consolidates outbound follow-up tasks across operational and clinical teams:
- **Intake & No-Show Recovery:** Re-engages prospective clients who dropped off before completing consent or missed an initial consultation.
- **High-Risk Safety Outreach (`WP-22`):** Prioritizes outreach requests for clients with `Moderate`/`High` `C-SSRS` flags, logging every attempt (`PHONE`, `SMS`, `PORTAL`) with SLA timestamps.
- **Open Requests (`/staff/outreach`):** Surfaces unassigned or overdue follow-up items for shift handover.

---

### Confirm a connected CRM follow-up is closed

![Connected CRM outreach task showing Client reached and Closed, with a link back to the Clinic appointment](../assets/screenshots/crm-outreach-closed.png)

*Synthetic operator-training capture, November 2026. In the connected CRM workspace, check both **Client reached** and **Closed** after recording the outcome. Closing the follow-up is not the same as confirming the appointment in Clinic.*

## 4. Corporate Events & Institutional Campaigns (`/staff/corporate-events`)

Used for wellness talks, screening drives, and sponsored organizational events:
1. **Event Configuration (`corporate-event-editor`):** Define event title, sponsor/brand, date, branch or virtual format, and capacity.
2. **Check-In Links (`check-in-link-editor`):** Generate dedicated event check-in links for fast attendee registration without manual front-desk data entry.
3. **Sponsor Charge Mapping (`corporate-event-charge-editor`):** Attach commercial event fees for sponsor invoicing when running billable corporate programs (while keeping non-billable `ABC Bank IHC` events at zero charge).

---

## 5. Privacy & Compliance Guardrails (`RA 10173`)
- **Minimal Intake Data:** Inquiry records store contact and scheduling preferences only — **never** full clinical histories before informed consent is signed.
- **Zero-PII Helpline Separation:** Anonymous `/helpline` callers (`ANON-xxxx`) are **never** pushed into `/staff/inquiries` unless the caller explicitly opts in to a warm clinic referral.

## Reading a referral’s current connected status

The [current referral-status guides](../decks/04-persona-feature-library.md) distinguish **Delivery unconfirmed**, **Received** and **Follow-up recorded** for the selected brand and exact fictional Clinic inquiry ID. A returned customer relationship management (CRM) reference belongs to that source; receiving it does not establish client contact, treatment or consultation completion. The lookup reads separately configured evidence and does not send the referral or record CRM follow-up. A separate retry guide retains the same source during a simulated temporary destination read failure.

## Native appointment-outreach request records

The seven [appointment-outreach guides](../decks/04-persona-feature-library.md) use `/staff/outreach` for an intended existing appointment. A page without appointment context has an **Appointments** return link; the selected appointment’s workspace displays **Appointment brand** and **Recent requests**. Empty history and preparing a fictional **Follow-up session** request have separate guides. Preparing fields sends no record request; **Record outreach request** is a later explicit action.

Follow-up and other-contact examples retain their **Recorded in Clinic** entries after reload without returning the operational reason in history. The separate rescheduling example simulates losing the response after its save succeeds: **Retry same request** reuses the same command and leaves one entry. No appointment status, time, client or professional changes in these training sequences. Recording in Clinic is distinct from CRM delivery and contact outcomes, and opaque training references in exported images are minimized. These seven examples do not illustrate CRM-status lookup or closed-appointment recording boundaries.

A separately scoped appointment becomes unavailable after a background access change. Reload hides its brand and opening link; **Check current access** remains denied in this example. The general wording can have other causes, and the guide does not illustrate grant administration, restored access or deletion of the appointment or requests.

## Current outreach-status reads and separately closed appointments

Nine [outreach-status guides](../decks/04-persona-feature-library.md) illustrate the workflows kept separate from the seven request-record guides above. Their captured account combines administrator, coordinator and professional grants. Existing requests, CRM outcomes and dates are fictional prerequisites; the status-read steps do not perform contact, record an outcome or verify treatment. Unconfirmed delivery, destination receipt, **Contact attempted** with an exact next follow-up date, and **Client reached** with CRM task closure have separate guides. CRM task closure is distinct from appointment closure.

The pending-read example deliberately holds a response: **Checking CRM status** replaces the previous outcome and date until a current response arrives. A different example simulates a browser-side read failure, then recovers through the same request’s **Check CRM status** control. This is not evidence of an actual destination outage and is separate from **Retry same request** after an uncertain record save.

A separately scoped brand returns the instruction to ask the Clinic administrator to set up CRM status; configuration is not illustrated. A different appointment is preconfigured as cancelled with an existing request. Its native view says it is closed to new outreach requests, has no new-record control, rejects another record attempt and retains the prior history. The existing request remains readable and returns unconfirmed delivery. This does not demonstrate cancellation, reopening, deletion or delivery.

## Reviewed CRM control coverage

The source-discovered Administrator controls now point to three existing checked tasks: [grant Manager access](../decks/persona-features/0072-crm-administrator-grant-manager-access-to-a-crm-workspace.md), [merge the reviewed contact pair](../decks/persona-features/0076-crm-administrator-merge-the-reviewed-crm-contact-pair.md) and [record a declined retention outcome](../decks/persona-features/0078-crm-administrator-record-a-declined-crm-retention-outcome.md). Their existing synthetic screenshots show the prepared inputs and corresponding roster, merge receipt or outcome history.

These mappings reuse the specific illustrated task. They do not establish other access changes, Manager-role merges, unreviewed contact matching, completed disposition or deletion. The declined retention example leaves the contact active; legal and retention decisions still require your organization’s review with a lawyer or the Data Protection Officer.

## Continue an Accounting party reference

A CRM Administrator can [create a party reference](../decks/persona-features/0453-crm-administrator-create-a-fictional-accounting-party-reference-as-crm-administrator.md). Use a current reference for the intended workspace. An Accounting Bookkeeper with the selected book grant can [link the supplied reference to the receivable](../decks/persona-features/0618-bookkeeper-link-a-crm-party-to-the-selected-receivable.md) or [recover after a rejected reference](../decks/persona-features/0620-bookkeeper-recover-from-a-rejected-crm-party-reference.md).

The two applications use separate synthetic examples. Confirm the company, workspace, recipient and book before the handoff.

## Standalone directory records, search and ownership

Seventeen [directory task guides](../decks/04-persona-feature-library.md) check Administrator, Manager, Member and Read-only membership states in one fictional workspace. One account remains Administrator; a second account changes sequentially through Manager, Member and Read-only. Those membership changes and workspace creation are prerequisites, not new illustrated access-change or workspace-creation tasks.

Each of the three writer states adds a fictional organization and then a contact linked to it. Separate prepared forms, explicit add receipts and reopened rows verify names, fictional emails and the organization link. Directory organizations are business records inside the workspace, separate from CRM workspaces and Clinic brands; adding contacts does not create sign-in accounts, leads, appointments or external messages.

All four states have their own matching-search and empty-result recovery guides. An unmatched query yields **None yet** for the filtered Contacts view; clearing **Find records** and selecting **Search** restores existing records without changing them. The Read-only guide separately shows absent creation and ownership-assignment controls while existing records remain readable.

Administrator and Manager examples separately assign a selected contact to another active member and retain the exact target after reopening. The Administrator example assigns its new contact to the separate Member; the Manager example assigns its own new contact to the Administrator. Directory ownership does not grant Team access or assign lead ownership. Public IDs are minimized, so check the actual workspace, contact and member identifiers through your organization’s private process before assigning them.

## Separate standalone workspace creation

Three [workspace-creation guides](../decks/04-persona-feature-library.md) begin with exact Administrator, Manager and Member roles in an existing fictional workspace. **Create a workspace** is a global standalone form: its **Organization name** field names a new workspace, distinct from adding a business organization inside the directory. These examples do not demonstrate Clinic-connected workspace creation.

Each sequence separates unsaved input, one explicit **Workspace created.** receipt and the reopened new workspace. The creator has Administrator access there; returning to the original workspace retains its previous membership. The original workspace and sequential peer Manager/Member grants are prerequisites. The new pipeline is empty and still needs configuration; creation does not add other members, stages or leads.

## Pipeline stages, explicit lead dates and scoped queues

Fourteen [pipeline and scope guides](../decks/04-persona-feature-library.md) separate saving an open stage, recording three fictional leads, filtering two UTC queues in four roles, inspecting Read-only controls and creating a separate standalone workspace from a Read-only starting state. One account remains Administrator; a second account changes sequentially through Manager, Member and Read-only in the original workspace.

The stage example retains **Synthetic initial**, position 10, default follow-up days 2 and an unchecked **Closed stage** setting. Each writer records its own fictional lead with **Review fictional inquiry** as the next step and an explicit **Follow-up date**. Save receipts, reopened rows and one retained creation event distinguish preparation from recording. These examples do not demonstrate a blank date being calculated from the stage default, contacting anyone or completing a follow-up.

Administrator and Manager queues read team leads; Member and Read-only queues read only the current member’s owned leads. All four roles separately check **Due today**, **Overdue** and returning to **All leads** against exact expected records without saving changes. Dates use UTC. The peer keeps ownership of earlier leads when its membership becomes Read-only; that does not restore stage or lead writer controls.

Global standalone **Create workspace** remains separate from pipeline capabilities. The Read-only starting-state example creates another workspace where the creator is Administrator, then verifies that the original workspace remains Read-only. It does not add other members, configure stages or create leads in the new workspace, and it does not illustrate Clinic-connected creation.

## Contact CSV preview, explicit import and reviewed merge

Eight [contact-data guides](../decks/04-persona-feature-library.md) check an exact Manager view and later Member and Read-only states of the same synthetic peer. An Administrator creates the training workspace and membership grants as prerequisites. These standalone examples keep current role controls separate from contact ownership and do not demonstrate Clinic-connected access.

The Manager selects a fictional CSV, maps name and email columns and leaves the organization column unselected. Its preview shows one Ready row, one repeated email and one invalid email. The initially empty Contacts list remains **None yet** after preview. A separate **Import ready rows** action returns **1 contacts imported.**; reopening retains exactly the ready contact with its fictional email, current-member owner and no organization link.

A separate duplicate contact already exists for the Manager’s pair-review guides. **Preview merge** names the exact Keep and Archive pair with their shared fictional email and leaves both active. After reviewing the pair and entering a reason, explicit **Merge contacts** returns **Contacts merged.**; reopening retains the selected contact and excludes the reviewed duplicate from the active list. Public IDs are minimized, so inspect actual records in the selected workspace rather than copying a placeholder. Merge does not carry out retention disposition or clean up external copies.

The current Manager view has import controls without retention recording. The Member view has no CSV-import or retention-recording controls; manual directory entry remains a separate Member task. Read-only inspection retains the contact-data panel and earlier owned contact without import or retention writer forms. These boundary guides show the visible **Download contacts CSV** control without performing that download or establishing its file contents. Existing ownership does not restore absent controls, and each inspection leaves the contact and membership unchanged.

## Role-scoped pipeline reports and downloads

Eighteen [reporting guides](../decks/04-persona-feature-library.md) check Administrator, Manager, Member and Read-only views in a standalone fictional workspace. An Administrator sets up an open stage, an empty Closed stage and three fictional leads as prerequisites. One lead belongs to that Administrator; two belong to a peer used successively as Manager, Member and Read-only. Report walkthroughs change no lead, stage or membership.

Administrator and Manager reports show **Workspace pipeline** with three current leads in the open stage; Member and Read-only reports show **Your assigned leads** with the peer’s two. Each has one currently overdue lead in this example. Team-reading roles also have separate **Report owner** guides: selecting the peer shows **Selected owner**, two current leads and only that owner’s activity. Minimized public identifiers are placeholders, not values to copy.

**Activity from (UTC)** and **Activity through (UTC)** select a UTC history period. Current lead and overdue totals remain present snapshots. Running the preceding day returns no activity and zero period entries while retaining the current totals; returning to current dates restores the exact original scoped history. **Report stage** can select the existing empty Closed stage alone, producing one zero-count row and no matching activity. Filtering to a Closed stage does not close a lead or perform follow-up.

Four separate **Download pipeline CSV** guides verify actual native downloads for their exact roles. The checked file has two stage-summary rows with the selected activity dates, present snapshot date, workspace and lead scope. Current counts, overdue counts, entries and moves match each scoped report. This file does not contain the detailed on-screen activity list. Initial lead creation and stage configuration are prerequisites; these examples do not illustrate stage transitions, a historical snapshot, completed contact or clinical care.

## Clinic status connections, record links and party references

Eleven [connection and handoff guides](../decks/04-persona-feature-library.md) use one standalone synthetic workspace with an Administrator owner and a peer in successive Manager, Member and Read-only states. A fictional directory organization, peer-owned contact and received inquiry are prerequisites. The received inquiry does not demonstrate a real Clinic export or real scope approval. Public identifiers and generated values are minimized; use the actual intended records in an authorized workspace rather than copying placeholders.

The Administrator’s **Create connection** guide separates prepared fields, **Connection created.** and the reopened **Active** connection. The one-time credential and its transfer are excluded from public captures. Separate guides select the received inquiry and existing CRM records, save both associations, then remove both by selecting that inquiry and leaving the two record-ID fields blank before **Save link**. Reopened received statuses retain each distinct result. An Active connection is a CRM configuration state, not proof that a source is configured or delivering statuses.

Another Administrator guide saves a default outreach assignee and checks the same selected member after reopening. The peer has Manager access when that default is captured, and the fixture has no outreach tasks. This example does not demonstrate new-request routing, reassignment of existing tasks or contact. A separate native disconnect confirmation leaves the connection **Disconnected** after reload while retaining the earlier received status. The confirmation text is checked natively; pictures show its before and after states.

Manager and Member examples retain the fictional contact without Clinic status-connection, received-record-link or default-assignee controls. Each of those memberships has a separate native **Accounting party handoff** guide, as does the Administrator. **Create handoff reference** produces a current value without changing the contact. The native guidance requires use within 15 minutes and separate Accounting book access; the public image is a minimized value, not a reusable reference. Issuance does not demonstrate Accounting redemption, party registration, financial posting or client contact.

The later Read-only view keeps the directory record visible without connector, outreach or handoff writer panels. Existing ownership and earlier writer access do not restore those controls. Other workspaces, expired-reference recovery, sender configuration and operational delivery remain separate paths.

---

← Previous: [Manual 08: Accounting, Invoicing & Journal Mapping](08-accounting-invoicing-and-payouts.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Manual 10: SaaS Clients, Multi-Tenancy & Brand Onboarding](10-saas-clients-and-tenant-onboarding.md) →
