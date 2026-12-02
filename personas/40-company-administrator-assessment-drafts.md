# Persona Guide 40: Company Administrator Assessment Drafts

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company Administrator Read-Access Audit](39-company-administrator-read-audit.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-40` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Open `/admin/assessments` with your existing Company administrator account and verified [multi-factor authentication (MFA)](../GLOSSARY.md). The fictional account has one company-wide administrator grant and no clinical qualification. The account, grant and empty Demo assessment training brand are operator setup, separate from the native draft tasks below.

These examples use one original fictional practice question, never a real clinical instrument, proprietary question text or client answers. Saving a draft or its scoring rules leaves the form inactive. Rights, clinical, scoring and safety reviews remain pending for its exact version. The proposed non-risk-bearing classification is not a final safety decision.

## 1. Keep the form identity and scoring definition together

[JavaScript Object Notation (JSON)](../GLOSSARY.md) is the structured text format used by **Question items (JSON)** and **Scoring rules (JSON)**. Correct syntax alone does not establish valid content, clinical use or rights to a real measure.

| Field or state | Checked original training example |
| :--- | :--- |
| **Brand** | Demo assessment training, explicitly selected |
| **Assessment code** | `demo-original-training`, reused for the unreviewed revision |
| **Display title** | Demo original training form, then Demo revised training form |
| **Language/version label** | English training version |
| **Form/source edition** | Original fictional edition 1 |
| **Respondent** and age | Client; minimum 18; no maximum |
| **Repeat policy** | Once per client/version |
| Original item | One nonclinical practice question; Practice A and Practice B use numeric values 0 and 1 |
| Scoring identity | `instrumentId` matches the code; `instrumentVersion` matches the edition |
| Draft scoring | `status` is `draft`; `approvalReference` is `null`; `item-1` allows 0 and 1; no subscales |
| Retained state | One inactive v1 Draft; all four reviews pending |

### Original practice JSON

The following is the original fictional item text used in the checked example. It is a practice interaction, not a clinical measure or client answer.

```json
[
  {
    "id": "item-1",
    "prompt": "Which practice button would you select?",
    "type": "single",
    "required": true,
    "options": [
      {"value": "0", "label": "Practice A"},
      {"value": "1", "label": "Practice B"}
    ]
  }
]
```

Use this matching fictional draft scoring definition only for that original practice form. Object key order and formatting can change on reload without changing the retained values.

```json
{
  "instrumentId": "demo-original-training",
  "instrumentVersion": "Original fictional edition 1",
  "definitionVersion": "1",
  "status": "draft",
  "approvalReference": null,
  "items": [{"id": "item-1", "responseValues": [0, 1]}],
  "subscales": []
}
```

The account has one company, so the native page shows no **Company** selector. Multiple-company switching is a separate path. The source-pack area is not used in these examples.

## 2. Review assessment setup and the exact-version activation gate

1. Open **Assessment versions** with your existing verified Company administrator account.

2. Read **Assessment activation gate**. Source/rights review belongs here; a verified same-brand professional separately records clinical, scoring and safety reviews. Never enter client answers on this setup page.

3. In **Create a draft version** select the intended **Brand**. This example uses Demo assessment training. The checked account has one company, so it has no Company selector.

You have identified the custom draft area, selected its brand and read the separate exact-version review requirements. Reading does not create a form or activate one.

The account, administrator grant and empty training brand are operator setup. The guide uses an original fictional practice form. Source-pack loading, proprietary instrument wording and real clinical eligibility are separate scenarios.

## 3. Discard an unsent original assessment draft by reloading

1. Select the intended **Brand** and enter fictional **Display title**, **Form/source edition** and **Source reference and usage-rights context** values.

2. Enter the original practice **Question items (JSON)**. Keep this draft unsent; do not select **Save draft** for this path.

3. Use your browser’s Reload. Check that **Display title** and **Assessment code** are blank again. The prepared unsent values are not a saved definition.

The checked reload clears the unsent custom form without an assessment submission or a stored draft for this training brand.

The browser’s standard Reload is used. There is no in-app Cancel or discard-confirmation dialog in this example. Other browser recovery behavior is not established.

## 4. Correct question-item JSON syntax before saving a draft

1. Complete the other required original practice fields, then enter the incomplete value [ in **Question items (JSON)**. This is deliberately invalid syntax for the training example.

2. Select **Save draft**. The form checks JSON syntax before sending an assessment submission.

3. Read **Items must be valid JSON.** Replace the incomplete value with the original fictional practice items. Correcting the text does not save it; saving is a separate task.

The native syntax error appears without submitting or storing a new draft. The corrected original item text is ready for a separate **Save draft** action.

JSON means JavaScript Object Notation. This demonstrates syntax validation only. Valid JSON can still fail required-field or server validation; those other failures are separate paths.

## 5. Save an original fictional assessment as an inactive draft

1. Under **Create a draft version** select **Brand** and enter **Assessment code**, **Display title**, **Language/version label** and **Form/source edition** for your original fictional form.

2. Enter **Source reference and usage-rights context** and **Question items (JSON)**. The example has one original practice question with numeric option values 0 and 1. It uses **Client**, minimum age 18, no maximum, **Once per client/version** and an unchecked proposed risk-bearing classification.

3. Select **Save draft**. Find the matching title under **Configured versions**, then use your browser’s Reload and read its v1 and **Draft** status.

The original form is stored as one inactive v1 **Draft** with all four reviews pending. Saving does not publish it, establish clinical validity or finalize its risk classification.

The fictional source context describes only this original training content. It is not permission to reuse a real instrument. This direct save has no separate native review confirmation or illustrated full command ledger.

## 6. Revise an unreviewed draft while retaining its version

1. Find the existing original practice form under **Configured versions** and confirm it is still a **Draft** with no review records.

2. In **Create a draft version** select the same **Brand** and **Assessment code**. Re-enter all required fields, with the revised **Display title** and **Instructions**. Do not assume the card automatically fills the create form.

3. Select **Save draft**. Reload the page and check the revised title and the same v1 **Draft** status.

The checked unreviewed draft retains the same stored identity and v1 while its title and instructions change. All four reviews remain pending.

This same-version result applies to the checked unpublished, unretired draft with zero review records. Source behavior creates another version after any review; that reviewed-version path is not demonstrated here.

## 7. Correct scoring JSON syntax without changing the saved draft

1. Find the intended revised **Draft** under **Configured versions**. Use its **Scoring rules (JSON)** editor in **Versioned scoring definition**.

2. Enter the deliberately incomplete value [ and select **Save scoring definition**.

3. Read **Scoring definition must be valid JSON.** Replace it with the original fictional draft scoring definition. Keep its code and edition matched to this exact form.

The syntax error appears before an assessment submission. The saved form and its absent scoring definition remain unchanged; corrected editor text is still unsaved.

JSON means JavaScript Object Notation. This is a syntax example, not proof that arbitrary parsed JSON is valid scoring. Real instruments require their exact edition, usage rights and professional review.

## 8. Save fictional draft scoring for the matching form version

1. Find the intended revised original form under **Configured versions**. Keep its **Assessment code** and **Form/source edition** in view when preparing its scoring definition.

2. Enter **Scoring rules (JSON)** with instrumentId matching the code, instrumentVersion matching the edition, status draft and approvalReference null. The example maps item-1 to its actual numeric options 0 and 1 and has no subscales.

3. Select **Save scoring definition**, then use your browser’s Reload. Read the retained rules in the same draft’s editor and check its **Draft** status.

The matching fictional scoring definition is retained on the same inactive v1 **Draft**. Rights, clinical, scoring and safety reviews are still pending; no client response is scored or collected.

JSON means JavaScript Object Notation. The independent stored definition and current-account workspace match the submitted fields. This is draft configuration, not professional review, clinical interpretation or a full stored-command ledger.

## 9. Check that a configured draft remains inactive while reviews are pending

1. Find the intended revised original form under **Configured versions**. Read **Draft** and the proposed non-risk-bearing classification, which is still pending professional safety review.

2. Read **Approval status**: rights, clinical, scoring and safety are all pending for this exact version. Saving draft scoring does not record a scoring review.

3. Read the message that activation stays locked until the four exact-version records exist. Use your browser’s Reload and check that the same v1 still reads **Draft**.

The form and its saved scoring stay inactive. The checked card has no **Publish and activate** or **Retire version** control while the required review records are absent.

This checks the visible pending-review gate and stored inactive state. It does not attempt a forged activation request, record rights or professional review, publish, retire or establish real clinical readiness.

## 10. Evidence limits and separate reviews

Three direct native submissions create the original draft, revise that same unreviewed definition and save its matching draft scoring. The two draft saves return successful creation responses; the scoring save returns success. Sent fields match the independent stored version and fresh current-account workspace, including after full reload. The revised draft keeps the same stored identity and v1 because it has no review records. No complete stored-command ledger or separate review confirmation is claimed. Submission response bodies are not inspected directly; current-account workspace read payloads are checked.

The native scoring editor formats retained JSON after reload and can reorder object keys. The complete parsed retained value matches the saved definition. Separate native keyboard beginning/end views show portions of the narrow item, source-context and scoring editors; they do not imply that every JSON line fits in one picture. No editor size or styling is changed. Narrow single-line inputs can clip their final characters; the complete code, language and edition are readable in retained version metadata, and the complete titles appear on the saved cards.

The unsent browser Reload and the two malformed-JSON syntax attempts create no assessment submission. The invalid item syntax leaves no stored draft; invalid scoring syntax leaves the existing draft and its absent scoring definition unchanged. Correcting editor text alone does not save it. This does not cover every parsed-JSON, required-field, age, authorization, conflict or service-error outcome.

The final stored form remains inactive, unpublished and unretired. All four exact-version review types remain pending. **Publish and activate** and **Retire version** are absent from the checked draft card. The proposed non-risk-bearing checkbox is not a completed professional safety review. No rights review, professional review, source-pack load, real clinical scoring, client answer collection, assignment, activation or retirement occurs.

Other brands/templates, staff access, identities, resources, policies, clinical/financial records, review records and client-assessment assignments/submissions remain unchanged. Normal signed-in session activity is classified separately. Original draft and scoring configuration are intentional changes; the whole database is not claimed unchanged.

The source requires separate rights, clinical, scoring and safety records for an exact version before activation. Reviewed-version editing, professional review, rights recording, eligibility boundaries, activation and retirement require their own checked persona/task examples. For real instrument reuse terms or legal questions, confirm with a lawyer or the Data Protection Officer.

Three raw Company administrator candidates map to read, Save draft and Save scoring definition. Five additional tasks cover unsent reload, the two syntax errors, an unreviewed revision and the retained review gate. Other source candidates remain pending. The whole-repository official Elephant-Goldfish review remains after coverage completion.

The separate [Company Administrator Assessment Rights](41-company-administrator-assessment-rights.md) guide checks an original-form rights record, the reviewed-scoring restriction and creation of a separate unreviewed v2. Its prepared practice definition is a separate synthetic example.

## 11. Short task guides

- [Review assessment setup and the exact-version activation gate](../decks/persona-features/0842-company-administrator-review-assessment-setup-and-the-exact-version-activation-gate.md)
- [Discard an unsent original assessment draft by reloading](../decks/persona-features/0843-company-administrator-discard-an-unsent-original-assessment-draft-by-reloading.md)
- [Correct question-item JSON syntax before saving a draft](../decks/persona-features/0844-company-administrator-correct-question-item-json-syntax-before-saving-a-draft.md)
- [Save an original fictional assessment as an inactive draft](../decks/persona-features/0845-company-administrator-save-an-original-fictional-assessment-as-an-inactive-draft.md)
- [Revise an unreviewed draft while retaining its version](../decks/persona-features/0846-company-administrator-revise-an-unreviewed-draft-while-retaining-its-version.md)
- [Correct scoring JSON syntax without changing the saved draft](../decks/persona-features/0847-company-administrator-correct-scoring-json-syntax-without-changing-the-saved-draft.md)
- [Save fictional draft scoring for the matching form version](../decks/persona-features/0848-company-administrator-save-fictional-draft-scoring-for-the-matching-form-version.md)
- [Check that a configured draft remains inactive while reviews are pending](../decks/persona-features/0849-company-administrator-check-that-a-configured-draft-remains-inactive-while-reviews-are-pendi.md)

---

← Previous: [Company Administrator Read-Access Audit](39-company-administrator-read-audit.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Short Deck Library](../decks/04-persona-feature-library.md) →
