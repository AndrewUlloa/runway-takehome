---
title: Seedance 2.0
summary: 長さ、比率、音声を細かく制御できる、映画のような動画生成。
type: model
makes: video
added: 2026-05-28
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedance2`
料金: 1秒$0.14から
長さ: 4～15秒
開発元: ByteDance
```

::playground

- [ガイド](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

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
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840`, `2160:3840` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒14クレジット（$0.14） |
| 720p | 1秒30クレジット（$0.30） |
| 1080p | 1秒40クレジット（$0.40） |
| 4K | 1秒150クレジット（$1.50） |
| 最低料金 | 56クレジット（$0.56） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--seedance2

### 画像から {#from-an-image}

::sample image-to-video--seedance2

### 動画から {#from-a-video}

::sample video-to-video--seedance2
