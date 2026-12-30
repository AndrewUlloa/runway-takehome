---
title: HTTP errors
summary: Retry 429, 502, 503 and 504 after a delay. Fix the request for everything else.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: Fix a 400 or 401 step by step
  - /errors/task-failures: When the task started and then failed
  - /guides/limits: What to do about a 429
---

## Every code

| Status | What it means | Try again? |
| --- | --- | --- |
| `400` | Something in the request is wrong. The `error` field says what. | No |
| `401` | The key is missing, mistyped or disabled. | No |
| `402` | Your organization has no credits left. [Add credits](/console/billing). Proposed. | No |
| `404` | There is nothing at that address, or it was deleted. | No |
| `405` | The address doesn't accept this method, such as `GET`. | No |
| `429` | You sent too many requests, or reached your daily limit. | Yes |
| `502` | Runway is turning requests away to protect the service. | Yes |
| `503` | Runway is turning requests away to protect the service. | Yes |
| `504` | Runway is too busy to answer in time. | Yes |

## Retry the right way

1. Wait one second before the first retry, then double the wait each time.
2. Add a random extra delay of up to half the wait. Without it, all your servers retry at the same moment.
3. Stop after a few tries and tell the person what happened.

The [SDKs](/api-details/sdks) do this for you.

## When credits run out

We propose `402` for an empty balance, because Runway's docs don't name a status for it yet. Don't retry it. [Add credits](/console/billing), or turn on [autobilling](/usage/autobilling) so it doesn't happen again.
