---
title: Gemini Omni Flash 1.1
summary: ネイティブ音声、現実世界の知識、映画のような制御を備えたマルチモーダル動画。
type: model
makes: video
added: 2026-08-27
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gemini_omni_flash_1.1`
料金: 1秒$0.034から
長さ: 3～10秒
開発元: Google
```

::playground

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大5 |
| 参照動画 | 最大3 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `640:360`, `360:640`, `1280:720`, `720:1280`, `1920:1080`, `1080:1920`, `3840:2160`, `2160:3840` |

## 料金 {#price}

| | |
| --- | --- |
| 360p | 1秒3.4クレジット（$0.034） |
| 720p | 1秒10クレジット（$0.10） |
| 1080p | 1秒15クレジット（$0.15） |
| 4K | 1秒30クレジット（$0.30） |
| 画像ごと | 1クレジット |
| 入力動画 | その動画1秒ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--gemini_omni_flash_1.1

### 画像から {#from-an-image}

::sample image-to-video--gemini_omni_flash_1.1

### 動画から {#from-a-video}

::sample video-to-video--gemini_omni_flash_1.1
