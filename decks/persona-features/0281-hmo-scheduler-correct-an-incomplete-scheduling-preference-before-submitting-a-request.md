# Correct an incomplete scheduling preference before submitting a request — HMO scheduler

> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../personas/08-hmo-billing-and-finance-officer.md)
>
> **Doc ID:** `MHD-DCK-281` · **Type:** Explanation · **Audience:** HMO scheduler · **Revised:** 6 December 2026 · All examples use synthetic data.

**Application:** Clinic · **Workspace:** `/hmo` · **Path:** action

[HTML presentation](formats/0281-hmo-scheduler-correct-an-incomplete-scheduling-preference-before-submitting-a-request.html) · [PDF](formats/0281-hmo-scheduler-correct-an-incomplete-scheduling-preference-before-submitting-a-request.pdf) · [PowerPoint](formats/0281-hmo-scheduler-correct-an-incomplete-scheduling-preference-before-submitting-a-request.pptx)

## Agenda

- Goal and required access.
- Three steps for this task.
- Expected result and next guide.

## Slide 1: Correct an incomplete scheduling preference before submitting a request

Use this short guide as [HMO](../../GLOSSARY.md) scheduler.

This health maintenance organization ([HMO](../../GLOSSARY.md)) example uses one assigned synthetic contract and request-guide@example.test. Pasting or applying fields does not submit a request. **Requested** is distinct from **Confirmed**; scheduling preferences do not reserve a time. The separate missing-link example does not open or confirm a statement.

![The prepared request has a fictional date but an empty Manila time field.](../../assets/screenshots/short-guides/clinic-hmo-request-date-only-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Slide 2: 1. Read the date-only preference in the prepared form

In the prepared fictional form, **Requested date (Manila)** is 8 May 2030 while **Requested time (Manila)** is empty. A date and time preference must be supplied together; neither field reserves an appointment.

![The prepared request has a fictional date but an empty Manila time field.](../../assets/screenshots/short-guides/clinic-hmo-request-date-only-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Slide 3: 2. Read the validation message before retrying

Select **Submit consultation request** and read the message requiring both date and time for a scheduling preference. In this date-only example, the native validation stops the request before a submission is sent. Keep the other prepared fields intact.

![The native validation message requires both date and time before sending a scheduling preference.](../../assets/screenshots/short-guides/clinic-hmo-request-preference-feedback-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Slide 4: 3. Complete the date and time pair

Enter 15:00 (3:00 PM) as **Requested time (Manila)** alongside the date and review the pair. This guide stops with corrected form inputs. Saving the request is a separate step; even a submitted preference remains subject to clinic review.

![The unsent form now has the fictional date and 15:00 Manila time together.](../../assets/screenshots/short-guides/clinic-hmo-request-corrected-preference-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Slide 5: Check the result

The form now has a complete fictional Manila date-and-time preference. The earlier validation attempt sent no request; correcting the inputs does not itself save a request or reserve a time.

If the intended result is not shown, read the message and keep the current record until the outcome is clear.

![The unsent form now has the fictional date and 15:00 Manila time together.](../../assets/screenshots/short-guides/clinic-hmo-request-corrected-preference-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Slide 6: Continue from here

Summary — Correct an incomplete scheduling preference before submitting a request: confirm the recorded outcome above within one explicitly assigned active synthetic [HMO](../../GLOSSARY.md) contract and a fictional request.

Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.

![The prepared request has a fictional date but an empty Manila time field.](../../assets/screenshots/short-guides/clinic-hmo-request-date-only-2026-11-30.png)

*Synthetic assigned coordinator account with one active synthetic contract and a fictional request capture, 30 November 2026. Contact details anonymized; setup values hidden.*

## Summary & Next Steps

- Confirm the selected scope and recorded outcome.
- Use the [role guide](../../personas/08-hmo-billing-and-finance-officer.md) for context.
- Return to the [short deck library](../04-persona-feature-library.md) for another path.

---

← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../personas/08-hmo-billing-and-finance-officer.md) →
