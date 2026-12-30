---
title: Usage and performance
summary: See what you spend, how often tasks fail and how close you are to your limits.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Split usage by team or customer
  - /usage/tiers: What each limit means
  - /errors/task-failures: Look up a failure code
---

## Check your balance and limits

This returns the project's credits, its limits for each model and what it has used today.

::sample get-organization

## See what you spent

This returns credits by model and day, for up to 90 days at a time. It updates every hour, so the last hour may be missing.

::sample query-usage

`startDate` is included and `beforeDate` is not. Both are in UTC.

## Watch four numbers

| | |
| --- | --- |
| Failed tasks | Count them by `failureCode`. A rise in `SAFETY` codes puts your account at risk. |
| Throttled tasks | A steady number means you need a [higher tier](/usage/tiers). |
| Time to finish | Measure from sending the request to `SUCCEEDED`, for each model. Watch the slowest 5%, not only the average. |
| Cost of a result | Divide credits spent by results you kept. Retries and rejected takes count. |

Store the task ID, model, tags and times for each request. You can then answer most questions without calling the API again.

## Make it faster

- Send many tasks at once. Runway [starts them in order](/guides/limits).
- Use HTTPS links instead of data URIs, so the request itself is small.
- Use a faster version of a model for drafts, then the full one for the final.
