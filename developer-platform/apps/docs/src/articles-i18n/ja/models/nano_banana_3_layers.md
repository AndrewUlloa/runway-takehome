---
title: Nano Banana 3 Layers
summary: 1枚の元画像を、編集できる透明なPNGレイヤーに分けます。
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `nano_banana_3_layers`
料金: 1枚$0.24
開発元: Google
```

::playground

## Nano Banana 3 Layers {#nano-banana-3-layers}

Nano Banana 3 Layers（`nano_banana_3_layers`）は、1枚の元画像を編集できる透明なPNGレイヤーに分けます。画像を1枚`POST /v1/text_to_image`に送ります。`promptText`は任意で、分けたい要素を説明できます。省略すると、モデルがレイヤーを選びます。

::sample nano-banana-layers

タスクが成功すると、`output`にはレイヤーごとに1つのURLが、`layers`には各レイヤーの説明が入ります。説明には、元画像での`boundingBox`が絶対座標と正規化座標で含まれます。各レイヤーの`uri`は、同じインデックスの出力URLと一致します。[料金](/guides/pricing#image-generation-pricing)をご覧ください。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大45,000文字。省略できます。 |
| 画像 | 1枚（必須） |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 料金 {#price}

| | |
| --- | --- |
| どの画像でも | レイヤーの数にかかわらず24クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-image--nano_banana_3_layers
