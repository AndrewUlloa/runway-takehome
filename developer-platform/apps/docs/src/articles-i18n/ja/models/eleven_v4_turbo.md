---
outdated: true
title: Eleven v4 Turbo
summary: 表情豊かな声が、より早く流れ始めます。
type: model
makes: audio
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_v4_turbo`
料金: 1,000文字ごとに$0.03
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- 台本を[読み上げる](/guides/audio)。
- 台本に入れる`[laughs]`や`[whispers]`などのタグ。

台本は2,500文字までです。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 台本 | 最大2,500文字 |

## 料金 {#price}

| | |
| --- | --- |
| 読み上げ | 1,000文字ごとに3クレジット |
| 最低料金 | 1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample text-to-speech--eleven_v4_turbo
