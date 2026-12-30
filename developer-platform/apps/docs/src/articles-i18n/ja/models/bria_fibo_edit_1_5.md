---
outdated: true
title: FIBO Edit 1.5
summary: 最大4枚の画像を編集します。使用許諾を得た作品だけで学習しています。
type: model
makes: image
added: 2026-10-08
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `bria_fibo_edit_1_5`
料金: 1枚$0.05
開発元: Bria
```

::playground

## できること {#what-it-does}

- 指示に従って[画像を編集する](/guides/image)。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大10,000文字 |
| 参照画像 | 最大4 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| 自動で決まります | `auto` |
| ファイル | PNG、JPEG |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1枚5クレジット（$0.05） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Bria。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-image--bria_fibo_edit_1_5
