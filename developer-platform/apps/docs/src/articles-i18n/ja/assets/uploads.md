---
title: 一時アップロード
summary: 大きなファイルをRunway Devにアップロードする
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: ファイルの種類ごとの形式と上限
  - /errors/troubleshooting: 拒否されたファイルを直す
---

[入力](/assets/inputs)としてファイルを提供する場合、URLまたはデータURIで提供するアセットにはサイズ上限があります。URLはダウンロードが必要で、データURIはリクエスト本文の一部として処理する必要があり、どちらも生成の開始時にリソースを消費するためです。これらの上限を避けるには、アップロードAPIを使って一時ファイルをRunway Devにアップロードします。

## ファイルのアップロード {#uploading-files}

[SDK](/api-details/sdks)を使って、Runwayにファイルをアップロードできます。

**Node**

`createEphemeral`には、Nodeの`fs`ストリーム、`File`、または[`File`に似たオブジェクト](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L37-L52)を渡せます。

::sample upload

その他のファイルは、`@runwayml/sdk`の`toFile`ヘルパーに渡してアップロードできます。対応する型は次のとおりです。

* `Blob`と[`Blob`に似たオブジェクト](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L11-L32)
* `Buffer`
* `ArrayBuffer`
* 型付き配列（`Uint8Array`など）
* `DataView`
* `Response`と[`Response`に似たオブジェクト](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L57-L66)
* `string`、`Buffer`、`ArrayBuffer`、`ArrayBufferView`、`Blob`に似たオブジェクト、`DataView`のいずれかを生成する[非同期イテレーター](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator)オブジェクト

::sample upload-from-memory

**Python**

`create_ephemeral`には、次の型を渡せます。

* `pathlib.Path`オブジェクト、または`os.PathLike`を実装したオブジェクト
* ファイル名を含む`name`プロパティを持つ`IOBase`オブジェクト（`BytesIO`など）

`Path`や名前付きの`IOBase`がない場合は、`(filename, content)`という形の2要素のタプルを渡せます。`filename`はファイル名、`content`は次のいずれかです。

* ファイルに似たオブジェクト（`open()`の出力など）
* `bytes`

得られた`runway://` URIは、APIでURLまたはデータURIを使えるすべての場所で使えます。

### 注意事項 {#considerations}

* `runway://` URIの有効期間は24時間です。
* アップロードできるファイルは最大200MB、最小512バイトです。
* この機能を使うには、クレジットを購入している必要があります。
* 一時ファイルのアップロードにはレート制限があります。

一時アップロードは複数回使えるため、帯域幅を節約できます。同じファイルを何度も使う予定がある場合は、一時アップロードの利用を検討してください。ただし、URIは作成から24時間後に失効し、ファイルを再度アップロードする必要があります。

## SDKなしで一時アップロードを使う {#using-ephemeral-uploads-without-an-sdk}

> [!NOTE] ヒント
> `/v1/uploads`エンドポイントの使い方の詳細は、[APIリファレンス](/api)をご覧ください。

REST APIを直接使う場合も、一時アップロードを利用できます。次のJSON本文で`POST /v1/uploads`を呼び出すと、アップロードを開始できます。

::sample upload-request

* `filename`：アップロードするファイルの名前を含む文字列。拡張子はファイルの内容を表している必要があります。
* `type`：`"ephemeral"`に設定する必要があります。

サーバーは次の情報を返します。

::sample upload-slot

`runwayUri`の値は、Runway Devで新しい生成を作成するときに使えます。

Runwayのサーバーにファイルをアップロードするには、`uploadUrl`のURLに`POST`リクエストを送ります。辞書`fields`のフィールドをmultipartフォーム形式のPOST本文として渡し、ファイルの内容を`file`フィールドとして渡します。

アップロードが正常に完了すると、`runway://` URIを使えるようになります。

アップロードに失敗した場合は、再試行しないでください。代わりに`/v1/uploads`に新しいリクエストを送り、最初からやり直します。統合がさまざまな種類の失敗に確実に対応できるよう、[エラー処理](/errors/errors)のガイドラインに従ってください。
