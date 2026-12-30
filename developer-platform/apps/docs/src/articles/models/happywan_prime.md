---
title: HappyWan Prime
summary: A quicker HappyWan that also makes 4K and HDR.
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `happywan_prime`
Price: From $0.068 a second
Length: 2 to 45 seconds
Made by: Alibaba
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- Edit a video or carry it on, with `mode` set to `edit` or `extend`.
- 4K in HDR, with `dynamicRange` set to `hdr`.

For `edit` and `extend`, use an automatic `ratio`. `edit` follows the length of your video, so leave out `duration`.

`3840:2160` and `4096:2160` work with text and references, but not with a first or last frame. `auto_4k` works with everything.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 25,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 50 |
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
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| Chosen for you | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## Price

| | |
| --- | --- |
| 480p | 6.8 credits a second, or $0.068 |
| 720p | 14 credits a second, or $0.14 |
| 1080p | 28 credits a second, or $0.28 |
| 4K | 51 credits a second, or $0.51 |
| 4K HDR | 59 credits a second, or $0.59 |
| Input video | 4.08, 8.4, 16.8 or 31 more credits for each second of it, by size |

## Usage rules

| | |
| --- | --- |
| Provider | Alibaba. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--happywan_prime

### From an image

::sample image-to-video--happywan_prime

### From a video

::sample video-to-video--happywan_prime

## Make a 4K HDR video

HDR works only at 4K.

::sample happywan-hdr

## Follow the style of an image

Leave out `position`, and the image guides the style instead of fixing a frame.

::sample happywan-image

## Edit a video in 4K

::sample happywan-edit
