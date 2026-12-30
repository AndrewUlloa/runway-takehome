---
outdated: true
title: Seedream 5.0 Pro
summary: 複数の画像を組み合わせ、長い編集の指示にも従います。
type: model
makes: image
added: 2026-07-08
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedream5_pro`
料金: 1枚$0.05から
開発元: ByteDance
```

::playground

## できること {#what-it-does}

- プロンプトから[画像](/guides/image)を作る。参照画像はあってもなくてもかまいません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,000文字 |
| 参照画像 | 最大10 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1184:896`, `896:1184`, `1376:768`, `768:1376`, `1296:864`, `864:1296` |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2720:1530`, `1530:2720`, `2496:1664`, `1664:2496` |
| 自動で決まります | `auto_1k`, `auto_2k` |
| 1回のリクエストで作れる枚数 | 1～4 |
| ファイル | PNG、JPEG |

## 料金 {#price}

| | |
| --- | --- |
| 1K | 1枚5クレジット（$0.05） |
| 2K | 1枚9クレジット（$0.09） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-image--seedream5_pro
