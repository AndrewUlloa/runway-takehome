---
outdated: true
title: MiniMax H3 Max
summary: 5～15秒の音声付き動画を安く作ります。
type: model
makes: video
added: 2026-09-03
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `h3_max`
料金: 1秒$0.05から
長さ: 5～15秒
開発元: MiniMax
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。

動画は画像の縦横比を引き継ぎます。画像は各辺256ピクセル以上が必要です。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大6,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `480p`, `768p` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒5クレジット（$0.05） |
| 768p | 1秒8クレジット（$0.08） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | MiniMax。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--h3_max

### 画像から {#from-an-image}

::sample image-to-video--h3_max
