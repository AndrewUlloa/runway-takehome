---
outdated: true
title: Seedance 2.0 Mini
summary: 最も安いSeedance 2.0です。480pと720pに対応しています。
type: model
makes: video
added: 2026-06-26
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedance2_mini`
料金: 1秒$0.07から
長さ: 4～15秒
開発元: ByteDance
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。

`bitrate`を`high`にすると、ファイルは大きくなりますが細部がより残ります。料金は変わりません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大10,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大9 |
| 参照動画 | 最大3本（変える動画を含む） |
| 参照音声 | 最大3本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒7クレジット（$0.07） |
| 720p | 1秒15クレジット（$0.15） |
| 最低料金 | 28クレジット（$0.28） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--seedance2_mini

### 画像から {#from-an-image}

::sample image-to-video--seedance2_mini

### 動画から {#from-a-video}

::sample video-to-video--seedance2_mini
