---
title: Kling 4.0
summary: Video from 3 to 30 seconds, from text, images or clips.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `kling_4`
Price: From $0.157 a second
Length: 3 to 30 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- [Several shots in one prompt](/guides/video#write-several-shots-in-one-prompt).

Sound is always on. The API lists 4K sizes too, but no price for them is published.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 26,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 10 |
| Reference videos | Up to 5, counting the one you change |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| Chosen for you | `auto_720p`, `auto_1080p`, `auto_4k` |

## Price

| | |
| --- | --- |
| 720p | 15.7 credits a second, or $0.157 |
| 1080p | 23.5 credits a second, or $0.235 |
| 720p with input video | 9.4 credits a second, plus 9.4 for each second of input or output, whichever is longer |
| 1080p with input video | 14.1 credits a second, plus 14.1 for each second of input or output, whichever is longer |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling_4

### From an image

::sample image-to-video--kling_4

### From a video

::sample video-to-video--kling_4

## Write several shots

Give each shot a time. The cuts are close, but not exact to the frame.

::sample multi-shot-prompt
