---
outdated: true
title: ACE Music v1
summary: 説明文から、最長6分の曲を作ります。
type: model
makes: audio
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `ace_music_v1`
料金: 1曲$0.12
開発元: ACE Music
```

::playground

## できること {#what-it-does}

- 説明文から[音楽](/guides/audio)を作る。
- 自分で書いた歌詞、またはモデルが書いた歌詞。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,000文字 |
| 歌詞 | 最大5,000文字 |

## 出力 {#output}

| | |
| --- | --- |
| 長さ | 30～360秒 |
| ファイル | MP3、WAV、FLAC |

## 料金 {#price}

| | |
| --- | --- |
| どの長さでも | 1曲12クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | ACE Music。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-music--ace_music_v1
