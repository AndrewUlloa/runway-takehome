---
outdated: true
title: Gen-4.5
summary: Runway独自の動画モデルです。テキストまたは画像から2～10秒の動画を作ります。
type: model
makes: video
added: 2026-02-10
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /guides/professional-outputs: ProRes、連番画像、HDR
---

```facts
モデルID: `gen4.5`
料金: 1秒$0.12
長さ: 2～10秒
開発元: Runway
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初のフレームに使います。
- ProRes、連番PNG、HDRなどの[編集用ファイル](/guides/professional-outputs)。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字 |
| フレーム | 画像1枚（最初のフレーム） |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| テキストから | `1280:720`, `720:1280` |
| 画像から | `1280:720`, `720:1280`, `1104:832`, `960:960`, `832:1104`, `1584:672` |

## 料金 {#price}

| | |
| --- | --- |
| MP4 | 1秒12クレジット（$0.12） |
| ProResまたはPNG | 1秒5クレジットを追加 |
| 10ビットとHDR | 1秒20クレジットを追加 |
| 例 | 5秒のMP4で60クレジット（$0.60） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--gen4.5

### 画像から {#from-an-image}

::sample image-to-video--gen4.5
