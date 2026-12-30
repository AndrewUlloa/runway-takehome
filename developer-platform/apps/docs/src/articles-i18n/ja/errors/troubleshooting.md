---
title: APIトラブルシューティングガイド
summary: Runway Devの統合の問題をデバッグしましょう。このトラブルシューティングガイドで、よくある問題、エラーメッセージ、統合の課題の解決策を見つけられます。
type: guide
updated: 2026-12-30
related:
  - /errors/errors: すべてのステータスコード
  - /errors/task-failures: タスクが始まってから失敗した場合
  - /assets/inputs: 使える形式とサイズ
---

## アセットのトラブルシューティング {#troubleshooting-assets}

アセットを送信したとき、そのアセットを使えない場合、APIが`400 Bad Request`レスポンスを返すことがあります。SDKを使っている場合、`BadRequestError`が[Nodeではスロー](https://github.com/runwayml/sdk-node?tab=readme-ov-file#handling-errors)、[Pythonでは送出](https://github.com/runwayml/sdk-python?tab=readme-ov-file#handling-errors)されます。

エラーレスポンスの本文のメッセージには、エラーが発生したフィールド（`promptImage`など）と失敗の理由という、2つの重要な情報が含まれます。

### よくある失敗 {#common-failures}

#### `401 Unauthorized`レスポンスが返される {#youre-receiving-a-401-unauthorized-response}

[SDK](/api-details/sdks)を使っている場合、APIキーを設定していない可能性があります。`RUNWAYML_API_SECRET`環境変数、またはRunwayML SDKのクライアントコンストラクターの引数で、キーを指定していることを確認してください。

次に、APIキーの形式が正しいことを確認してください。キーは`key_`で始まり、その後に128文字の16進数が続きます（正規表現では`/^key_[0-9a-f]{128}$/`）。キーの末尾に空白がないことも確認してください。

SDKを使っていない場合：

1. まず、正しいホスト名を使っていることを確認してください。リクエストには`api.runwayml.com`ではなく、`api.dev.runwayml.com`を使います。
2. キーを`Authorization`ヘッダーで渡していることを確認してください。`Authorization: Bearer key_0123456789abcdef`のような形式です。

APIキーが401レスポンスで拒否されるその他の理由：

* 開発者ポータルでキーが無効化された
* キーに関連付けられたアカウントが停止された

#### `400 Bad Request`レスポンスが返される {#youre-receiving-a-400-bad-request-response}

指定した入力が正しくないことを意味します。

> [!NOTE] ヒント
> [SDK](/api-details/sdks)をTypeScriptプロジェクト、または[mypy](https://mypy-lang.org/)や[ty](https://docs.astral.sh/ty/)で検査するPythonプロジェクトで使っている場合、この問題はほとんど起きません。SDKは厳密に型付けされているため、型チェッカーでエラーを検出できます。

まず、レスポンスの出力を確認します。開発者ポータルで上部の「Manage」、続いて「Request History」をクリックすると、出力を確認できます。失敗したリクエストを選択すると、レスポンスが表示されます。400 Bad Requestのエラーレスポンスには、通常、各エラーの説明が含まれます。

#### Model Routerのリクエストが「対象となるモデルがない」というエラーを返す {#a-model-router-request-returns-a-no-eligible-model-error}

[Model Router](/model-routers)経由でリクエストをルーティングするとき、設定の制約とリクエストの両方を満たすモデルがないと、リクエストは失敗することがあります。エラーは、対象のモデルをなくした制約を示します。たとえば、1回の生成あたりの最大クレジット数とリクエストした長さの組み合わせでは、対象となるモデルが残らない場合です。

解決するには、開発者ポータルで設定を更新し、制約を調整します。多くの場合、有効なモデルを追加するか、1回の生成あたりの最大クレジット数を引き上げます。利用できる設定は、[Model Routerの設定](/model-routers/configuration)をご覧ください。

エラーの例を分解すると、次のとおりです。

::sample asset-error

1. **issues配列**には、リクエストの検査中に見つかった各問題のリストが含まれます。
2. **エラーコード**は問題の種類を示します。この例では、入力の構造の問題ではなく、カスタムエラーです。
3. **エラーパス**はエラーの場所を示します。パスが`["promptImage"]`なら、`promptImage`パラメータに問題があります。パスが`["contentModeration","publicFigureThreshold"]`なら、`contentModeration`の中の`publicFigureThreshold`フィールドに問題があります。
4. **エラーメッセージ**は、何が問題なのかを示します。この例では、Runwayが`promptImage`の画像URLをHTTPリクエストで取得しようとしましたが、サーバーが対応していない`Content-Type`レスポンスヘッダーを返しました。

### よくあるエラーの理由 {#common-error-reasons}

| | |
| --- | --- |
| `Invalid data URI.` | 指定されたデータURIの形式が正しくなく、解析できませんでした。URIのエンコードには必ずライブラリを使ってください。 |
| `Unsupported asset type. Data URIs must include the content type of the value they encode.` | データURIに、対応していないメディアタイプが指定されています。[対応しているメディアタイプ](/assets/inputs#type-specific-requirements)の一覧をご覧ください。 |
| `Invalid URL` | 標準的ではなく、解析できないURLが指定されました。 |
| `Only HTTPS URLs are allowed.` | すべてのURLは`https://`で始まる必要があります。`http://`や、`ftp://`などのほかのスキームは使えません。 |
| `URLs must be hosted on a domain.` | IPアドレスを指すURLは指定できません。たとえば、`https://11.22.33.44/foo/bar`は拒否されます。代わりに、ホストのIPアドレスを指すAレコードまたはAAAAレコードをドメインに作成できます（この例では、`11.22.33.44`を指すAレコード）。そのレコードのホストには、必ずHTTPSを設定してください。 |
| `Failed to fetch asset. The URL may be incorrect or the server hosting the asset may be down.` | アセットを取得しようとしたときに、HTTP以外の接続の問題が発生しました。DNSの問題、TCP接続の問題、TLSの問題、プロトコルエラー、予期しない接続の切断などが考えられます。URLが機能していて、接続が拒否されていないことを確認してください。 |
| `Failed to fetch asset. Received HTTP response code "..."` | アセットを取得しようとしたときに、200のステータスコードが返されませんでした。受け取ったレスポンスコードは理由に記載されます。リダイレクト（`Location` HTTPレスポンスヘッダーによるもの）には従いませんのでご注意ください。 |
| `Timeout while fetching asset.` | 指定されたアセットのダウンロードに10秒を超える時間がかかりました。 |
| `Assets must use an approved Content-Type response header. We received application/octet-stream, which is not allowed.` | サーバーが`Content-Type` HTTPレスポンスヘッダーに`application/octet-stream`を返しました。これは許可されていません。[対応しているメディアタイプ](/assets/inputs#type-specific-requirements)の一覧をご覧ください。 |
| `Unsupported Content-Type response header: "...".` | サーバーが`Content-Type` HTTPレスポンスヘッダーに、対応していない値を返しました。その値はレスポンスに記載されます。[対応しているメディアタイプ](/assets/inputs#type-specific-requirements)の一覧をご覧ください。 |
| `Content-Length not provided` | サーバーが`Content-Length` HTTPレスポンスヘッダーを指定していませんでした。長さの指定は必須です。長さが不明なストリーミングレスポンスには対応していません。 |
| `Asset size exceeds XX.XMB.` | サーバーが指定した`Content-Length` HTTPレスポンスヘッダーが、アセットの種類の最大サイズを超えています。サーバーが返したバイト数が`Content-Length`レスポンスヘッダーの値と一致しない場合にも、このエラーが返されることがあります。最大サイズは、理由と[入力](/assets/inputs)のドキュメントに記載されています。 |
| `Asset size exceeds XX.XMB.` | サーバーが指定した`Content-Length` HTTPレスポンスヘッダーが、アセットの種類の最大サイズを超えています。最大サイズは理由に記載されています。 |
| `Invalid asset dimensions. Height and width must not exceed 8000px. Got XXxYY.` | 指定されたアセットの一辺が8000pxを超えています。アセットは、どちらの辺も8000px未満である必要があります。 |
| `Invalid asset aspect ratio. width / height ratio must be between XX and YY. Got ZZ.` | 縦横比（アセットの幅を高さで割った値）は、XXとYYの間である必要があります。計算された縦横比は、理由の中にZZとして示されます。 |

### 失敗をデバッグする {#debugging-failures}

アセットに対するRunwayのリクエストを再現すると、よくある失敗の多くは原因を調べられます。それには、アセットに指定するURLに対してcURLコマンドを実行します。この例では、アセットのURLとして`https://example.com/assets/image.jpg`を使います。

::sample check-an-input-file-s-headers--curl

次のような出力が表示されます。

```text レスポンス
% curl "https://example.com/assets/image.jpg" \
   -I \
   -H "User-Agent: RunwayML API/1.0"
HTTP/2 200
content-type: image/jpg
content-length: 123456
vary: Accept-Encoding
cache-control: max-age=14400
accept-ranges: bytes
alt-svc: h3=":443"; ma=86400
```

1. サーバーは`200`のステータスコードを返す必要があります。
2. 受け入れ可能な`Content-Type`を返していることを確認してください。
3. 正確なファイルサイズを示す`Content-Length`を指定する必要があります。
