---
outdated: true
title: Seedance 2.5
summary: 多くの参照素材を使って、最長30秒、最大4Kの動画を作ります。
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
モデルID: `seedance2_5`
料金: 1秒$0.20から
長さ: 4～30秒
開発元: ByteDance
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。
- [まず安いドラフトで試し](/guides/video#try-it-cheaply-first)、1080pで仕上げます。
- `mode`を`edit`または`extend`にすると、[動画を編集したり続きを作ったり](/guides/video#edit-a-video-you-have)できます。

`edit`と`extend`は動画の縦横比を引き継ぐため、`ratio`は省きます。`edit`では`duration`を`auto`にします。入力動画は480p以上が必要です。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大15,000文字。省略できます。 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大30 |
| 参照動画 | 最大10本（変える動画を含む） |
| 参照音声 | 最大10本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒20クレジット（$0.20） |
| 720p | 1秒30クレジット（$0.30） |
| 1080p | 1秒68クレジット（$0.68） |
| 4K | 1秒110クレジット（$1.10） |
| 入力動画 | サイズに応じて、その動画1秒ごとに10、15、34、57クレジットのいずれかを追加 |
| 最低料金 | 80クレジット（$0.80） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--seedance2_5

### 画像から {#from-an-image}

::sample image-to-video--seedance2_5

### 動画から {#from-a-video}

::sample video-to-video--seedance2_5

## 4Kの動画を作る {#make-a-4k-video}

4Kは`ratio`で選びます。

::sample seedance-4k

## ドラフトを作り、仕上げる {#draft-then-finish}

ドラフトは必ず480pです。7日以内にそのタスクIDだけを送ると、1080pで仕上げられます。料金は両方にかかります。

::sample seedance-draft

::sample seedance-finish-draft
