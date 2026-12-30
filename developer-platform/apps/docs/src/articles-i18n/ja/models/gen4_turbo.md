---
title: Gen-4 Turbo
summary: Runwayで最も高速な、画像から動画を作るモデル。
type: model
makes: video
added: 2025-04-04
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `gen4_turbo`
料金: 1秒$0.05
長さ: 2～10秒
開発元: Runway
```

::playground

- [ガイド](https://help.runwayml.com/hc/en-us/articles/37327109429011-Creating-with-Gen-4)

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字。省略できます。 |
| フレーム | 画像1枚（最初のフレーム） |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280`, `1104:832`, `832:1104`, `960:960`, `1584:672` |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1秒5クレジット（$0.05） |
| 例 | 5秒の動画で25クレジット（$0.25） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample image-to-video--gen4_turbo
