---
title: Seedance 2.0
summary: Video from 4 to 15 seconds, up to 4K.
type: model
makes: video
added: 2026-05-28
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2`
Price: From $0.14 a second
Length: 4 to 15 seconds
Made by: ByteDance
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.

Set `bitrate` to `high` to keep more detail in a larger file. It costs the same.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 10,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 9 |
| Reference videos | Up to 3, counting the one you change |
| Reference audio | Up to 3 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840`, `2160:3840` |

## Price

| | |
| --- | --- |
| 480p | 14 credits a second, or $0.14 |
| 720p | 30 credits a second, or $0.30 |
| 1080p | 40 credits a second, or $0.40 |
| 4K | 150 credits a second, or $1.50 |
| Least you pay | 56 credits, or $0.56 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2

### From an image

::sample image-to-video--seedance2

### From a video

::sample video-to-video--seedance2
