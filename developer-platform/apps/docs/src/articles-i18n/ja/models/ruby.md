---
title: Ruby
summary: SDRの動画を本物のHDRに変換し、HEVC、ProRes、またはEXRシーケンスで出力します。
type: model
makes: upscale
added: 2026-08-20
updated: 2026-12-30
related:
  - /guides/upscale-hdr: ファイルを送り、改善されたファイルを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `ruby`
料金: 1秒$0.20から
開発元: Runway
```

::playground

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 動画 | 1点 |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | 元の動画のサイズ |

## 料金 {#price}

| | |
| --- | --- |
| 最大4メガピクセル | 1秒20クレジット（$0.20） |
| それより大きい場合 | 1秒40クレジット（$0.40） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample video-to-hdr
