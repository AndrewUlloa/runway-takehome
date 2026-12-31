---
title: PixVerse V7
summary: 480p、720p、1080p、2kで最長60秒の動画。ネイティブ音声のオンとオフ、最初のフレームからのアニメーション、最大30枚の画像、5本の動画、5つの音声の参照に対応します。
type: model
makes: video
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `pixverse_v7`
料金: 1秒$0.036から
長さ: 3～60秒
開発元: PixVerse
```

::playground

- [動画から動画へ](/api/video-to-video)

## PixVerse V7の参照素材とエンドポイント {#pixverse-v7-references-and-endpoints}

PixVerse V7（`pixverse_v7`）は、[テキストから動画へ](/api/text-to-video)、[画像から動画へ](/api/image-to-video)、[動画から動画へ](/api/video-to-video)で、3～60秒の動画（既定は5秒）を`480p`、`720p`（既定）、`1080p`、`2k`の`resolution`で生成します。ネイティブ音声は既定で有効（`audio: true`）で、無効（`audio: false`）にしても料金は変わりません。任意の`seed`には、`0`から`2147483647`までの整数を指定できます。

| エンドポイント | モード | `promptText` | `ratio` | 参照素材 |
| - | - | - | - | - |
| `POST /v1/text_to_video` | テキストから動画、または参照素材から動画 | 必須（UTF-8で2,048バイトまで） | `16:9`（既定）、`4:3`、`3:2`、`21:9`、`1:1`、`9:16`、`3:4`、`2:3`。画像や動画の参照があるときは`auto`（既定） | 画像30枚、動画5本、音声クリップ5つまで |
| `POST /v1/image_to_video` | 最初のフレームから動画（`promptImage` URI、または`[{ uri, position: "first" }]`） | 任意（UTF-8で2,048バイトまで） | 指定不可（入力フレームのアスペクト比に従います） | 非対応 |
| `POST /v1/video_to_video` | 動画から動画、または参照素材から動画（`promptVideo`は動画5枠のうち1枠を使います） | 必須（UTF-8で2,048バイトまで） | `auto`（既定）、または上の8種類の比率のいずれか | `promptVideo`に加えて、`referenceVideos`を4本、画像30枚、音声クリップ5つまで |

画像や動画の参照がないテキストから動画へでは、`ratio: "auto"`は拒否されます。画像から動画へは、`references`、`referenceVideos`、`referenceAudio`と組み合わせられません。

### 参照素材の上限とプロンプトでの指定 {#reference-limits-and-prompt-addressing}

- **`references`**（画像）：一意のタグを任意で付けられる`{ uri, tag? }`オブジェクトを30個まで。`promptText`では`@Image1`、`@Image2`、または`@<tag>`として指定します。どちらかの辺が2048pxを超える画像は、2048×2048に収まるよう自動でサイズ変更されます。
- **`referenceVideos`**（MP4またはMOV）：テキストから動画へでは5本まで。動画から動画へでは`promptVideo`が1枠使うため4本まで。各クリップは3～30秒（HTTPS URLで32MBまで、[一時アップロード](/assets/uploads)で47MBまで）で、動画の合計は30秒以内です。`@Video1`、`@Video2`のように指定します。
- **`referenceAudio`**（MP3、M4A、WAV）：クリップ5つまで。それぞれ3～30秒、15MB以内で、音声の合計は30秒以内です。画像か動画の参照が1つ以上必要です。`@Audio1`、`@Audio2`のように指定します。

::sample reference-everything

解像度ごとの料金と参照動画の課金は[料金](/guides/pricing#video-generation-pricing)をご覧ください。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,048バイト |
| フレーム | 画像1枚（最初のフレーム） |
| 参照画像 | 最大30 |
| 参照動画 | 最大5本（変える動画を含む） |
| 参照音声 | 最大5本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `480p`, `720p`, `1080p`, `2k` |
| 縦横比 | `16:9`, `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` |
| 自動で決まります | `auto` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒3.552クレジット（$0.03552） |
| 720p | 1秒7.104クレジット（$0.07104） |
| 1080p | 1秒14.208クレジット（$0.14208） |
| 2K | 1秒26.64クレジット（$0.2664） |
| 入力動画 | その動画1秒ごとに同じ料金 |
| 例 | 5秒の720p動画で36クレジット（$0.36） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | PixVerse。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--pixverse_v7

### 画像から {#from-an-image}

::sample image-to-video--pixverse_v7

### 動画から {#from-a-video}

::sample video-to-video--pixverse_v7
