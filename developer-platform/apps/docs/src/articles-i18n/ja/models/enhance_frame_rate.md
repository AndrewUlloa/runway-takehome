---
outdated: true
title: Enhance Frame Rate
summary: 動画の1秒あたりのフレーム数を変えます。
type: model
makes: upscale
added: 2026-09-17
updated: 2026-12-30
related:
  - /guides/upscale-hdr: ファイルを送り、改善されたファイルを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `enhance_frame_rate`
料金: 2秒ごとに$0.01
開発元: Runway
```

::playground

## できること {#what-it-does}

- [動画を変換する](/guides/upscale-hdr)。

動画は5分までです。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 動画 | 1点 |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| 1秒あたりのフレーム数 | `23_98`, `24`, `25`, `29_97`, `30`, `48`, `50`, `59_94`, `60`, `120` |

## 料金 {#price}

| | |
| --- | --- |
| どのサンプルレートでも | 2秒ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample video-upscale--enhance_frame_rate
