---
title: Nano Banana 3 Upscale
summary: 1枚の画像をアップスケールします。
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

## Nano Banana 3 Upscale {#nano-banana-3-upscale}

Nano Banana 3 Upscale（`nano_banana_3_upscale`）は、`POST /v1/image_upscale`で1枚の画像をアップスケールします。`resolution`で出力サイズを`2k`（既定）、`4k`、`8k`から選びます。出力は入力のアスペクト比を保ちます。

入力は、選んだサイズより小さい必要があります。幅×高さが2048×2048、4096×4096、8192×8192ピクセルに達すると、その画像はそれぞれ2K、4K、8Kと見なされます。すでに満たしているサイズをリクエストすると400が返されます。

::sample nano-banana-upscale

[料金](/guides/pricing#image-upscale-pricing)をご覧ください。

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
