---
outdated: true
title: Gemini Omni Flash
summary: 3～10秒の720p動画を作成、編集します。
type: model
makes: video
added: 2026-07-01
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gemini_omni_flash`
料金: 1秒$0.10から
長さ: 3～10秒
開発元: Google
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。

入力動画は最長10秒です。横長か縦長かは、そのまま引き継がれます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,000文字 |
| フレーム | 画像1枚（最初のフレーム） |
| 参照画像 | 最大5 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280` |

## 料金 {#price}

| | |
| --- | --- |
| テキストから | 1秒10クレジット（$0.10） |
| 画像から | 1秒10クレジット。加えて、画像に1クレジット |
| 動画から | 送る動画1秒ごとに11クレジット。加えて、参照画像1枚ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--gemini_omni_flash

### 画像から {#from-an-image}

::sample image-to-video--gemini_omni_flash

### 動画から {#from-a-video}

::sample video-to-video--gemini_omni_flash
