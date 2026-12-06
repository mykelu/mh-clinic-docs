# Accessibility Statement and Checklist

> **Navigation:** [Knowledge Base Home](README.md) · [Contributing](CONTRIBUTING.md)
>
> **Doc ID:** `MHD-REF-04` · **Type:** Reference · **Audience:** Readers and contributors · **Revised:** 7 December 2026

We aim for this knowledge base to be usable with screen readers, keyboard navigation and zoom. The aim is aligned with WCAG 2.2 AA. It has not been independently audited.

## What is in place (checked 6 December 2026)

- All `129` core Markdown image references have descriptive alt text (`0` empty or shorter than `8` characters). Across the `8,024` reviewed deck screenshots in [`photo-selections.json`](decks/persona-features/photo-selections.json), `8,006` have `>= 8`-character alt descriptions and `18` compact button/badge crops carry concise `1–7`-character alt labels matching the visible control text (`MMSE`, `Table`, `DEC`, `JUN`, `5Ps`, `SOAP`, `Saved.`, `On hold`, `Clients`, `pending`, `Save`, `Fix now`, `2026-11`, `served`), each paired with slide prose and step instructions.
- All `8` SVG diagrams (`assets/visuals/*.svg`, `399` text elements) declare `role="img"` and include `<title>` and `<desc>` elements.
- **Measured SVG colour contrast (25 November 2026 PHT):** Automated WCAG 2.2 AA contrast measurement across all `8` SVGs confirmed **0 failures** after darkening all muted `#64748B` cells in `role-rbac-isolation-matrix.svg` to `#475569` (`4.26:1` → `6.78:1` on `#EEF2FF`, `4.55:1`–`4.76:1` → `7.25:1`–`7.58:1` on `#FAFAF8`/`#FFFFFF`). Measured minimum text contrast across every diagram is `>= 4.64:1` (normal text threshold `4.5:1`, large text `3.0:1`):
  - `bi-30-reports-map.svg` (49 text elements): minimum `4.76:1`
  - `clinical-safety-and-coding.svg` (48 text elements): minimum `4.86:1`
  - `eight-gate-booking-flow.svg` (57 text elements, incl. `#FFFFFF` on `#1F5C48` badges at `7.83:1`): minimum `4.64:1`
  - `helpline-ai-guardrails.svg` (36 text elements): minimum `5.62:1`
  - `platform-architecture-overview.svg` (61 text elements): minimum `4.86:1`
  - `role-rbac-isolation-matrix.svg` (51 text elements): minimum `5.24:1` (after fix)
  - `six-layer-policy-hierarchy.svg` (56 text elements): minimum `4.76:1`
  - `three-operating-modes.svg` (41 text elements): minimum `5.02:1`
- **Screenshot dimensions & slide controls (`8,024` reviewed PNGs, `1,968` HTML decks, 6 December 2026 PHT):** Capture widths span `78px`–`11,184px` (`2,925` compact element/strip crops `< 800px` wide alongside full-panel captures); [`render-library.mjs`](decks/build/render-library.mjs) caps PowerPoint raster scaling at `1/96` in/px (`96 DPI`) so compact crops do not upscale soft (`F-004`), gives wide banners (`w >= 900`, `800` strips reclassified in [`photo-selections.json`](decks/persona-features/photo-selections.json)) full-width `12.1in` / `290px` framing (`F-003`/`F-112`), and renders keyboard-accessible full-size zoom controls alongside `:focus-visible` outlines (`#a75716`) and `prefers-reduced-motion: reduce`. [`render-pdf.cjs`](decks/build/render-pdf.cjs) verifies keyboard navigation (`ArrowRight`, `ArrowLeft`, `Home`, `End`, `Enter`/`Space` full-size modal zoom, `Escape`), `360px` mobile non-overflow, and printable 6-page layout across all `1,968` HTML decks.
- All `102` core knowledge-base Markdown pages and all `1,968` generated deck Markdown pages have a single `#` H1 and `0` skipped heading levels.
- Every knowledge-base page and deck has navigation links at the top and bottom, tables use header rows, and link text names its destination.
- Filipino / Taglish editions of [Getting Started (`GETTING_STARTED_FIL.md`)](GETTING_STARTED_FIL.md) and [Client, Patient & Guardian Guide (`personas/09-client-patient-and-guardian-fil.md`)](personas/09-client-patient-and-guardian-fil.md) were reviewed on 7 December 2026 PHT (legal/privacy notes on `RA 10173` remain marked for confirmation with a lawyer or the DPO).

## Known limitations

- Screenshots contain text as raster images; pixel-level contrast inside third-party browser captures has not been separately audited, and small UI labels in compact crops rely on the accompanying captions, slide prose, and interactive full-size zoom modal.
- Native Microsoft PowerPoint visual rendering (`F-001`) has not yet been verified independently of LibreOffice Impress and PDF/HTML exports.
- Mermaid diagrams depend on GitHub's renderer. The surrounding text describes the flow.
- Additional Filipino/Taglish translations beyond [Getting Started (`GETTING_STARTED_FIL.md`)](GETTING_STARTED_FIL.md) and [Persona Guide 09](personas/09-client-patient-and-guardian-fil.md) have not yet been authored.

## Contributor checklist

- [ ] Alt text says what the image shows and why it matters, not "screenshot".
- [ ] Headings go H1 → H2 → H3 without skipping levels.
- [ ] Link text makes sense out of context.
- [ ] No information is conveyed by colour alone.
- [ ] Tables have a header row.
- [ ] New SVGs include `role="img"`, `<title>`, `<desc>`, and pass WCAG 2.2 AA contrast (`>= 4.5:1` normal text, `>= 3.0:1` large text).

---

← Previous: [Visual Guide](VISUAL_GUIDE.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Security](SECURITY.md) →
