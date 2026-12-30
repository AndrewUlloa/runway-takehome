---
title: Mirelo SFX 2.1
summary: Sound effects from text, or matched to a video.
type: model
makes: audio
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/audio: Send a request and get the sound
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `mirelo_sfx_2_1`
Price: $0.02 a second
Made by: Mirelo
```

::playground

## What it does

- [Sound effects](/guides/audio) from a description.
- Sound that matches a video you send.
- Up to 4 versions at once, with `numVariants`.

From a video, you get the sound alone. The video can be 10 minutes long, and `duration` can't be longer than it is.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,000 characters |
| Video | One |
| Video size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Length | 0.1 to 600 seconds |
| Files | MP3, WAV |

## Price

| | |
| --- | --- |
| Sound | 2 credits a second for each version |

## Usage rules

| | |
| --- | --- |
| Provider | Mirelo. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### Sound effects

::sample sound-effect--mirelo_sfx_2_1

### Match a video

::sample video-to-audio--mirelo_sfx_2_1
