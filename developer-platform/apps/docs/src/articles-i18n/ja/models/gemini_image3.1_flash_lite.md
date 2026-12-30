---
outdated: true
title: Nano Banana 2 Lite
summary: 1Kの画像を、均一料金で作成、編集します。
type: model
makes: image
added: 2026-10-21
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gemini_image3.1_flash_lite`
料金: 1枚$0.04
開発元: Google
```

::playground

## できること {#what-it-does}

- プロンプトから[画像](/guides/image)を作る。参照画像はあってもなくてもかまいません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大45,000文字 |
| 参照画像 | 最大14 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1024:1024`, `848:1264`, `1264:848`, `896:1200`, `1200:896`, `928:1152`, `1152:928`, `768:1376`, `1376:768`, `1584:672` |
| 1回のリクエストで作れる枚数 | 1または4 |

## 料金 {#price}

| | |
| --- | --- |
| 1K | 1枚4クレジット（$0.04） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-image--gemini_image3.1_flash_lite
