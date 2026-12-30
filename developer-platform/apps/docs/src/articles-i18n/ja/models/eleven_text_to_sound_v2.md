---
outdated: true
title: ElevenLabs Sound Effects
summary: テキストから、最長30秒の効果音を作ります。
type: model
makes: audio
added: 2025-10-09
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_text_to_sound_v2`
料金: 1秒$0.01から
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- 説明文から[効果音](/guides/audio)を作る。
- `loop`を`true`にすると、途切れずに繰り返せる音を作れます。

`duration`を指定しないと、Runwayは30クレジットを確保し、使わなかった分を戻します。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大3,000文字 |

## 出力 {#output}

| | |
| --- | --- |
| 長さ | 0.5～30秒 |

## 料金 {#price}

| | |
| --- | --- |
| 音声 | 1秒1クレジット（$0.01） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample sound-effect--eleven_text_to_sound_v2
