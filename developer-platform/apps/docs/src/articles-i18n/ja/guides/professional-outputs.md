---
title: プロ向けの出力
summary: Gen-4.5やHappyWan PrimeでHDRを生成する、Gen-4.5とAleph 2.0で制作パイプライン向けの形式を選ぶ、既存の動画を高解像度化する、フレームレートを変更する、SDRをHDRに変換する方法を説明します。
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 手持ちの動画を変換する
  - /guides/pricing#professional-and-hdr-output-formats: 形式ごとの追加料金
  - /assets/outputs: ファイルをダウンロードする方法
---

プロの映画や動画の制作では、生成されたクリップが備えていない解像度、フレームレート、カラーグレードが指定されるのが一般的です。また、制作パイプラインでは、ProResやPNGシーケンスなど、直接開けるコンテナが必要になることもよくあります。

Runway Devは両方に対応しています。[Gen-4.5](/models/gen4.5)と[Aleph 2.0](/models/aleph2)は、これらの形式を直接生成します。さらに、既存の動画の高解像度化、フレームレートの変更、SDRからHDRへの変換ができるポストプロダクション用モデルもあります。

## 編集用コンテナ {#editorial-containers}

[Gen-4.5](/models/gen4.5)と[Aleph 2.0](/models/aleph2)は、生成リクエストで、ProRes、PNGシーケンス、または既定のH.264 `.mp4`を納品できます。これらのファイルは標準ダイナミックレンジのままです。[HDR](#generate-hdr-video)は別の納品形式です。

これらの形式で出力を生成するには、リクエストで`outputFormat`を指定するだけです。

| `outputFormat` | 納品形式 |
| - | - |
| `mp4`（既定） | H.264 `.mp4` |
| `prores` | ProRes `.mov` |
| `png_sequence` | PNGフレームの`.zip`（出力に音声がある場合は別途`.wav`） |

`prores`では、必要に応じて`proresProfile`（`422 Proxy`、`422 LT`、`422`、`422 HQ`、`4444`、`4444 XQ`、既定は`4444`）を設定できます。

カラーグレーディングに8ビットのH.264を超える精度が必要な場合、同じ2つのモデルは10ビットのRec.709 SDRも納品できます。このファイルもSDRです。

| `outputFormat` | 納品形式 | モデル |
| - | - | - |
| `sdr_rec709_10bit` | HEVC Main 10, Rec.709 `.mp4` | Gen-4.5、Aleph 2.0 |

`prores`と`png_sequence`には、1秒あたり5クレジットが加算されます。10ビットSDRには、より高い1秒あたりの追加料金が適用されます。[料金](/guides/pricing#professional-and-hdr-output-formats)をご覧ください。

[Seedance 2.5](/models/seedance2_5)は、既定の`.mp4`の代わりに`.mov`を納品できます。テキストから動画へ、画像から動画へ、動画から動画への生成で、`outputFormat: "mov"`を設定してください。グレーディングや合成のための高い色精度を保ち、料金は`mp4`と同じです。[ドラフトのプレビュー](/models/seedance2_5#seedance-2-5-draft-mode)は`.mp4`のみです。

[Seedance 2.0](/models/seedance2)、Seedance 2.0 Fast、Seedance 2.0 Miniは、既定では標準のビットレートで生成します。`bitrate: "high"`を設定すると、ファイルサイズは大きくなりますが、圧縮による劣化を抑えて、より多くの細部を残せます。どちらの設定も料金は同じです。

## HDR動画を生成する {#generate-hdr-video}

HDR（ハイダイナミックレンジ）は、標準ダイナミックレンジ（SDR）より広い範囲の明るさを保存します。SDRファイルでは白飛びするハイライトの細部が残るため、HDRでの再生、放送、劇場の仕様で求められます。既定のH.264 `.mp4`はSDRで、この範囲を扱えません。

[Gen-4.5](/models/gen4.5)はHDRを直接生成できます。`outputFormat`に、下記のHDRの値のいずれかを設定します。

[Ruby](/models/ruby)は、Alephによる編集を含むあらゆるSDR動画を、[`POST /v1/video_to_hdr`](/api/video-to-hdr)でHDRに変換します。入力はSDRで、最長30秒、最大4Kです。

### HappyWan PrimeによるネイティブなSDRとHDRの4K {#native-4k-sdr-and-hdr-with-happywan-prime}

[HappyWan Prime](/models/happywan_prime#happywan-prime-4k-output)は、`outputFormat`の代わりに`dynamicRange`を使います。4Kの`ratio`を選び、HDRにするには`dynamicRange`を`"hdr"`に設定します。省略するか`"sdr"`を使うとSDRになります。どちらも、高解像度化や変換の手順なしで、[10ビットのHEVC MP4](/assets/outputs#happywan-prime-4k-video)を直接返します。[4Kの料金](/guides/pricing#video-generation-pricing)には、選択したダイナミックレンジが含まれます。

### HDRと高ビット深度（Gen-4.5のみ） {#hdr-and-high-bit-depth-gen-4-5-only}

Gen-4.5のHDR出力は真のHDRレンダリングで、BT.2020にグレーディングされ、実測のHDR10メタデータを含みます。

| `outputFormat` | 納品形式 |
| - | - |
| `hdr10` | HEVC Main 10, BT.2020 + PQ `.mp4` |
| `hlg` | HEVC Main 10, BT.2020 + HLG `.mp4` |
| `hdr_pq_12bit_master` | 12ビット4:4:4 BT.2020 + PQ `.mov`（ロスレス） |
| `hdr_prores` | BT.2020 + PQ ProRes `.mov` |
| `hdr_png_sequence` | 16ビットPNGフレームの`.zip`と測色のサイドカーファイル（出力に音声がある場合は別途`.wav`） |
| `hdr_exr_sequence` | 線形BT.2020光（1.0 = 100 nits）の半精度浮動小数点OpenEXRフレームの`.zip`と測色のサイドカーファイル（出力に音声がある場合は別途`.wav`） |
| `hdr_exr_acescg_sequence_1_3` | ACES 1.3のパイプライン向けに、EXRをシーン参照のACEScgで納品。標準の`ACES - ACEScg`入力変換で読み込めます |
| `hdr_exr_acescg_sequence_2_0` | ACES 2.0のパイプライン向けの、同じシーン参照のACEScg納品（ACES 2.0 Output Transformで逆変換） |

`hdr_prores`では、`proresProfile`に`422`、`422 HQ`、`4444`を指定できます（既定は`422 HQ`）。`/v1/video_to_hdr`では、アルファチャンネルを含む元の動画は、`proresProfile`にかかわらず`4444`で納品されます。

ACEScgのEXRはシーン参照です。納品される映像はACES 1.3 Output Transform（Rec.2100 PQ、1000-nit）で逆変換されているため、標準の`ACES - ACEScg`入力変換でフレームを読み込み、ACESパイプラインを通して表示すると、納品時の映像が再現されます。Readノードの変更は不要です。`colorimetry.json`サイドカーファイルに、ACESのバージョンと逆変換の種類が記載されています。

これらの形式には、より高い1秒あたりの追加料金が適用されます。[料金](/guides/pricing#professional-and-hdr-output-formats)をご覧ください。

## 解像度とフレームレートを上げる {#upscale-resolution-and-frame-rate}

すでにあるクリップでも、タイムライン、放送仕様、再生環境が求める解像度やフレームレートに足りないことがあります。

* **より高い解像度。** [Magnific Video Upscaler](/models/magnific_video_upscaler_creative)は、動画を4Kに高解像度化します。入力は最長30秒です。詳しい仕様は[動画の高解像度化のリファレンス](/api/video-upscale)にあります。
* **特定のフレームレート。** [Enhance Frame Rate](/models/enhance_frame_rate)は、ドロップフレームのレートを含め、クリップのフレームレートを変換します。入力は最長300秒です。詳しい仕様は[動画の高解像度化のリファレンス](/api/video-upscale)にあります。
