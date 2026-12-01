# Persona Guide 41: Company Administrator Assessment Rights

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Assessment Drafts](40-company-administrator-assessment-drafts.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-41` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/assessments` with your existing Company administrator account and verified [multi-factor authentication (MFA)](../GLOSSARY.md). The checked fictional account has one company-wide administrator grant and no clinical qualification. The account, grant, Demo rights training brand and original scored v1 are operator setup. Their creation is separate from these rights-record tasks; use the [assessment draft guide](40-company-administrator-assessment-drafts.md) for the native original-draft workflow.

The form uses one original nonclinical practice question. No real instrument wording, client answers, clinical interpretation or real instrument reuse permission is established. A rights record remains separate from professional clinical, scoring and safety reviews. Confirm real reuse terms with a lawyer or the Data Protection Officer.

## 1. Distinguish the three version fields

[JavaScript Object Notation (JSON)](../GLOSSARY.md) is the structured text format used by the item and scoring editors. The same edition label can remain on two separate draft versions; a scoring definition version is another distinct value.

| Field or state | Checked original practice example |
| :--- | :--- |
| **Brand** and **Assessment code** | Demo rights training and `demo-rights` |
| Original title | Demo rights form |
| Revised title | Demo revised rights |
| Draft version number | v1 original; a distinct v2 after the original rights record |
| Language and source edition | English demo and Original demo 1, retained on both versions |
| Original scoring `definitionVersion` | String `"1"`, retained after a rejected edit to string `"2"` |
| Rights reference | Demo original only, for this fictional original practice content |
| Original v1 after rights recording | One rights record; clinical, scoring and safety reviews pending; inactive Draft |
| New v2 | No scoring or reviews; inactive Draft; grey editor placeholder is not saved rules |

### Original practice items and scoring

The original fictional item JSON used for the prepared v1 and re-entered for v2 is:

```json
[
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
]
```

The prepared original v1 has this matching draft scoring definition:

```json
{
  "instrumentId": "demo-rights",
  "instrumentVersion": "Original demo 1",
  "definitionVersion": "1",
  "status": "draft",
  "approvalReference": null,
  "items": [{"id": "item-1", "responseValues": [0, 1]}],
  "subscales": []
}
```

The rejected scoring exercise changes only `definitionVersion` to the string `"2"`. It does not alter the brand, code, edition or item mapping. Formatting and object-key order can change on reload without changing the retained parsed values. The new v2 starts without a stored scoring definition; its placeholder does not copy the old rules.

## 2. Inspect source-rights review for an original assessment draft

1. Open **Assessment versions** with your verified Company administrator account. Under **Configured versions** find the intended original practice form, brand and v1 **Draft**.

2. Find **Record source/rights review** on that card. Review **Terms or permission reference** and the instruction to type **APPROVE RIGHTS** after checking the exact version and language.

3. Read all four pending review types and the activation message. A source-rights record is separate from professional clinical, scoring and safety reviews.

You have identified the source-rights form for the intended original v1 **Draft**. Reading the form does not record rights or activate the version.

The fictional account, administrator grant, brand and original scored v1 are operator setup. This example uses original nonclinical practice content. It does not establish permission to reuse a real instrument or demonstrate real clinical readiness.

## 3. Discard an unsent source-rights entry by reloading

1. On the intended draft enter the fictional **Terms or permission reference** and **APPROVE RIGHTS** in the confirmation field.

2. Keep these values unsent. Do not select **Record rights approval** for this path.

3. Use your browser’s Reload. Check that the reference and confirmation fields are blank again and the same v1 **Draft** remains.

The checked reload clears the unsent rights fields without recording a review. All four review types remain pending.

This uses standard browser Reload. There is no illustrated in-app Cancel or discard-confirmation dialog, and entering the confirmation words alone does not save a record.

## 4. Correct a source-rights confirmation that does not match

1. On the intended v1 **Draft** enter the fictional reference Demo original only. For this validation exercise enter **REVIEW LATER** instead of the required **APPROVE RIGHTS**.

2. Select **Record rights approval**. The confirmation must match the exact words required by the form.

3. Read **Required assessment fields or approval evidence are invalid.** Reload and check the same v1 **Draft** and four pending reviews. Re-enter Demo original only and **APPROVE RIGHTS**, leaving the corrected entry unsent. Recording is a separate task.

The mismatched confirmation creates no rights record. The corrected **APPROVE RIGHTS** value is entered but remains unsent; the original draft stays unchanged.

The error is generic and does not identify a single invalid field. This checked attempt has the correct fictional reference and a deliberately different confirmation. Other invalid values and access errors are separate paths.

## 5. Replace a whitespace-only source-rights reference

1. On the intended v1 **Draft** enter five spaces in **Terms or permission reference** for this validation exercise. The field looks blank; whitespace is not evidence.

2. Enter **APPROVE RIGHTS** and select **Record rights approval**. The exact confirmation does not replace the required meaningful reference.

3. Read **Required assessment fields or approval evidence are invalid.** Reload and check the same v1 **Draft** and four pending reviews. Replace the spaces with Demo original only, re-enter **APPROVE RIGHTS** and leave the corrected entry unsent.

The whitespace-only attempt creates no rights record. Demo original only replaces the blank-looking reference but is still unsent; the draft stays unchanged.

The picture shows a blank-looking field; it cannot visually prove a count of spaces. The checked entry contains five spaces and reaches the server’s trimmed-reference validation. The displayed error is generic.

## 6. Record source-rights review for an original fictional draft

1. Find the intended original v1 **Draft** and review its language, edition and original practice content. Enter Demo original only in **Terms or permission reference** for this fictional exercise.

2. Type **APPROVE RIGHTS** after checking this exact version. Typing prepares the entry. It is saved only when you select **Record rights approval**; professional reviews remain separate.

3. Select **Record rights approval**. After the saved notice, use your browser’s Reload. Check the retained v1 **Draft** and the still-pending clinical, scoring and safety reviews.

One rights record is retained for the original version and its source-rights form is no longer shown. The form stays inactive with the other three reviews pending.

The exact stored actor, company, brand, version and reference are checked independently. The native rights line contains a private approver identifier and is checked without being pictured. The **Saved.** notice is immediate feedback, not an expanded record. This fictional entry does not establish rights to a real instrument; confirm real reuse terms with a lawyer or the Data Protection Officer.

## 7. Keep reviewed scoring unchanged after a rejected edit

1. Find the original v1 **Draft** after its rights record. It still has an editable **Scoring rules (JSON)** field, although reviewed scoring changes are protected.

2. For this validation exercise change only definitionVersion from "1" to "2" in the matching original scoring JSON and select **Save scoring definition**.

3. Read **You are not authorized for this assessment action.** Use your browser’s Reload and check that the original version and stored scoring definition 1 remain. Create a separate draft version for intentional reviewed-content changes.

The scoring change is rejected. The original scoring, rights record and v1 **Draft** remain unchanged after reload.

JSON means JavaScript Object Notation. This checked generic rejection enforces the reviewed-version restriction; the same administrator session and grant remain valid. The native editor and save control remain visible, so their presence does not guarantee that a reviewed change can be saved. This does not demonstrate every authorization failure.

## 8. Create a separate draft after a version has a rights record

1. Find the original v1 **Draft** with its retained rights record. Its content and scoring remain those of the original version with the rights record.

2. In **Create a draft version** select the same **Brand** and **Assessment code**. Re-enter all required original practice fields with the revised **Display title** and **Instructions**. The existing card does not automatically fill this form.

3. Select **Save draft**. Reload and find the revised v2 **Draft** with all four reviews pending. Compare it with the retained original v1; its earlier rights record remains attached to v1.

A distinct inactive v2 **Draft** is created. It starts without scoring or review records, while every original v1 field and its rights record remain unchanged.

The same-brand, same-code version split is checked after the earlier rights record. The new version does not inherit that review or its scoring definition. Publishing, professional review, retirement, other version histories and concurrent edits are separate tasks.

## 9. Evidence limits and retained review records

Five native attempts include three rejections and two accepted submissions. The mismatched confirmation and five-space reference each show the generic required-fields-or-evidence error and create no rights record. The accepted rights entry matches the exact stored actor, company, brand, version and reference, including its retained timestamp, fresh current-account workspace and full reload. No complete stored-command ledger or separate dialog confirmation is claimed. Submission response bodies are not inspected directly; current-account workspace read payloads are checked.

After rights recording, the native rights form disappears from the original card and its rights line contains a private approver identifier. That line is checked without being pictured. **Saved.** is immediate feedback. Retained title/version pictures and the separately pictured clinical, scoring and safety pending labels support the checked outcome without exposing the identifier. They are not a picture of an expanded rights record.

The original scoring editor and **Save scoring definition** remain visible after the rights record. The checked change to definition version `"2"` is rejected with **You are not authorized for this assessment action.** The same administrator session, grant and current-account reads remain valid. Reload restores the exact original definition `"1"`; the original rights record and every original template field remain unchanged. A visible editor is not a guarantee that a reviewed change can be saved.

Re-entering the same brand/code with revised title/instructions creates a new stored identity and v2 after the rights record. All original v1 fields, original scoring and the exact rights record remain unchanged. The new v2 has no review records and no stored scoring definition. Its empty editor shows grey placeholder text, which must not be treated as inherited or saved rules. Both versions remain inactive, unpublished and unretired; neither card offers activation or retirement in this checked state.

The two correction guides end with the actual corrected reference/confirmation captured in the still-unsent state before the later recording action. Their earlier all-pending pictures remain supporting close-ups. Editing these fields alone creates no rights record.

The blank-looking reference picture cannot establish a space count on its own. The checked input contains five spaces; its rejection is verified independently. The generic error does not identify a particular field, and the generic scoring rejection does not establish loss of the account’s role. Other malformed values, denied scopes, changed accounts, conflicts, service errors and other version histories need separate checked examples.

Narrow JSON editors show portions through native keyboard beginning/end views. The complete original fictional items/scoring are supplied above. No editor style, size or values are changed to manufacture a result. Private authentication, raw approver identifiers, real measure wording and clinical answers are not pictured.

Other templates, staff/identities, resources/policies, clinical/financial records and client-assessment assignments/submissions/reviews remain unchanged. The two accepted rights/new-draft changes are intentional; the whole database is not claimed unchanged. Normal signed-in session activity is classified separately. Professional review, source-pack loading, clinical validity, real instrument rights, client assignment, activation and retirement are not demonstrated.

Only the raw **Record rights approval** candidate maps to this checked recording task. Six additional tasks preserve distinct read, unsent, validation, scoring-lock and version-split outcomes; existing read/save/scoring source mappings are not reused. The whole-repository official Elephant-Goldfish review remains after coverage completion.

The separate [Psychiatrist Assessment Draft Reviews](42-psychiatrist-assessment-reviews.md) guide illustrates exact-version clinical, scoring and two safety choices on independently authored original practice drafts. It does not establish all professional roles or real clinical validity.

## 10. Short task guides

- [Inspect source-rights review for an original assessment draft](../decks/persona-features/0850-company-administrator-inspect-source-rights-review-for-an-original-assessment-draft.md)
- [Discard an unsent source-rights entry by reloading](../decks/persona-features/0851-company-administrator-discard-an-unsent-source-rights-entry-by-reloading.md)
- [Correct a source-rights confirmation that does not match](../decks/persona-features/0852-company-administrator-correct-a-source-rights-confirmation-that-does-not-match.md)
- [Replace a whitespace-only source-rights reference](../decks/persona-features/0853-company-administrator-replace-a-whitespace-only-source-rights-reference.md)
- [Record source-rights review for an original fictional draft](../decks/persona-features/0854-company-administrator-record-source-rights-review-for-an-original-fictional-draft.md)
- [Keep reviewed scoring unchanged after a rejected edit](../decks/persona-features/0855-company-administrator-keep-reviewed-scoring-unchanged-after-a-rejected-edit.md)
- [Create a separate draft after a version has a rights record](../decks/persona-features/0856-company-administrator-create-a-separate-draft-after-a-version-has-a-rights-record.md)

---

← Previous: [Company Administrator Assessment Drafts](40-company-administrator-assessment-drafts.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
