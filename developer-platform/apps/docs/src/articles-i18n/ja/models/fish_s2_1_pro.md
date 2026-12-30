---
outdated: true
title: Fish Audio S2.1 Pro
summary: 最大5,000文字の台本を読み上げます。
type: model
makes: audio
added: 2026-12-17
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `fish_s2_1_pro`
料金: 1,000文字ごとに$0.04
開発元: Fish Audio
```

::playground

## できること {#what-it-does}

- 台本を[読み上げる](/guides/audio)。
- `[curious]`や`[confident]`のような、角かっこの指示。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 台本 | 最大5,000文字 |

## 出力 {#output}

| | |
| --- | --- |
| ファイル | MP3、WAV |

## 料金 {#price}

| | |
| --- | --- |
| 読み上げ | 1,000文字ごとに4クレジット |
| 最低料金 | 1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Fish Audio。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-speech--fish_s2_1_pro
