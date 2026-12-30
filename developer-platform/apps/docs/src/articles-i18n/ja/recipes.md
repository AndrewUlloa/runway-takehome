---
outdated: true
title: Recipes
summary: 1回の呼び出しで、完成した広告、商品画像、複数ショットの動画を作れます。途中の手順はRunwayが用意しています。
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: うまくいく写真と動画を用意する
  - /guides/pricing#recipes: 各レシピの料金
  - /workflows: 代わりに自分で手順を組み立てる
---

## レシピを選ぶ {#choose-a-recipe}

```cards
[Product Ad](/recipes/product-ad): 商品の写真を短い動画広告にします。
[Product Swap](/recipes/product-swap): すでにある動画に新しい商品を入れます。
[Product UGC](/recipes/product-ugc): SNSの投稿のように、人が商品を紹介します。
[Product Campaign Image](/recipes/product-campaign-image): 1枚の商品写真から4枚のキャンペーン画像を作ります。
[Multi-Shot Video](/recipes/multi-shot-video): 1つの物語を複数のショットに分けます。
[Marketing Stock Image](/recipes/marketing-stock-image): ブリーフからキャンペーン用の画像を作ります。
[Ad Localization](/recipes/ad-localization): 同じ広告の文字を別の言語にします。
```

## レシピのしくみ {#how-a-recipe-works}

写真またはプロンプトを送ると、Runwayがモデルを選び、プロンプトを書き、結果をつなげます。ほかの生成と同じように[1つのタスク](/guides/task-lifecycle)が返されるので、同じ方法で出力を受け取ります。

## レシピが適しているか {#is-a-recipe-the-right-choice}

| やりたいこと | 使うもの |
| --- | --- |
| これらのレシピで作れる結果 | レシピ |
| モデルとすべての設定を自分で決める | [モデル](/guides/models) |
| 自分で決めた手順を1回の呼び出しで行う | [ワークフロー](/workflows) |
| モデル選びを任せて1回生成する | [Model Router](/model-routers) |

## バージョンを選ぶ {#pick-a-version}

すべてのリクエストで`version`を指定します。`2026-06`のような日付なら、変更するまでレシピは同じままです。`unsafe-latest`は新しいバージョンに自動で切り替わるので、予告なく結果が変わることがあります。本番環境では日付を使ってください。
