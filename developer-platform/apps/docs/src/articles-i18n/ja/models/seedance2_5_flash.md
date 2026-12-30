---
outdated: true
title: Seedance 2.5 Flash
summary: Seedance 2.5を480pと720pで、より安く使えます。
type: model
makes: video
added: 2026-11-16
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seedance2_5_flash`
料金: 1秒$0.13から
長さ: 4～30秒
開発元: ByteDance
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。
- `mode`を`edit`または`extend`にすると、[動画を編集したり続きを作ったり](/guides/video#edit-a-video-you-have)できます。

ドラフト、1080p、4Kには対応していません。必要なときは[Seedance 2.5](/models/seedance2_5)を使います。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大15,000文字。省略できます。 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大10 |
| 参照動画 | 最大5本（変える動画を含む） |
| 参照音声 | 最大5本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒13クレジット（$0.13） |
| 720p | 1秒20クレジット（$0.20） |
| 入力動画 | サイズに応じて、その動画1秒ごとに7または10クレジットを追加 |
| 最低料金 | 52クレジット（$0.52） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--seedance2_5_flash

### 画像から {#from-an-image}

::sample image-to-video--seedance2_5_flash

### 動画から {#from-a-video}

::sample video-to-video--seedance2_5_flash
