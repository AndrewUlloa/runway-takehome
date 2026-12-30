---
title: Go live
summary: Check your limits, errors, keys and storage before real people use your app.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Limits for each tier
  - /usage/autobilling: Never run out of credits
  - /errors/errors: Which errors to retry
---

## Before launch

- [Raise your tier](/usage/tiers) so that it covers your busiest day. It goes up as you buy credits.
- [Turn on autobilling](/usage/autobilling) so your balance never reaches zero.
- Use one key for production, one for staging, and one for each developer.
- Save every file to [your own storage](/assets/outputs).

## Test what can go wrong

- Send a file that is too large, and one in the wrong format. Your app should explain the `400`.
- Pretend to get a `429` and a `503`. Your app should wait and [try again](/errors/errors).
- Run more tasks than your limit. `THROTTLED` tasks should show as waiting, not as failed.
- Send a prompt that gets blocked. Your app should ask for a different one and not retry.

## Keep your key safe

Load the key from a secret manager or an environment variable. This looks for keys in your repository:

::sample find-a-leaked-key--git

If you find one, disable it in [API keys](/console/keys) and create another. Do the same for any key that people have shared.

## Watch it after launch

| | |
| --- | --- |
| Errors | The share of requests that fail. Look into any rise in `429`. |
| Requests | How many you send in a day, compared with your tier. |
| Throttled tasks | A steady number means you need a higher tier. |
| Credits | Split them with [request tags](/usage/request-tags) to see which team or customer uses them. |

Read the email address you signed up with. Runway writes there when a payment fails.

## Avoid a suspension

Repeated blocked requests can suspend your account. If people type their own prompts, [check them](/api-details/moderation) before you pass them on.
