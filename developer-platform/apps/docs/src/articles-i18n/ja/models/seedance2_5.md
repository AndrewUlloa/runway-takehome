---
title: Seedance 2.5
summary: 480p、720p、1080p、4Kで最長30秒の映画のような動画。画像、動画、音声の参照素材をたくさん使えます。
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

- [ガイド](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Seedance 2.5の4K出力 {#seedance-2-5-4k-output}

4K出力は、[テキストから動画へ](/api/text-to-video)、[画像から動画へ](/api/image-to-video)、または`reference`モードの[動画から動画へ](/api/video-to-video)で、ピクセル単位の`ratio`で選びます。別の`resolution`パラメーターではなく`ratio`を使います。省略すると、これまでどおり720p（`1280:720`）になります。

| アスペクト比 | 4K `ratio` |
| - | - |
| 21:9 | `3840:1646` |
| 16:9 | `3840:2160` |
| 4:3 | `3840:2880` |
| 1:1 | `3840:3840` |
| 3:4 | `2880:3840` |
| 9:16 | `2160:3840` |

たとえば、次の本文を`POST /v1/text_to_video`に送ります。

::sample seedance-4k

長さは4～30秒、または`auto`のままです。動画から動画への`extend`と`edit`モードは比率を指定できず、4Kでレンダリングしません。ドラフトのプレビューは480pのままで、高画質化すると4Kではなく1080pになります。[料金](/guides/pricing#video-generation-pricing)、[入力の要件](/assets/inputs)、[使用量の上限](/usage/tiers)をご覧ください。

## Seedance 2.5のドラフトモード {#seedance-2-5-draft-mode}

Seedance 2.5（`seedance2_5`）は、速く作れる480pのプレビューをレンダリングし、それを1080pに高画質化できます。プレビューでプロンプトを確認し、残したいテイクだけに1080pの料金を払えます。両方の料金は[料金](/guides/pricing)をご覧ください。

### プレビューをレンダリングする {#render-a-preview}

通常の[テキストから動画へ](/api/text-to-video)、[画像から動画へ](/api/image-to-video)、[動画から動画へ](/api/video-to-video)のリクエストで、`draft`を`true`に設定します。プロンプト、`ratio`、`duration`（`auto`を含む）、参照素材、`audio`、`seed`は、通常の生成と同じように機能します。

プレビューは常に480pの`.mp4`で、480pの料金がかかります。`draft: true`と`outputFormat: "mov"`の組み合わせは拒否され、高画質化した1080pのテイクも`.mp4`です。アスペクト比は`ratio`で選びます。720p、1080p、4Kの比率も指定でき、プレビューはそのアスペクト比の480pフレームを使います（16:9と9:16は`854:480`と`480:854`）。

::sample seedance-draft

返されたタスクを、`status`が`SUCCEEDED`になるまでポーリングします。高画質化するときは、このタスクIDを渡します。

### プレビューを1080pに高画質化する {#enhance-a-preview-to-1080p}

高画質化は、プレビューが画像から動画へや動画から動画へで作られた場合も含めて、常に[テキストから動画へ](/api/text-to-video)のリクエストです。`model`と`draftTaskId`だけを送ります。1080pの動画は、プレビューのプロンプト、参照素材、長さ、シード、音声の設定を再利用します。プレビューが`duration: "auto"`だった場合は、測定した長さを使います。`promptText`、`ratio`、`duration`、`seed`、`audio`、参照素材、`draft`も含む高画質化のリクエストは拒否されます。

::sample seedance-finish-draft

プレビューのタスクは、同じアカウントのもので、成功していて、`draft: true`で作成されている必要があります。プレビューは作成から7日以内に高画質化できます。結果はプレビューのアスペクト比の1080pで、その出力の長さと入力動画に1080pの料金がかかります。プレビューの料金は変わりません。

## Seedance 2.5の動画から動画へのモード {#seedance-2-5-video-to-video-modes}

[動画から動画へ](/api/video-to-video)では、Seedance 2.5が`promptVideo`をどう使うかを`mode`で設定します。

| `mode` | できること | 要件 |
| - | - | - |
| `reference`（既定） | 入力動画をもとに新しい動画を生成します | `duration`と`ratio`を指定できます |
| `extend` | 入力動画の続きを作ります | `promptText`が必須。`ratio`は指定できません |
| `edit` | 入力動画をそのまま変更します | `promptText`と`duration: "auto"`が必須。`ratio`は指定できません |

`extend`と`edit`は入力動画のアスペクト比を保ちます。入力動画が720pより大きいときは1080p、それ以外は720pでレンダリングします。

::sample seedance-edit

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
