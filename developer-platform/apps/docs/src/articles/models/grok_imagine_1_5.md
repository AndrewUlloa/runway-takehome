---
title: Grok Imagine Video 1.5
summary: Video with sound, 1 to 15 seconds.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `grok_imagine_1_5`
Price: From $0.10 a second
Length: 1 to 15 seconds
Made by: xAI
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.

Name images in the prompt as `[Image 1]`. Sound needs at least one image with it, and with images the largest size is 720p.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | One image, as the first frame |
| Reference images | Up to 7 |
| Reference audio | Up to 3 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `480p`, `720p`, `1080p` |
| Shapes | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |

## Price

| | |
| --- | --- |
| 480p | 10 credits a second, or $0.10 |
| 720p | 16 credits a second, or $0.16 |
| 1080p | 29 credits a second, or $0.29 |
| Each image or sound | 1 credit |

## Usage rules

| | |
| --- | --- |
| Provider | xAI. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--grok_imagine_1_5

### From an image

::sample image-to-video--grok_imagine_1_5
