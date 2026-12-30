---
title: Seedance 2.6
summary: Video up to 30 seconds and 4K, with sound.
type: model
makes: video
added: 2026-12-18
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2_6`
Price: From $0.32 a second
Length: 4 to 30 seconds
Made by: ByteDance
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- [Edit a video or carry it on](/guides/video#edit-a-video-you-have), with `mode` set to `edit` or `extend`.

`edit` and `extend` keep the shape of your video, so leave out `ratio`. Input videos must be at least 480p.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 15,000 characters. You can leave it out. |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 30 |
| Reference videos | Up to 10, counting the one you change |
| Reference audio | Up to 10 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Price

| | |
| --- | --- |
| 720p | 32 credits a second, or $0.32 |
| 1080p | 72 credits a second, or $0.72 |
| 4K | 117 credits a second, or $1.17 |
| Input video | 16, 36 or 61 more credits for each second of it, by size |
| Least you pay | 128 credits, or $1.28 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_6

### From an image

::sample image-to-video--seedance2_6

### From a video

::sample video-to-video--seedance2_6
