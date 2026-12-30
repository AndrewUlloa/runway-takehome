---
title: Gemini Omni 1.2 Flash
summary: テキスト、キーフレーム、参照素材から360p～4Kの動画を生成し、動画の編集と延長もできます。
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gemini_omni_flash_1.2`
料金: 1秒$0.02から
長さ: 3～15秒
開発元: Google
```

::playground

- [動画から動画へ](/api/video-to-video)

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
| 360p | 1秒2クレジット（$0.02） |
| 720p | 1秒7クレジット（$0.07） |
| 1080p | 1秒10クレジット（$0.10） |
| 4K | 1秒21クレジット（$0.21） |
| 画像ごと | 1クレジット |
| 入力動画 | その動画1秒ごとに1クレジット |
| 最低料金 | 6クレジット（$0.06） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--gemini_omni_flash_1.2

### 画像から {#from-an-image}

::sample image-to-video--gemini_omni_flash_1.2

### 動画から {#from-a-video}

::sample video-to-video--gemini_omni_flash_1.2
