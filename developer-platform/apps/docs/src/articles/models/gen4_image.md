---
title: Gen-4 Image
summary: Runway's image generation model.
type: model
makes: image
added: 2025-05-16
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gen4_image`
Price: From $0.05 an image
Made by: Runway
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide)

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters |
| Reference images | Up to 3 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## Price

| | |
| --- | --- |
| 720p | 5 credits an image, or $0.05 |
| 1080p | 8 credits an image, or $0.08 |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--gen4_image
