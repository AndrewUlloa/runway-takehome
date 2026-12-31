---
title: HappyWan Prime
summary: Accelerated HappyWan for faster generation: native audio, 2–45s duration, keyframes, image, video, and audio references, and video edit and extend. Output at 480p, 720p, 1080p, or native 4K (SDR or HDR).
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

## HappyWan Prime 4K output

For `happywan_prime`, choose 4K with `ratio`, not `resolution`. Set `dynamicRange` to `"hdr"` for HDR or omit it for SDR (`"sdr"`). HDR requires 4K. Omitting `ratio` still selects `auto_1080p`. Standard `happywan` does not accept 4K or `dynamicRange`.

| Framing | 4K `ratio` | Supported inputs |
| - | - | - |
| Automatic | `auto_4k` | All modes |
| 16:9 (UHD) | `3840:2160` | Text and references |
| 17:9 (DCI) | `4096:2160` | Text and references |
| 4:3 | `3336:2502` | Text, references, and keyframes |
| 1:1 | `2880:2880` | Text, references, and keyframes |
| 3:4 | `2502:3336` | Text, references, and keyframes |
| 9:16 | `2160:3840` | Text, references, and keyframes |
| 21:9 | `4410:1890` | Text, references, and keyframes |

For example, request five seconds of UHD HDR on [text to video](/api/text-to-video):

::sample happywan-hdr

On [image to video](/api/image-to-video), a single `promptImage` URI or an array with `position` set to `first` or `last` supplies keyframes. To guide the style without fixing a frame, use an array of images **without** `position`. For example, this request uses a reference image for DCI 4K SDR:

::sample happywan-image

On [video to video](/api/video-to-video), `reference` mode accepts every ratio above. Edits and extensions preserve the source framing, so use `auto_4k`. An extension takes a `duration` for the new footage. An edit follows the source duration; omit `duration` entirely:

::sample happywan-edit

See [input requirements](/assets/inputs), [output formats](/assets/outputs#happywan-prime-4k-video), and [pricing](/guides/pricing#video-generation-pricing).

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
