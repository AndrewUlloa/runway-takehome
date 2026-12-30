---
title: Aleph 2.0
summary: Changes a video you already have, from a prompt.
type: model
makes: video
added: 2026-06-02
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /guides/professional-outputs: ProRes, image sequences and HDR
---

```facts
Model ID: `aleph2`
Price: $0.28 a second
Length: Same as your video
Made by: Runway
```

::playground

## What it does

- [Changes a video](/guides/video#edit-a-video-you-have) from a prompt, or from up to 5 frames you edited yourself.
- [Files for editing](/guides/professional-outputs), including ProRes, PNG sequences and HDR.

The result keeps the length and size of your video, up to 1080p. Your video can be 2 to 30 seconds long, at 30 frames a second or fewer.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters. You can leave it out. |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Size | The size of your video, up to 1080p |
| Shape | Change it with `targetAspectRatio` |

## Price

| | |
| --- | --- |
| MP4 | 28 credits a second, or $0.28 |
| Least you pay | 56 credits, or $0.56 |
| ProRes or PNG | 5 more credits a second |
| 10-bit and HDR | 20 more credits a second, or 40 over 4 megapixels |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample video-to-video--aleph2
