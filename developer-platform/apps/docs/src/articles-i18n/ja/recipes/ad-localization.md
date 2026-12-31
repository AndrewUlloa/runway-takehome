---
title: Ad Localization
summary: Ad Localizationレシピは、既存の広告画像を対象の言語にローカライズします。ビジュアルとレイアウトを保ちながら、画面上のメッセージを適応させます。
type: recipe
updated: 2026-12-30
related:
  - /recipes/marketing-stock-image: ブランドに合ったストック画像
  - /recipes/product-campaign-image: 商品写真から作るキャンペーンビジュアル
---

```facts
料金: $0.21
作れるもの: 画像1枚
送るもの: 画像広告1枚
バージョン: `2026-06`
```

::playground

**Ad Localization**レシピは、既存の広告画像を対象の言語にローカライズします。参照する広告と`targetLanguage`コードを指定すると、ビジュアルとレイアウトを保ちながら、画面上のテキストを適応させたローカライズ版を返します。

## 仕組み {#how-it-works}

ローカライズする広告の`referenceImage`と、ISO形式の`targetLanguage`コード（日本語は`ja`、スペイン語は`es`など）を指定します。レシピはタスクを返し、完了を待つと、ローカライズされた画像が得られます。

## 入力 {#inputs}

| 入力 | 必須 | 説明 |
| - | - | - |
| `version` | はい | ワークフローのバージョン。動作を固定するには`2026-06`のような日付のバージョン、最新の安定版に追従するには`unsafe-latest`を使います。 |
| `referenceImage` | はい | ローカライズする参照広告画像（`{ uri }`形式）。 |
| `targetLanguage` | はい | 対象の言語コード。`ja`、`es`、`zh`、`zh-Hant`、`fr`、`de`、`ko`、`pt`、`ar`など、レシピが対応しているもの。 |

`uri`には、HTTPSのURL、RunwayのアップロードURI、[データURI](/assets/inputs#images)を指定できます。

## 例 {#example}

::sample ad-localization

SDKの例では、出力の完成を待ちます。cURLでは、`GET /v1/tasks/{id}`をポーリングして、ステータスと出力画像のURLを取得します。[APIを使う](/guides/using-the-api)をご覧ください。

## 最良の結果を得るためのヒント {#tips-for-best-results}

* 画面上のテキストが読みやすい、高解像度の元の広告を使ってください。
* ローカライズする市場に合った`targetLanguage`を選んでください。コードはISO形式です（`Japanese`ではなく`ja`など）。
* 文字がはっきりしていてコントラストのある広告は、装飾の強いレイアウトの広告より確実にローカライズされます。
* 画像入力の準備については、[参照素材のガイドライン](/recipes/reference-media)をご覧ください。

## リファレンス {#reference}

- [Ad LocalizationのAPIリファレンス](/api/ad-localization)：インタラクティブなエクスプローラーで、リクエストとレスポンスの完全なスキーマをご覧ください。
