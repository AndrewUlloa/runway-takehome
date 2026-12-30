---
outdated: true
title: Kling O3 Standard
summary: 参照画像に沿った720p動画も作れます。
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `klingO3_standard`
料金: 1秒$0.13
長さ: 3～15秒
開発元: Kling
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。

音声に追加料金はかかりません。動画を変えるときは、送る動画の1秒ごとに料金がかかります。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 使えます。上限は公開されていません。 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1280:720`, `720:1280`, `960:960` |

## 料金 {#price}

| | |
| --- | --- |
| 720p | 1秒13クレジット（$0.13） |
| 例 | 5秒の動画で65クレジット（$0.65） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Kling。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--klingO3_standard

### 画像から {#from-an-image}

::sample image-to-video--klingO3_standard

### 動画から {#from-a-video}

::sample video-to-video--klingO3_standard
