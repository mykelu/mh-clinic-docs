# Persona Guide 49: Company Administrator Brand Programs

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Configuration and Reference](../manuals/11-configurations-and-reference.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-49` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/brand-programs` with your existing Company administrator account and complete its required [multi-factor authentication (MFA)](../GLOSSARY.md). Under **Business rules and workflow templates**, find the intended brand before preparing a change. These examples use Demo program training in Demo program company.

## 1. Prepared account and checked program states

The fictional company display name, new brand and one company-wide administrator account/grant are operator fixtures. The account has no clinical qualification. No current program configuration or version history is prepared for this brand; the two retained versions arise from the native publication actions below.

| Checked point | Current program | Returned history | Local reason |
| :--- | :--- | :--- | :--- |
| New unconfigured brand | None; editor defaults to Direct / self-pay and 24 hours | 0 entries | Blank |
| Unsent Hybrid care draft | Still none; draft selects Hybrid care and 48 hours | 0 entries | Demo hybrid program |
| First acknowledged publication | Hybrid care, 48 hours, version 1 | 1 entry | Retained locally |
| Later acknowledged publication | Direct / self-pay, 72 hours, version 2 | 2 entries | Demo direct program |
| Full reload after publication | Direct / self-pay, 72 hours, version 2 | Same 2 entries | Blank |

The editor requires a meaningful trimmed reason of at least eight characters and a whole-hour expiry from 1 through 168 before **Preview changes** is available. The short-reason and range examples exercise only the native editor controls; they do not force a request or demonstrate a server rejection.

A frozen preview is separate from **Publish this version**. After publication, review the acknowledgement, current values and history before returning to the draft. The later example deliberately changes both the template and expiry; it does not demonstrate every template or existing-request behavior.

The brand has no existing requests or appointments in this exercise. Preserving existing request snapshots, admitting real clients or payers, changing prices, assigning staff, sending invitations and recording clinical approvals are separate workflows. The recorded changes in the checked snapshots are the intended program configuration and its retained versions.

## 2. Inspect an unconfigured brand program and its default draft fields

1. Open /admin/brand-programs with your existing Company administrator account. Find Demo program training in **Business rules and workflow templates**.

2. Check **Template** shows **Direct / self-pay**. These are editor defaults for this brand, not a published configuration.

3. Check **Request expiry (hours)** starts at 24 and **Reason for change** is blank. **Preview changes** is disabled until the required draft values are valid.

The checked brand has no current configuration or version history. The default draft fields do not establish a published program.

The fictional company display name, brand and administrator account/grant are operator fixtures. No client requests, appointments, program configuration or history are prepared for this brand.

## 3. Correct a short program-change reason before previewing

1. For the validation exercise enter Short in **Reason for change**. Its five characters are below the editor’s eight-character minimum.

2. Check **Preview changes** remains disabled. No publication or server rejection is triggered.

3. Replace the short value with Demo hybrid program. Keep the corrected reason unsent.

**Preview changes** becomes available with the valid draft fields, but no configuration or version record is created.

This checks native client-side availability. It does not demonstrate a server rejection, every invalid reason, or a real operational justification for publication.

## 4. Correct an out-of-range program request expiry before previewing

1. With a valid fictional reason entered, set **Request expiry (hours)** to 0. Check **Preview changes** is disabled.

2. For the second validation exercise set the expiry to 169. **Preview changes** stays disabled; the editor supports whole hours from 1 through 168.

3. Replace the unsupported value with 48 and leave the corrected draft unsent.

**Preview changes** becomes available again without creating a program version or sending a publication request.

Only 0 and 169 are exercised as unsupported values here. No server rejection, fractional-hour attempt, automatic clamping or existing-request expiry change is demonstrated.

## 5. Verify current program access while retaining an unsent draft

1. Select **Hybrid care**, enter expiry 48 and reason Demo hybrid program. Keep the draft unsent.

2. Select **Verify account and reload current programs**. After the workspace returns, check **Template** still shows **Hybrid care**.

3. Check expiry 48 and reason Demo hybrid program are retained. This button reads current configuration while preserving the mounted draft.

The same account and current scope are verified; the unsent draft remains and no program version is created.

This is the in-app verification button, not browser Reload. No account switch, lost grant, blocked authority or publication retry is exercised.

## 6. Freeze a brand-program draft for publication review without saving

1. On the prepared **Hybrid care** draft with expiry 48 and reason Demo hybrid program select **Preview changes**. Read **Frozen reviewed request**.

2. Review the frozen template, expiry, reviewed base version 0, requested next version 1 and fictional reason.

3. Check the editable **Template**, expiry and reason fields are disabled. **Publish this version** and **Edit reviewed draft** are offered separately.

The frozen review is ready for a separate publication decision. Previewing creates no current configuration or history record.

The preview exists only in this tab. A frozen review is not publication, a complete stored command, or evidence that client bookings, prices, staff access or clinical approvals changed.

## 7. Return from a frozen program review to the unsent editable draft

1. On the frozen review select **Edit reviewed draft**. This is separate from **Publish this version**.

2. Check the frozen preview is removed and **Template** can be edited, retaining **Hybrid care**.

3. Check Demo hybrid program and expiry 48 remain. Returning to the editor does not submit the draft.

The original fictional values remain editable with no program version or publication request.

This retains the local draft. It is not browser Reload, a reset to server values, a server rejection or a saved draft record.

## 8. Discard an unsent brand-program draft with browser reload

1. In the editable unsent draft check **Hybrid care**, expiry 48 and reason Demo hybrid program.

2. Keep publication unsent. Review the current fictional reason, then use browser Reload and accept the native leave-page confirmation.

3. Check the brand returns to its unconfigured defaults: **Direct / self-pay**, expiry 24 and blank reason.

The unsent draft is discarded; the brand still has no current program or version history, and no publication request is sent.

The native before-unload confirmation is observed and accepted but is not pictured. No in-app Cancel, saved draft, forced request or server rejection is demonstrated.

## 9. Publish a brand’s first reviewed Hybrid care program version

1. On the intended unconfigured brand select **Hybrid care**, expiry 48 and reason Demo hybrid program.

2. Select **Preview changes** and review the frozen values, base version 0 and requested next version 1.

3. Select **Publish this version**. Read the server acknowledgement and keep the authoritative current-configuration review open.

One native publication is acknowledged. The exact template, expiry, reason, actor, timestamp and version-1 revision match fresh current-account reads and retained rows.

No existing requests or appointments are present to demonstrate migration or snapshot preservation. This configuration publication does not demonstrate billing, staff grants, invitations, clinical approvals or real payer/client admission.

## 10. Inspect an acknowledged program publication and its retained version history

1. After publication read **Review current configuration before another change**. The server acknowledgement is distinct from an unsent preview.

2. Read current template **Hybrid care**, expiry 48 hours and current version 1. Match these values to the intended reviewed draft.

3. Inspect the open **Version history (1)** entry, including template, expiry, native date/time and reason Demo hybrid program.

The current configuration and its one history entry match the retained version-1 revision. Reading them sends no new publication.

This checks one acknowledged request with no later competing publication. It does not demonstrate unknown outcomes, retries, inferred authorship from matching values, long-history pagination or a complete command ledger.

## 11. Review the current program configuration and return to the retained draft

1. Select **I reviewed current configuration and history; return to draft** after checking the displayed current version and history.

2. Check **Hybrid care**, expiry 48 and reason Demo hybrid program remain in the editable draft.

3. Check **Preview changes** is offered again and **Publish this version** is absent. A later publication requires a new frozen review.

The native message confirms the retained draft needs a new preview. Returning creates no new configuration version or publication request.

Acknowledgement and current readback precede this return. The local reason is retained, not automatically cleared or stored as a separate draft; no changed-account or uncertain-request recovery is exercised.

## 12. Publish a later Direct self-pay program version after a fresh review

1. After reviewing version 1 and returning to the draft select **Direct / self-pay**, expiry 72 and reason Demo direct program.

2. Select **Preview changes**. Review base version 1, requested next version 2 and all frozen values.

3. Select **Publish this version**. Read the acknowledgement and current **Direct / self-pay** configuration with expiry 72 and version 2.

The later publication creates revision 2 and advances the current pointer. Every stored field of the earlier **Hybrid care** revision remains unchanged.

The two checked template choices have no existing requests, appointments or payer records in this brand. Existing-request behavior, real booking admission, other template publications, pricing changes and concurrent edits are separate examples.

## 13. Reload a published brand program and compare both retained versions

1. Use browser Reload and accept its native leave-page confirmation. Check the intended brand shows **Current version 2**.

2. Check **Direct / self-pay** and expiry 72 are loaded from the current configuration. **Reason for change** is blank after full reload.

3. Open **Version history (2)**. Read the newer **Direct / self-pay** version-2 entry, then compare the original **Hybrid care** version-1 entry.

Both exact revisions remain in history, with version 2 current. Full reload clears the local reason without adding a third publication.

The browser confirmation is observed and accepted but is not pictured. Only two entries are checked, not history beyond the reader’s twenty-entry limit. No reactivation, replay, unknown outcome or changed-account path is demonstrated.

## 14. Retention and evidence limits

Two native publications use the same signed-in administrator and exact intended brand. The first creates Hybrid care with expiry 48 and reason Demo hybrid program at version 1; the later fresh review creates Direct / self-pay with expiry 72 and reason Demo direct program at version 2. The sent fields, returned configuration receipts, publication actor/time, current pointer and complete retained revision rows match fresh current-account reads. Timestamps are compared as the same instants despite serialization precision or time-zone formatting.

The earlier version-1 row remains unchanged when version 2 becomes current. Full browser reload returns both entries, loads Direct / self-pay and expiry 72, and clears the local reason without adding a third publication. Only these two entries are exercised; longer-history behavior is separate. No complete stored command document or command identifier is claimed.

The short-reason and unsupported-expiry paths, in-app account verification, frozen preview, return to editing and unsent discard create no program version. **Verify account and reload current programs** retains the mounted local draft; full browser Reload discards it. The two dirty browser reloads each produce a native before-unload confirmation that is observed and accepted but not pictured. These are browser confirmations, not an illustrated application dialog or an in-app Cancel action.

The native acknowledgement precedes an authoritative current-configuration readback. Returning from that review retains the draft values and requires **Preview changes** again. Unknown outcomes, exact-request retries, replay, conflicts, account changes, lost access and later competing publications are not exercised. Matching values alone are not used to infer an uncertain request’s authorship or success.

Other checked program rows, staff/identity, assessment/template, resource/policy, clinical/financial/client-assessment and payer/sponsor snapshots remain unchanged. Read-access audits and normal signed-in activity are classified separately; the authentication database is not claimed unchanged. No raw actor identifiers, credentials or authentication material are pictured.

The two source candidates for this workspace and **Preview changes** map to the unconfigured-brand inspection and frozen-review tasks. Ten additional preparation, validation, publication and retained-state tasks preserve distinct outcomes. Other template publications, existing-request snapshots and actual booking admission remain separate examples.

## 15. Short task guides

- [Inspect an unconfigured brand program and its default draft fields](../decks/persona-features/0912-company-administrator-inspect-an-unconfigured-brand-program-and-its-default-draft-fields.md)
- [Correct a short program-change reason before previewing](../decks/persona-features/0913-company-administrator-correct-a-short-program-change-reason-before-previewing.md)
- [Correct an out-of-range program request expiry before previewing](../decks/persona-features/0914-company-administrator-correct-an-out-of-range-program-request-expiry-before-previewing.md)
- [Verify current program access while retaining an unsent draft](../decks/persona-features/0915-company-administrator-verify-current-program-access-while-retaining-an-unsent-draft.md)
- [Freeze a brand-program draft for publication review without saving](../decks/persona-features/0916-company-administrator-freeze-a-brand-program-draft-for-publication-review-without-saving.md)
- [Return from a frozen program review to the unsent editable draft](../decks/persona-features/0917-company-administrator-return-from-a-frozen-program-review-to-the-unsent-editable-draft.md)
- [Discard an unsent brand-program draft with browser reload](../decks/persona-features/0918-company-administrator-discard-an-unsent-brand-program-draft-with-browser-reload.md)
- [Publish a brand’s first reviewed Hybrid care program version](../decks/persona-features/0919-company-administrator-publish-a-brand-s-first-reviewed-hybrid-care-program-version.md)
- [Inspect an acknowledged program publication and its retained version history](../decks/persona-features/0920-company-administrator-inspect-an-acknowledged-program-publication-and-its-retained-version-h.md)
- [Review the current program configuration and return to the retained draft](../decks/persona-features/0921-company-administrator-review-the-current-program-configuration-and-return-to-the-retained-dr.md)
- [Publish a later Direct self-pay program version after a fresh review](../decks/persona-features/0922-company-administrator-publish-a-later-direct-self-pay-program-version-after-a-fresh-review.md)
- [Reload a published brand program and compare both retained versions](../decks/persona-features/0923-company-administrator-reload-a-published-brand-program-and-compare-both-retained-versions.md)

## 16. Export rendering limitation

Converted PowerPoint previews can omit some persona labels, leading letters in headings or body copy, or text at the left edge of an embedded screenshot. The checked missing text remains present in editable PowerPoint and converted PDF text; independent rasterization is not a complete visual-rendering correction.

Microsoft PowerPoint itself is not visually verified. Use the browser HTML or browser-generated printable PDF when converted preview text is unclear. Shared small secondary text, enlarged soft controls and summary wording remain recorded for the final library review.

---

← Previous: [Company Administrator Assessment Publication](48-company-administrator-assessment-publication.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Self-Pay Plans](50-company-administrator-self-pay-plans.md) →
