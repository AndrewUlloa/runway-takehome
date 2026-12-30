---
title: Gemini Omni Flash
summary: Makes and edits 720p video, 3 to 10 seconds.
type: model
makes: video
added: 2026-07-01
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gemini_omni_flash`
Price: From $0.10 a second
Length: 3 to 10 seconds
Made by: Google
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.
- Video to video, which changes a video or follows it.

An input video can be 10 seconds long at most. The result keeps its direction, wide or tall.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Frames | One image, as the first frame |
| Reference images | Up to 5 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280` |

## Price

| | |
| --- | --- |
| From text | 10 credits a second, or $0.10 |
| From an image | 10 credits a second, plus 1 for the image |
| From a video | 11 credits for each second you send, plus 1 for each reference image |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--gemini_omni_flash

### From an image

::sample image-to-video--gemini_omni_flash

### From a video

::sample video-to-video--gemini_omni_flash
