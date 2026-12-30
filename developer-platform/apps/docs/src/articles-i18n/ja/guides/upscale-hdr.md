---
title: アップスケールしてHDRを加える
summary: 画像や動画を大きくしたり、フレームレートを変えたり、HDRに変換したりできます。
type: guide
updated: 2026-12-30
related:
  - /guides/professional-outputs: HDRとProResのすべての形式
  - /guides/pricing: 画像、フレーム、秒ごとの料金
---

## 使うモデル {#which-model-to-use}

| 作りたいもの | モデル | 上限 |
| --- | --- | --- |
| 最大16倍に拡大した画像 | [Magnific Precision Upscaler](/models/magnific_precision_upscaler_v2) |
| 2K、4K、8Kの画像 | [Nano Banana 3 Upscale](/models/nano_banana_3_upscale) | 元の画像が、指定するサイズより小さいこと |
| 最大4Kの動画 | [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) | 30秒 |
| 新しいフレームレート | [Enhance Frame Rate](/models/enhance_frame_rate) | 300秒 |
| HDRの動画 | [Ruby](/models/ruby) | 30秒、最大4K |

## 画像をアップスケールする {#upscale-an-image}

::sample image-upscale

Nano Banana 3 Upscaleでは、代わりに仕上がりのサイズを指定します。画像の縦横比は変わりません。

::sample nano-banana-upscale

## 動画をアップスケールする {#upscale-a-video}

`resolution`を`720p`、`1k`、`2k`、`4k`のいずれかにします。料金はフレーム数で決まるため、毎秒60フレームのクリップは、30フレームの2倍かかります。

::sample video-upscale

## フレームレートを変える {#change-the-frame-rate}

同じエンドポイントで`enhance_frame_rate`を選ぶと、フレームレートを変えられます。`targetFramerate`には、`24`、`25`、`30`、`48`、`50`、`60`、`120`、`23_98`、`29_97`、`59_94`のいずれかを指定します。

::sample video-upscale--enhance_frame_rate

## 動画をHDRに変換する {#turn-a-video-into-hdr}

Rubyは、標準の動画を本物のHDRにして返します。すでにHDRの動画は受け付けません。

::sample video-to-hdr
