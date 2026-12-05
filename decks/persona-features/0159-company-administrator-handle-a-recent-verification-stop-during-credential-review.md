# Handle a recent-verification stop during credential review — Company administrator

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/01-company-and-branch-administrator.md)
>
> **Doc ID:** `MHD-DCK-159` · **Type:** Explanation · **Audience:** Company administrator · **Revised:** 5 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/admin/professionals/[profileId]/specialty-credentials` · **Path:** review

[HTML presentation](formats/0159-company-administrator-handle-a-recent-verification-stop-during-credential-review.html) · [PDF](formats/0159-company-administrator-handle-a-recent-verification-stop-during-credential-review.pdf) · [PowerPoint](formats/0159-company-administrator-handle-a-recent-verification-stop-during-credential-review.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Handle a recent-verification stop during credential review

Use this short guide as company administrator.

Use this boundary example only when the application asks for recent multi-factor authentication ([MFA](../../GLOSSARY.md)). It shows the stop and the offered next step, not a completed identity challenge.

![Credential decision reports that a current administrator session with recent MFA is required.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-feedback-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 2: 1. Read the administrator verification stop

If a credential decision reports A current administrator session with recent [MFA](../../GLOSSARY.md) is required, treat the decision as unconfirmed. [MFA](../../GLOSSARY.md) means multi-factor authentication. The shown attempt to revoke did not complete the revocation.

![Credential decision reports that a current administrator session with recent MFA is required.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-feedback-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 3: 2. Use the offered verification link

Select **Verify administrator [MFA](../../GLOSSARY.md)** on the review page. Keep the intended professional profile in mind; this verification step is separate from recording or revoking a credential decision.

![The stopped credential decision offers Verify administrator MFA while the existing evidence remains visible.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-link-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 4: 3. Stop at the identity challenge

Confirm **Verify your identity** opens. This example stops at the challenge: it does not demonstrate a successful challenge, renewed session or retried credential decision. Complete your organization’s supported verification process before returning to inspect and retry the intended decision.

![Verify your identity is the next page; this capture does not show a completed challenge.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-challenge-heading-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 5: Check the result

The offered link opens **Verify your identity**. No completed challenge or successful credential decision is claimed in this guide.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![Verify your identity is the next page; this capture does not show a completed challenge.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-challenge-heading-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Slide 6: Continue from here

Summary — Handle a recent-verification stop during credential review: confirm the displayed boundary or status above within your assigned company and brand, an authorized professional profile and a current administrator session.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![Credential decision reports that a current administrator session with recent MFA is required.](../../assets/screenshots/short-guides/specialty-prerequisite-mfa-feedback-2026-11-29.png)

*Synthetic Company administrator in a fictional specialty profile capture, 29 November 2026. Contact details anonymized; setup values hidden. *

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/01-company-and-branch-administrator.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/01-company-and-branch-administrator.md) →
