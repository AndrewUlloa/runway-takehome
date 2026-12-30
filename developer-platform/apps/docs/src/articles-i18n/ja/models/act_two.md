---
outdated: true
title: Act-Two
summary: 動画に映る人と同じ動きを、キャラクターにさせます。
type: model
makes: video
added: 2025-07-21
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `act_two`
料金: 1秒$0.05
開発元: Runway
```

::playground

## できること {#what-it-does}

- 画像や動画のキャラクターに[演技を写す](/guides/video#move-a-character-with-your-own-acting)。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| キャラクター | 画像1枚または動画1本 |
| 演技 | 人が映った動画1本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280`, `960:960`, `1104:832`, `832:1104`, `1584:672` |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1秒5クレジット（$0.05） |
| 例 | 10秒の動画で50クレジット（$0.50） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample character-performance
