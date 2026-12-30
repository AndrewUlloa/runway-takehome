---
outdated: true
title: Kling 2.5 Turbo Pro
summary: テキストまたは画像から、5秒か10秒の動画を作ります。
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `kling2.5_turbo_pro`
料金: 1秒$0.12
長さ: 5秒または10秒
開発元: Kling
```

::playground

## できること {#what-it-does}

- プロンプトを使う[テキストから動画へ](/guides/video)の生成。
- [画像から動画へ](/guides/video)。画像を最初か最後のフレームに使います。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大2,500文字 |
| フレーム | 最初のフレーム、最後のフレーム、またはその両方 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1920:1080`, `1440:1440`, `1080:1920`, `1280:720`, `720:720`, `720:1280` |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1秒12クレジット（$0.12） |
| 例 | 5秒の動画で60クレジット（$0.60） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Kling。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-video--kling2.5_turbo_pro

### 画像から {#from-an-image}

::sample image-to-video--kling2.5_turbo_pro
