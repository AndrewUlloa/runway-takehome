---
title: Muse Video 2
summary: 音声付きの4～30秒の720p動画。最大20枚の画像、5本の動画、5つの音声を参照できます。
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `muse_video_2`
料金: 1秒$0.08
長さ: 4～30秒
開発元: Meta
```

::playground

## Muse Video 2の参照素材 {#muse-video-2-references}

MetaのMuse Video 2（`muse_video_2`）は、[テキストから動画へ](/api/text-to-video)で、音声付きの4～30秒の720p動画を生成します。`duration`は整数で、既定は10秒です。`promptText`は必須で、32,000文字まで入力できます。音声は常に含まれます。

`ratio`は`1680:720`、`1280:720`（既定）、`960:720`、`720:720`、`720:960`、`720:1280`のいずれかに設定します。それぞれ21:9、16:9、4:3、1:1、3:4、9:16に対応します。`resolution`パラメーターはありません。

次の参照フィールドは、同じリクエストで組み合わせられます。

| フィールド | オブジェクトの形 | 上限 | `promptText`での指定方法 |
| - | - | - | - |
| `references` | `{ "uri": "...", "tag": "hero" }`、`tag`は任意 | 画像20枚まで | `@Image1`、`@Image2`、または`@hero` |
| `referenceVideos` | `{ "type": "video", "uri": "..." }` | 動画5本まで。それぞれ4秒以上、合計30秒以内 | `@Video1`, `@Video2` |
| `referenceAudio` | `{ "type": "audio", "uri": "..." }` | MP3またはWAVのクリップ5つまで | `@Audio1`, `@Audio2` |

番号はメディアの種類ごとに、配列の順に1から付けます。参照動画は、APIが出力の比率に合わせてサイズ変更と切り抜きを行います。画像のサイズとファイルの制限は[参照入力の要件](/assets/inputs#muse-video-2-reference-inputs)、費用は[料金](/guides/pricing#video-generation-pricing)をご覧ください。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大32,000文字 |
| 参照画像 | 最大20 |
| 参照動画 | 最大5 |
| 参照音声 | 最大5本 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## 料金 {#price}

| | |
| --- | --- |
| 720p | 1秒8クレジット（$0.08） |
| 参照素材 | 追加料金なし |
| 例 | 10秒の動画で80クレジット（$0.80） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Meta。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-video--muse_video_2
