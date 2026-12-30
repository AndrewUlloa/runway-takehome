---
title: Magnific Video Upscaler
summary: Enlarges a video up to 4K and adds detail.
type: model
makes: upscale
added: 2026-06-11
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Send a file and get a better one
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `magnific_video_upscaler_creative`
Price: From $0.007 a frame
Made by: Magnific
```

::playground

## What it does

- [Converts a video](/guides/upscale-hdr).

The video can be 30 seconds long. With `fpsBoost`, the result can have more frames, which cost more.

## Input limits

| | |
| --- | --- |
| Video | One |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `720p`, `1k`, `2k`, `4k` |

## Price

| | |
| --- | --- |
| 720p and 1K | $0.007 a frame |
| 2K | $0.009 a frame |
| 4K | $0.012 a frame |
| Example | Ten seconds at 30 frames a second in 4K use 360 credits, or $3.60 |

## Usage rules

| | |
| --- | --- |
| Provider | Magnific. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample video-upscale--magnific_video_upscaler_creative
