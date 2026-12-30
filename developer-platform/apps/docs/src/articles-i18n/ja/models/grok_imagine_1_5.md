---
title: Grok Imagine Video 1.5
summary: ネイティブ音声、プロンプトから指定できる参照画像、音声に合わせた演技に対応した高速な動画生成。
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `grok_imagine_1_5`
料金: 1秒$0.10から
長さ: 1～15秒
開発元: xAI
```

::playground

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字 |
| フレーム | 画像1枚（最初のフレーム） |
| 参照画像 | 最大7 |
| 参照音声 | 最大3本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `480p`, `720p`, `1080p` |
| 縦横比 | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒10クレジット（$0.10） |
| 720p | 1秒16クレジット（$0.16） |
| 1080p | 1秒29クレジット（$0.29） |
| 画像または音声1つごと | 1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | xAI。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--grok_imagine_1_5

### 画像から {#from-an-image}

::sample image-to-video--grok_imagine_1_5
