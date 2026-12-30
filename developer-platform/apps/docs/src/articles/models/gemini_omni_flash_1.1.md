---
title: Gemini Omni Flash 1.1
summary: Video from text, images or clips, up to 4K.
type: model
makes: video
added: 2026-08-27
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gemini_omni_flash_1.1`
Price: From $0.034 a second
Length: 3 to 10 seconds
Made by: Google
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- Edit a video or carry it on, with `mode` set to `edit` or `extend`.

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
| 360p | 3.4 credits a second, or $0.034 |
| 720p | 10 credits a second, or $0.10 |
| 1080p | 15 credits a second, or $0.15 |
| 4K | 30 credits a second, or $0.30 |
| Each image | 1 credit |
| Input video | 1 credit for each second of it |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--gemini_omni_flash_1.1

### From an image

::sample image-to-video--gemini_omni_flash_1.1

### From a video

::sample video-to-video--gemini_omni_flash_1.1
