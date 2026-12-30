---
outdated: true
title: Product Campaign Image
summary: 1枚の商品写真と短いブリーフから、4枚のキャンペーン画像を作ります。
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 写真を用意する
  - /recipes/product-ad: 商品の動画を作る
  - /recipes/marketing-stock-image: 商品を使わない画像を作る
---

```facts
料金: $1.44
作れるもの: 画像4枚
送るもの: 写真1枚とブリーフ
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

説明したスタイルの1080p画像が4枚できます。どの画像でも商品は同じなので、最もよいものを選べます。

## 入力を選ぶ {#choose-your-inputs}

```fields
image | object | required | すべての画像に入れる商品の写真。
prompt | string | required | 見た目、スタイリング、雰囲気。3,500文字まで。
version | string | required | `2026-06`または`unsafe-latest`。
```

## 実行する {#run-it}

::sample product-campaign-image

## よりよい結果にする {#get-a-better-result}

- 背景がシンプルな、鮮明な写真を使います。
- スタイル、服や小物、雰囲気を具体的に書きます。「おしゃれで現代的」だけでは、手がかりがほとんどありません。

## 料金 {#what-it-costs}

画像1枚は36クレジットで、1回の呼び出しで必ず4枚作ります。合計144クレジット（$1.44）です。
