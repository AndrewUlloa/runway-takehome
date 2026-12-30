---
title: Muse Video 2
summary: 720p video with sound, 4 to 30 seconds.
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

## What it does

- [Text to video](/guides/video) from a prompt.
- Sound in every video. You can't turn it off.

Name references in the prompt as `@Image1`, `@Video1` and `@Audio1`, in the order you send them. You can also give an image a `tag` and use that.

Each reference video lasts at least 4 seconds, and together they last 30 seconds at most. Images are 32 to 5,000 pixels on each side.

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
