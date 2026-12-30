---
title: Veo 3.1 Fast
summary: A quicker Veo 3.1, with sound and speech.
type: model
makes: video
added: 2025-10-15
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `veo3.1_fast`
Price: From $0.10 a second
Length: 4, 6 or 8 seconds
Made by: Google
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters |
| Frames | A first frame, a last frame or both |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1280:720`, `720:1280`, `1080:1920`, `1920:1080` |

## Price

| | |
| --- | --- |
| With sound | 15 credits a second, or $0.15 |
| Without sound | 10 credits a second, or $0.10 |
| Example | An eight-second video with sound uses 120 credits, or $1.20 |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--veo3.1_fast

### From an image

::sample image-to-video--veo3.1_fast
