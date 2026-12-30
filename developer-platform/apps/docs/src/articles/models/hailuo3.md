---
title: MiniMax H3
summary: Video that follows images, clips and sound.
type: model
makes: video
added: 2026-08-05
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `hailuo3`
Price: From $0.10 a second
Length: 5 to 15 seconds
Made by: MiniMax
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Video to video, which changes a video or follows it.

You can't mix a first or last frame with other reference images. Reference audio needs reference images.

`ratio` can be `adaptive` only when you send an image or a video.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 6,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 9 |
| Reference videos | Up to 3, counting the one you change |
| Reference audio | Up to 3 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `768p`, `2k` |
| Shapes | `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| Chosen for you | `adaptive` |

## Price

| | |
| --- | --- |
| 768p | 10 credits a second, or $0.10 |
| 2K | 15 credits a second, or $0.15 |
| Each image | 2 credits |
| Input video | The same price for each second of it, up to 15 seconds |

## Usage rules

| | |
| --- | --- |
| Provider | MiniMax. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--hailuo3

### From an image

::sample image-to-video--hailuo3

### From a video

::sample video-to-video--hailuo3
