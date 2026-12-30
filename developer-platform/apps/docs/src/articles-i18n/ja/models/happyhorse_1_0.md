---
outdated: true
title: HappyHorse 1.0
summary: 3～15秒の音声付き動画を作ります。
type: model
makes: video
added: 2026-05-29
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `happyhorse_1_0`
料金: 1秒$0.15から
長さ: 3～15秒
開発元: Alibaba
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初のフレームに使います。

画像から作る動画は、画像の縦横比を引き継ぎます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字 |
| フレーム | 画像1枚（最初のフレーム） |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `720p`, `1080p` |
| 720p | `1280:720`, `720:1280`, `960:960`, `1108:832`, `832:1108` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `1662:1248`, `1248:1662` |

## 料金 {#price}

| | |
| --- | --- |
| 720p | 1秒15クレジット（$0.15） |
| 1080p | 1秒30クレジット（$0.30） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Alibaba。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--happyhorse_1_0

### 画像から {#from-an-image}

::sample image-to-video--happyhorse_1_0
