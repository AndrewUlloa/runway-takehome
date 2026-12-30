---
outdated: true
title: プロ向けの出力
summary: 編集やグレーディングのツールですぐに使える、ProRes、連番画像、10ビットカラー、HDRで書き出します。
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 手持ちの動画を変換する
  - /guides/pricing#professional-formats: 形式ごとの追加料金
  - /assets/outputs: ファイルをダウンロードする方法
---

## 形式を選ぶ {#choose-a-format}

リクエストで`outputFormat`を指定します。[Gen-4.5](/models/gen4.5)はここにあるすべての形式に、[Aleph 2.0](/models/aleph2)は最初の4つに対応しています。

| outputFormat | 得られるもの |
| --- | --- |
| `mp4` | H.264の動画。既定の形式です。 |
| `prores` | ProResの`.mov` |
| `png_sequence` | PNGフレームの`.zip`。音声がある場合は`.wav`も付きます |
| `sdr_rec709_10bit` | 標準レンジの10ビットHEVC動画 |
| `hdr10` | 10ビットHEVC動画、BT.2020とPQ |
| `hlg` | 10ビットHEVC動画、BT.2020とHLG |
| `hdr_pq_12bit_master` | 可逆圧縮の12ビット4:4:4の`.mov`、BT.2020とPQ |
| `hdr_prores` | ProResの`.mov`、BT.2020とPQ |
| `hdr_png_sequence` | 16ビットPNGフレームの`.zip` |
| `hdr_exr_sequence` | リニアBT.2020の半精度EXRフレームの`.zip`。1.0が100ニトです |
| `hdr_exr_acescg_sequence_1_3` | ACEScgのEXRフレーム、ACES 1.3用 |
| `hdr_exr_acescg_sequence_2_0` | ACEScgのEXRフレーム、ACES 2.0用 |

HDRの連番画像には、色の情報を記したファイルが付きます。音声がある場合は、別に`.wav`も付きます。

## ProResのプロファイルを指定する {#set-the-prores-profile}

`prores`では、`proresProfile`に`422 Proxy`、`422 LT`、`422`、`422 HQ`、`4444`、`4444 XQ`を指定できます。既定は`4444`です。

`hdr_prores`では、`422`、`422 HQ`、`4444`を指定できます。既定は`422 HQ`です。

## ACESで作業する {#work-in-aces}

ACEScgのフレームは、標準の入力変換`ACES - ACEScg`で読み込みます。ACESビューの表示が、Runwayから届いた映像と一致します。ACESのバージョンは`colorimetry.json`ファイルに書かれています。

## ほかのモデル {#other-models}

- **[HappyWan Prime](/models/happywan_prime)** では、追加の工程なしで標準レンジまたはHDRの4Kを作れます。`dynamicRange`を`hdr`にし、4Kの`ratio`を選びます。
- **[Seedance 2.5](/models/seedance2_5)** では、同じ料金で、色がより正確な`.mov`を受け取れます。`outputFormat`を`mov`にします。
- **Seedance 2.0**の3つのバージョンはすべて、`bitrate`を`high`にすると細部がより残ります。ファイルは大きくなりますが、料金は同じです。

::sample happywan-hdr

## 手持ちの動画を変換する {#convert-a-video-you-have}

[Ruby](/models/ruby)は、Alephで編集したものも含め、標準の動画をHDRに変換します。元の動画に透明部分がある場合、`hdr_prores`とEXR形式ではそのまま残ります。
