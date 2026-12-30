---
title: Kling 4.0
summary: 720p or 1080p video for 3–30 seconds, from text, frames, and image or video references, or an edit of a source video.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `kling_4`
Price: From $0.157 a second
Length: 3 to 30 seconds
Made by: Kling
```

::playground

- [Video to video](/api/video-to-video)

## Kling 4.0 multi-shot prompts

To generate several shots in one Kling 4.0 video, describe the shot order, time ranges, and transitions in `promptText`. Set `duration` to the total clip length, with the shot ranges covering that duration.

For example, this [text-to-video](/api/text-to-video) request asks for an 8-second video with cuts at 2 and 6 seconds:

::sample multi-shot-prompt

Shot timings are instructions to the model, not frame-exact edit points. Review the generated clip when precise pacing matters. See [Kling's prompting guide](https://kling.ai/quickstart/kling-4-model-user-guide) for more examples.

To try this in the [Playground](/playground), choose Kling 4.0 text-to-video, paste the shot list into the prompt field, and set the duration to 8 seconds.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 26,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 10 |
| Reference videos | Up to 5, counting the one you change |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| Chosen for you | `auto_720p`, `auto_1080p`, `auto_4k` |

## Price

| | |
| --- | --- |
| 720p | 15.7 credits a second, or $0.157 |
| 1080p | 23.5 credits a second, or $0.235 |
| 720p with input video | 9.4 credits a second, plus 9.4 for each second of input or output, whichever is longer |
| 1080p with input video | 14.1 credits a second, plus 14.1 for each second of input or output, whichever is longer |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling_4

### From an image

::sample image-to-video--kling_4

### From a video

::sample video-to-video--kling_4
