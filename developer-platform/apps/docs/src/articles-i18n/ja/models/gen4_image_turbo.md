---
outdated: true
title: Gen-4 Image Turbo
summary: Runwayで最も速い画像モデルです。参照画像が必要です。
type: model
makes: image
added: 2025-08-19
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gen4_image_turbo`
料金: 1枚$0.02
開発元: Runway
```

::playground

## できること {#what-it-does}

- 送った参照画像に沿った[画像](/guides/image)を作る。

画像に`tag`を付け、プロンプトに`@tag`と書きます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字 |
| 参照画像 | 最大3枚。1枚以上必要です。 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1枚2クレジット（$0.02） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-image--gen4_image_turbo
