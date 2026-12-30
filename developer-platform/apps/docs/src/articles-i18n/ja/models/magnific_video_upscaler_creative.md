---
outdated: true
title: Magnific Video Upscaler
summary: 動画を最大4Kまで拡大し、細部を加えます。
type: model
makes: upscale
added: 2026-06-11
updated: 2026-12-30
related:
  - /guides/upscale-hdr: ファイルを送り、改善されたファイルを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `magnific_video_upscaler_creative`
料金: 1フレーム$0.007から
開発元: Magnific
```

::playground

## できること {#what-it-does}

- [動画を変換する](/guides/upscale-hdr)。

動画は30秒までです。`fpsBoost`を使うと結果のフレーム数が増えることがあり、その分料金も上がります。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 動画 | 1点 |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `720p`, `1k`, `2k`, `4k` |

## 料金 {#price}

| | |
| --- | --- |
| 720pと1K | 1フレーム$0.007 |
| 2K | 1フレーム$0.009 |
| 4K | 1フレーム$0.012 |
| 例 | 4K、1秒30フレームの10秒の動画で360クレジット（$3.60） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Magnific。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample video-upscale--magnific_video_upscaler_creative
