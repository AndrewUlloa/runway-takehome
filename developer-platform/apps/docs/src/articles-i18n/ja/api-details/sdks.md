---
outdated: true
title: SDKs
summary: PythonとNode.jsの公式SDKは、ヘッダーを送り、エラーを再試行し、結果を待ちます。
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: すべてのリクエストに共通する手順
  - /errors/errors: SDKが再試行するエラー
  - /guides/task-lifecycle: タスクの各状態の意味
---

## インストールする {#install}

| | |
| --- | --- |
| Python | 3.9以降。型ヒントを含みます。 |
| Node.js | TypeScriptの型を含みます。npm、yarn、pnpmで使えます。 |
| コマンドライン | テストとスクリプト用。macOS、Windows、Linuxで使えます。 |

::sample install--python

::sample install--typescript-and-javascript

::sample install--command-line-homebrew

::sample install--command-line-npm

Go、Java、PHP、Rubyなど、ほかの言語の公式SDKはありません。このドキュメントのサンプルでは、代わりに通常のHTTPリクエストを示しています。PythonでHTTPを直接使う場合は、`httpx`をインストールします。

::sample install--python-httpx

## キーを保存する {#save-your-key}

次のコマンドは、画面に表示せずにキーの入力を求め、Gitが無視する`.env`ファイルに保存します。

::sample save-your-api-key--macos-and-linux

::sample save-your-api-key--windows

コマンドラインツールではサインインもでき、続けてアカウントとクレジットを表示できます。

::sample save-your-api-key--command-line

::sample check-your-sign-in-and-credits--command-line

## サンプルを実行する {#run-a-sample}

各ページのサンプルを、`.env`と同じフォルダに`image`という名前で、言語に合った拡張子を付けて保存します。それから実行します。

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

## メソッドを探す {#find-a-method}

エンドポイントごとに、同じ名前のメソッドがあります。Pythonは`snake_case`、Nodeは`camelCase`を使います。

| エンドポイント | Python | Node.js |
| --- | --- | --- |
| `POST /v1/text_to_image` | `client.text_to_image.create` | `client.textToImage.create` |
| `POST /v1/image_to_video` | `client.image_to_video.create` | `client.imageToVideo.create` |
| `POST /v1/text_to_video` | `client.text_to_video.create` | `client.textToVideo.create` |
| `POST /v1/character_performance` | `client.character_performance.create` | `client.characterPerformance.create` |

新しいモデルは、SDKがその名前に対応する前にAPIで使えることがあります。Pythonでは、足りないフィールドを`extra_body`で送れます。

## 結果を待つ {#wait-for-a-result}

タスクを作成すると、すぐにIDが返ります。待機メソッドを加えると、代わりに完了したタスクが返ります。

::sample wait-for-output

タスクが失敗すると、メソッドは`TaskFailedError`を発生させます。タスクは`task_details`または`taskDetails`に入っています。

## 制限時間を設定する {#set-a-time-limit}

メソッドは最大30分待ちます。Webリクエストでは、もっと短い制限が適しています。

::sample limit-the-wait

時間切れになると、Pythonは`TaskTimeoutError`、Nodeは`TaskTimedOutError`を発生させます。制限を`None`または`null`にすると無期限に待つため、Runwayが混んでいるときにサーバーの処理が止まることがあります。

> [!WARNING] タスクは実行され続けます
> 制限時間や接続の切断で止まるのは待機だけで、タスクは止まりません。不要になったら[タスクをキャンセル](/guides/task-lifecycle#stop-a-task)してください。

## 別のリクエストで待つ {#wait-in-another-request}

タスクを作成するときにIDを保存します。後から、または別のサーバーから待つことができます。

::sample store-the-id

::sample wait-from-id

待たずに一度だけ確認するには、タスクを取得します。

::sample read-task

## Webサーバーの中で待つ {#wait-inside-a-web-server}

訪問者が離れたら、待つのをやめます。次の例では、待機メソッドに`AbortSignal`を渡します。

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts
