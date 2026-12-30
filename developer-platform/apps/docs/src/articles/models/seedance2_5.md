---
title: Seedance 2.5
summary: Video up to 30 seconds and 4K, with many references.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2_5`
Price: From $0.20 a second
Length: 4 to 30 seconds
Made by: ByteDance
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- [Try a cheap draft first](/guides/video#try-it-cheaply-first), then finish it in 1080p.
- [Edit a video or carry it on](/guides/video#edit-a-video-you-have), with `mode` set to `edit` or `extend`.

`edit` and `extend` keep the shape of your video, so leave out `ratio`. For `edit`, set `duration` to `auto`. Input videos must be at least 480p.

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
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Price

| | |
| --- | --- |
| 480p | 20 credits a second, or $0.20 |
| 720p | 30 credits a second, or $0.30 |
| 1080p | 68 credits a second, or $0.68 |
| 4K | 110 credits a second, or $1.10 |
| Input video | 10, 15, 34 or 57 more credits for each second of it, by size |
| Least you pay | 80 credits, or $0.80 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_5

### From an image

::sample image-to-video--seedance2_5

### From a video

::sample video-to-video--seedance2_5

## Make a 4K video

Choose 4K with `ratio`.

::sample seedance-4k

## Draft, then finish

A draft is always 480p. Send its task ID alone within 7 days to finish it in 1080p. You pay for both.

::sample seedance-draft

::sample seedance-finish-draft
