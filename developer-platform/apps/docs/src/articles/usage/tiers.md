---
title: Usage tiers
summary: Your tier sets how many tasks run at once, how many you can make in a day and how much you can spend.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: What to do when you reach a limit
  - /usage/autobilling: How the spending limit affects automatic payments
  - /guides/enterprise: Go beyond the highest tier
---

## How tiers work

Your organization has one tier, and its projects share the limits. The tier goes up by itself, with no wait, as soon as you have bought enough credits. The limits count for each model on its own. On Tier 3, you can run five Gen-4.5 videos and five Veo 3.1 videos at the same time.

> [!NOTE] Proposed
> Today each project has its own tier, credits and limits.

| Tier | Total credits bought | Most you can spend in 30 days |
| --- | --- | --- |
| Tier 1 | Where you start | $100 |
| Tier 2 | $50 | $500 |
| Tier 3 | $100 | $2,000 |
| Tier 4 | $1,000 | $20,000 |
| Tier 5 | $5,000 | $100,000 |

## Tasks at once, for each model

| Kind of model | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
| --- | --- | --- | --- | --- | --- |
| Video and Characters | 1 | 3 | 5 | 10 | 20 |
| Image | 2 | 3 | 5 | 10 | 20 |
| Upscaling | 2 | 3 | 5 | 10 | 20 |
| Audio | 1 | 3 | 5 | 10 | 20 |
| Speech and music | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

Extra tasks wait with the status `THROTTLED`. When Runway is very busy, fewer than this may run. Ask about a guaranteed number if you depend on it.

## Generations in 24 hours, for each model

| Kind of model | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
| --- | --- | --- | --- | --- | --- |
| Video | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Image | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Upscaling | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Audio | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Speech and music | 50 | 1,000 | 2,000 | 10,000 | 30,000 |
| 3D | 50 | 500 | 1,000 | 5,000 | 25,000 |

Past this number, a new request gets a `429`. The count covers the last 24 hours, so it falls bit by bit rather than at midnight.

## Which row a model uses

- **Upscaling** covers [Ruby](/models/ruby), [Enhance Frame Rate](/models/enhance_frame_rate) and the Magnific upscalers.
- **Speech and music** covers the Eleven, Fish Audio and ACE Music models.
- Every size of a model shares one count. A 4K video from [Seedance 2.5](/models/seedance2_5), [Seedance 2.6](/models/seedance2_6) or [HappyWan Prime](/models/happywan_prime) counts the same as a 720p one.

There is no limit on requests per minute.

## Ask for more

Send an exception request from your usage page. An [enterprise plan](/guides/enterprise) can also guarantee how many tasks run at once.
