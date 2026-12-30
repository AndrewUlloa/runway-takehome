---
title: Content moderation
summary: Runway checks every prompt, image and video. Too many blocked requests can suspend your account.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Look up a SAFETY code
  - /policies/warnings-and-appeals: What to do after a suspension
  - /policies/usage-rules: Rules that depend on the model
---

## The rule

Everything in a request is checked, and so is the result. Runway lists [what it blocks](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) in its help center.

## What happens

- The task ends as `FAILED`, with a `failureCode` that starts with `SAFETY`.
- A blocked prompt or file uses credits.
- The same request will be blocked again, so don't retry it.
- Many blocked requests can suspend your account.

## Protect your account

If people write prompts in your app, they can get your account suspended. Check what they send before you pass it on.

1. Run each prompt and image through a moderation service of your choice.
2. When Runway blocks a request, ask the person to change it.
3. Count blocks for each of your users, and stop one who keeps trying.

## Allow public figures

Image and video requests use automatic checks. To be less strict about recognizable public figures, set `publicFigureThreshold` in `contentModeration` to `low`. The other checks stay on.

## Ask for a review

If your account is suspended, [ask for a review](/policies/warnings-and-appeals). Write from the email address you sign in with.
