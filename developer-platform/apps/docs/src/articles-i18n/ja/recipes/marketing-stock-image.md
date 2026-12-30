---
outdated: true
title: Marketing Stock Image
summary: キャンペーンを説明すると、画像を最大4枚作れます。ロゴがあれば、見た目の参考にできます。
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: 画像に実際の商品をそのまま入れる
  - /guides/image: 自分でモデルを選ぶ
  - /guides/pricing: 1枚ごとの画像の料金を比べる
---

```facts
料金: $0.09から
作れるもの: 画像1〜4枚
送るもの: ブリーフ
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

ページ、広告、投稿にそのまま使える画像です。指定しなければ、高品質の画像が4枚できます。

## 入力を選ぶ {#choose-your-inputs}

```fields
prompt | string | required | 見せたい人や物、画像を使う場所、雰囲気。3,500文字まで。
version | string | required | `2026-06`または`unsafe-latest`。
referenceImage | object | optional | 見た目の参考にするロゴ。
outputCount | integer | optional | 1〜4枚。省略すると4枚です。
quality | string | optional | `low`、`medium`、`high`のいずれか。省略すると`high`です。
```

## 実行する {#run-it}

::sample marketing-stock-image

## 安くアイデアを試す {#try-ideas-for-less}

ブリーフに納得できるまでは、低い品質で1枚ずつ作ります。決まったら`high`でもう一度実行します。

::sample stock-image-single

## よりよい結果にする {#get-a-better-result}

- 「左側に余白を空ける」のように、文字を入れる場所を書きます。
- 被写体だけでなく、見る人と掲載先も書きます。

## 料金 {#what-it-costs}

1回の呼び出しごとに8クレジットと、画像1枚ごとの料金がかかります。

| 品質 | 画像ごと | 1枚 | 4枚 | 1枚にかかる時間 |
| --- | --- | --- | --- | --- |
| `low` | 1クレジット | $0.09 | $0.12 | 約45秒 |
| `medium` | 5クレジット | $0.13 | $0.28 | 約75秒 |
| `high` | 20クレジット | $0.28 | $0.88 | 約3分 |

画像を1枚ずつ作るので、枚数が増えると時間も長くなります。
