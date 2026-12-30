---
title: Product Campaign Image
summary: Product Campaign Imageレシピは、商品画像とスタイルの概要から、ファッションキャンペーン画像を4枚生成します。広告枠にすぐ使えるメインビジュアルです。
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: 動画版のレシピ
  - /recipes/marketing-stock-image: ブランドのストック画像
---

```facts
料金: $1.44
作れるもの: 画像4枚
送るもの: 写真1枚とブリーフ
バージョン: `2026-06`
```

::playground

**Product Campaign Image**レシピは、1枚の商品画像とスタイルの概要から、ファッションキャンペーン画像を4枚生成します。どの画像でも商品をそのまま保ちながら、洗練されたメインビジュアル風の画像を作成し、ランディングページ、広告、SNSで使えます。

## 仕組み {#how-it-works}

キャンペーン全体で保つ商品画像と、クリエイティブの方向性を説明する`prompt`を指定します。レシピはブランドに合ったキャンペーン画像を4枚生成し、出力を待つためのタスクを返します。

## 入力 {#inputs}

| 入力 | 必須 | 説明 |
| - | - | - |
| `version` | はい | ワークフローのバージョン。動作を固定するには`2026-06`のような日付のバージョン、最新の安定版に追従するには`unsafe-latest`を使います。 |
| `image` | はい | 生成するキャンペーン全体で保つ商品画像（`{ uri }`形式）。 |
| `prompt` | はい | キャンペーンのスタイルとクリエイティブの概要。例：「High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K」（最大3500文字）。 |

`uri`には、HTTPSのURL、RunwayのアップロードURI、[データURI](/assets/inputs#images)を指定できます。

## 例 {#example}

::sample product-campaign-image

SDKの例では、出力の完成を待ちます。cURLでは、`GET /v1/tasks/{id}`をポーリングして、ステータスと出力画像のURLを取得します。[APIを使う](/guides/using-the-api)をご覧ください。

## 最良の結果を得るためのヒント {#tips-for-best-results}

* 商品が背景からきれいに分離された、高解像度の商品写真を使ってください。
* 概要は具体的に書いてください。キャンペーンで伝えたい美的テーマ、スタイリング、雰囲気を挙げます。
* 一式を生成してから選んでください。レシピは4つのバリエーションを返します。
* 詳しくは[参照素材のガイドライン](/recipes/reference-media)をご覧ください。

## リファレンス {#reference}

- [Product Campaign ImageのAPIリファレンス](/api/product-campaign-image)：インタラクティブなエクスプローラーで、リクエストとレスポンスの完全なスキーマをご覧ください。
