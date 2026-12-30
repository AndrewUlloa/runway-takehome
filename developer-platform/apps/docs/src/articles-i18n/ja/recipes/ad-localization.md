---
outdated: true
title: Ad Localization
summary: 画像広告のデザインはそのままで、文字を別の言語にします。
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 広告を用意する
  - /recipes/marketing-stock-image: 新しい画像を作る
  - /guides/image: プロンプトで画像を編集する
---

```facts
料金: $0.21
作れるもの: 画像1枚
送るもの: 画像広告1枚
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

文字だけが新しい言語になった、同じ広告です。画像とレイアウトは変わりません。

> [!WARNING] 文字を確認する
> 公開する前に、その言語を読める人に文字を確認してもらってください。特に価格と法的な文言は必ず確認しましょう。

## 入力を選ぶ {#choose-your-inputs}

```fields
referenceImage | object | required | 翻訳する広告。
targetLanguage | string | required | `ja`、`es`、`fr`、`de`、`ko`、`pt`、`ar`、`zh`、`zh-Hant`などの言語コード。「Japanese」ではなく`ja`と書きます。
version | string | required | `2026-06`または`unsafe-latest`。
```

## 実行する {#run-it}

::sample ad-localization

複数の言語にするには、言語ごとにリクエストを1つずつ送ります。[同時に実行](/guides/limits)できます。

## よりよい結果にする {#get-a-better-result}

- 手元にある最も大きいサイズの、文字が読みやすい広告を使います。
- 装飾の多い文字より、コントラストの強いシンプルな文字のほうがうまくいきます。

## 料金 {#what-it-costs}

1言語につき画像1枚で、21クレジット（$0.21）です。
