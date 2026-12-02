# Persona Guide 07: Case Manager & Safety Responder

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [ABC Bank IHC & Case Management](../manuals/05-ihc-and-case-management.md) · [Helpline & AI Coordinator](../manuals/07-helpline-learning-hub-and-ai-coordinator.md) · [Role Exercises & Labs](../training/01-role-exercises-and-labs.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-07` · **Type:** How-to guide · **Audience:** The named role · **Revised:** 2 December 2026 · All examples use synthetic data.

---

## 1. Role Summary & Scope

The **Case Manager & Safety Responder** (`CASE_MANAGER` / `SAFETY_RESPONDER`) oversees high-acuity care coordination, post-discharge/no-show outreach, `C-SSRS` safety plan follow-ups, `MDT` referrals, and **Anonymous Helpline (`WP-31`) crisis escalation (`L3`–`L4`)**.

| Dimension | Details |
| :--- | :--- |
| **Primary Workspaces** | `/staff/risk-triage`, `/professional/safety-followup`, `/professional/risk-alerts`, `/staff/helpline-desk`, `/case-manager/episodes`, `/staff/waitlist` |
| **Core Work Packages** | `WP-22` C-SSRS & Safety Plans, `WP-29` Case Management, Outreach & MDT Hub, `WP-31` Anonymous Helpline |
| **SLA Targets** | `L1` (Imminent Life Safety) escalation: immediate acknowledgment; `High` C-SSRS No-Show: outreach within 2 hours |
| **Data Visibility** | Safety flags, care plans, outreach logs, and `ANON-xxxx` helpline sessions (pseudonymous until explicit consent-to-identify) |

---

## 2. Core Workflows

### 2.1 High-Risk Safety Queue (`/staff/risk-triage`)
1. Monitor active alerts triggered by:
   - **`C-SSRS` Moderate/High** scores (`WP-22`)
   - **Missed appointments** for flagged high-risk clients
   - **Helpline `L3` / `L4` escalations** (`WP-31`)
2. Open the client's **6-Step Safety Plan** and confirm emergency contact / guardian notification rules.
3. Log every outreach attempt (`PHONE`, `SMS`, `PORTAL`, `EMERGENCY_DISPATCH`) with timestamp and outcome.

### 2.2 Anonymous Helpline Responder Console (`WP-31`)

```mermaid
flowchart LR
    A["Caller Connects<br/>(ANON-xxxx)"] --> B["Triage Level<br/>L1 / L2 / L3 / L4"]
    B -->|L1 Imminent Risk| E["Emergency Escalation<br/>& Crisis Protocol"]
    B -->|L2| D["Warm Referral to<br/>Intake / Clinic Slot"]
    B -->|L3-L4| C["Supportive Listening &<br/>/learn Self-Help Links"]
    E --> F["15-Min Post-L1 Cooldown<br/>& Structured Wrap-Up"]
```

1. Accept incoming anonymous sessions tagged with ephemeral `ANON-xxxx` IDs (zero PII stored by default).
2. Classify acuity from **`L1` (Imminent Life Safety)** through **`L4` (informational or self-guided)**.
3. For **`L1`**, follow the emergency escalation and crisis protocol immediately.
4. Only convert `ANON-xxxx` to a clinic intake record if the caller **explicitly opts in** to warm referral.
5. Respect the mandatory **15-minute post-`L1` cooldown** between high-acuity responder sessions to prevent responder burnout.

### 2.3 Multidisciplinary Team (`MDT`) Coordination (`/case-manager/episodes`)
- Coordinate warm handoffs across `MD` (Psychiatry/Neurology), `RPsy` (Psychotherapy), `IHC` (Counseling), and `RND` (Nutrition).
- Track referral acceptance, shared goals, and barrier resolution (transport, HMO LOA delays, medication adherence).

---

## 3. Visual Workspace Reference

![WP-31 Zero-PII Anonymous Helpline and WP-32 AG-UI AI Coordinator Safety Guardrails](../assets/visuals/helpline-ai-guardrails.svg)

![Case episodes workspace scoped to MindWell.PH showing follow-up queue in Philippine time and New case episode action](../assets/screenshots/case-manager-episodes.png)

*Synthetic case-manager training capture, November 2026. Case episodes track longitudinal follow-up windows strictly within the authorized brand.*

![L1–L4 Crisis Helpline Responder Desk listing brand-scoped endpoints and 15-minute post-L1 cooldown reminder](../assets/screenshots/staff-helpline-desk.png)

*Synthetic responder-training capture, November 2026. Responder consoles keep caller aliases pseudonymous (`ANON-xxxx`) and enforce post-`L1` welfare cooldowns.*

![Entitlement-Gated Anonymous Helpline showing Immediate Public Crisis Support deflection numbers](../assets/screenshots/helpline-public-deflection.png)

*Synthetic public-access training capture, November 2026. Unentitled visitors immediately receive Philippine National Crisis Hotline deflection numbers.*

---

### Checked helpline desk access

Confirm the approved operational desk and account with the company administrator before using its link. The checked general staff scopes had different results.

- Helpline responder · [Check who can open the crisis helpline responder desk](../decks/persona-features/1965-helpline-responder-check-who-can-open-the-crisis-helpline-responder-desk.md)

### Checked risk triage designation

Use a verified MFA session and current signed designation. Read the worklist in that designation’s brand scope.

- Trained risk coordinator · [Check the risk triage worklist within your active designation](../decks/persona-features/1962-risk-coordinator-check-the-risk-triage-worklist-within-your-active-designation.md)

## 4. Practice & Verification
- Complete **Lab 07** in [Role Exercises & Labs](../training/01-role-exercises-and-labs.md).
- Review full helpline & safety details in [Manual 07: Helpline, Learning Hub & AI Coordinator](../manuals/07-helpline-learning-hub-and-ai-coordinator.md).

## Operational readiness and explicitly assigned case episodes

The [six case-coordination guides](../decks/04-persona-feature-library.md) separate coordinator readiness review from an explicitly assigned case-episode account. They illustrate fictional episode creation, retained tier/reason updates, empty-filter recovery, privacy-withheld care-gap review and the unavailable state after a separate assignment revocation. Use the clinic’s reviewed tier and follow-up process in real work; the examples do not teach clinical triage, confer clinical-note access or demonstrate shared care-plan and milestone actions.

## Shared-plan editing and milestone corrections

The [nine shared-plan guides](../decks/04-persona-feature-library.md) distinguish unsaved preparation, explicit save, retained data, recipient read-only access and membership withdrawal. Clearing a member also clears the dependent task assignee in the draft; save and reload establish the retained change. Separate milestone guides record a fictional dated completion and preserve its stage/date as **Voided** after confirmation. These examples do not teach clinical treatment or verify external support events.

---

← Previous: [Persona Guide 06: Specialty Clinicians (Neurologist, RND & CMA)](06-specialty-clinicians-neuro-rnd-cma.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Persona Guide 08: HMO Billing & Finance Officer](08-hmo-billing-and-finance-officer.md) →
