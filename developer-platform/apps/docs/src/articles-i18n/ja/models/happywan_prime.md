---
outdated: true
title: HappyWan Prime
summary: HappyWanをより速くし、4KとHDRにも対応したモデルです。
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `happywan_prime`
料金: 1秒$0.068から
長さ: 2～45秒
開発元: Alibaba
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。
- 動画から動画へ：動画を変える、または動画に沿って作る。
- `mode`を`edit`または`extend`にすると、動画を編集したり続きを作ったりできます。
- `dynamicRange`を`hdr`にすると、4KのHDRで作れます。

`edit`と`extend`では、`ratio`を自動にします。`edit`は動画の長さに合わせるため、`duration`は省いてください。

`3840:2160`と`4096:2160`は、テキストと参照素材で使えますが、最初や最後のフレームとは使えません。`auto_4k`はすべてで使えます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大25,000文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 参照画像 | 最大50 |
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
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| 自動で決まります | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## 料金 {#price}

| | |
| --- | --- |
| 480p | 1秒6.8クレジット（$0.068） |
| 720p | 1秒14クレジット（$0.14） |
| 1080p | 1秒28クレジット（$0.28） |
| 4K | 1秒51クレジット（$0.51） |
| 4K HDR | 1秒59クレジット（$0.59） |
| 入力動画 | サイズに応じて、その動画1秒ごとに4.08、8.4、16.8、31クレジットのいずれかを追加 |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Alibaba。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--happywan_prime

### 画像から {#from-an-image}

::sample image-to-video--happywan_prime

### 動画から {#from-a-video}

::sample video-to-video--happywan_prime

## 4KのHDR動画を作る {#make-a-4k-hdr-video}

HDRは4Kでだけ使えます。

::sample happywan-hdr

## 画像のスタイルに合わせる {#follow-the-style-of-an-image}

`position`を省くと、画像はフレームを固定せず、スタイルの手本になります。

::sample happywan-image

## 4Kで動画を編集する {#edit-a-video-in-4k}

::sample happywan-edit
