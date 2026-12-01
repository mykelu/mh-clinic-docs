# Persona Guide 55: Company Administrator Institutional Roster and Training Evidence

> **Navigation:** [Knowledge Base Home](../README.md) · [Master Index](../INDEX.md) · [Short Deck Library](../decks/04-persona-feature-library.md) · [Process findings](../PROCESS_FINDINGS.md)
>
> **Doc ID:** `MHD-PER-55` · **Type:** How-to guide · **Audience:** Company administrator · **Revised:** 1 December 2026 · All examples use synthetic data.

Start in **Institutional roster** at `/admin/ihc-roster`. Choose **Demo institutional roster** for these examples. Use **Institutional workplan** at `/admin/ihc-workplan` for workshop evidence. The selected brand, participants and completed workshop are synthetic training fixtures.

## 1. Check an institutional brand before its first roster is applied

1. Open **Institutional roster** as a Company administrator.

2. Choose the intended **Institutional brand**. Read the **Current roster** for that brand.

3. In **Roster inputs**, check **Employee population** and the supported file formats. The pictured 4,000 is the starting value for an unapplied brand.

**Current roster** says **No roster has been applied for this brand**. No roster revision exists in this exercise.

Choose Demo institutional roster in the synthetic exercise. Use the intended population when preparing a roster.

## 2. Preview a replacement institutional roster from CSV

1. Enter the intended **Employee population**. Select the prepared CSV under **Roster file (CSV or XLSX)**. The exercise uses 25 and six fictional entries.

2. Check the entries-ready message before selecting **Preview roster**. The file field clears its displayed filename after staging.

3. Select **Preview roster**. Check the brand, population, entries and **Linked to a clinic client**. Stop before **Apply reviewed roster**.

**Roster preview** shows population 25, six entries and five linked entries. **Current roster** stays unapplied while the review is open.

The CSV uses sourceId and clientId headings. The example links five synthetic client records and leaves a sixth row unlinked. Its raw identifiers stay out of the guide.

## 3. Apply a reviewed institutional roster and verify the saved revision

1. Confirm the intended brand, population and entry counts in **Roster preview**. Applying it replaces the active roster for that brand.

2. Select **Apply reviewed roster** once. Wait for the current roster to refresh.

3. Check **Institutional roster applied**. Reload the workspace and select the same **Institutional brand**.

**Current roster** retains population 25 and six entries after reload. **Employees reached** stays **Withheld for privacy** in this example.

This walkthrough applies the reviewed CSV once. The linked entry count and **Employees reached** measure different things.

## 4. Recover from an invalid institutional roster workbook

1. Select the intended brand. Choose an XLSX workbook using **Roster file (CSV or XLSX)**. This exercise starts with an invalid synthetic workbook.

2. Read the validation message. Prepare one visible worksheet with sourceId and clientId text headers, and keep values only.

3. Check that **Preview roster** stays disabled. Choose a corrected workbook or use CSV when ready.

The invalid file creates no preview or roster replacement. **Current roster** retains its earlier population and entries.

The native capture stops at the validation state. The next walkthrough covers a valid replacement preview.

## 5. Preview a workbook while retaining an existing institutional roster link

1. Choose a valid XLSX file with one visible worksheet and the required text headers. The synthetic existing source entry leaves its clinic client ID blank.

2. Select **Preview roster** and check **Entries** and **Linked to a clinic client**. The single existing link is retained in the proposed replacement.

3. Select **Choose another CSV** to return to the file inputs. Leave **Apply reviewed roster** untouched.

**Roster preview** presents one linked entry. **Current roster** still has six entries after returning to the editor.

An empty clinic client ID can keep an existing link for the same source entry. The pictured back button says **Choose another CSV** even for an XLSX preview.

## 6. Revise workshop evidence with roster links and check the annual actual

1. In **Training evidence**, find the intended completed workshop. Start from **Designated** with **Attendance evidence not recorded**, and select **Revise**.

2. Enter **Reason**. Paste one approved roster code per line in **Approved roster codes**. Keep names and clinical details out of the form.

3. Check **Confirm training was delivered on this date** and select **Save designation**. Check **Attendance evidence recorded**, then reload the same brand and year.

The checked designation shows attendance evidence and D5 shows 1 after reload. The value counts the synthetic training delivery.

Use roster codes prepared for the verified workshop and brand. The capture shows the field before the scoped codes are entered.

## 7. Void roster-backed workshop evidence and check the privacy state

1. Find the workshop that shows **Attendance evidence recorded** in **Training evidence**. Select **Void designation**.

2. Enter **Reason** and read the message about retaining the previous designation in audit history.

3. Select **Confirm void**. Check that the workshop shows **Voided**. Reload the same brand and **Workplan year**.

The workshop remains visible as **Voided** and D5 returns to **Withheld for privacy**. The earlier workshop evidence and saved roster are retained.

This example checks the effect of voiding the only reportable training delivery in its fictional scope.

## 8. Scope of the evidence

The checks distinguish two roster previews from the one applied roster revision. A file selection stages local inputs. The preview stores a proposed replacement, and **Apply reviewed roster** updates the active roster. The malformed workbook does not reach the preview request. The valid workbook keeps an existing link in its one-entry preview while the applied six-entry roster remains active.

The fictional workshop starts with a saved designation and no linked attendance evidence. After five linked attendance records are used in the checked revision, the D5 annual actual shows one training delivery. **Employees reached** on the roster stays **Withheld for privacy**. Voiding this workshop designation restores **Withheld for privacy** for D5 and keeps the previous revision evidence. The exercise uses one company and brand and the workshop’s Manila delivery year. Raw file contents, source codes, private participant information and internal references stay out of the captures.

The browser checks supply prepared synthetic files directly to the roster control. The desktop file picker and cancellation are separate capture tasks.

The examples leave applying an XLSX replacement, an empty replacement, cross-brand situations, uncertain saves and recovery after conflicts for separate walkthroughs.

## 9. Short task guides

- [Check an institutional brand before its first roster is applied](../decks/persona-features/0961-company-administrator-check-an-institutional-brand-before-its-first-roster-is-applied.md)
- [Preview a replacement institutional roster from CSV](../decks/persona-features/0962-company-administrator-preview-a-replacement-institutional-roster-from-csv.md)
- [Apply a reviewed institutional roster and verify the saved revision](../decks/persona-features/0963-company-administrator-apply-a-reviewed-institutional-roster-and-verify-the-saved-revision.md)
- [Recover from an invalid institutional roster workbook](../decks/persona-features/0964-company-administrator-recover-from-an-invalid-institutional-roster-workbook.md)
- [Preview a workbook while retaining an existing institutional roster link](../decks/persona-features/0965-company-administrator-preview-a-workbook-while-retaining-an-existing-institutional-roster-li.md)
- [Revise workshop evidence with roster links and check the annual actual](../decks/persona-features/0966-company-administrator-revise-workshop-evidence-with-roster-links-and-check-the-annual-actual.md)
- [Void roster-backed workshop evidence and check the privacy state](../decks/persona-features/0967-company-administrator-void-roster-backed-workshop-evidence-and-check-the-privacy-state.md)

---

← Previous: [Company Administrator Institutional Workplan Print](54-company-administrator-institutional-workplan-print.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Coach Intake Follow-up in Session Notes](56-coach-intake-followup.md) →
