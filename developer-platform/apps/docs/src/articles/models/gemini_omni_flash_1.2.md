---
title: Gemini Omni 1.2 Flash
summary: Makes, edits and carries on video, up to 4K.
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
Model ID: `gemini_omni_flash_1.2`
Price: From $0.02 a second
Length: 3 to 15 seconds
Made by: Google
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- Edit a video or carry it on, with `mode` set to `edit` or `extend`.

With `duration` set to `auto`, Runway holds credits for 15 seconds and gives back what you don't use.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 5 |
| Reference videos | Up to 3 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `640:360`, `360:640`, `1280:720`, `720:1280`, `1920:1080`, `1080:1920`, `3840:2160`, `2160:3840` |

## Price

| | |
| --- | --- |
| 360p | 2 credits a second, or $0.02 |
| 720p | 7 credits a second, or $0.07 |
| 1080p | 10 credits a second, or $0.10 |
| 4K | 21 credits a second, or $0.21 |
| Each image | 1 credit |
| Input video | 1 credit for each second of it |
| Least you pay | 6 credits, or $0.06 |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--gemini_omni_flash_1.2

### From an image

::sample image-to-video--gemini_omni_flash_1.2

### From a video

::sample video-to-video--gemini_omni_flash_1.2
