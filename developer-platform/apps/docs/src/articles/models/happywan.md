---
title: HappyWan
summary: Video with sound, 2 to 45 seconds, with up to 50 images.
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
Model ID: `happywan`
Price: From $0.05 a second
Length: 2 to 45 seconds
Made by: Alibaba
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.
- Edit a video or carry it on, with `mode` set to `edit` or `extend`.

For `edit` and `extend`, use an automatic `ratio`. `edit` follows the length of your video, so leave out `duration`.

Clips you refer to last 2 to 45 seconds each, and 45 together. Input and output together can't pass 90 seconds.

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
| Chosen for you | `auto_480p`, `auto_720p`, `auto_1080p` |

## Price

| | |
| --- | --- |
| 480p | 5 credits a second, or $0.05 |
| 720p | 10 credits a second, or $0.10 |
| 1080p | 20 credits a second, or $0.20 |
| Input video | The same price for each second of it |

## Usage rules

| | |
| --- | --- |
| Provider | Alibaba. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--happywan

### From an image

::sample image-to-video--happywan

### From a video

::sample video-to-video--happywan
