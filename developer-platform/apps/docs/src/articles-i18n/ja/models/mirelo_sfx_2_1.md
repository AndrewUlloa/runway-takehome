---
outdated: true
title: Mirelo SFX 2.1
summary: テキストから、または動画に合わせて、効果音を作ります。
type: model
makes: audio
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/audio: リクエストを送り、音声を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `mirelo_sfx_2_1`
料金: 1秒$0.02
開発元: Mirelo
```

::playground

## できること {#what-it-does}

- 説明文から[効果音](/guides/audio)を作る。
- 送った動画に合う音を作ります。
- `numVariants`を使うと、一度に最大4バージョンを作れます。

動画から作る場合、受け取るのは音だけです。動画は10分までで、`duration`を動画より長くすることはできません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,000文字 |
| 動画 | 1点 |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| 長さ | 0.1～600秒 |
| ファイル | MP3、WAV |

## 料金 {#price}

| | |
| --- | --- |
| 音声 | 1バージョンにつき1秒2クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Mirelo。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### 効果音 {#sound-effects}

::sample sound-effect--mirelo_sfx_2_1

### 動画に合わせる {#match-a-video}

::sample video-to-audio--mirelo_sfx_2_1
