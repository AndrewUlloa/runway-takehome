---
title: Kling 3.0 4K
summary: テキストと画像から作る3～15秒の4K動画。音声とマルチショットのプロンプトも使えます。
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
モデルID: `kling3.0_4k`
料金: 1秒$0.43
長さ: 3～15秒
開発元: Kling
```

::playground

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字。省略できます。 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `3840:2160`, `2160:3840`, `2880:2880` |

## 料金 {#price}

| | |
| --- | --- |
| 4K | 1秒43クレジット（$0.43） |
| 例 | 5秒の動画で215クレジット（$2.15） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Kling。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--kling3.0_4k

### 画像から {#from-an-image}

::sample image-to-video--kling3.0_4k
