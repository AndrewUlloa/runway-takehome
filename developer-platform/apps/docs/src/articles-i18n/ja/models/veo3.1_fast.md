---
outdated: true
title: Veo 3.1 Fast
summary: Veo 3.1をより速くしたモデルです。音やせりふも付きます。
type: model
makes: video
added: 2025-10-15
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `veo3.1_fast`
料金: 1秒$0.10から
長さ: 4秒、6秒、8秒
開発元: Google
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280`, `1080:1920`, `1920:1080` |

## 料金 {#price}

| | |
| --- | --- |
| 音声あり | 1秒15クレジット（$0.15） |
| 音声なし | 1秒10クレジット（$0.10） |
| 例 | 8秒の音声付き動画で120クレジット（$1.20） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--veo3.1_fast

### 画像から {#from-an-image}

::sample image-to-video--veo3.1_fast
