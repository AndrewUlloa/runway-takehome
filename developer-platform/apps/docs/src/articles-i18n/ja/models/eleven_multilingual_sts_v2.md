---
outdated: true
title: Multilingual Speech to Speech
summary: 感情はそのままに、声を変えます。
type: model
makes: audio
added: 2025-10-22
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_multilingual_sts_v2`
料金: 3秒ごとに$0.01
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- 録音や動画の[声を変える](/guides/audio)。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 録音 | 音声ファイルまたは動画1本 |
| 動画と音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 料金 {#price}

| | |
| --- | --- |
| 音声 | 3秒ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### 録音から {#from-a-recording}

::sample speech-to-speech

### 動画から {#from-a-video}

::sample speech-to-speech-video
