---
outdated: true
title: Product UGC
summary: SNSの投稿のように、人が商品を見せる縦長の動画を作ります。
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 人物の写真を用意する
  - /policies/usage-rules: 人の顔を使うときのルール
  - /recipes/product-ad: 出演者のいない動画
---

```facts
料金: $1.92から
作れるもの: 縦長の動画1本
送るもの: 写真2枚
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

写真の人物が商品について話す、手持ちカメラ風の動画です。UGCは「ユーザーが作ったコンテンツ」という意味です。

> [!WARNING] 先に許可を得てください
> 広告への出演に同意した人の写真だけを使ってください。

## 入力を選ぶ {#choose-your-inputs}

```fields
characterImage | object | required | 人物の写真。幅を高さで割った値が0.4〜4である必要があります。
productImage | object | required | 商品の写真。条件は同じです。
version | string | required | `2026-06`または`unsafe-latest`。
productInfo | string | optional | 商品の働きと、伝えたいこと。2,500文字まで。
userConcept | string | optional | 話し方、または台本全体。3,500文字まで。
duration | integer | optional | 4〜15秒。省略すると15秒です。
ratio | string | optional | `720:1280`または`1080:1920`。
audio | boolean | optional | 音を加えます。省略するとオンになります。
```

## 実行する {#run-it}

::sample product-ugc

## よりよい結果にする {#get-a-better-result}

- 顔全体が見える、明るい写真を使います。
- 言葉が重要な場合は、`userConcept`に台本をすべて書きます。

## 料金 {#what-it-costs}

| サイズ | 最初の4秒 | その後1秒ごと | 15秒 |
| --- | --- | --- | --- |
| 720p | 192クレジット | 36クレジット | 588クレジット（$5.88） |
| 1080p | 208クレジット | 40クレジット | 648クレジット（$6.48） |
