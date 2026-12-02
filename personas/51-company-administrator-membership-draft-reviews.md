# Persona Guide 51: Company Administrator Membership Draft Reviews

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Self-Pay Plans](50-company-administrator-self-pay-plans.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-51` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/configuration/self-pay-plans` with your existing Company administrator account and complete its required sign-in checks. Choose **Demo membership training** in **Demo membership company**. The company display name, new brand and one company-wide administrator account/grant are operator fixtures; no service, plan, policy or funded entitlement is prepared for this brand.

Every price is a fictional 500.25 [Philippine peso (PHP)](../GLOSSARY.md) training amount. These five paths stop before **Confirm save**. They show draft choices and complete review summaries, with no plan, payment, membership period, credit, learning entitlement, token or real helpline dispatch created.

## 1. Choose the combination you need

| Unsent example | Cadence | Discount | Monthly check-ins | Helpline term | Learning term |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Limited calls | Monthly | 12.5% | 2 | 2 calls per month | Included |
| Basic | Monthly | 0% | 0 | None | Excluded |
| Unlimited term | Monthly | 12.5% | 2 | Unlimited 24/7 access | Included |
| Annual | Annual | 12.5% | 2 | None | Excluded |
| Return to editing | Retained Annual | Retained 12.5% | Retained draft | Retained None | Retained unchecked |

An unlimited catalog term does not establish staffed service, actual availability, an enabled issuer or granted access. Annual cadence remains distinct from the interface’s monthly check-in label. Explicit zero values in the basic example mean zero draft terms rather than missing data.

## 2. Review an unsent monthly membership with limited calls and learning access

1. Open /admin/configuration/self-pay-plans and choose Demo membership training in Demo membership company. Prepare **Recurring membership** with code demo-monthly-membership, name Demo monthly membership and fictional price 500.25.

2. Choose **Monthly**, discount 12.5%, two monthly check-ins and **Limited calls per month** with two calls. Check **Include learning hub access** and enter reason Demo membership review.

3. Select **Review plan**. Read the full frozen review, including the intended monthly terms, two calls per month and **Learning hub access included**. Leave **Confirm save** unselected.

The review shows **Learning hub access included**, but the exact brand catalog remains empty. No plan, funded membership, learning entitlement or helpline access is created.

This separate unsent exercise recreates the terms used by the earlier saved monthly example. It supplies control and full-review close-ups; it does not repeat or independently prove that earlier save.

## 3. Review a monthly membership without helpline or learning access

1. Prepare a **Recurring membership** with code demo-monthly-basic, name Demo monthly basic and fictional price 500.25. Choose **Monthly**, discount zero and zero monthly check-ins.

2. Choose **No helpline access** and leave **Include learning hub access** unchecked. The **Monthly helpline calls** input is absent for this choice. Enter reason Demo membership draft.

3. Select **Review plan**. Check **No helpline access** and **Learning hub access excluded** in the complete review, without confirming a save.

The native review excludes both terms, while the exact brand still has no configured plan. No catalog revision, purchase or entitlement is created.

Only this unsent monthly, zero-discount, zero-check-in combination is illustrated. Zero is an explicit draft value, not missing data or a client benefit balance.

## 4. Review an unsent monthly membership with an unlimited helpline term

1. Prepare code demo-monthly-unlimited, name Demo monthly unlimited, fictional price 500.25 and **Monthly** cadence, with discount 12.5% and two monthly check-ins. Choose **Unlimited 24/7 access**.

2. Check **Include learning hub access** and enter reason Demo membership draft. The monthly call-limit input is absent for the unlimited term.

3. Select **Review plan** and read **Unlimited 24/7 access** in the full review. Leave **Confirm save** unselected.

The native review displays the unlimited catalog term. The exact brand remains without a saved plan, and no token or real helpline dispatch occurs.

This draft term does not establish an enabled issuer, a configured signer, staffed service, actual availability or granted access. Issuer-key approval and funded benefit admission are separate workflows.

## 5. Review an unsent annual membership and its monthly benefit labels

1. Prepare code demo-annual-membership, name Demo annual membership and fictional price 500.25. Select **Annual** in **Billing cadence**.

2. Set discount 12.5% and two monthly check-ins, choose **No helpline access** and leave **Include learning hub access** unchecked. Enter reason Demo membership draft.

3. Select **Review plan**. Read annual · 12.5% discount · 2 monthly check-ins in the full review without confirming a save.

The native review distinguishes annual cadence from the monthly check-in label. No catalog plan, billing period, payment or usable benefit is created.

Only the displayed unsent terms are checked. The annual cadence is not evidence of annual collection, renewal, benefit calculation or real service admission.

## 6. Return from an annual membership review to the retained unsent draft

1. On the unsent annual membership review select **Return to editing** instead of **Confirm save**.

2. Check **Billing cadence** remains **Annual** and **Discount percentage** remains 12.5 in the editable draft.

3. Check **No helpline access** and the unchecked **Include learning hub access** choice remain. **Review plan** is offered again before a later save decision.

The checked annual draft values remain editable and **Review plan** is available again. The exact brand catalog is still empty, with no business write.

This is a local return from review, not a stored draft, browser-reload recovery, saved membership, uncertain-result retry or changed-account example.

## 7. Evidence and limits

All four complete reviews and the return to editing are native unsent exercises. The editor locks the plan name and brand during review. Returning from the annual review restores the editable draft with the checked cadence, discount and access choices retained; **Review plan** is offered again. The exact brand catalog remains empty before and after, with no business write. Other checked business, identity, clinical, financial, service and issuer state remains unchanged; read-access audits and normal session activity are separate.

The limited-call example supplies supplementary learning-control and full-review close-ups to the [earlier saved monthly membership guide](50-company-administrator-self-pay-plans.md#13-save-a-monthly-membership-with-a-limited-helpline-term-and-learning-access). Those close-ups recreate identical terms in a separate unsent exercise; its original saved result remains the earlier checked catalog save. The new exercise does not independently prove or repeat that save.

Other combinations, existing purchases, renewals, real benefit admission, issuer-key approval, changed accounts, retries, conflicts and uncertain outcomes remain separate paths. Returning to editing does not demonstrate persisted draft recovery after browser reload.

## 8. Short task guides

- [Review an unsent monthly membership with limited calls and learning access](../decks/persona-features/0938-company-administrator-review-an-unsent-monthly-membership-with-limited-calls-and-learning-ac.md)
- [Review a monthly membership without helpline or learning access](../decks/persona-features/0939-company-administrator-review-a-monthly-membership-without-helpline-or-learning-access.md)
- [Review an unsent monthly membership with an unlimited helpline term](../decks/persona-features/0940-company-administrator-review-an-unsent-monthly-membership-with-an-unlimited-helpline-term.md)
- [Review an unsent annual membership and its monthly benefit labels](../decks/persona-features/0941-company-administrator-review-an-unsent-annual-membership-and-its-monthly-benefit-labels.md)
- [Return from an annual membership review to the retained unsent draft](../decks/persona-features/0942-company-administrator-return-from-an-annual-membership-review-to-the-retained-unsent-draft.md)

## 9. Export rendering limitation

Converted PowerPoint previews can omit persona labels, leading letters or words, or text at the left edge of an embedded screenshot. Checked source text remains in editable PowerPoint and converted PDF extraction; independent rasterization is not a complete visual correction. Microsoft PowerPoint itself is not visually verified. Use browser HTML or the browser-generated printable PDF when converted preview text is unclear. Shared small secondary text, soft enlarged controls, tight long headings, summary wording and reused heading illustrations remain recorded for the final library review.

---

← Previous: [Company Administrator Self-Pay Plans](50-company-administrator-self-pay-plans.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Institutional Workplan](52-company-administrator-institutional-workplan.md) →
