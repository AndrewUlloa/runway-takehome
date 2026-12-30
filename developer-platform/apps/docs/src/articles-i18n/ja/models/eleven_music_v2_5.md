---
outdated: true
title: Eleven Music v2.5
summary: 最長10分の歌や、歌のない曲を作ります。
type: model
makes: audio
added: 2026-10-26
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_music_v2_5`
料金: 10分で$1.96
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- 説明文から[音楽](/guides/audio)を作る。
- 最大30パートの構成。パートごとに歌詞とスタイルを決められます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,100文字。省略できます。 |

## 出力 {#output}

| | |
| --- | --- |
| 長さ | 3～600秒 |

## 料金 {#price}

| | |
| --- | --- |
| 音楽 | 10分で196クレジット |
| 例 | 30秒の音声で10クレジット（$0.10） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-music--eleven_music_v2_5
