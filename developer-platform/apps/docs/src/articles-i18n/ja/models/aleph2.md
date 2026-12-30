---
outdated: true
title: Aleph 2.0
summary: 手持ちの動画を、プロンプトで変えます。
type: model
makes: video
added: 2026-06-02
updated: 2026-12-30
related:
  - /guides/video: リクエストを送り、クリップを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /guides/professional-outputs: ProRes、連番画像、HDR
---

```facts
モデルID: `aleph2`
料金: 1秒$0.28
長さ: 元の動画と同じ
開発元: Runway
```

::playground

## できること {#what-it-does}

- プロンプト、または自分で編集した最大5枚のフレームから[動画を変える](/guides/video#edit-a-video-you-have)。
- ProRes、連番PNG、HDRなどの[編集用ファイル](/guides/professional-outputs)。

結果は元の動画の長さとサイズを保ちます（最大1080p）。元の動画は2～30秒、1秒30フレーム以下です。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,000文字。省略できます。 |
| 動画のサイズ | リンクは32 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | 元の動画のサイズ（最大1080p） |
| 縦横比 | `targetAspectRatio`で変更 |

## 料金 {#price}

| | |
| --- | --- |
| MP4 | 1秒28クレジット（$0.28） |
| 最低料金 | 56クレジット（$0.56） |
| ProResまたはPNG | 1秒5クレジットを追加 |
| 10ビットとHDR | 1秒20クレジットを追加、4メガピクセルを超えると40クレジット |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample video-to-video--aleph2
