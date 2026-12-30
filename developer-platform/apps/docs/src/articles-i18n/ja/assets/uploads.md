---
outdated: true
title: ファイルをアップロード
summary: 最大200 MBのファイルを送れます。24時間、どのリクエストでも使える一時的なアドレスが返ります。
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: ファイルの種類ごとの形式と上限
  - /errors/troubleshooting: 拒否されたファイルを直す
---

## アップロードが必要な場合 {#when-to-upload}

リンクやデータURIの上限を超えるファイルや、何度も使いたいファイルはアップロードします。

| | |
| --- | --- |
| HTTPSリンク | 画像は最大16 MB、動画と音声は最大32 MB |
| データURI | エンコード後で最大5 MB。ディスク上では約3.3 MBです。 |
| アップロード | 512バイト～200 MB |

## SDKでアップロードする {#upload-with-an-sdk}

::sample upload

レスポンスに`runway://`のアドレスが入っています。`promptImage`など、リクエストでリンクを使えるところならどこでも使えます。

ファイルがメモリにある場合は、正しい拡張子の付いた名前を指定します。APIは拡張子から種類を判断するためです。

::sample upload-from-memory

Pythonでは、パス、または名前と内容の組を渡せます。Nodeでは、ファイルストリームまたは`File`を渡せます。`Buffer`、`Blob`、`Response`は`toFile`で包んでください。

## HTTPでアップロードする {#upload-over-http}

まず、`POST /v1/uploads`でアップロード枠を取得します。

::sample upload-request

レスポンスに、ファイルの送り先が書かれています。

::sample upload-slot

次に、`fields`のすべての項目を入れたフォームを`uploadUrl`に送ります。ファイルは最後に、`file`という名前のフィールドで入れます。成功したら、リクエストで`runwayUri`を使います。

アップロードに失敗したら、前の枠に送り直さず、新しい枠を取得してください。

## 知っておきたい上限 {#limits-to-know}

- アドレスは24時間使えます。その後は、もう一度アップロードしてください。
- アップロードするには、購入済みのクレジットが必要です。
- アップロードの頻度には上限があるため、使えるうちは同じアドレスを再利用してください。
