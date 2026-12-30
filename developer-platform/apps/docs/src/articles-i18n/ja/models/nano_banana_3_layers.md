---
outdated: true
title: Nano Banana 3 Layers
summary: 画像を、編集できる透過レイヤーに分けます。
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

## できること {#what-it-does}

- 1枚の画像を[レイヤー](/guides/image)に分ける。

プロンプトがなければ、モデルがレイヤーを決めます。それぞれの位置は、完了したタスクの`layers`でわかります。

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
