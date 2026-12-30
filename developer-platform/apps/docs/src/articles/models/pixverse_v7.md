---
title: PixVerse V7
summary: Video up to 60 seconds, with sound if you want it.
type: model
makes: video
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `pixverse_v7`
Price: From $0.036 a second
Length: 3 to 60 seconds
Made by: PixVerse
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.
- Video to video, which changes a video or follows it.

Name references in the prompt as `@Image1`, `@Video1` and `@Audio1`, or by their `tag`. The prompt can be 2,048 bytes long.

From an image, the video keeps the image's shape, so leave out `ratio`. Reference audio needs at least one image or video with it.

Each reference clip lasts 3 to 30 seconds, and 30 together for each kind.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,048 bytes |
| Frames | One image, as the first frame |
| Reference images | Up to 30 |
| Reference videos | Up to 5, counting the one you change |
| Reference audio | Up to 5 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `480p`, `720p`, `1080p`, `2k` |
| Shapes | `16:9`, `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` |
| Chosen for you | `auto` |

## Price

| | |
| --- | --- |
| 480p | 3.552 credits a second, or $0.03552 |
| 720p | 7.104 credits a second, or $0.07104 |
| 1080p | 14.208 credits a second, or $0.14208 |
| 2K | 26.64 credits a second, or $0.2664 |
| Input video | The same price for each second of it |
| Example | A five-second 720p video uses 36 credits, or $0.36 |

## Usage rules

| | |
| --- | --- |
| Provider | PixVerse. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--pixverse_v7

### From an image

::sample image-to-video--pixverse_v7

### From a video

::sample video-to-video--pixverse_v7
