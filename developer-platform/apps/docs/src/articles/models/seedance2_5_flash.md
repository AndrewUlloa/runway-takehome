---
title: Seedance 2.5 Flash
summary: Seedance 2.5 for less, at 480p and 720p.
type: model
makes: video
added: 2026-11-16
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2_5_flash`
Price: From $0.13 a second
Length: 4 to 30 seconds
Made by: ByteDance
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- [Edit a video or carry it on](/guides/video#edit-a-video-you-have), with `mode` set to `edit` or `extend`.

It has no drafts, 1080p or 4K. Use [Seedance 2.5](/models/seedance2_5) for those.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 15,000 characters. You can leave it out. |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 10 |
| Reference videos | Up to 5, counting the one you change |
| Reference audio | Up to 5 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## Price

| | |
| --- | --- |
| 480p | 13 credits a second, or $0.13 |
| 720p | 20 credits a second, or $0.20 |
| Input video | 7 or 10 more credits for each second of it, by size |
| Least you pay | 52 credits, or $0.52 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_5_flash

### From an image

::sample image-to-video--seedance2_5_flash

### From a video

::sample video-to-video--seedance2_5_flash
