# Persona Guide 25: Company Administrator Brand Profiles

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Company and Branch Administrator](01-company-and-branch-administrator.md) · [Glossary](../GLOSSARY.md)
>
> **Doc ID:** `MHD-PER-25` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Use an existing **Company administrator** account with verified [multi-factor authentication (MFA)](../GLOSSARY.md) for the intended company. Open `/admin/brand-portals` and check **Brand portal profiles**. This fictional account has one company-wide administrator grant, no other role and no clinical qualification. Inspecting one brand does not reduce its company-wide authority.

Company identity and each brand identity are separate profiles. These tasks edit only one new fictional brand. The administrator preview shows current saved fields and does not publish a visitor page or change access.

## 1. Read a brand public profile in the company directory

1. Open Brand portal profiles with your existing Company administrator account and verified multi-factor authentication (MFA). Find the intended fictional branch card. Company-wide authority covers all active brands in that company; choosing this card does not reduce your permissions.

2. Select Edit profile. Inspect Public name, optional address, phone and public contact email, logo controls and the required change reason. This new fictional branch initially uses its branch name, no logo and no optional contacts. Do not submit a change.

3. Select Close editor and reload. Check the same saved branch card. No profile-save command occurs. Directory reads record access-audit entries without changing the public identity.

The fictional branch retains its initial name with no configured logo or optional contacts after reload. The scope note illustrated here separates public identity fields from design previews and custom hostnames; step 3 shows the retained card.

The company administrator grant and new fictional branch are setup prerequisites. Company identity, themes, billing document headers, visitor-page publication and custom hostnames have separate workflows.

## 2. Close an unsent brand profile editor and restore saved values

1. Select Edit profile on the intended fictional branch card. Type a fictional draft into Public name. The field is a local edit until Save profile is submitted.

2. Select Close editor while the change is still unsent. The editor closes and the branch card keeps its original saved identity. This normal close does not send a profile-save command.

3. Select Edit profile again. Check that Public name has returned to the original branch name. Close the editor when finished. No saved profile or command history is created by this unsent example.

Reopening restores the original saved name, so the unsent draft is discarded. No save request or recorded profile command occurs. Directory reads still create access-audit entries.

This uses the normal Close editor control before submission. It does not demonstrate failed saves, conflict handling, a retained uncertain command or Retry profile save.

## 3. Save a brand public name and fictional contact fields

1. Find the intended fictional branch under Brand portal profiles and select Edit profile. Check its branch identity before changing public fields. This task edits one brand, while your Company administrator grant remains company-wide.

2. Enter a fictional Public name, optional Public address, Contact phone and Public contact email. Use only training values and an example.test email. Enter Reason for change. Leave the logo unchanged; company identity, theme and document-header controls are separate.

3. Select Save profile. This form submits directly, without a separate confirmation screen. Check Brand portal profile saved. Reload and inspect the saved card and Recent changes for the intended fields and reason.

One native save records a matching stored command and receipt with a newer profile revision. The native client verifies the receipt; fresh directory reads and page reload retain the public name and all three fictional contact fields. The branch has no logo.

The fictional phone is explicitly a training label, not a real contact number. This task does not upload a logo, save the company profile, change permissions or publish a visitor page. Submission response bodies are not inspected directly by the capture.

## 4. Inspect an administrator-only brand profile preview

1. On the intended fictional brand card, select Profile preview. Check the current saved Public name at the top of the preview. It is separate from a catalog Design preview.

2. Read the notice: this preview is visible only to administrators of the company. It shows current public profile fields and does not publish a visitor page or change client or staff access.

3. Inspect the fictional name, address and phone. This administrator preview does not display the configured public contact email. Select Brand portal profiles to return; check that the saved card remains unchanged.

The administrator-only preview displays the current saved name, fictional address and phone, with no uploaded logo. The configured email remains in the directory and editor but is omitted from this preview. No save command or visitor publication occurs.

This is an authenticated administrator preview, not an anonymous visitor page, client delivery, design preview or verified custom hostname. The synthetic branch’s saved fields come from the separate checked Save profile task.

## 5. Hide a brand’s optional public contact fields

1. Select Edit profile for the intended fictional brand that already has training contact values. Check the saved public identity and keep its Public name.

2. Clear Public address, Contact phone and Public contact email. Enter a new Reason for change explaining the training removal. Leave the logo unchanged. Blank optional fields are saved as empty configuration, not a typed placeholder.

3. Select Save profile directly and check Brand portal profile saved. Reload and inspect the card and Recent changes. Open Profile preview and read that address and contact details are hidden because they are not configured.

The second native save records a matching command and receipt with a newer revision. Fresh reads and reload retain null values for all three optional contact fields. The public name is unchanged, and the administrator preview shows the native hidden-contact explanation.

No company or other-brand profile, access grant, clinical record or visitor publication is changed. The administrator preview already omits email even when configured; the directory and saved data establish its removal here. Logo removal, validation failures and uncertain-result retry remain separate.

## 6. Evidence limits

The exact company account uses native password/authenticator verification. Two direct brand-profile saves record matching stored commands and receipts with newer revisions. The native client verifies the receipts and displays its saved notice. Submitted fields, stored records and fresh reads agree; reload retains the intended fields and change history. Submission response bodies are not inspected directly by the capture.

Closing an unsent editor and reopening restores the saved name without a save command. Directory and preview reads create scoped access-audit entries. The administrator preview displays address and phone when configured but omits public contact email even when it is configured. Its native explanation confirms hidden address/contact details after removal; the saved directory and data separately establish email removal.

Company and other-brand profiles, grants, booking policy, clinical snapshots and landing-page publications stay unchanged. Note, note-version and appointment tables remain empty, so populated historical clinical records are not exercised. No real contact, notification or visitor publication is created. The phone is a fictional training label, not a working number.

Company-profile saves, logo upload/removal, themes, document headers, design previews, anonymous visitor delivery, custom hostnames, invalid/rejected/conflicting saves and retained uncertain-command recovery require separate checked tasks. Private authentication values are omitted. These examples do not establish exhaustive company-administrator coverage.

The separate [Company and Brand Color Themes guide](26-company-brand-themes.md) covers editor contrast feedback and distinct company/brand palette saves and resets. It does not change public identity fields or publish a visitor page.

## 7. Short task guides

- [Read a brand public profile in the company directory](../decks/persona-features/0733-company-administrator-read-a-brand-public-profile-in-the-company-directory.md)
- [Close an unsent brand profile editor and restore saved values](../decks/persona-features/0734-company-administrator-close-an-unsent-brand-profile-editor-and-restore-saved-values.md)
- [Save a brand public name and fictional contact fields](../decks/persona-features/0735-company-administrator-save-a-brand-public-name-and-fictional-contact-fields.md)
- [Inspect an administrator-only brand profile preview](../decks/persona-features/0736-company-administrator-inspect-an-administrator-only-brand-profile-preview.md)
- [Hide a brand’s optional public contact fields](../decks/persona-features/0737-company-administrator-hide-a-brand-s-optional-public-contact-fields.md)

---

← Previous: [Company and Branch Administrator](01-company-and-branch-administrator.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Company and Brand Color Themes](26-company-brand-themes.md) →
