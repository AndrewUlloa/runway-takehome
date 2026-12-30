---
title: Act-Two
summary: Moves a character the way a person moves in your video.
type: model
makes: video
added: 2025-07-21
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `act_two`
Price: $0.05 a second
Made by: Runway
```

::playground

## What it does

- [Copies a performance](/guides/video#move-a-character-with-your-own-acting) onto a character in an image or video.

## Input limits

| | |
| --- | --- |
| Character | One image or video |
| Performance | One video of a person |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280`, `960:960`, `1104:832`, `832:1104`, `1584:672` |

## Price

| | |
| --- | --- |
| Any size | 5 credits a second, or $0.05 |
| Example | A ten-second video uses 50 credits, or $0.50 |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample character-performance
