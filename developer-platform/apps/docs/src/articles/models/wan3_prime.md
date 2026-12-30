---
title: WAN 3.0 Prime
summary: A quicker WAN 3.0.
type: model
makes: video
added: 2026-08-28
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `wan3_prime`
Price: From $0.068 a second
Length: 2 to 30 seconds
Made by: Alibaba
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.

Reference clips together last under 15 seconds. You can't mix a first or last frame with references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 20,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 10 |
| Reference videos | Up to 5 |
| Reference audio | Up to 5 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `832:480`, `720:544`, `624:624`, `544:720`, `480:832` |
| 720p | `1280:720`, `1104:832`, `960:960`, `832:1104`, `720:1280` |
| 1080p | `1920:1080`, `1648:1248`, `1440:1440`, `1248:1648`, `1080:1920` |
| Chosen for you | `auto_480p`, `auto_720p`, `auto_1080p` |

## Price

| | |
| --- | --- |
| 480p | 6.8 credits a second, or $0.068 |
| 720p | 14 credits a second, or $0.14 |
| 1080p | 28 credits a second, or $0.28 |

## Usage rules

| | |
| --- | --- |
| Provider | Alibaba. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--wan3_prime

### From an image

::sample image-to-video--wan3_prime
