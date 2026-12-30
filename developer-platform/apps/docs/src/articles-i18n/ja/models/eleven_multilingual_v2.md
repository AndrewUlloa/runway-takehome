---
outdated: true
title: Multilingual v2
summary: 最大1,000文字の台本を、自然な声で読み上げます。
type: model
makes: audio
added: 2025-09-25
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_multilingual_v2`
料金: 50文字ごとに$0.01
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- 台本を[読み上げる](/guides/audio)。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 台本 | 最大1,000文字 |

## 料金 {#price}

| | |
| --- | --- |
| 読み上げ | 50文字ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-speech--eleven_multilingual_v2
