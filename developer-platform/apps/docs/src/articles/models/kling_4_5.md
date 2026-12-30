---
title: Kling 4.5
summary: 1080p video with native audio for 3–45 seconds from text or first and last frames, with 480p draft previews and 1080p enhancement.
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

## Kling 4.5 draft mode

Kling 4.5 (`kling_4_5`) generates 3 to 45 seconds of video (default 5), or `duration: "auto"` to let the model recognize duration from the prompt (defaulting to 30 seconds), with native audio on [text to video](/api/text-to-video) and [image to video](/api/image-to-video). Video to video is not supported. Native audio is always on.

Prompts accept up to 52,000 English characters or 22,000 non-English characters. Mixed prompts share that budget.

On text to video, `ratio` selects one of 12 pixel sizes across 480p and 1080p (default `1920:1080`), or `auto_480p` or `auto_1080p` to let the model recognize aspect ratio from the prompt (defaulting to 16:9):

| Aspect ratio | 480p (draft) `ratio` | 1080p `ratio` |
| - | - | - |
| 21:9 | `992:432` | `2206:946` |
| 16:9 | `854:480` | `1920:1080` |
| 4:3 | `752:560` | `1664:1248` |
| 1:1 | `640:640` | `1440:1440` |
| 3:4 | `560:752` | `1248:1664` |
| 9:16 | `480:854` | `1080:1920` |

On image to video, `promptImage` accepts one image URI (opening frame) or an array of one or two `{ uri, position }` objects with `"first"` and/or `"last"`. Either frame works on its own, and `promptText` is optional. Set `ratio` to `auto_1080p` (default) or `auto_480p`; the output keeps the input frame aspect ratio. See [input requirements](/assets/inputs) for frame size and aspect-ratio limits.

### Render a preview

Render a faster 480p preview to check a prompt, then enhance the take you keep to 1080p. Set `draft: true` or pass a 480p `ratio` (`auto_480p` on image to video, or any 480p size above on text to video). When `draft` is `true`, a 1080p `ratio` still renders a 480p preview at that aspect ratio.

::sample kling-draft

Poll the task until `status` is `SUCCEEDED`, then keep its task ID for enhancement.

### Enhance a preview to 1080p

Send enhancement requests to [text to video](/api/text-to-video), including for previews created on image to video. Include only `model` and `draftTaskId`. The API rejects requests that combine `draftTaskId` with `promptText`, `ratio`, `duration`, or `draft: true`.

::sample kling-finish-draft

The preview task must belong to the same account, have succeeded, and be within 14 days of creation. Enhancement reuses the preview's prompt, frames, and settings to render 1080p output. See [pricing](/guides/pricing#video-generation-pricing) for 480p and 1080p rates.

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
