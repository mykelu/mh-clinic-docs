# Persona Guide 48: Company Administrator Assessment Publication

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Assessment Drafts](40-company-administrator-assessment-drafts.md) · [Assessment Rights](41-company-administrator-assessment-rights.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-48` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/assessments` with your existing Company administrator account and complete its required [multi-factor authentication (MFA)](../GLOSSARY.md). The checked fictional account has one company-wide administrator grant and no clinical qualification. This example publishes and retires original nonclinical practice content; it does not establish real clinical validity or rights to a real instrument.

## 1. Prepared examples and version transitions

The administrator account/grant, Demo publication training brand, original scored v1/v2 and all eight exact-version review records are operator setup. A separate fictional reviewer has an active same-brand professional grant and verified Psychologist qualification. The four review types are rights, clinical, scoring and safety; the three professional records belong to that separate reviewer. Their creation is not illustrated here, and the administrator does not enter professional review records on the reviewer’s behalf.

Both versions use assessment code `demo-publish`, language English demo, edition Original practice 1, client respondent, minimum age 18 and no maximum age. Their original practice question and matching numeric scoring are fictional setup. The safety classification is a prepared non-risk-bearing fixture; no real questionnaire or client response is used. Confirm real reuse terms with a lawyer or the Data Protection Officer.

| Checked point | Original v1 | Newer v2 | Returned list |
| :--- | :--- | :--- | :--- |
| Prepared starting state | Draft | Draft | Both cards |
| First publication | Active | Draft | Both cards |
| Publish newer same-code version | Retained inactive with retirement timestamp | Active | v2 only |
| Explicit retirement of v2 | Retained inactive with retirement timestamp | Retained inactive with retirement timestamp | No cards |

Publishing a newer same-brand, same-code version automatically retires the earlier active version in this checked example. Retired versions are excluded from the refreshed administrator list. An absent card is not proof of deletion; both retained version rows and all eight review records are checked independently.

The native review lines contain private approver identifiers. They are checked without being pictured. The screenshots isolate the title, version state, risk-classification line, confirmation controls and notices.

## 2. Inspect publication controls for a reviewed original practice version

1. Open /admin/assessments with your existing Company administrator account. Under **Configured versions** find Demo publication v1 in Demo publication training.

2. Check the draft version, language and source edition. Read **Type ACTIVATE to publish this approved exact version**.

3. Identify **Publish and activate** without submitting it. Check the separate native risk-classification line.

The checked prepared v1 **Draft** offers a publication control. Reading it leaves both versions inactive and unpublished.

Both original practice versions and all eight review records are prepared operator fixtures. The native review lines contain private approver identifiers and are checked without being pictured. This is not a guide to creating professional review records.

## 3. Discard an unsent assessment publication confirmation by reloading

1. On the intended original v1 **Draft** enter **ACTIVATE** in its publication confirmation field.

2. Keep **Publish and activate** unsent. Typing the confirmation words does not publish the version.

3. Use browser Reload. Check the publication confirmation is blank and the same v1 **Draft** remains.

The unsent confirmation clears on reload. Neither version is published, and no publication request is sent.

This uses standard browser Reload. No in-app Cancel, discard dialog, saved draft confirmation or server rejection is demonstrated.

## 4. Correct an assessment publication confirmation that does not match

1. For this fictional validation exercise enter **REVIEW LATER** in the intended v1 publication confirmation field.

2. Select **Publish and activate**. Read **Required assessment fields or approval evidence are invalid.** Reload and check the original v1 **Draft** remains.

3. Replace the confirmation with **ACTIVATE** and leave it unsent. Recording publication is a separate task.

The mismatched attempt creates no publication. The corrected **ACTIVATE** entry remains unsent, with both original versions unchanged.

The error is generic. The checked attempt changes only the confirmation for an otherwise prepared eligible version. It does not establish every possible invalid field or eligibility error.

## 5. Publish the first reviewed original practice assessment version

1. Find the intended Demo publication v1 **Draft** and its exact language and source edition. Review records for this fictional original are prepared prerequisites.

2. Enter **ACTIVATE** in **Type ACTIVATE to publish this approved exact version**.

3. Select **Publish and activate**. After **Saved.**, use browser Reload and check the same v1 **Active** state and offered **Retire version** control.

The original v1 becomes **Active** with the exact stored publication actor, time and review references. The prepared v2 stays an unpublished **Draft**.

**Saved.** is immediate feedback. Fresh current-account reads and retained rows independently verify publication; no complete command ledger, client assignment, real instrument rights or clinical validity is demonstrated.

## 6. Discard an unsent assessment retirement confirmation by reloading

1. On the retained original v1 **Active** card enter **RETIRE** in **Type RETIRE to disable this version**.

2. Keep **Retire version** unsent. Typing the words does not retire the published version.

3. Use browser Reload. Check the retirement confirmation is blank and the same v1 remains **Active**.

The unsent retirement confirmation clears on reload without a retirement request. The publication and its review records remain unchanged.

This uses standard browser Reload. No in-app Cancel, discard dialog, retirement request or server rejection occurs on this path.

## 7. Correct an assessment retirement confirmation that does not match

1. For this fictional validation exercise enter **REVIEW LATER** in the original v1 retirement confirmation field.

2. Select **Retire version**. Read **You are not authorized for this assessment action.** Reload and check v1 remains **Active**.

3. Replace the confirmation with **RETIRE** and leave it unsent. Retirement is a separate task.

The mismatched retirement attempt leaves the published version unchanged. The corrected **RETIRE** value is entered but remains unsent.

The checked generic rejection follows a wrong confirmation while the same Company administrator account and grant remain valid. It does not demonstrate loss of the role or every authorization failure.

## 8. Publish a newer reviewed assessment version and retire the prior active version

1. Check Demo publication v1 is **Active** and Demo publication v2 is **Draft** under the same brand and assessment code. The newer version has its own prepared review records.

2. On Demo publication v2 enter **ACTIVATE** and identify its **Publish and activate** control.

3. Select **Publish and activate**. After **Saved.**, reload and check v2 **Active**. The earlier v1 is no longer returned in **Configured versions**.

Publishing v2 automatically retires the prior active same-code v1. Its stored publication metadata and review records remain; only v2 is returned as **Active**.

The earlier version is retained with a retirement timestamp and is excluded from fresh workspace reads. Its disappearance is not deletion. Other codes, brands, concurrent publication and existing client assignments are separate examples.

## 9. Retire the current published original practice assessment version

1. Find the retained Demo publication v2 **Active** card after the earlier replacement. Check the intended brand, code and version.

2. Enter **RETIRE** in **Type RETIRE to disable this version**.

3. Select **Retire version**. After **Saved.**, reload and read **No assessment definitions have been added.** The retired cards are excluded from this checked workspace.

The exact current v2 is retained as inactive with a retirement timestamp. Both publication records and all eight prepared review records remain stored.

The empty message describes this scoped workspace after its two versions retire. It does not establish global absence or deletion of assessment records. No client assignment, response, historical-use behavior, retry or reactivation is demonstrated.

## 10. Native results and evidence limits

Five native submissions comprise a mismatched publication confirmation rejected with the generic required-fields-or-evidence error, first publication, a mismatched retirement confirmation rejected with the generic authorization error, newer-version publication, and explicit retirement. The three accepted submissions retain the exact native request fields, response bodies, publication actor/time/review references and expected version changes. These checks do not establish a complete stored-command ledger.

Unsent publication and retirement confirmations clear on browser reload without requests. Both rejected attempts leave the complete template and review state unchanged; corrected confirmation values are captured still unsent. The generic retirement rejection does not mean the same account lost its administrator grant. Other invalid fields, missing reviews, age boundaries and changed accounts are separate paths.

After first publication v1 is Active and v2 remains Draft. Publishing v2 sets its own publication metadata and automatically retires the prior active same-brand/code v1. The old publication metadata and all reviews remain intact. Explicit retirement later changes only v2 active/retirement fields. Fresh current-account reads and full reload match the independently retained rows throughout.

After both versions retire the native list says **No assessment definitions have been added.** This describes the checked scoped list, not global absence or deletion. Existing client assignments, historical responses, new collection, actual clinical use, reactivation, replay, retries, concurrent requests, other brands/codes and service errors are not exercised.

Other checked templates, staff/identity, resource/policy, clinical/financial and client-assessment state remains unchanged. Normal signed-in activity and read-access audits are classified separately; the authentication database is not claimed unchanged. No private authentication values, raw approver identifiers, real instrument text or clinical answers are pictured. The isolated fictional setup and prepared reviews do not establish real clinical readiness.

Two exact source candidates, **Publish and activate** and **Retire version**, map to the corresponding checked tasks. Six additional preparation, confirmation and replacement paths preserve distinct outcomes. [Original draft creation](40-company-administrator-assessment-drafts.md), [source-rights review](41-company-administrator-assessment-rights.md) and professional review creation remain separate tasks.

## 11. Short task guides

- [Inspect publication controls for a reviewed original practice version](../decks/persona-features/0904-company-administrator-inspect-publication-controls-for-a-reviewed-original-practice-version.md)
- [Discard an unsent assessment publication confirmation by reloading](../decks/persona-features/0905-company-administrator-discard-an-unsent-assessment-publication-confirmation-by-reloading.md)
- [Correct an assessment publication confirmation that does not match](../decks/persona-features/0906-company-administrator-correct-an-assessment-publication-confirmation-that-does-not-match.md)
- [Publish the first reviewed original practice assessment version](../decks/persona-features/0907-company-administrator-publish-the-first-reviewed-original-practice-assessment-version.md)
- [Discard an unsent assessment retirement confirmation by reloading](../decks/persona-features/0908-company-administrator-discard-an-unsent-assessment-retirement-confirmation-by-reloading.md)
- [Correct an assessment retirement confirmation that does not match](../decks/persona-features/0909-company-administrator-correct-an-assessment-retirement-confirmation-that-does-not-match.md)
- [Publish a newer reviewed assessment version and retire the prior active version](../decks/persona-features/0910-company-administrator-publish-a-newer-reviewed-assessment-version-and-retire-the-prior-activ.md)
- [Retire the current published original practice assessment version](../decks/persona-features/0911-company-administrator-retire-the-current-published-original-practice-assessment-version.md)

## 12. Export rendering limitation

Converted PowerPoint previews can omit some persona labels or leading letters, including in summary headings. Independent rendering restores some fragments but does not resolve every omission; the checked missing text remains present in both editable PowerPoint and converted PDF text.

All 48 converted slides are reviewed with this open finding. Microsoft PowerPoint itself is not visually verified; use the browser HTML or browser-generated printable PDF when converted preview text is unclear.

---

← Previous: [Psychologist Patient-Result Release](47-psychologist-patient-result-release.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Brand Programs](49-company-administrator-brand-programs.md) →
