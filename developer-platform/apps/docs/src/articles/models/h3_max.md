---
title: MiniMax H3 Max
summary: Low-cost video with sound, 5 to 15 seconds.
type: model
makes: video
added: 2026-09-03
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `h3_max`
Price: From $0.05 a second
Length: 5 to 15 seconds
Made by: MiniMax
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.

The video keeps the shape of your image. Images need at least 256 pixels on each side.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 6,000 characters |
| Frames | A first frame, a last frame or both |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `480p`, `768p` |

## Price

| | |
| --- | --- |
| 480p | 5 credits a second, or $0.05 |
| 768p | 8 credits a second, or $0.08 |

## Usage rules

| | |
| --- | --- |
| Provider | MiniMax. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--h3_max

### From an image

::sample image-to-video--h3_max
