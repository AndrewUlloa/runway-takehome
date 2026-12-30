---
outdated: true
title: Product Swap
summary: カメラの動き、光、場面はそのままで、動画の中の商品を入れ替えます。
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 入れ替えやすい動画を選ぶ
  - /recipes/product-ad: 動画ではなく写真から始める
  - /assets/inputs: ファイルの種類とサイズ
---

```facts
料金: $2.12から
作れるもの: 動画1本
送るもの: 動画と写真
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

自分の商品が入った、同じ動画です。よい広告が1本あれば、カタログ全体に使えます。

## 入力を選ぶ {#choose-your-inputs}

```fields
referenceVideo | object | required | 変更する動画。長さは1.8〜15秒。
originalProductImage | object | required | 今の動画に映っている商品の写真。
newProductImages | array | required | 新しい商品の写真1〜10枚。それぞれの`view`に`front`、`side`、`back`のいずれかを指定します。すべての角度を1枚にまとめた画像なら、`view`は省略します。
version | string | required | `2026-06`または`unsafe-latest`。
duration | integer | optional | 4〜15秒。省略すると10秒です。
resolution | string | optional | `720p`または`1080p`。省略すると`720p`です。
audio | boolean | optional | 音を加えます。省略するとオンになります。
```

## 実行する {#run-it}

::sample product-swap

## よりよい結果にする {#get-a-better-result}

- 似たもの同士を入れ替えます。水筒は別の水筒に替えられますが、人が飲んでいるボトルをヘアブラシには替えられません。
- 動画に映るすべての面について、新しい商品の写真を送ります。
- 商品がずっとはっきり見える動画を選びます。

## 料金 {#what-it-costs}

| サイズ | 最初の4秒 | その後1秒ごと | 10秒 |
| --- | --- | --- | --- |
| 720p | 212クレジット | 36クレジット | 428クレジット（$4.28） |
| 1080p | 228クレジット | 40クレジット | 468クレジット（$4.68） |
