# Persona Guide 36: Case Manager Operational Episodes

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Case-Management Assignments](35-company-case-management-assignments.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-36` · **Type:** How-to guide · **Audience:** Case manager · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/case-manager/episodes` with an existing verified account, verified [multi-factor authentication (MFA)](../GLOSSARY.md), an active verified brand Coordinator staff grant and a separate active case-management assignment. The role name alone does not provide access. The Company administrator assignment workflow is [documented separately](35-company-case-management-assignments.md).

The fictional brand, account, staff access, case designation and four client identities are preconfigured operator setup. These examples show operational episode tracking. They are not clinical tier recommendations, treatment instructions, performed follow-up care or verified notifications. Clinical notes do not belong in **Operational reason**.

## 1. Read an assigned brand with no operational case episodes

1. Open **Case episodes** using the existing verified account with an active brand staff grant and separate case-management assignment. Read the selected **Brand** and the scope sentence naming Demo episode team.

2. Read **Follow-up queue**, Times shown in Philippine time. and **No case episodes have been recorded for this brand.** The four fictional client records are preconfigured; an empty episode queue does not mean no clients exist.

3. Reload the page. In this one-assigned-brand example the same **Brand** remains selected and the empty episode message remains. No episode is opened by reading.

The selected fictional brand has no operational case episodes after reload. Reads record access audits without an episode save.

Only one assigned brand is exercised. Switching between multiple assigned brands, denied access and another account’s permissions need separate checked examples.

## 2. Search for an episode client with no matching name

1. From **Follow-up queue** select **New case episode**. This opens **Select a client**; it does not create an episode.

2. Enter NoMatch under **Client name** and select **Search clients**. Read **No clients matched.** This is a scoped client search rather than an episode save.

3. Select **Cancel**. The original empty queue remains and no case episode or episode revision is created.

The fictional unmatched query returns no clients. Cancelling leaves the episode queue empty; it does not delete preconfigured clients.

The search uses a read request with access auditing. Empty or short-query browser validation, inactive clients, denial and search failures are separate examples.

## 3. Cancel an unsent operational episode tier and reason

1. Select **New case episode**, search **Client name** for Demo episode One and select Select Demo episode One. The client identity is an operator fixture, not created by this flow.

2. In **Open case episode** choose **Tier 2** under **Tier** and enter Demo draft under **Operational reason**. Leave clinical notes out of this field. Do not select **Open case episode**.

3. Select **Cancel**. The queue is still empty. This path offers no separate discard confirmation and creates no episode or recorded revision.

The unsent **Tier 2** and Demo draft are discarded by **Cancel** without an episode save.

This is cancelling a known unsent draft. It does not demonstrate retrying an uncertain save, deleting an episode or preserving a draft across navigation.

## 4. Check a whitespace-only operational reason before opening an episode

1. Select **New case episode**, search for Demo episode One, select that client and choose **Tier 1** under **Tier**. The client and assignment already exist as synthetic prerequisites.

2. Enter exactly five spaces under **Operational reason**. The field appears blank. The raw field-length check passes, but the app trims the reason before validating the episode command.

3. Select **Open case episode**. Read Check the tier, status, and operational reason. No record submission or episode revision occurs. Select **Cancel** to return to the unchanged empty queue.

The whitespace-only reason is blocked before an episode record request. The queue remains empty after **Cancel**.

This checks one app validation example, not an empty-field browser bubble. Other length boundaries, rejected access, conflicts and uncertain saves remain separate scenarios.

## 5. Open a fictional Tier 1 operational case episode

1. Select **New case episode**, search **Client name** for Demo episode One and select Select Demo episode One. Check the fictional client before continuing. Client creation and case-management access are preconfigured prerequisites.

2. In **Open case episode** choose **Tier 1** under **Tier** and enter Demo one under **Operational reason**. Leave clinical notes out of this field. New episodes start Open; the creation form has no separate **Status** selector.

3. Select **Open case episode**. Read **Case episode opened.** The card shows **Tier 1** · **Upcoming** and Revision 1. Reload the page and check the retained episode and **Follow-up window** in Philippine time.

The fictional **Tier 1** episode is retained as Open, revision 1. Its follow-up window is three days after its actual recorded time. Staff access, case-management assignment, client identity and clinical/financial records stay unchanged.

This illustrates operational tracking with a fictional client, not a clinical tier recommendation, a completed follow-up or a notification delivery. The displayed dates belong to this capture. No separate review confirmation is offered; the source-client verified-receipt notice and fresh reads confirm this direct save.

## 6. Open a fictional Tier 2 operational case episode

1. Select **New case episode**, search **Client name** for Demo episode Two and select Select Demo episode Two. Check the fictional client before continuing. Client creation and case-management access are preconfigured prerequisites.

2. In **Open case episode** choose **Tier 2** under **Tier** and enter Demo two under **Operational reason**. Leave clinical notes out of this field. New episodes start Open; the creation form has no separate **Status** selector.

3. Select **Open case episode**. Read **Case episode opened.** The card shows **Tier 2** · **Upcoming** and Revision 1. Reload the page and check the retained episode and **Follow-up window** in Philippine time.

The fictional **Tier 2** episode is retained as Open, revision 1. Its follow-up window is seven to fourteen days after its actual recorded time. Staff access, case-management assignment, client identity and clinical/financial records stay unchanged.

This illustrates operational tracking with a fictional client, not a clinical tier recommendation, a completed follow-up or a notification delivery. The displayed dates belong to this capture. No separate review confirmation is offered; the source-client verified-receipt notice and fresh reads confirm this direct save.

## 7. Open a fictional Tier 3 operational case episode

1. Select **New case episode**, search **Client name** for Demo episode Three and select Select Demo episode Three. Check the fictional client before continuing. Client creation and case-management access are preconfigured prerequisites.

2. In **Open case episode** choose **Tier 3** under **Tier** and enter Demo three under **Operational reason**. Leave clinical notes out of this field. New episodes start Open; the creation form has no separate **Status** selector.

3. Select **Open case episode**. Read **Case episode opened.** The card shows **Tier 3** · **Upcoming** and Revision 1. Reload the page and check the retained episode and **Follow-up window** in Philippine time.

The fictional **Tier 3** episode is retained as Open, revision 1. Its follow-up window is thirty days after its actual recorded time. Staff access, case-management assignment, client identity and clinical/financial records stay unchanged.

This illustrates operational tracking with a fictional client, not a clinical tier recommendation, a completed follow-up or a notification delivery. The displayed dates belong to this capture. No separate review confirmation is offered; the source-client verified-receipt notice and fresh reads confirm this direct save.

## 8. Open a fictional Tier 4 operational case episode

1. Select **New case episode**, search **Client name** for Demo episode Four and select Select Demo episode Four. Check the fictional client before continuing. Client creation and case-management access are preconfigured prerequisites.

2. In **Open case episode** choose **Tier 4** under **Tier** and enter Demo four under **Operational reason**. Leave clinical notes out of this field. New episodes start Open; the creation form has no separate **Status** selector.

3. Select **Open case episode**. Read **Case episode opened.** The card shows **Tier 4** · **Upcoming** and Revision 1. Reload the page and check the retained episode and **Follow-up window** in Philippine time.

The fictional **Tier 4** episode is retained as Open, revision 1. Its follow-up window is sixty to ninety days after its actual recorded time. Staff access, case-management assignment, client identity and clinical/financial records stay unchanged.

This illustrates operational tracking with a fictional client, not a clinical tier recommendation, a completed follow-up or a notification delivery. The displayed dates belong to this capture. No separate review confirmation is offered; the source-client verified-receipt notice and fresh reads confirm this direct save.

## 9. Put an existing operational case episode on hold

1. Find Demo episode One in **Follow-up queue** and select its **Edit episode** button. Check that you are editing its existing **Tier 1** episode rather than opening a new one.

2. In **Update case episode** leave **Tier** at **Tier 1**, select **On hold** under **Status** and enter Demo hold under **Operational reason**. No clinical note belongs in this field.

3. Select **Save episode update** and read **Case episode updated.** Check **Tier 1** · **On hold**, Revision 2 and **No review scheduled**. Reload and check the retained state. The **On hold** filter contains this episode.

The same episode is **On hold** at revision 2, with no scheduled review window. Its earlier open revision remains recorded. The underlying client and access grants stay unchanged.

Putting an operational episode on hold does not pause an appointment, change a clinical plan or remove a staff assignment. This direct update has no separate review confirmation.

## 10. Reopen a held operational episode with a new follow-up window

1. Find Demo episode One, whose **Tier 1** episode is **On hold**, and select **Edit episode**. Continue with that existing episode.

2. In **Update case episode** leave **Tier** at **Tier 1**, choose Open under **Status** and enter Demo reopen under **Operational reason**.

3. Select **Save episode update** and read **Case episode updated.** Check **Tier 1** · **Upcoming** and Revision 3. Reload and read the retained **Follow-up window** in Philippine time.

The same episode is Open at revision 3. The three-day window starts from the new actual recorded update time, later than its first opening window. All earlier revisions remain recorded.

Reopening is a new intentional update after the hold. It is not an unknown-command retry and does not restore the original deadline, perform follow-up care or send a verified notification.

## 11. Close an existing operational case episode

1. Find Demo episode One after its reopening and select **Edit episode**. Check the intended existing **Tier 1** episode.

2. In **Update case episode** leave **Tier** at **Tier 1**, select **Closed** under **Status** and enter Demo close under **Operational reason**.

3. Select **Save episode update** and read **Case episode updated.** Check **Tier 1** · **Closed**, Revision 4 and **No review scheduled**. Reload and confirm the retained closure.

The existing episode is **Closed** at revision 4 with no scheduled review window. Its four reasoned revisions remain recorded; closing does not delete the episode, client identity or clinical records.

This is operational episode closure. It does not establish clinical discharge, resolved care needs, payment settlement or assignment revocation. No separate review confirmation is offered.

## 12. Filter and refresh recorded operational episode follow-up states

1. After the fictional examples, **Follow-up status** shows All episodes (4). Select **Upcoming** (3); the remaining **Tier 2**, **Tier 3** and **Tier 4** episodes are visible. The filter does not change them.

2. Select **Closed** (1) to read Demo episode One. Then select Overdue (0) and read **No case episodes match this follow-up status.** This empty filtered view does not mean the four recorded episodes were removed.

3. Select **Refresh follow-up status** and read **Case episodes refreshed.** Overdue remains selected and empty at the new observed time. Select All episodes (4) to show the retained queue again.

Filtering and refreshing preserve all four episodes and seven recorded revisions without another episode save. The example ends with one **Closed** episode and three **Upcoming** episodes.

Actual time determines **Upcoming**, Due now and Overdue. No populated Due now or Overdue queue, clock simulation or elapsed follow-up is demonstrated. Care-gap summary and Shared care plan remain separate workflows.

## 13. Evidence limits and retained outcomes

The fictional Case manager has one active verified brand Coordinator grant, a separate active case-management assignment, native password/authenticator verification and no clinical qualification or Company administrator grant. The one assigned brand and four client identities are operator fixtures. Account, brand, client and assignment creation are not demonstrated natively in these guides.

Seven direct native episode submissions have matched sent fields, reasoned recorded revisions and canonical command digests, source-client verified-receipt notices, independent current-account reads and full-page reloads. The recorded events retain a digest rather than a full command-document ledger. Submission response bodies are not inspected directly. No separate review confirmation is offered.

Four fictional episodes open at Tier 1, Tier 2, Tier 3 and Tier 4, each at revision 1. Their windows are respectively 3 days, 7–14 days, 30 days and 60–90 days after the actual recorded opening time. These are exact 24-hour intervals displayed in Philippine time, not clinical recommendations or guarantees that care occurred. The dates shown belong to this capture.

Demo episode One then moves to On hold at revision 2, Open at revision 3 and Closed at revision 4. All seven episode revisions remain recorded. On hold and Closed have no review window. Reopening starts a new three-day window from the new actual update time, later than the original window. It does not preserve the first deadline and is not unknown-command replay. The pictures show dates and minutes; this rapid example displays the same minute for both open windows. Independent reads verify the later underlying recorded time and new window. The native card shows the current revision rather than an expanded history viewer.

Seven native client-search requests are reads, classified separately from the seven episode record requests. The unmatched search returns no clients and Cancel leaves the queue empty. Cancelling the unsent Tier 2/reason draft creates no episode or revision. Five spaces pass the raw field-length check but are rejected by the app’s inline trimmed-reason validation before a record request; the blank-looking reason and native error are pictured.

Filtering shows one On hold episode at that stage. The final queue has four episodes: one Closed and three Upcoming. The empty Overdue filter does not mean the episodes were deleted. Refresh uses the real observed time and preserves records without an additional save. Populated Due now or Overdue states, elapsed follow-up and clock simulation are not demonstrated.

Client identities/history, staff grants, case assignments, other identities, resources, schedules, operational policies and clinical/financial snapshots stay unchanged during these actions. Appointment, note, note-version, cancellation-financial-case and manual-payment tables remain empty. Reads create access audits; normal signed-in session activity is classified separately.

These twelve paths are additional source-identified operational examples. They do not consolidate unrelated MFA source candidates or establish exhaustive Case manager coverage. Multiple-brand switching, rejected access, other validation boundaries, conflicts, unknown/replayed saves, actual clinical care, Care-gap summary and Shared care plan require separate checked examples.

For the separate active-episode projection and privacy-protected counts, use [Case Manager Care-Gap Summary](37-case-manager-care-gap-summary.md). Those examples are read-only and use preconfigured cohorts.

## 14. Short task guides

- [Read an assigned brand with no operational case episodes](../decks/persona-features/0806-case-manager-read-an-assigned-brand-with-no-operational-case-episodes.md)
- [Search for an episode client with no matching name](../decks/persona-features/0807-case-manager-search-for-an-episode-client-with-no-matching-name.md)
- [Cancel an unsent operational episode tier and reason](../decks/persona-features/0808-case-manager-cancel-an-unsent-operational-episode-tier-and-reason.md)
- [Check a whitespace-only operational reason before opening an episode](../decks/persona-features/0809-case-manager-check-a-whitespace-only-operational-reason-before-opening-an-episode.md)
- [Open a fictional Tier 1 operational case episode](../decks/persona-features/0810-case-manager-open-a-fictional-tier-1-operational-case-episode.md)
- [Open a fictional Tier 2 operational case episode](../decks/persona-features/0811-case-manager-open-a-fictional-tier-2-operational-case-episode.md)
- [Open a fictional Tier 3 operational case episode](../decks/persona-features/0812-case-manager-open-a-fictional-tier-3-operational-case-episode.md)
- [Open a fictional Tier 4 operational case episode](../decks/persona-features/0813-case-manager-open-a-fictional-tier-4-operational-case-episode.md)
- [Put an existing operational case episode on hold](../decks/persona-features/0814-case-manager-put-an-existing-operational-case-episode-on-hold.md)
- [Reopen a held operational episode with a new follow-up window](../decks/persona-features/0815-case-manager-reopen-a-held-operational-episode-with-a-new-follow-up-window.md)
- [Close an existing operational case episode](../decks/persona-features/0816-case-manager-close-an-existing-operational-case-episode.md)
- [Filter and refresh recorded operational episode follow-up states](../decks/persona-features/0817-case-manager-filter-and-refresh-recorded-operational-episode-follow-up-states.md)

---

← Previous: [Company Administrator Case-Management Assignments](35-company-case-management-assignments.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
