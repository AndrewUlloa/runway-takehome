---
outdated: true
title: Muse Image
summary: テキストや参照画像から、画像を安く作ります。
type: model
makes: image
added: 2026-08-26
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `muse_image`
料金: 1枚$0.01
開発元: Meta
```

::playground

## できること {#what-it-does}

- プロンプトから[画像](/guides/image)を作る。参照画像はあってもなくてもかまいません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大4,000文字 |
| 参照画像 | 最大10 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `2352:1008`, `2016:1152`, `1920:1280`, `1792:1344`, `1600:1600`, `1344:1792`, `1280:1920`, `1152:2016` |
| 自動で決まります | `auto` |
| 1回のリクエストで作れる枚数 | 1～10 |
| ファイル | WebP、PNG、JPEG |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1枚1クレジット（$0.01） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Meta。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-image--muse_image
