---
title: Kling 2.5 Turbo Pro
summary: Video of 5 or 10 seconds from text or an image.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `kling2.5_turbo_pro`
Price: $0.12 a second
Length: 5 or 10 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | A first frame, a last frame or both |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1920:1080`, `1440:1440`, `1080:1920`, `1280:720`, `720:720`, `720:1280` |

## Price

| | |
| --- | --- |
| Any size | 12 credits a second, or $0.12 |
| Example | A five-second video uses 60 credits, or $0.60 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling2.5_turbo_pro

### From an image

::sample image-to-video--kling2.5_turbo_pro
