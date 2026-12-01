# Persona Guide 50: Company Administrator Self-Pay Plans

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Configuration and Reference](../manuals/11-configurations-and-reference.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-50` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/configuration/self-pay-plans` with your existing Company administrator account and complete its required [multi-factor authentication (MFA)](../GLOSSARY.md). Choose the intended **Brand for self-pay plans** before preparing catalog terms. These examples use Demo plan training in Demo plan company; all prices are fictional [Philippine peso (PHP)](../GLOSSARY.md) training amounts.

## 1. Prepared account and checked catalog states

The fictional company display name, new brand, one eligible active PHP full-payment Demo consultation service and one company-wide administrator account/grant are operator fixtures. The account has no clinical qualification. No catalog plan or late-credit policy is preseeded for this brand.

| Checked point | Bundle catalog state | Signed late-credit policy | Membership catalog state |
| :--- | :--- | :--- | :--- |
| Initial brand selection | No configured plan | No policy | No configured plan |
| Local preparation, duplicate correction and review | Unsent | No policy | None |
| First confirmed bundle save | Active revision 1; fictional price 3000.50, two credits, expiry 30 days | No signed policy | None |
| Later confirmed bundle edit | Active revision 2; revised name and fictional price 3500.50 | Default Restore credit at policy revision 0 | None |
| First signed late-credit choice | Same exact plan revision 2 | Policy revision 1: Forfeit late client cancellations | None |
| Later signed policy choice | Same exact plan revision 2 | Policy revision 2: Restore credit | None |
| Confirmed monthly membership save | Same active bundle | Both policy rows retained | Active revision 1; fictional price 500.25 |
| Confirmed retirement and full reload | Retired revision 3; previous rows retained | Earlier rows retained for exact bundle revision 2 | Active revision 1 remains |

The monthly membership example has a 12.5% discount, two monthly check-ins, a two-call monthly helpline term and learning hub access. These are catalog terms, not proof that a funded membership, client entitlement, learning grant or helpline token exists.

A plan review is separate from **Confirm save** or **Confirm retirement**. Returning to editing retains the local draft and requires another review. Duplicate-service and incorrect-confirmation examples exercise native client-side validation without sending a request; they do not demonstrate server rejections.

## 2. Inspect an empty self-pay plan catalog for the intended brand

1. Open /admin/configuration/self-pay-plans with your existing Company administrator account. Choose Demo plan training in Demo plan company and find **Current plans**.

2. Check **Create a plan** is available for the selected brand. The account, brand and eligible Demo consultation service are operator fixtures.

3. Check **Plan type** starts at **Prepaid care bundle**. An editor default does not establish saved commercial terms.

No plans configured for this brand is shown. No plan, purchase or entitlement is created by reading this workspace.

The brand begins without plan or late-credit-policy records. These empty-state captures do not represent every brand or every administrator scope.

## 3. Prepare an unsent prepaid bundle with an eligible service and credit quantity

1. In **Create a plan** enter plan code demo-care-bundle and plan name Demo care bundle.

2. Enter the fictional price 3000.50 in **Price in PHP**. This example is a training value, not a recommended fee.

3. Choose Demo consultation as **Eligible service 1**, enter two credits and expiry 30 days. Enter review reason Demo bundle review and keep the form unsent.

The draft contains one eligible service with two credits. Preparing these values creates no catalog revision, payment or usable client credits.

An active PHP full-payment service is an operator fixture. These examples do not configure service availability, professional fees, client eligibility or clinical recommendations.

## 4. Correct a repeated eligible service before reviewing a prepaid bundle

1. On the prepared bundle choose Demo consultation twice, with two credits on the first row and one on the second. Select **Review plan** and read Choose each service only once.

2. Select **Remove service 2** to remove the repeated row from the unsent draft.

3. Check the remaining Demo consultation row still has two credits and the fictional reason is retained. Keep the corrected draft unsent before a fresh review.

One eligible service row remains and **Review plan** is offered again. Correcting the duplicate creates no catalog revision or save request.

The validation stop, actual duplicate-row removal and retained one-row draft occur in one checked native exercise. A later frozen review and catalog save are separate actions; no forced request or server rejection is demonstrated.

## 5. Remove a duplicate prepaid service row while retaining the original draft

1. Select **Remove service 2** on the duplicate row.

2. Check **Eligible service 1** still shows Demo consultation. The second service row is removed from the unsent draft.

3. Check **Credits for service 1** remains two and the fictional reason is retained. Request a fresh review when the intended draft is complete.

The corrected draft can be reviewed with one eligible service. Removing the local row creates no plan revision or client credit event.

This removes an unsent service row, not a saved plan, purchase, reservation or credit balance.

## 6. Review frozen prepaid bundle terms before confirming a save

1. Select **Review plan** on the corrected draft and read **Review plan terms**.

2. Check the reviewed Demo consultation line shows two credits and the fictional price is 3000.50.

3. Check Expires after 30 days. The brand selector and editor are disabled while **Confirm save** and **Return to editing** are offered separately.

The reviewed values are ready for a separate save decision. Reviewing alone creates no catalog revision.

The browser review is local. Unknown outcomes, exact-command retries, competing changes and account switches are separate paths.

## 7. Return from a self-pay plan review to the retained unsent editor

1. On **Review plan terms** select **Return to editing**.

2. Check Demo care bundle remains in the editable **Plan name** field with price 3000.50 and two service credits.

3. Check Demo bundle review remains as **Review reference or reason**. A later save requires **Review plan** again.

**Review plan** is available again; no catalog revision or save request is created by returning to editing.

This retains the mounted local draft. It is not a stored draft record, browser-reload recovery or server rejection.

## 8. Confirm and save a brand’s first reviewed prepaid bundle

1. Select **Review plan** again and check the intended Demo care bundle terms, service credits, expiry and reason.

2. Select **Confirm save** for this exact reviewed bundle.

3. Read Active · revision 1 on the saved plan card and check the fictional price and two prepaid credits.

Reviewed plan saved. is shown. One native catalog request creates the exact bundle terms and revision 1; its receipt, command digest and revision actor/time are checked against retained records.

Catalog creation does not collect money, create a purchase, issue client credits, reserve an appointment or grant real helpline access.

## 9. Save a later prepaid bundle revision with a changed name and price

1. Select **Edit plan** on the saved bundle and change **Plan name** to Demo care bundle revised. The plan code is read-only and the plan type cannot change.

2. Enter fictional price 3500.50 and reason Demo bundle revision while retaining the two credits and 30-day expiry.

3. Select **Review plan**, check the new price, then **Confirm save**.

The current card shows Active · revision 2. The original version-1 row remains unchanged while the later terms become current.

This checks two revisions of one catalog plan. Existing purchases, historical payment terms, concurrent changes and uncertain outcomes are not exercised.

## 10. Correct an invalid late-credit confirmation without saving a policy

1. With the fictional policy choice, reference and account name entered, type WRONG in **Confirmation** and select **Save late credit policy**. Read Check the policy fields and confirmation.

2. Replace WRONG with APPROVE LATE CREDIT POLICY exactly. Keep the corrected inputs unsent.

3. Check **Approver name** matches your account and **Forfeit late client cancellations** is the intended choice. The fictional example uses Synthetic plan learner and reference Demo late policy; leave the separate save for the signed-policy guide.

The confirmation is corrected and the intended policy choice is ready for a separate signed save. Correcting these inputs creates no policy revision.

These captures continue from the native invalid-phrase stop to corrected, still-unsent inputs in the same exercise, before its first policy request. The following signed-save guide shows the separate save. The initial **Restore credit** display is a policy-revision-zero default, not an earlier signature.

## 11. Record a signed late-client credit policy for an exact bundle revision

1. On the active bundle’s **Late credit policy** choose **Forfeit late client cancellations** and review reference Demo late policy.

2. Enter Synthetic plan learner as **Approver name**, matching this exercise’s signed-in account. Real users must enter their own account name.

3. Enter APPROVE LATE CREDIT POLICY exactly as **Confirmation**, then select **Save late credit policy**.

Current policy · **Forfeit late client cancellations** is shown. The native request records policy revision 1 for exact bundle plan revision 2, with the matching actor, recently verified session, command digest and receipt.

This is a synthetic configuration signature. No real cancellation, credit forfeiture, payment or clinical approval occurs; the interface says the choice applies to later payments on this exact plan revision.

## 12. Record a later signed restore-credit choice for the same bundle revision

1. On the same active bundle revision choose **Restore credit**.

2. Enter Demo restore policy as **Policy review reference** and the matching synthetic account name.

3. Enter APPROVE LATE CREDIT POLICY exactly, then select **Save late credit policy**.

Current policy · **Restore credit** is shown. Policy revision 2 is retained for bundle plan revision 2; the earlier policy revision remains unchanged.

This changes the current reviewed policy choice. It does not reverse an actual forfeiture or refund, migrate a purchase snapshot or prove treatment of an existing payment.

## 13. Save a monthly membership with a limited helpline term and learning access

1. Select **Create another plan** and choose **Recurring membership**. Use code demo-monthly-membership, name Demo monthly membership and fictional price 500.25.

2. Choose Monthly, discount 12.5%, two monthly check-ins and **Limited calls per month** with two calls. **Include learning hub access** and reason Demo membership review.

3. Select **Review plan** and check the displayed monthly, discount, check-in, call and learning terms. Select **Confirm save**.

The saved card shows the fictional price and monthly membership at active revision 1. The exact sent terms, receipt and retained revision match.

Only this monthly membership combination is exercised. Saving catalog terms creates no funded membership period, discount entitlement, learning grant, token, issuer-key approval or real helpline dispatch.

Supplementary learning-control and complete-review close-ups recreate identical monthly terms in a separate unsent exercise. The original saved result remains the earlier checked catalog save. See [Membership Draft Reviews](51-company-administrator-membership-draft-reviews.md) for the additional combinations and their limits.

## 14. Retire a reviewed prepaid bundle while retaining its commercial history

1. Select **Edit plan** on Demo care bundle revised and enter Demo bundle retirement as **Review reference or reason**.

2. Select **Review retirement** and inspect the intended plan before confirmation.

3. Select **Confirm retirement** for this reviewed plan.

The card shows Retired · revision 3 and Plan retired. is displayed. The retained retirement revision preserves the bundle’s price, service credits and expiry; the original revision remains unchanged.

This retires one catalog plan. No real client credits, purchase, refund, reservation or payment is present to demonstrate downstream effects.

## 15. Reload the self-pay catalog and distinguish retired and active plans

1. Use browser Reload, choose Demo plan training again and find Demo care bundle revised.

2. Check the bundle remains Retired · revision 3 with its latest fictional price and two prepaid credits.

3. Find Demo monthly membership and read Active · revision 1. Check its fictional price and monthly cadence separately.

The retired bundle and active monthly membership both remain in the exact brand catalog after reload, without another save request.

The checked catalog has two plans and no next-page cursor. Pagination, every plan kind/term combination, changed-account recovery, replay, conflicts and unknown outcomes remain separate paths.

## 16. Retained evidence and limits

Four native catalog requests create the initial bundle revision, the changed bundle revision, a monthly membership and bundle retirement. Each exact actor-pinned request matches its receipt and fresh current-account read; stored command digests are recomputed from the corresponding sent terms. The retained revisions have the matching actor, reason and timestamp. Earlier bundle revision 1 remains unchanged after editing and retirement. The retirement retains the bundle’s latest price, service credits and expiry rather than deleting its terms.

Two native late-credit requests use the exact active bundle plan revision 2. Each typed name matches the synthetic signed-in account, and the exact confirmation is entered with a recently verified session. The stored policy actor, session, command digest, scope, treatment, reference and timestamp match the request and receipt. Policy revision 1 remains unchanged when policy revision 2 becomes current. The interface states that the choice applies to later payments on this exact plan revision; the exercise contains no purchases to demonstrate that downstream behavior.

The native empty catalog, duplicate-service correction, frozen review and return to editing create no plan revision. The initial Restore credit display has policy revision zero and no earlier signature. The incorrect confirmation phrase is rejected by the native editor without a policy request. Full reload and brand selection return the retired bundle and active membership without another save.

Other checked business, identity, clinical, financial, service/resource and issuer state remains unchanged. Read-access audits and normal signed-in activity are separate. No client purchase, payment, credit grant, reservation, refund, funded membership period, learning entitlement, token or real helpline dispatch occurs. Fictional prices and care quantities are record examples, not fee or treatment recommendations.

The raw **Sign and save** candidate belongs to the separate **Anonymous helpline issuer** review and remains pending. No issuer-key approval, replacement or disabling is demonstrated by these catalog guides. Additional unsent membership combinations are illustrated in the following guide; unillustrated combinations, long catalog pagination, changed accounts, conflicts, replays, retries and uncertain outcomes remain separate paths. No complete stored command payload or signing secret is pictured or claimed.

The two correction decks now continue from native validation stops to actual row removal or corrected confirmation inputs. They stop before the separate frozen review or signed policy save. All reused captures belong to the same checked exercise and precede the corresponding first save.

## 17. Short task guides

- [Inspect an empty self-pay plan catalog for the intended brand](../decks/persona-features/0924-company-administrator-inspect-an-empty-self-pay-plan-catalog-for-the-intended-brand.md)
- [Prepare an unsent prepaid bundle with an eligible service and credit quantity](../decks/persona-features/0925-company-administrator-prepare-an-unsent-prepaid-bundle-with-an-eligible-service-and-credit-q.md)
- [Correct a repeated eligible service before reviewing a prepaid bundle](../decks/persona-features/0926-company-administrator-correct-a-repeated-eligible-service-before-reviewing-a-prepaid-bundle.md)
- [Remove a duplicate prepaid service row while retaining the original draft](../decks/persona-features/0927-company-administrator-remove-a-duplicate-prepaid-service-row-while-retaining-the-original-dr.md)
- [Review frozen prepaid bundle terms before confirming a save](../decks/persona-features/0928-company-administrator-review-frozen-prepaid-bundle-terms-before-confirming-a-save.md)
- [Return from a self-pay plan review to the retained unsent editor](../decks/persona-features/0929-company-administrator-return-from-a-self-pay-plan-review-to-the-retained-unsent-editor.md)
- [Confirm and save a brand’s first reviewed prepaid bundle](../decks/persona-features/0930-company-administrator-confirm-and-save-a-brand-s-first-reviewed-prepaid-bundle.md)
- [Save a later prepaid bundle revision with a changed name and price](../decks/persona-features/0931-company-administrator-save-a-later-prepaid-bundle-revision-with-a-changed-name-and-price.md)
- [Correct an invalid late-credit confirmation without saving a policy](../decks/persona-features/0932-company-administrator-correct-an-invalid-late-credit-confirmation-without-saving-a-policy.md)
- [Record a signed late-client credit policy for an exact bundle revision](../decks/persona-features/0933-company-administrator-record-a-signed-late-client-credit-policy-for-an-exact-bundle-revision.md)
- [Record a later signed restore-credit choice for the same bundle revision](../decks/persona-features/0934-company-administrator-record-a-later-signed-restore-credit-choice-for-the-same-bundle-revisi.md)
- [Save a monthly membership with a limited helpline term and learning access](../decks/persona-features/0935-company-administrator-save-a-monthly-membership-with-a-limited-helpline-term-and-learning-ac.md)
- [Retire a reviewed prepaid bundle while retaining its commercial history](../decks/persona-features/0936-company-administrator-retire-a-reviewed-prepaid-bundle-while-retaining-its-commercial-histor.md)
- [Reload the self-pay catalog and distinguish retired and active plans](../decks/persona-features/0937-company-administrator-reload-the-self-pay-catalog-and-distinguish-retired-and-active-plans.md)

## 18. Export rendering limitation

Converted PowerPoint previews can omit persona labels, leading letters or words in headings or body copy, or text at the left edge of an embedded screenshot. All 84 checked slide titles and the persona text remain present in editable PowerPoint and converted PDF extraction. Original screenshot files retain the text seen in the native capture review. Independent rasterization is not a complete visual-rendering correction.

Microsoft PowerPoint itself is not visually verified. Use browser HTML or the browser-generated printable PDF when converted preview text is unclear. Shared small secondary text, soft enlarged controls, tight long headings, summary wording and reused heading illustrations remain recorded for the final library review.

---

← Previous: [Company Administrator Brand Programs](49-company-administrator-brand-programs.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Membership Draft Reviews](51-company-administrator-membership-draft-reviews.md) →
