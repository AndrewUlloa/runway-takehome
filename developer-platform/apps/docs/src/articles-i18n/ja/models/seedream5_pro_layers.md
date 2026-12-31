---
title: Seedream 5 Pro Layers
summary: 元の画像を、ベース画像と編集できる透明なレイヤーに分けます。
type: model
makes: image
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedream5_pro_layers`
料金: 1枚$0.03から
開発元: ByteDance
```

::playground

## Seedream 5 Pro Layers {#seedream-5-pro-layers}

Seedream 5 Pro Layers（`seedream5_pro_layers`）は、1枚の元画像をベース画像と編集できる透明なレイヤーに分けます。画像を1枚`POST /v1/text_to_image`に送ります。`promptText`は任意で、画像の分け方を説明できます。既定のプロンプトは、画像を自動で分けるようモデルに指示します。

`resolution`は`auto`（既定）、`1k`、`1.5k`、`2k`に対応します。`optimizePromptMode`は`standard`（既定）か`fast`に対応します。`outputFormat`でベース画像の形式を`png`（既定）か`jpeg`に設定します。分けたレイヤーは常に透明なPNGです。解像度にかかわらず、1回のリクエストで1通りの分割結果が返されます。

::sample seedream-pro-layers

タスクが成功すると、`output`には画像のURLが、`layers`には分けたレイヤーの説明が入ります。各レイヤーの`uri`は、同じインデックスの出力URLと一致します。レイヤーの詳細には、`name`、`zIndex`（重なりの順）、絶対座標と正規化座標の`boundingBox`が含まれることがあります。[画像入力の要件](/assets/inputs#seedream-layers-inputs)と[料金](/guides/pricing#seedream-5-pro-layers)をご覧ください。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,000文字。省略できます。 |
| 画像 | 1枚（必須） |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `auto`, `1k`, `1.5k`, `2k` |
| ファイル | PNG、JPEG |

## 料金 {#price}

| | |
| --- | --- |
| 1Kと1.5K | レイヤー1枚につき3クレジット |
| 2Kと自動 | 1レイヤー5クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-image--seedream5_pro_layers
