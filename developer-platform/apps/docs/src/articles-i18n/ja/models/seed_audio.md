---
outdated: true
title: Seed Audio 1.0
summary: テキストから、声、効果音、場面全体の音を作ります。
type: model
makes: audio
added: 2026-06-30
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `seed_audio`
料金: 1秒$0.0025
開発元: ByteDance
```

::playground

## できること {#what-it-does}

- 台本を[読み上げる](/guides/audio)。
- 説明文から[効果音](/guides/audio)を作る。
- 自分で用意した録音の声で読み上げます。先に[許可を得て](/policies/usage-rules)ください。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,048文字 |
| 参照音声 | 最大3本 |
| 音声のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| ファイル | WAV、MP3、`ogg_opus` |
| サンプルレート | 8,000～48,000 Hz |

## 料金 {#price}

| | |
| --- | --- |
| 音声 | 1秒0.25クレジット（$0.0025） |
| 最低料金 | 5クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ByteDance。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | ByteDanceには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

### 読み上げ {#speech}

::sample text-to-speech--seed_audio

### 効果音 {#sound-effects}

::sample sound-effect--seed_audio
