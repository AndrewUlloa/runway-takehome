---
title: PixVerse V7
summary: Video up to 60 seconds at 480p, 720p, 1080p, and 2k with toggleable native audio, first-frame animation, and up to 30 image, 5 video, and 5 audio references.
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

- [Video to video](/api/video-to-video)

## PixVerse V7 references and endpoints

PixVerse V7 (`pixverse_v7`) generates 3 to 60 seconds of video (default 5) at `resolution` of `480p`, `720p` (default), `1080p`, or `2k` across [text to video](/api/text-to-video), [image to video](/api/image-to-video), and [video to video](/api/video-to-video). Native audio defaults to on (`audio: true`) and can be disabled (`audio: false`) at no price difference. Optional `seed` accepts an integer from `0` to `2147483647`.

| Endpoint | Mode | `promptText` | `ratio` | References |
| - | - | - | - | - |
| `POST /v1/text_to_video` | Text to video, or reference to video | Required (up to 2,048 UTF-8 bytes) | `16:9` (default), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3`; `auto` (default) when visual references are supplied | Up to 30 images, 5 videos, 5 audio clips |
| `POST /v1/image_to_video` | First-frame image to video (`promptImage` URI or `[{ uri, position: "first" }]`) | Optional (up to 2,048 UTF-8 bytes) | Not accepted (follows input frame aspect ratio) | Not supported |
| `POST /v1/video_to_video` | Video to video / reference to video (`promptVideo` uses 1 of 5 video slots) | Required (up to 2,048 UTF-8 bytes) | `auto` (default) or any of the 8 ratios above | `promptVideo` plus up to 4 `referenceVideos`, 30 images, 5 audio clips |

On text to video without image or video references, `ratio: "auto"` is rejected. Image to video cannot be combined with `references`, `referenceVideos`, or `referenceAudio`.

### Reference limits and prompt addressing

- **`references`** (images): up to 30 `{ uri, tag? }` objects with optional unique tags. Address them in `promptText` as `@Image1`, `@Image2`, or `@<tag>`. Images larger than 2048 px on either side are automatically resized to fit within 2048×2048.
- **`referenceVideos`** (MP4 or MOV): up to 5 clips on text to video, or up to 4 on video to video because `promptVideo` takes 1 slot. Each clip must be 3–30 seconds (up to 32 MB by HTTPS URL, or up to 47 MB via [ephemeral uploads](/assets/uploads)); combined video duration cannot exceed 30 seconds. Address them as `@Video1`, `@Video2`, and so on.
- **`referenceAudio`** (MP3, M4A, or WAV): up to 5 clips, each 3–30 seconds and at most 15 MB; combined audio duration cannot exceed 30 seconds. Requires at least one image or video reference. Address them as `@Audio1`, `@Audio2`, and so on.

::sample reference-everything

See [pricing](/guides/pricing#video-generation-pricing) for per-resolution rates and reference video billing.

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
