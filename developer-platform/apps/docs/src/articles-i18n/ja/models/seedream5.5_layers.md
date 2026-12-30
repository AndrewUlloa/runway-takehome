---
outdated: true
title: Seedream 5.5 Layers
summary: 画像を、背景と最大99枚のレイヤーに分けます。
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

## できること {#what-it-does}

- 1枚の画像を[レイヤー](/guides/image)に分ける。

背景も1枚のレイヤーとして数えます。Runwayは`maxImages`の枚数分（変えなければ30枚）のクレジットを確保し、使わなかった分を戻します。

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
| 1Kと1.5K | 1レイヤー2クレジット |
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
