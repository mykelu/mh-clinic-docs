# Persona Guide 26: Company and Brand Color Themes

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Brand Public Profiles](25-company-brand-profiles.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-26` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) for the intended company. Open `/admin/brand-portals` and check **Brand portal profiles**. The fictional account has one company-wide administrator grant and no clinical qualification. Company theme and individual brand themes are separate editor scopes; inspecting one brand does not reduce that authority.

The editor checks four text colors: Primary and Accent on Light background and Dark background. Each must meet its 4.5:1 contrast minimum. A passing editor palette is not a whole-page accessibility audit, visitor-page demonstration or publication.

## 1. Read default brand theme colors without saving

1. Open **Brand portal profiles** with your existing verified Company administrator account. Find the intended fictional brand and select **Edit brand theme**. The company-wide grant still covers the company; this editor targets one brand.

2. Read the minimum 4.5:1 contrast note. Inspect **Primary** and **Accent** under **Light background**, including **Lightness**, **Chroma**, **Hue** and the contrast feedback. When no palette is saved, the editor displays its built-in defaults.

3. Inspect **Primary** and **Accent** under **Dark background**. Reload, reopen **Edit brand theme** and check the same default values. No theme save occurs; reading records scoped access-audit entries.

The exact brand still has no saved palette after reload. Its editor displays the built-in defaults; seeing editable defaults does not create a saved theme. The contrast requirement is illustrated here; the walkthrough and original gallery show the actual color fields.

This is an authenticated editor read. It does not demonstrate visitor-page colors, publication, company-to-brand inheritance, a logo or changes to public identity fields.

## 2. Correct an unsent low-contrast brand color and discard it

1. In **Edit brand theme**, use **Light background** and **Primary**. Set **Chroma** to 0, **Hue** to 0 and **Lightness** to 100. The chosen values show 1.00:1 contrast, below the editor’s 4.5:1 minimum. The sample uses an **Accessible alternative preview**, while **Save theme** stays disabled; no save request is sent.

2. Select **Use accessible primary color**. The native suggestion changes this example to **Lightness** 40, **Chroma** 0 and **Hue** 0. Its contrast passes the editor’s check and **Save theme** is enabled, but the correction is still an unsent draft.

3. Select **Close brand theme** and reopen **Edit brand theme**. The original built-in values return because the suggested correction was not saved. No theme request or theme-history entry is created.

Reopening restores the initial default primary color rather than the unsent correction. The low-contrast state blocked Save; using the suggestion only corrected local fields. Read audits still occur, while theme-save history remains empty.

This checks one low-contrast light-primary draft and its normal close/reopen. It does not establish whole-page accessibility, server rejection, a saved invalid theme, conflicts or uncertain-result recovery.

## 3. Save a separate brand palette with valid contrast

1. Select **Edit brand theme** for the intended fictional branch. Check the saved or default color fields before editing. Company theme and brand public identity have separate controls.

2. Set both **Light background** colors to **Lightness** 40, **Chroma** 0 and **Hue** 0. Set both **Dark background** colors to **Lightness** 80, **Chroma** 0 and **Hue** 0. Check that all four contrast values meet the editor’s 4.5:1 minimum and enter a fictional **Change reason**.

3. Select **Save theme** directly. Check **Theme saved.** Reload and reopen **Edit brand theme**; check the retained **Primary** and **Accent** values in both modes. This saves the brand palette without saving the company palette.

Reloading and reopening retain all four chosen brand colors. Check **Primary** and **Accent** under both backgrounds; the retained dark **Primary** example is shown here. The separate company palette stays unchanged.

The palette is a neutral fictional training example. No visitor-page appearance, publication, logo or public identity change is demonstrated. The editor’s four color checks are not a whole-page accessibility audit.

## 4. Restore default brand colors after a saved palette

1. Open **Edit brand theme** for the fictional branch with the separately checked saved palette. Verify the current values before resetting. **Restore default colors** is offered only while a palette is saved.

2. Enter a fictional **Change reason** and select **Restore default colors**. This action submits directly; it is a separate save of an empty palette configuration, not an unsent editor close.

3. Check **Default colors restored.** Reload and reopen **Edit brand theme**. The built-in **Primary** and **Accent** defaults appear in both modes, and **Restore default colors** is no longer offered for this empty configuration.

Reloading retains the empty brand palette configuration, and the reopened editor displays its built-in defaults. The separate company palette stays unchanged. Restoring defaults is a saved change; closing an unsent editor is not.

Empty saved configuration does not prove company-theme inheritance or visitor delivery. This example does not test replay, conflicting versions, failed resets or uncertain-result retry.

## 5. Save the company palette separately from a brand palette

1. On **Brand portal profiles**, select **Edit company theme** for the intended company. This company-level editor is separate from **Edit brand theme** on each brand card. Your administrator authority remains company-wide.

2. Use a fictional neutral company palette: Light **Primary** 35 and **Accent** 30; Dark **Primary** 85 and **Accent** 90. Set **Chroma** and **Hue** to 0 for all four colors. Check their contrast and enter a fictional **Change reason**.

3. Select **Save theme** directly and check **Theme saved.** Reload and reopen **Edit company theme**. Check the retained company **Primary** and **Accent** values in both modes. The separate fictional brand’s saved theme state stays unchanged.

Reloading and reopening retain the chosen company colors in both background modes. The company’s retained dark **Primary** color is illustrated here. The separate brand remains reset and is not changed by this company save.

This does not demonstrate applying company colors to brands, changing a visitor page, saving company identity fields or publishing content. The exact company and brand theme records are separate scopes.

## 6. Restore default company colors without changing the brand theme

1. Select **Edit company theme** for the intended company with the separately checked saved palette. Verify that this is the company editor before resetting; brand theme controls are separate.

2. Enter a fictional **Change reason** and select **Restore default colors** in the company editor. This directly saves an empty company palette configuration and records a separate history entry.

3. Check **Default colors restored.** Reload and reopen **Edit company theme**. Built-in defaults return in both modes. The fictional brand’s separate empty palette and revision remain unchanged by the company reset.

Reloading retains the empty company palette configuration, and its editor displays built-in defaults again. The separately reset brand stays unchanged. Other themes, identity profiles, access grants and publications are preserved.

These are editor-state and stored-theme checks. No visitor appearance, publication, inheritance, full accessibility audit, conflicting save or uncertain-command recovery is inferred.

## 7. Evidence limits

The exact Company administrator uses native password/authenticator verification. Four direct theme submissions save and reset one fictional brand palette, then save and reset the separate company palette. Each native response succeeds, and the client verifies its new revision before showing the saved or restored notice. Stored history scopes, before/after palettes, reasons and request digests match the native requests. Fresh reads, page reload and reopened fields retain the intended state. Theme history stores result fields and a request digest, not a full command/receipt document; submission response bodies are not inspected directly by the capture.

The low-contrast light-primary example shows an accessible alternative sample while the selected values remain invalid and Save is disabled. Using the suggestion corrects local values only. Closing and reopening discards that unsent correction; no theme save or theme-history entry occurs. Reads still create scoped access-audit entries.

Brand saves/resets preserve company theme state, and company saves/resets preserve brand theme state. Other themes, public identity profiles, grants, existing clinical snapshots and landing-page publications stay unchanged. Note, note-version and appointment tables remain empty, so populated clinical records are not exercised. All palette values and reasons are fictional training examples; authentication setup values are omitted.

Editor swatches do not establish anonymous visitor styles, company-to-brand inheritance, visitor publication, full accessibility compliance or actual dark-mode page behavior. Other invalid colors, server rejection, conflicting revisions, uncertain results and retained-command retry/recovery require separate checked tasks. These examples do not establish exhaustive Company administrator coverage.

The separate [Private Company and Brand Document Headers guide](27-company-document-headers.md) covers fictional private issuer defaults and company/brand fallback. Header saves do not change color themes or approve and issue payer documents.

## 8. Short task guides

- [Read default brand theme colors without saving](../decks/persona-features/0738-company-administrator-read-default-brand-theme-colors-without-saving.md)
- [Correct an unsent low-contrast brand color and discard it](../decks/persona-features/0739-company-administrator-correct-an-unsent-low-contrast-brand-color-and-discard-it.md)
- [Save a separate brand palette with valid contrast](../decks/persona-features/0740-company-administrator-save-a-separate-brand-palette-with-valid-contrast.md)
- [Restore default brand colors after a saved palette](../decks/persona-features/0741-company-administrator-restore-default-brand-colors-after-a-saved-palette.md)
- [Save the company palette separately from a brand palette](../decks/persona-features/0742-company-administrator-save-the-company-palette-separately-from-a-brand-palette.md)
- [Restore default company colors without changing the brand theme](../decks/persona-features/0743-company-administrator-restore-default-company-colors-without-changing-the-brand-theme.md)

---

← Previous: [Brand Public Profiles](25-company-brand-profiles.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Private Company and Brand Document Headers](27-company-document-headers.md) →
