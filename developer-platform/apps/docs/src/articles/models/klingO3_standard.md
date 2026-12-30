---
title: Kling O3 Standard
summary: 720p video that can follow reference images.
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
Model ID: `klingO3_standard`
Price: $0.13 a second
Length: 3 to 15 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.

Sound costs nothing extra. When you change a video, you pay for each second of the one you send.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Yes. No limit is published. |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280`, `960:960` |

## Price

| | |
| --- | --- |
| 720p | 13 credits a second, or $0.13 |
| Example | A five-second video uses 65 credits, or $0.65 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--klingO3_standard

### From an image

::sample image-to-video--klingO3_standard

### From a video

::sample video-to-video--klingO3_standard
