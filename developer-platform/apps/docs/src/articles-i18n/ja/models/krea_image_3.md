---
outdated: true
title: Krea Image 3
summary: スタイルを決めた2K画像を、最大7点の参照画像を使って作ります。
type: model
makes: image
added: 2026-12-17
updated: 2026-12-30
related:
  - /guides/image: リクエストを送り、画像を受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `krea_image_3`
料金: 1枚$0.06
開発元: Krea
```

::playground

## できること {#what-it-does}

- プロンプトから[画像](/guides/image)を作る。参照画像はあってもなくてもかまいません。

難しいプロンプトでは`thinkingMode`を`high`にします。料金は変わりません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大5,000文字 |
| 参照画像 | 最大7 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| サイズ | `2048:2048`, `1824:2288`, `1776:2368`, `1680:2512`, `1536:2736`, `2288:1824`, `2368:1776`, `2512:1680`, `2736:1536`, `3136:1344` |
| 自動で決まります | `auto` |

## 料金 {#price}

| | |
| --- | --- |
| どのサイズでも | 1枚6クレジット（$0.06） |
| 参照素材 | 追加料金なし |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Krea。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample text-to-image--krea_image_3
