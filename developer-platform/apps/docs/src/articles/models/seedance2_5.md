---
title: Seedance 2.5
summary: Cinematic video up to 30 seconds at 480p, 720p, 1080p, and 4K, with a large reference budget for images, videos, and audio.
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
Model ID: `seedance2_5`
Price: From $0.20 a second
Length: 4 to 30 seconds
Made by: ByteDance
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Seedance 2.5 4K output

Choose 4K output with a pixel `ratio` on [text to video](/api/text-to-video), [image to video](/api/image-to-video), or [video to video](/api/video-to-video) in `reference` mode. Use `ratio`, not a separate `resolution` parameter. Omitting it still defaults to 720p (`1280:720`).

| Aspect ratio | 4K `ratio` |
| - | - |
| 21:9 | `3840:1646` |
| 16:9 | `3840:2160` |
| 4:3 | `3840:2880` |
| 1:1 | `3840:3840` |
| 3:4 | `2880:3840` |
| 9:16 | `2160:3840` |

For example, send this body to `POST /v1/text_to_video`:

::sample seedance-4k

Durations remain 4–30 seconds, or `auto`. Video-to-video `extend` and `edit` modes do not accept a ratio and do not render at 4K. Draft previews remain 480p, and enhancing a draft produces 1080p, not 4K. See [pricing](/guides/pricing#video-generation-pricing), [input requirements](/assets/inputs), and [usage limits](/usage/tiers).

## Seedance 2.5 draft mode

Seedance 2.5 (`seedance2_5`) can render a faster 480p preview, then enhance that preview to 1080p. Use a preview to check a prompt, then pay the 1080p rate for the take you keep. See [pricing](/guides/pricing) for both rates.

### Render a preview

Set `draft` to `true` on a normal [text to video](/api/text-to-video), [image to video](/api/image-to-video), or [video to video](/api/video-to-video) request. Prompt, `ratio`, `duration` (including `auto`), references, `audio`, and `seed` work the same way as a full generation.

The preview is always 480p `.mp4`, and it is billed at the 480p rate. `outputFormat: "mov"` is rejected with `draft: true`, and the enhanced 1080p take is `.mp4` too. `ratio` still chooses the aspect ratio: a 720p, 1080p, or 4K ratio is accepted, and the preview uses the 480p frame for that aspect (16:9 / 9:16 land on `854:480` / `480:854`).

::sample seedance-draft

Poll the returned task until `status` is `SUCCEEDED`. The task id is what you pass to enhance it.

### Enhance a preview to 1080p

Enhancement is always a [text to video](/api/text-to-video) request, including when the preview came from image to video or video to video. Send `model` and `draftTaskId` only. The 1080p video reuses the preview's prompt, references, duration, seed, and audio setting — when the preview used `duration: "auto"`, the enhancement uses the measured length. An enhance request that also includes `promptText`, `ratio`, `duration`, `seed`, `audio`, references, or `draft` is rejected.

::sample seedance-finish-draft

The preview task has to belong to the same account, have succeeded, and have been created with `draft: true`. Previews can be enhanced within 7 days of creation. The result is 1080p at the preview's aspect ratio, billed at the 1080p rate for that output duration and any input video. The preview's charge is unchanged.

## Seedance 2.5 video to video modes

On [video to video](/api/video-to-video), `mode` sets how Seedance 2.5 uses `promptVideo`:

| `mode` | What it does | Requirements |
| - | - | - |
| `reference` (default) | Generates a new video conditioned on the input video | Accepts `duration` and `ratio` |
| `extend` | Continues the input video | Requires `promptText`; does not accept `ratio` |
| `edit` | Changes the input video in place | Requires `promptText` and `duration: "auto"`; does not accept `ratio` |

`extend` and `edit` keep the input video's aspect ratio. They render at 1080p when the input video is larger than 720p, and at 720p otherwise.

::sample seedance-edit

## Input limits

| | |
| --- | --- |
| Prompt | Up to 15,000 characters. You can leave it out. |
| Frames | A first frame, a last frame or both |
| Reference images | Up to 30 |
| Reference videos | Up to 10, counting the one you change |
| Reference audio | Up to 10 clips |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |
| Video and audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Price

| | |
| --- | --- |
| 480p | 20 credits a second, or $0.20 |
| 720p | 30 credits a second, or $0.30 |
| 1080p | 68 credits a second, or $0.68 |
| 4K | 110 credits a second, or $1.10 |
| Input video | 10, 15, 34 or 57 more credits for each second of it, by size |
| Least you pay | 80 credits, or $0.80 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### From text

::sample text-to-video--seedance2_5

### From an image

::sample image-to-video--seedance2_5

### From a video

::sample video-to-video--seedance2_5
