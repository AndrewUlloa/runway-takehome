---
title: Kling 4.0 Flash
summary: A quicker Kling 4.0 at 720p, 3 to 20 seconds.
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `kling_4_flash`
Price: From $0.094 a second
Length: 3 to 20 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.
- Video to video, which changes a video or follows it.

Sound is always on. Input videos together count for 20 seconds at most.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 26,000 characters |
| Frames | One image, as the first frame |
| Reference images | Up to 10 |
| Reference videos | Up to 5 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| From text | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |
| From an image | `auto_720p` |
| From a video | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |

## Price

| | |
| --- | --- |
| 720p | 9.4 credits a second, or $0.094. You pay for at least 29 credits. |
| With input video | 6.3 credits a second, plus 6.3 for each second of input or output, whichever is longer |
| Example | A five-second video uses 47 credits, or $0.47 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling_4_flash

### From an image

::sample image-to-video--kling_4_flash

### From a video

::sample video-to-video--kling_4_flash
