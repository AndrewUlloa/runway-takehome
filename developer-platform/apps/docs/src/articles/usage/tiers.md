---
title: API Usage Tiers & Limits
summary: Understand Runway Dev usage tiers and rate limits. Learn about request quotas, scaling options and tier benefits for different usage levels.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: What to do when you reach a limit
  - /usage/autobilling: How the spending limit affects automatic payments
  - /guides/enterprise: Go beyond the highest tier
---

In order to protect our API against abuse and to ensure fair access to our models, we have limits in place that govern how many generations you can create. [Create an account](/sign-up) to get started.

## Usage Tiers

Each project on Runway Dev is subject to a set of limits. The tier sets the limits of your project. The limits are per model, per project. For example, imagine you are on Tier 3. Your project can have 5 concurrent Gen-4.5 generations and 5 concurrent Veo 3.1 generations simultaneously.

Most models within the same modality share the same concurrency limits, determined by your tier and listed below. Ruby, Enhance Frame Rate, and Magnific upscalers share a separate limit table (matching each other). Eleven v4 uses the same limits as Eleven v3. Eleven v4 Turbo uses the same limits as Eleven v4. Eleven Music v2.5 uses the same limits as Eleven v4. ACE Music v1 uses the same limits as Eleven Music v2.5. Seedance 2.5 uses the video limits at every output resolution. Its 480p, 720p, 1080p, and 4K requests count toward the same per-project Seedance 2.5 concurrency and daily generation limits; 4K does not have a separate quota. Seedance 2.6 uses the same video limits as Seedance 2.5, counted separately for Seedance 2.6. Its 720p, 1080p, and 4K requests share one quota.

HappyWan Prime also uses the video limits. Its 4K SDR and HDR requests count toward the same per-project HappyWan Prime limits as 480p, 720p, and 1080p requests. When your project reaches the spend criteria for the next tier, the tier upgrade applies automatically with no waiting period.

| Tier | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
| --- | --- | --- | --- | --- | --- |
| Maximum monthly spend | $100 | $500 | $2,000 | $20,000 | $100,000 |
| How to reach it | Default | Immediately after $50 purchased | Immediately after $100 purchased | Immediately after $1,000 purchased | Immediately after $5,000 purchased |

**Concurrency limit, per model**

| Model type | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
| --- | --- | --- | --- | --- | --- |
| Video | 1 | 3 | 5 | 10 | 20 |
| Image | 2 | 3 | 5 | 10 | 20 |
| Upscaling (Ruby, Enhance Frame Rate, Magnific) | 2 | 3 | 5 | 10 | 20 |
| Audio | 1 | 3 | 5 | 10 | 20 |
| Speech and music | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

**Maximum daily generations, per model**

| Model type | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 |
| --- | --- | --- | --- | --- | --- |
| Video | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Image | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Upscaling (Ruby, Enhance Frame Rate, Magnific) | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Audio | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Speech and music | 50 | 1,000 | 2,000 | 10,000 | 30,000 |
| 3D | 50 | 500 | 1,000 | 5,000 | 25,000 |

For custom tier information, higher limits, or guaranteed concurrency, file an exception request from the usage page when logged in to the developer portal. These and other benefits fall under [enterprise partnerships](/)

## Details

### Concurrency limit

This is the *maximum* number of tasks the API will allow you to run concurrently. If you submit more tasks than this limit, your tasks will have a `status` of `"THROTTLED"`, indicating that the task is stored on our servers but has not been enqueued for processing. Throttled tasks will be enqueued in approximately the order that they were submitted in.

Note that all video generation models share the same concurrency limits, as do all image generation models. Runway Characters has the same concurrency limits as Gen-4.5 and other video models. Ruby (`ruby`), Enhance Frame Rate (`enhance_frame_rate`), and Magnific upscalers share the same concurrency and daily limits as each other — select them in the table above for the per-tier values. Eleven v4 (`eleven_v4`) uses the same concurrency and daily limits as Eleven v3. Eleven v4 Turbo (`eleven_v4_turbo`) uses the same concurrency and daily limits as Eleven v4. Eleven Music v2.5 (`eleven_music_v2_5`) uses the same concurrency and daily limits as Eleven v4. Fish Audio S2.1 Pro (`fish_s2_1_pro`) and Fish Audio Drama 3 (`fish_drama_3`) use the same concurrency and daily limits as Eleven v4. ACE Music v1 (`ace_music_v1`) uses the same concurrency and daily limits as Eleven Music v2.5. To discuss custom concurrency options, reach out to enterprise@runwayml.com

In rare cases, you may experience lower than maximum concurrency depending on system load. If you are interested in guaranteed (minimum) concurrency, please contact us using the limits exception form in the usage page of the developer portal.

#### Concurrency limit example

To help you reason about how these limits work, here's an example using some approximations.

Assume you want to generate 200 videos and you have a concurrency limit of 5:

1. You can submit all 200 video request tasks at the same time.
2. Runway handles the queueing logic and starts executing them in rapid fashion 5-at-a-time, in sequential order based on creation time.
3. The first 5 videos finish in 15 seconds and the 6th to 10th videos begin generating. They finish in 15 additional seconds.
4. All 200 videos are complete within 10 minutes (15 seconds x 200 videos / 5 concurrency).

### No maximum requests-per-minute limit

There is **no maximum requests-per-minute limit**, as long as your requests are within your maximum daily generations limit.

If you submit more generations than can execute simultaneously on your concurrency limit, our API queues the additional requests. You do not need to add rate-limiting logic to your integration.

### Maximum daily generations

This is the maximum number of generations you can create in a 24-hour rolling window. The limit resets continuously based on when each request was made, not at a fixed daily reset time.

If you exceed this limit, you'll receive a `429 Too Many Requests` response to the task creation request, indicating you've exceeded your quota.

### Maximum monthly spend

This is the amount of money your project is allowed to spend on credits in a 30-day window. You will be prevented from purchasing more than this amount, and autobilling will cap any automatic recharges at your remaining monthly spend.
