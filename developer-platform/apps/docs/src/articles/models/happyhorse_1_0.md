---
title: HappyHorse 1.0
summary: Video with sound, 3 to 15 seconds.
type: model
makes: video
added: 2026-05-29
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `happyhorse_1_0`
Price: From $0.15 a second
Length: 3 to 15 seconds
Made by: Alibaba
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.

From an image, the video keeps the image's shape.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | One image, as the first frame |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `720p`, `1080p` |
| 720p | `1280:720`, `720:1280`, `960:960`, `1108:832`, `832:1108` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `1662:1248`, `1248:1662` |

## Price

| | |
| --- | --- |
| 720p | 15 credits a second, or $0.15 |
| 1080p | 30 credits a second, or $0.30 |

## Usage rules

| | |
| --- | --- |
| Provider | Alibaba. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--happyhorse_1_0

### From an image

::sample image-to-video--happyhorse_1_0
