---
title: Handle limits
summary: A THROTTLED task starts on its own. A 429 means you must wait before you send more.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: The numbers for each tier
  - /guides/task-lifecycle: What each task status means
  - /errors/errors: How to retry
---

## Which limit did you reach?

| You see | Limit | What to do |
| --- | --- | --- |
| A task with the status `THROTTLED` | Tasks running at once | Nothing. It starts when another finishes. |
| `429` when you create a task | Generations in 24 hours | Wait, or move to a higher tier |
| You can't buy more credits | Spending in 30 days | Wait, or move to a higher tier |

## Too many tasks at once

You can send all your requests together. Runway keeps the extra ones and starts them in about the order they arrived. You don't need a queue of your own, and there is no limit on requests per minute.

For example, you send 200 videos and your tier runs five at once. If each takes 15 seconds, all 200 finish in ten minutes.

Show a throttled task to your users as waiting. If you send it again, you pay twice.

## Too many in a day

The daily limit covers the last 24 hours, not a calendar day. Each generation stops counting 24 hours after you made it, so space opens up bit by bit.

The SDKs retry a `429` a few times on their own. If it keeps coming back, hold the work and try again later.

## Get more room

Your [tier](/usage/tiers) goes up by itself as you buy credits. If you need more than the highest tier, or a promised number of tasks at once, ask for an exception on your project's usage page.
