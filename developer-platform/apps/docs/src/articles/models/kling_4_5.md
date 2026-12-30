---
title: Kling 4.5
summary: Video with sound, 3 to 45 seconds, with cheap drafts.
type: model
makes: video
added: 2026-12-14
updated: 2026-12-30
related:
  - /guides/video: Send a request and get the clip
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `kling_4_5`
Price: From $0.066 a second
Length: 3 to 45 seconds
Made by: Kling
```

::playground

## What it does

- [Text to video](/guides/video) from a prompt.
- [Image to video](/guides/video), with your image as the first or last frame.
- Start or end on an image you choose, or both.
- Draft in 480p, then finish the one you like in 1080p.

Sound is always on. Outside English, a prompt can have 22,000 characters.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 52,000 characters. You can leave it out. |
| Frames | A first frame, a last frame or both |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Chosen for you | `auto_480p`, `auto_1080p` |

## Price

| | |
| --- | --- |
| 480p draft | 6.6 credits a second, or $0.066. You pay for at least 20 credits. |
| 1080p | 24.6 credits a second, or $0.246. You pay for at least 74 credits. |
| Example | A five-second 1080p video uses 123 credits, or $1.23 |

## Usage rules

| | |
| --- | --- |
| Provider | Kling. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-video--kling_4_5

### From an image

::sample image-to-video--kling_4_5

## Draft, then finish

Render a cheap draft. When you like it, send its task ID alone. You have 14 days.

::sample kling-draft

::sample kling-finish-draft
