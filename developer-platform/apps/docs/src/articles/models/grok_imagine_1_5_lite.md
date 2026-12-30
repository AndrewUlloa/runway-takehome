---
title: Grok Imagine Video 1.5 Lite
summary: Quick, low-cost video, 1 to 15 seconds.
type: model
makes: video
added: 2026-10-01
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `grok_imagine_1_5_lite`
Price: From $0.02 a second
Length: 1 to 15 seconds
Made by: xAI
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first frame.

1080p is made at 720p, then enlarged.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Frames | One image, as the first frame |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `848:480`, `480:848`, `480:480`, `640:480`, `480:640`, `720:480`, `480:720` |
| 720p | `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1088:720`, `720:1088` |
| 1080p | `1904:1072`, `1072:1904`, `1424:1424`, `1648:1232`, `1232:1648`, `1744:1152`, `1152:1744` |
| Chosen for you | `auto_480p`, `auto_720p`, `auto_1080p` |

## Price

| | |
| --- | --- |
| 480p | 2 credits a second, or $0.02 |
| 720p | 3 credits a second, or $0.03 |
| 1080p | 14 credits a second, or $0.14 |
| First frame | 1 credit |

## Usage rules

| | |
| --- | --- |
| Provider | xAI. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--grok_imagine_1_5_lite

### From an image

::sample image-to-video--grok_imagine_1_5_lite
