---
title: Gen-4.5
summary: Runway's own model for video from text or an image, 2 to 10 seconds.
type: model
makes: video
added: 2026-02-10
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /guides/professional-outputs: ProRes, image sequences and HDR
---

```facts
Model ID: `gen4.5`
Price: $0.12 a second
Length: 2 to 10 seconds
Made by: Runway
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.
- [Files for editing](/guides/professional-outputs), including ProRes, PNG sequences and HDR.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters |
| Frames | One image, as the first frame |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| From text | `1280:720`, `720:1280` |
| From an image | `1280:720`, `720:1280`, `1104:832`, `960:960`, `832:1104`, `1584:672` |

## Price

| | |
| --- | --- |
| MP4 | 12 credits a second, or $0.12 |
| ProRes or PNG | 5 more credits a second |
| 10-bit and HDR | 20 more credits a second |
| Example | A five-second MP4 uses 60 credits, or $0.60 |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--gen4.5

### From an image

::sample image-to-video--gen4.5
