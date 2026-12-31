---
title: Content Moderation System
summary: Learn about Runway's content moderation for API usage. Understand safety guidelines, moderation policies and best practices for responsible AI use.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Look up a SAFETY code
  - /policies/warnings-and-appeals: What to do after a suspension
  - /policies/usage-rules: Rules that depend on the model
---

Runway takes the safety of its platform seriously. This means we will moderate certain API requests.

If your account makes too many requests that get moderated, we will suspend your account. If needed, you should add moderation before calling the API, to avoid suspension.

## Approach to Trust & Safety

Refer to our [help center approach to trust & safety](https://help.runwayml.com/hc/en-us/articles/17944787368595-Runway-s-approach-to-trust-safety).

### Moderated content categories

Refer to our [help center FAQ guide on content moderation](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked).

### Moderated content types

Runway moderation will evaluate all elements of your request. This means your requests may be moderated for either an image or text prompt violation.

## Moderation implications

### Recommended moderation approach

We recommend reviewing [the categories we block](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) to determine what type of, if any, moderation you need in place.

Each call to the API defaults to `auto` moderation levels. If you wish to be less strict about preventing generations that include recognizable public figures, add the `contentModeration` object to your image or video generation API requests. See the [API reference](/api/image-to-video) for details.

### Cost of moderated generations

Moderated generations have the same credit cost as successful generations.

### Account suspension

If your account makes too many moderated requests we will suspend it. You can [appeal an account suspension here](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension). Be sure to email from an email account associated with your developer portal login.

## Moderation API responses

If a request was moderated, the task status response will return with `"status":"FAILED"`.

Additional details describing the moderation appear in the `"failure"` and `"failureCode"` fields.
