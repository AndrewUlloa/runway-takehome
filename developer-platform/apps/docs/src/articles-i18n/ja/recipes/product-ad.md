---
outdated: true
title: Product Ad
summary: 商品の写真から、4〜15秒の動画広告を作ります。
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 写真を用意する
  - /recipes/product-campaign-image: 同じ商品の静止画
  - /recipes/product-ugc: 人が商品を紹介する動画
---

```facts
料金: $2.00から
作れるもの: 動画1本
送るもの: 写真1〜10枚
バージョン: `2026-07`
```

::playground

## できあがるもの {#what-you-get}

商品が主役の短い動画です。レシピが写真を調べ、ショットを考え、撮影します。

::result 仮の静止画です。このレシピで作ったものではありません

## 入力を選ぶ {#choose-your-inputs}

```fields
productImages | array | required | 商品の写真1〜10枚。1枚目が最も重要です。
version | string | required | `2026-07`、`2026-06`、`unsafe-latest`のいずれか。
styleImages | array | optional | 希望する光、色、雰囲気を示す画像を4枚まで。
productInfo | string | optional | 商品の説明。2,500文字まで。
userConcept | string | optional | 場面、カメラ、物語。3,500文字まで。
ratio | string | optional | 720p：`1280:720`、`720:1280`、`960:960`、`834:1112`。1080p：`1920:1080`、`1080:1920`、`1440:1440`、`1248:1664`。
duration | integer | optional | 4〜15秒。省略すると10秒です。
audio | boolean | optional | 音を加えます。省略するとオフになります。
```

## 実行する {#run-it}

::sample product-ad

## よりよい結果にする {#get-a-better-result}

- どの角度からも商品が正しく見えるように、前、後ろ、横の写真を送ります。
- 商品は写真で見せ、まわりの場面は`userConcept`で説明します。

## 料金 {#what-it-costs}

| サイズ | 最初の4秒 | その後1秒ごと | 10秒 |
| --- | --- | --- | --- |
| 720p | 200クレジット | 36クレジット | 416クレジット（$4.16） |
| 1080p | 216クレジット | 40クレジット | 456クレジット（$4.56） |
