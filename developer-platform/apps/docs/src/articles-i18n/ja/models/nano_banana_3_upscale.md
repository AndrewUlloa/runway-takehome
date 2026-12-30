---
outdated: true
title: Nano Banana 3 Upscale
summary: 画像を2K、4K、8Kのいずれかに拡大します。
type: model
makes: upscale
updated: 2026-12-30
related:
  - /guides/upscale-hdr: ファイルを送り、改善されたファイルを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `nano_banana_3_upscale`
料金: 1枚$0.06から
開発元: Google
```

::playground

## できること {#what-it-does}

- [画像を拡大する](/guides/upscale-hdr)。

元の画像は、選ぶサイズより小さくなければなりません。縦横比は変わりません。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 画像 | 1点 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力サイズ {#output-sizes}

| | |
| --- | --- |
| 解像度 | `2k`, `4k`, `8k` |

## 料金 {#price}

| | |
| --- | --- |
| 2K | 1枚6クレジット（$0.06） |
| 4K | 1枚12クレジット（$0.12） |
| 8K | 1枚35クレジット（$0.35） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Google。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | Googleには[独自のルール](/policies/usage-rules#rules-from-the-models-maker)があります。自分に適用されるか確認してください。 |

## コードで試す {#try-it-in-code}

::sample image-upscale--nano_banana_3_upscale
