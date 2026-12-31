---
title: Kling O3 4K
summary: 4K text, image, and video to video with image references, optional audio, and multishot prompts.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `klingO3_4k`
Price: $0.43 a second
Length: 3 to 15 seconds
Made by: Kling
```

::playground

- [Video to video](/api/video-to-video)

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Yes. No limit is published. |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `3840:2160`, `2160:3840`, `2880:2880` |

## Price

| | |
| --- | --- |
| 4K | 43 credits a second, or $0.43 |
| Example | A five-second video uses 215 credits, or $2.15 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--klingO3_4k

### From an image

::sample image-to-video--klingO3_4k

### From a video

::sample video-to-video--klingO3_4k
