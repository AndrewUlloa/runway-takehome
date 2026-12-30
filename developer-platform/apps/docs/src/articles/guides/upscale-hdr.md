---
title: Upscale and add HDR
summary: Make an image or a video larger, change its frame rate or turn it into HDR.
type: guide
updated: 2026-12-30
related:
  - /guides/professional-outputs: Every HDR and ProRes format
  - /guides/pricing: Prices by image, frame or second
---

## Which model to use

| You want | Model | Limit |
| --- | --- | --- |
| A larger image, up to 16 times | [Magnific Precision Upscaler](/models/magnific_precision_upscaler_v2) | |
| An image at 2K, 4K or 8K | [Nano Banana 3 Upscale](/models/nano_banana_3_upscale) | The image must be smaller than the size you ask for |
| A video at up to 4K | [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) | 30 seconds |
| A new frame rate | [Enhance Frame Rate](/models/enhance_frame_rate) | 300 seconds |
| A video in HDR | [Ruby](/models/ruby) | 30 seconds, up to 4K |

## Upscale an image

::sample image-upscale

Nano Banana 3 Upscale takes a target size instead, and keeps the shape of your image.

::sample nano-banana-upscale

## Upscale a video

Set `resolution` to `720p`, `1k`, `2k` or `4k`. The price goes by the number of frames, so a clip at 60 frames per second costs twice as much as one at 30.

::sample video-upscale

## Change the frame rate

The same endpoint changes the frame rate when you choose `enhance_frame_rate`. Set `targetFramerate` to one of these: `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97` or `59_94`.

::sample video-upscale--enhance_frame_rate

## Turn a video into HDR

Ruby takes a standard video and returns true HDR. It refuses a video that is already HDR.

::sample video-to-hdr
