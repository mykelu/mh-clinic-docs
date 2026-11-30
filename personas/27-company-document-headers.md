# Persona Guide 27: Private Company and Brand Document Headers

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company and Brand Color Themes](26-company-brand-themes.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-27` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) for the intended company. Open `/admin/brand-portals` and check **Brand portal profiles**. These fictional private issuer defaults have separate company and brand scopes. The account’s administrator authority remains company-wide.

Private defaults are copied into later billing proposals. Saving a header does not approve an exact payer proposal or issue an invoice. The examples use short fictional issuer labels and addresses that fit the native controls; they do not verify a legal entity or signature. Optional banking, tax, payable-to and signatory fields stay blank.

## 1. Read empty private billing-header defaults

1. Open **Brand portal profiles** with your existing verified Company administrator account. Select **Edit company document header** for the intended company. These private defaults are separate from public brand identity and color themes.

2. Read the note that defaults are copied into billing proposals, while payer-document changes need separate approval of the exact proposal. Inspect **Legal issuer name** and **Issuer address**. Both start empty in this fictional example; listed names are display labels.

3. Reload and reopen **Edit company document header**. Check that the issuer fields remain empty. No header save occurs. Reading records scoped access-audit entries without creating a payer proposal or issued document.

The company still has no private header or effective issuer default after reload. The private-defaults note is illustrated here; the walkthrough and original gallery show the actual empty fields. Reading is separate from saving or approving a payer document.

This fictional account has one company-wide grant. The example does not verify a legal entity, signature, tax reference or bank account, and it does not approve or issue a financial document.

## 2. Discard unsent company issuer fields

1. Select **Edit company document header** and type a fictional draft into **Legal issuer name**. This local field change has not been saved. Leave optional banking and signatory fields blank.

2. Select **Close company document header** before **Save private header**. The editor closes without submitting a header change or creating a header revision.

3. Select **Edit company document header** again. **Legal issuer name** and **Issuer address** return to their original empty values. The unsent draft is discarded; no payer proposal, approval or invoice is created.

Reopening shows the original empty issuer fields rather than the unsent draft. No header-save request or header revision occurs. Scoped read-audit entries are still recorded.

This closes before submission. It does not demonstrate cancellation during an active save, known rejection, a conflicting revision, an uncertain outcome or retrying a retained command.

## 3. Save private company issuer defaults

1. Select **Edit company document header** for the intended company. Check that you are editing company defaults rather than a brand override. Your Company administrator grant remains company-wide.

2. Enter Demo Co Issuer under **Legal issuer name** and Fictional C Ave under **Issuer address**. Leave optional banking, tax, payable-to and signatory fields blank. Enter a fictional **Header change reason**.

3. Select **Save private header** directly and check **Private header saved.** Reload and reopen the company editor. Check that both issuer fields retain the intended fictional values. No separate payer-document approval occurs here.

The company’s private issuer defaults remain saved after reload. Both issuer fields are retained, while optional banking and signatory fields stay blank. These are defaults for later billing proposals, not an issued document or verification of legal identity.

No bank account, signature, payer proposal, approval, invoice, payment or publication is created. Public identity fields and color themes remain separate.

## 4. Read a brand using the company header default

1. On the intended fictional brand card, select **Edit brand document header**. The company issuer defaults were saved in the separate checked company task. This brand has no local header override.

2. Read **Using the company header by default**. The issuer fields display the company’s fictional name and address. Displaying inherited values does not save a separate brand header.

3. Reload and reopen **Edit brand document header**. Check that the same company-default notice and issuer fields remain. No brand save request or brand header revision occurs during this read.

The brand uses the current company issuer default while retaining no local override. Its header revision remains at the initial unsaved state. The inherited fictional name and address stay visible after reload; the company record is unchanged.

This is a private-defaults read after a company header was saved. It does not create or approve payer-document terms, issue an invoice or demonstrate a brand override.

## 5. Save a separate private brand issuer override

1. Select **Edit brand document header** for the intended fictional brand. Check the current company-default notice and inherited issuer values before changing them.

2. Enter Demo Br Issuer under **Legal issuer name** and Fictional B Ave under **Issuer address**. Leave optional banking and signatory fields blank and enter a fictional **Header change reason**.

3. Select **Save private header** and check **Private header saved.** Reload and reopen the brand editor. The branch’s own issuer fields remain, and **Using the company header by default** is no longer shown. The separate company header stays unchanged.

The brand retains its own private issuer override after reload. It takes priority for this brand’s effective defaults, while the company’s saved issuer name and address stay unchanged. No payer-document proposal, approval or issuance occurs.

These fictional issuer labels do not establish legal identity or signature verification. Optional payment details, other brands, validation failures and uncertain-result recovery require separate checked tasks.

## 6. Clear a brand override and use the company header

1. Open **Edit brand document header** for the fictional brand with the separately checked local override. Verify the branch’s own issuer values before clearing them.

2. Enter a fictional **Header change reason** and select **Use company header by default**. This directly saves an empty local override; it is a separate change from closing an unsent editor.

3. Check **Private header cleared.** Reload and reopen the brand editor. **Using the company header by default** returns, and the company’s fictional issuer name and address appear again. The company record itself is unchanged.

The brand’s local override is cleared and its history is retained. Its effective private defaults return to the saved company header after reload. The previously saved branch name is not restored from an older revision.

The company default exists in this sequence. Clearing a brand with no available company default is a different starting state; payer-document changes, approval and issuance remain separate.

## 7. Clear the company header when a brand has no override

1. Select **Edit company document header** for the intended company and verify its saved issuer values. In this sequence, the fictional brand’s own override was already cleared in a separate checked task.

2. Enter a fictional **Header change reason** and select **Clear company header**. This directly clears the company default. It does not submit a new brand-header change.

3. Check **Private header cleared.** Reload and reopen the company editor; its issuer fields are empty. Open the fictional brand editor too. Because that brand has no local override, its issuer fields are now empty and the company-default notice is absent.

The company default is cleared. The already-cleared brand has no effective issuer default, and its own header revision remains unchanged. This result depends on that brand having no local override; it is not a claim that every brand header was cleared.

Brand overrides in other starting states, optional banking/signatory data, payer proposals, approval, issued documents, conflicts and uncertain-result retry are not demonstrated here.

## 8. Evidence limits

The exact Company administrator uses native password/authenticator verification with one company-wide grant and no clinical qualification. Four direct submissions save company defaults, save a brand override, clear that override and clear company defaults. Native revision-verified notices, stored header profiles/reasons/request digests, fresh reads and page reload agree. Header revision records are not full command/receipt documents; submission response bodies are not inspected directly by the capture.

Reading inherited values creates no local brand header or brand save. The brand first uses the company default, then its own override, then the company default again after its local override is cleared. Removing the company default leaves this already-cleared brand without effective defaults while preserving its own revision. Brands with other starting states require separate checked tasks. Closing an unsent editor and reopening discards the local draft. Reads still record scoped access-audit entries.

Other header scopes, public identity profiles, themes, grants, payer-term/invoice/statement/counter snapshots, existing clinical snapshots and landing publications stay unchanged. Note, note-version and appointment tables remain empty. Issued-invoice, statement-reference and payer-document-term-event tables also remain empty, so populated historical clinical or financial documents are not exercised.

All issuer fields and reasons are fictional training values. No optional bank account, tax reference, payable-to entry or listed signatory is saved. No legal identity/signature verification, payer proposal, approval, invoice issuance, payment or public publication occurs. Richer headers, brands with different override/default states, invalid or rejected saves, conflicts and retained uncertain-command recovery require separate checked workflows. Authentication setup values are omitted.

These examples do not establish exhaustive Company administrator coverage.

For a separate company configuration area, use [Company Administrator Brand Locations](28-company-locations.md). Location saves do not change private issuer defaults or approve financial documents.

## 9. Short task guides

- [Read empty private billing-header defaults](../decks/persona-features/0744-company-administrator-read-empty-private-billing-header-defaults.md)
- [Discard unsent company issuer fields](../decks/persona-features/0745-company-administrator-discard-unsent-company-issuer-fields.md)
- [Save private company issuer defaults](../decks/persona-features/0746-company-administrator-save-private-company-issuer-defaults.md)
- [Read a brand using the company header default](../decks/persona-features/0747-company-administrator-read-a-brand-using-the-company-header-default.md)
- [Save a separate private brand issuer override](../decks/persona-features/0748-company-administrator-save-a-separate-private-brand-issuer-override.md)
- [Clear a brand override and use the company header](../decks/persona-features/0749-company-administrator-clear-a-brand-override-and-use-the-company-header.md)
- [Clear the company header when a brand has no override](../decks/persona-features/0750-company-administrator-clear-the-company-header-when-a-brand-has-no-override.md)

---

← Previous: [Company and Brand Color Themes](26-company-brand-themes.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company Administrator Brand Locations](28-company-locations.md) →
