---
title: ワークフローを実行する
summary: 公開済みのRunwayワークフローを、1回のAPIリクエストで実行します。ノードIDで入力を設定し、実行の完了を待って、出力、ノードごとのエラー、費用を読み取ります。
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: IDを取得する
  - /errors/task-failures: ノードの失敗コードを調べる
  - /assets/outputs: ファイルを保存する
---

[ワークフローを公開](/workflows/publishing)したら、バージョンID（開発者ポータルの**Endpoint ID**）を使って`POST /v1/workflows/{id}`を呼び出して実行します。リクエストは実行を開始し、そのIDを返します。その後、完了するまで`GET /v1/workflow_invocations/{id}`をポーリングするか、SDKの待機ヘルパーを使います。`GET /v1/tasks/{id}`は、ワークフローの実行を返しません。

## 入力ノードのIDを確認する {#find-the-input-node-ids}

リクエストでは、ノードIDとそのノードの出力キーで入力を設定します。テキスト入力のキーは`prompt`、メディア入力のキーは`image`、`video`、`audio`です。

開発者ポータルのバージョンのページに、公開された各入力のノードIDが表示されます。公開済みのグラフを返す`GET /v1/workflows/{id}`から読み取ることもできます。`exposedToApp: false`が付いていない入力は公開されており、キーはノードの`nodeOutputs`の下にある名前です。

::sample workflow-input-node

## ワークフローを実行する {#run-a-workflow}

値を`nodeOutputs`で渡します。省略した入力には、グラフに保存された値が使われます。

| 値 | 縦横比 | 用途 |
| - | - | - |
| プリミティブ | `{ "type": "primitive", "value": … }` | テキスト入力 |
| メディア | `{ "type": "image" \| "video" \| "audio", "uri": … }` | 画像、動画、音声。`uri`には、HTTPSのURL、RunwayのアップロードURI、最大5 MBのbase64の[データURI](/assets/inputs)を指定できます。 |

入力と一致しないノードIDやキーがあっても、APIは拒否せず、代わりに保存された値で実行します。IDはバージョンのページからコピーしてください。

::sample run-workflow-guide

待機ヘルパーは、既定では10分で待機を打ち切ります。動画のステップが複数あるグラフではそれ以上かかることがあるため、長めの`timeout`を指定してください（Nodeではミリ秒、Pythonでは秒）。タイムアウトすると、Nodeでは`WorkflowInvocationTimedOutError`、Pythonでは`WorkflowInvocationTimeoutError`が発生します。実行は続いているため、ポーリングを継続できます。

## 実行のステータス {#invocation-status}

| ステータス | 意味 |
| - | - |
| `PENDING` | 実行はキューに入っています。 |
| `THROTTLED` | 実行はキューに入っており、まだ始まっていません。`PENDING`と同じように扱ってください。 |
| `RUNNING` | グラフを実行中です。`progress`は0から1へ増えます。 |
| `SUCCEEDED` | これ以上実行できるノードはありません。個々のノードが失敗またはスキップされている場合があります。[部分的な実行](#partial-runs)をご覧ください。 |
| `FAILED` | 実行全体が停止しました。多くの場合、グラフを開始できなかったことが原因です。`failure`と、ある場合は`failureCode`を確認してください。 |

ポーリングの間隔は5秒以上空けてください。SDKの待機ヘルパーは、実行が成功すると結果を返し、失敗すると`WorkflowInvocationFailedError`を発生させます。

## 部分的な実行 {#partial-runs}

これ以上実行できるノードがなくなると、実行は成功とみなされます。そのため、プロンプトのモデレーションやプロバイダーの障害などでノードが失敗しても、実行全体は成功することがあります。失敗したノードより後のノードや、必須の入力がないノードは実行されません。`status`だけに頼らず、`nodeErrors`を確認し、`output`に必要なノードがすべて含まれていることも確認してください。

::sample workflow-partial-run

`nodeErrors`には失敗したノードだけが含まれ、その後にスキップされたノードは含まれません。`failureCode`は[タスクの失敗](/errors/task-failures)と同じコードを使い、含まれない場合もあります。

## 出力を読み取る {#read-the-outputs}

`output`は、公開時に選んだ出力について、ノードIDとURLの配列を対応させたものです。実行中は、すでに完了した公開ノードが含まれます。

これらのURLは24～48時間以内に期限が切れます。新しいURLが必要な場合は、実行をもう一度取得してください。製品内でURLを直接公開せず、ファイルを自分のストレージにダウンロードしてください。[出力](/assets/outputs)をご覧ください。

## Cost {#cost}

実行には、RunwayアプリのワークスペースのクレジットではなくRunway Devのクレジットが使われます。実行されたノードごとに、そのノードの料金で請求され、ワークフロー自体に別途の料金はかかりません。すべてのノードが完了すると、`SUCCEEDED`または`FAILED`の実行の`cost.credits`に合計が示されます。それまでは含まれないため、ない場合は実行をもう一度取得してください。モデルの料金は[料金](/guides/pricing)をご覧ください。

## リクエストのタグ {#request-tags}

実行時に`X-Runway-Tags`ヘッダーでカスタムタグを設定すると、クレジットをチーム、環境、プロジェクトなどに割り当てられます。ワークフローが開始するすべての生成に、そのタグが引き継がれます。[リクエストのタグ](/usage/request-tags)をご覧ください。

## 実行をキャンセルする {#cancel-an-invocation}

`RUNNING`の実行を止めるには、実行IDを指定して`DELETE /v1/tasks/{id}`を呼び出すか、SDKの`client.tasks.delete()`を使います。新しいノードは始まりませんが、すでに開始したノードやキューに入ったノードは実行され、請求されます。

## エラー {#errors}

* `POST /v1/workflows/{id}`は、バージョンが存在しない、削除された、またはAPIキーとは別のプロジェクトに公開された場合に`404`を返します。
* `POST /v1/workflows/{id}`は、公開済みのグラフのノードが、すでに利用できないモデルを使っている場合に`400`を返します。Runwayアプリでノードを置き換え、新しいバージョンを公開してください。
* `POST /v1/workflows/{id}`は、メディア入力を取得できない場合や、[入力の上限](/assets/inputs)を超えている場合に`400`を返します。
* `GET /v1/workflow_invocations/{id}`は、実行が存在しない、キャンセルされた、または削除された場合に`404`を返します。ポーリングで確認できる`CANCELLED`というステータスはありません。

すべてのエンドポイントが返す可能性のあるコードは、[HTTPエラー](/errors/errors)をご覧ください。

## リファレンス {#reference}

- [ワークフローのAPIリファレンス](/api/run-workflow)：インタラクティブなエクスプローラーで、リクエストとレスポンスの完全なスキーマをご覧ください。
