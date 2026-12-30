---
title: Muse Video 2
summary: 720p video with generated audio for 4 to 30 seconds, with up to 20 image, 5 video, and 5 audio references.
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `muse_video_2`
Price: $0.08 a second
Length: 4 to 30 seconds
Made by: Meta
```

::playground

## Muse Video 2 references

Meta's Muse Video 2 (`muse_video_2`) generates 4 to 30 seconds of 720p video with generated audio on [text to video](/api/text-to-video). `duration` is an integer and defaults to 10 seconds. `promptText` is required and accepts up to 32,000 characters. Audio is always included.

Set `ratio` to `1680:720`, `1280:720`, the default, `960:720`, `720:720`, `720:960`, or `720:1280`. These correspond to 21:9, 16:9, 4:3, 1:1, 3:4, and 9:16. There is no `resolution` parameter.

You can combine these reference fields in the same request:

| Field | Object shape | Limits | Mention in `promptText` |
| - | - | - | - |
| `references` | `{ "uri": "...", "tag": "hero" }`, with optional `tag` | Up to 20 images | `@Image1`, `@Image2`, or `@hero` |
| `referenceVideos` | `{ "type": "video", "uri": "..." }` | Up to 5 videos, each at least 4 seconds, at most 30 seconds combined | `@Video1`, `@Video2` |
| `referenceAudio` | `{ "type": "audio", "uri": "..." }` | Up to 5 MP3 or WAV clips | `@Audio1`, `@Audio2` |

Number each media type separately, starting at 1 in its array order. The API resizes and crops reference videos to the output ratio. See [reference input requirements](/assets/inputs#muse-video-2-reference-inputs) for image dimensions and file limits, and [pricing](/guides/pricing#video-generation-pricing) for costs.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 32,000 characters |
| Reference images | Up to 20 |
| Reference videos | Up to 5 |
| Reference audio | Up to 5 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## Price

| | |
| --- | --- |
| 720p | 8 credits a second, or $0.08 |
| References | No extra charge |
| Example | A ten-second video uses 80 credits, or $0.80 |

## Usage rules

| | |
| --- | --- |
| Provider | Meta. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-video--muse_video_2
