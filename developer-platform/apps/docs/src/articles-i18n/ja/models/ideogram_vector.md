---
title: Ideogram Vector
summary: テキストと最大5枚の参照画像から拡大縮小できるSVGイラストを作るか、元の画像をベクターに変換します。
type: model
makes: image
added: 2026-10-28
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `ideogram_vector`
料金: SVG 1点$0.11から
開発元: Ideogram
```

::playground

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大9,500文字 |
| 参照画像 | 最大5 |
| 画像 | 1点 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| 自動で決まります | `auto` |

## 料金 {#price}

| | |
| --- | --- |
| 低品質 | 14クレジット |
| 中 | 17クレジット |
| 高 | 22クレジット、参照画像を使うと35クレジット |
| 画像から | 11クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Ideogram。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### プロンプトを使う {#with-a-prompt}

::sample text-to-image--ideogram_vector

### 画像から {#from-an-image}

::sample image-to-vector
