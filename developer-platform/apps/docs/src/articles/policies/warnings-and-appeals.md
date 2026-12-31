---
title: Warnings and appeals
summary: Runway can suspend an account at once. Find the cause, then ask for a review by email.
type: policy
updated: 2026-12-30
related:
  - /api-details/moderation: Avoid blocked requests
  - /errors/task-failures: Look up a SAFETY code
---

## The rule

Too many blocked requests lead to a suspension. Runway's terms let it act at once and without notice, so don't count on a warning.

## The steps

> [!NOTE] Proposed
> Runway doesn't publish these steps yet. They show how it could tell you about a problem before a suspension.

| | |
| --- | --- |
| Notice | A few requests were blocked. You see which ones, and nothing changes. |
| Warning | It keeps happening. You see what to fix. |
| Model restricted | You can't use one model. The others still work. |
| Suspended | Every key stops working |

Serious harm can skip straight to a suspension.

## Notice a problem early

- Count tasks that fail with a code that starts with `SAFETY`, by key and by user.
- Set an alert for a sudden rise.
- Read the email address you signed up with.

A suspended account also makes every key return a `401`.

## Ask for a review

With the proposed steps, you could ask about a warning or a restricted model too, not only a suspension.

1. Find the requests that were blocked, with their task IDs and times.
2. Work out where they came from, and stop the cause.
3. Follow Runway's [appeal steps](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension). Write from the email address you sign in with.
4. Say what happened, what you changed and how you will prevent it.

> [!WARNING] Know what a refusal means
> If the review is refused, Runway cancels the plan without a refund. You can't use your remaining credits, and you lose the account and its files. Keep copies of your outputs in your own storage.
