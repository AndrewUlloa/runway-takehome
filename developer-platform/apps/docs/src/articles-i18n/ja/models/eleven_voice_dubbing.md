---
outdated: true
title: ElevenLabs Voice Dubbing
summary: 話し声を、29言語のいずれかに吹き替えます。
type: model
makes: audio
added: 2025-10-16
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `eleven_voice_dubbing`
料金: 2秒ごとに$0.01
開発元: ElevenLabs
```

::playground

## できること {#what-it-does}

- [録音を吹き替える](/guides/audio)。
- `disableVoiceCloning`を`true`にしない限り、話す人それぞれの声を保ちます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 音声 | ファイル1つ |
| 音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 料金 {#price}

| | |
| --- | --- |
| 音声 | 2秒ごとに1クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ElevenLabs。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ElevenLabsには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample voice-dubbing
