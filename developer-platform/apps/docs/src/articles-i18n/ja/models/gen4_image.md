---
title: Gen-4 Image
summary: Runwayの画像生成モデル。
type: model
makes: image
added: 2025-05-16
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gen4_image`
料金: 1枚$0.05から
開発元: Runway
```

::playground

- [ガイド](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide)

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字 |
| 参照画像 | 最大3 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## 料金 {#price}

| | |
| --- | --- |
| 720p | 1枚5クレジット（$0.05） |
| 1080p | 1枚8クレジット（$0.08） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-image--gen4_image
