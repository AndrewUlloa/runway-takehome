---
outdated: true
title: Kling 3.0 Standard
summary: テキストまたは画像から、3～15秒の720p動画を作ります。
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `kling3.0_standard`
料金: 1秒$0.09から
長さ: 3～15秒
開発元: Kling
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。

`audio`を`false`にしない限り、音声が付きます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字。省略できます。 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280`, `960:960` |

## 料金 {#price}

| | |
| --- | --- |
| 音声あり | 1秒13クレジット（$0.13） |
| 音声なし | 1秒9クレジット（$0.09） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Kling。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--kling3.0_standard

### 画像から {#from-an-image}

::sample image-to-video--kling3.0_standard
