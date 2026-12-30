---
title: Seedream 5.5 Layers
summary: 元の画像を、ベース画像と編集できる透明なレイヤーに分けます。
type: model
makes: image
added: 2026-11-12
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedream5.5_layers`
料金: 1枚$0.02から
開発元: ByteDance
```

::playground

## Seedream 5.5 Layers {#seedream-5-5-layers}

Seedream 5.5 Layers（`seedream5.5_layers`）は、[Seedream 5 Pro Layers](/models/seedream5_pro_layers)と同じように、1枚の元画像をベース画像と編集できる透明なレイヤーに分けます。画像を1枚`POST /v1/text_to_image`に送ります。`promptText`は任意で、分けたい要素を説明できます。

`resolution`は`auto`（既定）、`1k`、`1.5k`、`2k`に対応します。`outputFormat`でベース画像の形式を`png`（既定）か`jpeg`に設定します。分けたレイヤーは常に透明なPNGです。`maxImages`は、ベース画像を含めてタスクが返す画像の上限を2～100（既定は30）で設定します。`optimizePromptMode`には対応していません。

::sample seedream-layers

完了したタスクには、Seedream 5 Pro Layersと同じ`output`と`layers`のフィールドがあります。返された画像ごとに課金されるため、`maxImages`を小さくすると、タスクの開始に必要なクレジットが減ります。[画像入力の要件](/assets/inputs#seedream-layers-inputs)と[料金](/guides/pricing#seedream-5-5-layers)をご覧ください。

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
| 1Kと1.5K | レイヤー1枚につき2クレジット |
| 2Kと自動 | 1レイヤー4クレジット |
| 送る画像 | 0.8クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-image--seedream5.5_layers
