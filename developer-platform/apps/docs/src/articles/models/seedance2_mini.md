---
title: Seedance 2.0 Mini
summary: The cheapest Seedance 2.0, at 480p and 720p.
type: model
makes: video
added: 2026-06-26
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2_mini`
Price: From $0.07 a second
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

## Price

| | |
| --- | --- |
| 480p | 7 credits a second, or $0.07 |
| 720p | 15 credits a second, or $0.15 |
| Least you pay | 28 credits, or $0.28 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_mini

### From an image

::sample image-to-video--seedance2_mini

### From a video

::sample video-to-video--seedance2_mini
