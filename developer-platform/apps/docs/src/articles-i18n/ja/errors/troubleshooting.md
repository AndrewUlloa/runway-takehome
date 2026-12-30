---
outdated: true
title: トラブルシューティング
summary: 表示されたメッセージを探し、キー、アドレス、またはファイルを直します。
type: guide
updated: 2026-12-30
related:
  - /errors/errors: すべてのステータスコード
  - /errors/task-failures: タスクが始まってから失敗した場合
  - /assets/inputs: 使える形式とサイズ
---

## 401 Unauthorized {#401-unauthorized}

次の順に確認します。

1. `RUNWAYML_API_SECRET`が、ターミナルだけでなく、コードを実行する環境にも設定されている。
2. キーが途中で切れていない。`key_`で始まり、その後に128文字が続き、末尾に空白がない。
3. アドレスが`api.dev.runwayml.com`になっている。`api.runwayml.com`は別のサービスです。
4. ヘッダーが`Authorization: Bearer`で、その後にキーが続いている。
5. [APIキー](/console/keys)でキーがまだ有効で、アカウントが利用停止になっていない。

## 400 Bad Request {#400-bad-request}

レスポンスに問題が1つずつ書かれています。`path`はフィールド名、`message`は問題の内容です。

::sample asset-error

この例では、画像を置いているサーバーが`application/octet-stream`という種類で送ったため、Runwayは画像だと判断できませんでした。入れ子のフィールドでは、`path`が`contentModeration`と`publicFigureThreshold`のように複数の部分になります。

SDKでは`BadRequestError`が発生します。TypeScriptやPythonの型チェッカーを使えば、ほとんどはコードを実行する前に見つかります。

## 402 Payment Required {#402-payment-required}

組織のクレジットがなくなったため、何も生成されていません。[クレジットを追加](/console/billing)してから、もう一度リクエストを送ってください。このステータスは[提案中](/errors/errors#when-credits-run-out)のものです。

## 対象になるモデルがない {#no-eligible-model}

[Model Router](/model-routers)の設定とリクエストの両方に合うモデルが見つかりませんでした。エラーには、モデルを除外した設定の名前が書かれています。使えるモデルを増やすか、1回の生成にかけられる料金の上限を上げてください。

## ファイルに関するメッセージ {#messages-about-files}

| メッセージ | 直し方 |
| --- | --- |
| Invalid data URI | 手作業ではなく、ライブラリでファイルをエンコードする |
| Unsupported asset type | [対応する形式](/assets/inputs)を使い、データURIにその形式を書く |
| Invalid URL | 空白と特殊文字をエンコードする |
| Only HTTPS URLs are allowed | ファイルを`https://`で配信する |
| URLs must be hosted on a domain | IPアドレスではなく、ドメイン名を使う |
| Failed to fetch asset | サーバーが動作していて、外部からの接続を受け付けているか確認する |
| Received HTTP response code | `200`を返す。Runwayはリダイレクトをたどりません。 |
| Timeout while fetching asset | 10秒以内にファイルを送るか、[アップロード](/assets/uploads)する |
| Assets must use an approved Content-Type | `image/jpeg`など、実際の種類を送る |
| Unsupported Content-Type | ファイルを対応する形式に変換する |
| Content-Length not provided | ヘッダーでサイズを送る。サイズのないストリームは使えません。 |
| Asset size exceeds the limit | ファイルを小さくするか、[アップロード](/assets/uploads)する |
| Invalid asset dimensions | 縦横とも8,000ピクセル以下にする |
| Invalid asset aspect ratio | ファイルを切り抜く。使える縦横比はメッセージに書かれています。 |

## Runwayからの見え方を確認する {#see-what-runway-sees}

次のコマンドは、Runwayと同じ方法で、サーバーにファイルのヘッダーを求めます。

::sample check-an-input-file-s-headers--curl

次の3つを確認します。ステータスが`200`であること、`Content-Type`がファイルに合っていること、`Content-Length`が実際のサイズであることです。
