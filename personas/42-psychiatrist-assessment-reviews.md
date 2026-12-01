# Persona Guide 42: Psychiatrist Assessment Draft Reviews

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Psychiatrist Guide](03-psychiatrist-and-prescriber.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-42` · **Type:** How-to guide · **Audience:** Psychiatrist · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/professional/assessments` using your existing assigned Psychiatrist account and complete its required sign-in checks. Under **Draft assessment reviews**, identify the exact independently authored version before recording a decision. The checked account has one same-brand professional grant and a fictional verified Psychiatrist qualification. The account, grant, qualification, brand and three original practice drafts are operator setup; their creation is not demonstrated here.

These examples contain original nonclinical practice wording, no client answers and no real clinical measure. Recording an example does not establish real clinical validity, professional judgment, instrument reuse rights or a risk response workflow. Confirm real reuse terms with a lawyer or the Data Protection Officer. Rights and activation remain separate administrator actions; see [Company Administrator Assessment Rights](41-company-administrator-assessment-rights.md).

## 1. Identify the exact original practice version

| Draft in Demo review training | Code and version | Starting definition | Checked final state |
| :--- | :--- | :--- | :--- |
| Demo review form | `demo-review` v1 | Original practice scoring definition 1 | Separate clinical, scoring and not-risk-bearing safety records; no rights record |
| Demo unscored form | `demo-unscored` v1 | No scoring definition | Scoring recording disabled; no records |
| Demo safety form | `demo-safety` v1 | Matching original practice scoring definition 1 | Only a risk-bearing safety record; clinical and scoring remain separate |

All three use **English demo**, **Original demo 1**, one practice item and a different author from the reviewer. All remain inactive, unpublished and unretired. The template version **v1**, source-edition label **Original demo 1** and scoring `definitionVersion` string **"1"** are different values.

[JavaScript Object Notation (JSON)](../GLOSSARY.md) is the structured format in the read-only **Versioned scoring definition for review** disclosure. The complete original practice definition for **Demo review form** is:

```json
{
  "instrumentId": "demo-review",
  "instrumentVersion": "Original demo 1",
  "definitionVersion": "1",
  "status": "draft",
  "approvalReference": null,
  "items": [{"id": "item-1", "responseValues": [0, 1]}],
  "subscales": []
}
```

The original practice item is:

```json
{
  "id": "item-1",
  "prompt": "Pick a practice option.",
  "type": "single",
  "required": true,
  "options": [
    {"value": "0", "label": "Practice A"},
    {"value": "1", "label": "Practice B"}
  ]
}
```

The separate safety form’s definition uses `demo-safety` as its instrument ID. Its practice mapping and edition are otherwise the same. The unscored form has no stored definition. Recording a scoring review stores a separate review record; it does not change the JSON’s draft status or null approval reference, activate the template or create a client result.

## 2. Inspect an exact original assessment draft for professional review

1. Open **Reviews and drafts** with your existing assigned Psychiatrist account. Find **Draft assessment reviews** and the intended brand and original practice form.

2. Check the code, v1, English demo and Original demo 1. Read the practice question and both options. The displayed proposed risk classification is separate from the safety reviewer’s final choice.

3. Open **Versioned scoring definition for review**. Read the matching original rules before using any clinical, scoring or safety form. Rights and activation remain administrator actions.

The intended original draft, item text and scoring definition are identified. Reading them creates no review record and does not activate the form.

The account, same-brand professional grant, fictional verified Psychiatrist qualification, brand and three original v1 drafts are operator setup. The author is a different account. This example establishes interface behavior with original nonclinical practice content, not real clinical validity or professional judgment.

## 3. Recognize when draft scoring review is unavailable

1. Under **Draft assessment reviews** find Demo unscored form in Demo review training. Check its exact v1, language and source-edition label.

2. Open **Versioned scoring definition for review**. Read No scoring definition has been authored. Scoring approval remains blocked.

3. Read the separate explanation that an administrator must save a versioned scoring definition. **Record scoring approval** is disabled; do not substitute the clinical or safety form for scoring review.

The checked unscored draft has no scoring record, and the disabled control sends no scoring submission. The original draft remains inactive.

This is the native missing-definition restriction for the checked account and version. No administrator scoring save, forced submission, server rejection or automatic unblocking is demonstrated.

## 4. Discard an unsent clinical-use review by reloading

1. On Demo review form v1 find **Clinical-use review**. Enter Unsent reference in **Evidence/reference for this exact version**.

2. Enter **APPROVE** in **Type APPROVE after reviewing this exact version**. Keep the fields unsent; do not select **Record clinical approval** on this path.

3. Use your browser’s Reload. Check the same version and the blank clinical reference and confirmation fields.

The unsent clinical-use fields clear on reload without creating a review record. The same original v1 remains.

This uses standard browser Reload. No in-app Cancel, discard dialog or automatic saved draft is illustrated. Typing **APPROVE** alone does not record a decision.

## 5. Correct a clinical-use confirmation that does not match

1. On Demo review form v1 enter Demo clinical review as the fictional evidence reference. For this validation exercise enter **REVIEW LATER** instead of the required **APPROVE**.

2. Select **Record clinical approval**. Read **Approval evidence or review note is invalid.** The reference alone does not replace the exact confirmation.

3. Reload and check the retained original version. Re-enter Demo clinical review and **APPROVE**, leaving the corrected fields unsent. Recording is a separate task.

The mismatched confirmation creates no record. The corrected **APPROVE** value is prepared but remains unsent; the original draft stays unchanged.

The displayed rejection is generic. This checked attempt has the intended fictional reference and deliberately mismatched confirmation; it does not establish every validation or authorization outcome.

## 6. Replace a whitespace-only clinical-use review reference

1. For this validation exercise enter five spaces in the clinical **Evidence/reference for this exact version** field. A blank-looking reference is not review evidence.

2. Enter **APPROVE** and select **Record clinical approval**. Read **Check the approval type, reference, and safety classification.**

3. Reload and check the same original v1. Enter Demo clinical review and **APPROVE**, leaving the corrected entry unsent.

The whitespace-only attempt creates no record. A meaningful fictional reference replaces the spaces but remains unsent.

The picture cannot prove how many spaces were entered. The five-space request is checked independently. This reference rejection has different wording from the mismatched-confirmation error; the message still does not identify only one possible field.

## 7. Record clinical-use review for an original practice draft

1. Find Demo review form v1 and review its exact item text, language, source edition and original practice rules. In **Clinical-use review** enter Demo clinical review for this fictional exercise.

2. Type **APPROVE** after checking this exact version. Typing prepares the entry; selecting **Record clinical approval** records it.

3. Select **Record clinical approval**. Read the clinical review recorded notice, then reload. Check the same version; its clinical-use form is no longer offered while the scoring and safety forms remain.

One exact-version clinical-use record is retained. The original template and scoring definition remain unchanged, inactive and unpublished.

The notice is immediate feedback. Its stored actor, brand, version, type, evidence and timestamp match fresh current-account reads and reload. The retained native approver line contains a private identifier and is checked without being pictured. Metadata pictures support version identity, not an expanded record. This fictional exercise is not real clinical validation.

## 8. Record scoring review for an original practice definition

1. On Demo review form v1 open **Versioned scoring definition for review**. Check the original demo-review definition and its practice item mapping before using **Scoring review**.

2. Enter Demo scoring review and the exact confirmation **APPROVE** in the scoring form. The original definitionVersion 1 is a scoring-definition label, separate from template v1 and Original demo 1.

3. Select **Record scoring approval**. Read the scoring review recorded notice, then reload and check the same original version. The scoring form is no longer offered.

One scoring review is retained for the existing original rules. Recording does not change the rules, activate the draft or generate a client score.

The complete fictional definition is visible in the native disclosure and supplied in the persona guide. Stored actor/version/type/evidence and fresh reads match; the private native approver line is checked without being pictured. The notice is immediate feedback. No client response, real instrument scoring validity or patient result release is established.

## 9. Record a not-risk-bearing classification for an original practice draft

1. Find Demo review form v1 and its Proposed risk classification. The proposal is not the final recorded safety choice.

2. In **Safety workflow review** choose **Not risk-bearing after review**. Enter Demo safety review and **APPROVE** after reviewing this original fictional version.

3. Select **Record safety approval**. Read the safety review recorded notice, then reload. Check the same version and its not marked risk-bearing classification; the safety form is no longer offered.

The exact-version safety record retains the false risk-bearing choice. The original version remains inactive, with no rights record or activation.

The native proposal starts false and remains false here; the independently checked record distinguishes an actual safety decision from merely reading the original proposal. The private approver line is checked without being pictured. This exercise does not establish the clinical safety of a real instrument or configure a response workflow.

## 10. Record a risk-bearing flag on a separate original practice draft

1. Find Demo safety form v1, a separate original practice draft. Its proposal initially reads not marked risk-bearing; do not reuse another version’s review.

2. In **Safety workflow review** choose **Risk-bearing; requires approved response workflow**. Enter Demo risk flag only and **APPROVE** after checking this exact version.

3. Select **Record safety approval**. Read the recorded notice, then reload. Check the same v1 now displays risk-bearing; its clinical and scoring forms remain separate.

One safety record retains the true risk-bearing choice, and only that draft’s risk flag changes. It remains inactive, unpublished and unretired.

This is a fictional flag-selection exercise, not a clinical risk assessment or an approved response workflow. The selected option explicitly requires a response workflow; recording the flag does not configure one. Exact actor/version/evidence/choice and reload match independently, while private native approver text is checked without being pictured. No client answers, risk alert, responder action, rights or activation is demonstrated.

## 11. Evidence limits and separate workflows

Six native attempts have two rejected entries and four retained records. The mismatched clinical confirmation shows **Approval evidence or review note is invalid.** The five-space reference shows **Check the approval type, reference, and safety classification.** Both leave all original drafts and review records unchanged. The errors are distinct and neither identifies only one possible invalid field. The blank-looking picture cannot prove the count of spaces; the request is checked independently. Corrected fields are pictured while still unsent, before later recording.

The four successful entries retain the exact actor, company, brand, version, review type, reference, timestamp and safety choice. Independent stored rows, fresh current-account workspace reads and full reload match. Each recorded form is no longer offered for that version. Native retained paragraphs contain private approver identifiers and are checked without being pictured. The recorded notices are immediate feedback; retained metadata pictures support version identity rather than showing expanded review records. No complete command ledger, separate confirmation dialog or direct inspection of submission response bodies is claimed.

The not-risk-bearing example starts and ends with a false proposal; the separate stored safety record establishes that a decision was recorded. The other safety example changes only its own draft’s risk flag from false to true and retains that choice after reload. **Risk-bearing; requires approved response workflow** does not configure or establish such a workflow. No client response, actual risk alert, responder action or real clinical safety determination is demonstrated.

Other templates, staff/identities, resources/policies, clinical/financial and client-assessment assignments/submissions/reviews remain unchanged. Four intentional review records and one draft risk-flag update occur; the entire database is not claimed unchanged. Normal signed-in session activity is classified separately.

The original Psychiatrist **Reviews and drafts** source candidate maps only to exact-draft inspection here. The inventory’s generic **Record approval** label omits the dynamic type; its candidate maps to the checked clinical-use task, with scoring and the two safety choices documented separately. Patient-response observations, comparable progress, GAD-7 result release/revocation, other personas, eligibility/authorization boundaries, conflicts, repeat submissions, service errors, rights, activation and retirement remain separate tasks. The existing [assigned-assessment observations guide](../decks/persona-features/0061-psychotherapist-save-observations-on-an-assigned-assessment.md) illustrates a different role and task.

The separate [Psychologist Assessment Draft Reviews](43-psychologist-assessment-reviews.md) guide checks these original practice tasks with a distinct account and verified Psychologist qualification. A shared interface alone does not establish another role’s actual access.

## 12. Short task guides

- [Inspect an exact original assessment draft for professional review](../decks/persona-features/0857-psychiatrist-inspect-an-exact-original-assessment-draft-for-professional-review.md)
- [Recognize when draft scoring review is unavailable](../decks/persona-features/0858-psychiatrist-recognize-when-draft-scoring-review-is-unavailable.md)
- [Discard an unsent clinical-use review by reloading](../decks/persona-features/0859-psychiatrist-discard-an-unsent-clinical-use-review-by-reloading.md)
- [Correct a clinical-use confirmation that does not match](../decks/persona-features/0860-psychiatrist-correct-a-clinical-use-confirmation-that-does-not-match.md)
- [Replace a whitespace-only clinical-use review reference](../decks/persona-features/0861-psychiatrist-replace-a-whitespace-only-clinical-use-review-reference.md)
- [Record clinical-use review for an original practice draft](../decks/persona-features/0862-psychiatrist-record-clinical-use-review-for-an-original-practice-draft.md)
- [Record scoring review for an original practice definition](../decks/persona-features/0863-psychiatrist-record-scoring-review-for-an-original-practice-definition.md)
- [Record a not-risk-bearing classification for an original practice draft](../decks/persona-features/0864-psychiatrist-record-a-not-risk-bearing-classification-for-an-original-practice-draft.md)
- [Record a risk-bearing flag on a separate original practice draft](../decks/persona-features/0865-psychiatrist-record-a-risk-bearing-flag-on-a-separate-original-practice-draft.md)

---

← Previous: [Company Administrator Assessment Rights](41-company-administrator-assessment-rights.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
