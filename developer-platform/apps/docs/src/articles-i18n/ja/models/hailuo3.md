---
outdated: true
title: MiniMax H3
summary: 画像、動画、音声に沿った動画を作ります。
type: model
makes: video
added: 2026-08-05
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `hailuo3`
料金: 1秒$0.10から
長さ: 5～15秒
開発元: MiniMax
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。

最初や最後のフレームと、ほかの参照画像は一緒に使えません。参照音声には参照画像が必要です。

`ratio`を`adaptive`にできるのは、画像か動画を送るときだけです。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大6,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大9 |
| 参照動画 | 最大3本（変える動画を含む） |
| 参照音声 | 最大3本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `768p`, `2k` |
| 縦横比 | `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| 自動で決まります | `adaptive` |

## 料金 {#price}

| | |
| --- | --- |
| 768p | 1秒10クレジット（$0.10） |
| 2K | 1秒15クレジット（$0.15） |
| 画像1枚ごと | 2クレジット |
| 入力動画 | その動画1秒ごとに同じ料金（最長15秒） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | MiniMax。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--hailuo3

### 画像から {#from-an-image}

::sample image-to-video--hailuo3

### 動画から {#from-a-video}

::sample video-to-video--hailuo3
