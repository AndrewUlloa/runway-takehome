---
title: Enhance Frame Rate
summary: Changes how many frames a second a video has.
type: model
makes: upscale
added: 2026-09-17
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Send a file and get a better one
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `enhance_frame_rate`
Price: $0.01 for 2 seconds
Made by: Runway
```

::playground

## What it does

- [Converts a video](/guides/upscale-hdr).

The video can be 5 minutes long.

## Input limits

| | |
| --- | --- |
| Video | One |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Frames a second | `23_98`, `24`, `25`, `29_97`, `30`, `48`, `50`, `59_94`, `60`, `120` |

## Price

| | |
| --- | --- |
| Any rate | 1 credit for 2 seconds |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample video-upscale--enhance_frame_rate
