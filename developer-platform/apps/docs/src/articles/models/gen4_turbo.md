---
title: Gen-4 Turbo
summary: Runway's fastest way to turn an image into video.
type: model
makes: video
added: 2025-04-04
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gen4_turbo`
Price: $0.05 a second
Length: 2 to 10 seconds
Made by: Runway
```

::playground

## What it does

- [Image to video](/guides/video), with your image as the first frame.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters. You can leave it out. |
| Frames | One image, as the first frame |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280`, `1104:832`, `832:1104`, `960:960`, `1584:672` |

## Price

| | |
| --- | --- |
| Any size | 5 credits a second, or $0.05 |
| Example | A five-second video uses 25 credits, or $0.25 |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample image-to-video--gen4_turbo
