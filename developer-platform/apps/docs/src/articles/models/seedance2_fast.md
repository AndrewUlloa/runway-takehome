---
title: Seedance 2.0 Fast
summary: Faster cinematic video at 480p and 720p with duration, aspect ratio, references, and optional audio.
type: model
makes: video
added: 2026-06-05
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedance2_fast`
Price: From $0.11 a second
Length: 4 to 15 seconds
Made by: ByteDance
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Input limits

| | |
| --- | --- |
| Prompt | Up to 10,000 characters |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 9 |
| Reference videos | Up to 3, counting the one you change |
| Reference audio | Up to 3 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## Price

| | |
| --- | --- |
| 480p | 11 credits a second, or $0.11 |
| 720p | 24 credits a second, or $0.24 |
| Least you pay | 44 credits, or $0.44 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_fast

### From an image

::sample image-to-video--seedance2_fast

### From a video

::sample video-to-video--seedance2_fast
