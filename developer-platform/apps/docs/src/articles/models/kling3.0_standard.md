---
title: Kling 3.0 Standard
summary: 720p video from text or an image, 3 to 15 seconds.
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
Model ID: `kling3.0_standard`
Price: From $0.09 a second
Length: 3 to 15 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.

Sound is on unless you set `audio` to `false`.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters. You can leave it out. |
| Frames | A first frame, a last frame or both |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280`, `960:960` |

## Price

| | |
| --- | --- |
| With sound | 13 credits a second, or $0.13 |
| Without sound | 9 credits a second, or $0.09 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling3.0_standard

### From an image

::sample image-to-video--kling3.0_standard
