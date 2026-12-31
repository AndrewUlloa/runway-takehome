---
title: ソフトウェア開発キット（SDK）
summary: Node.jsとPython向けのRunway Dev SDKをダウンロードできます。公式ライブラリで、AI動画生成を開発ワークフローに組み込みましょう。
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: すべてのリクエストに共通する手順
  - /errors/errors: SDKが再試行するエラー
  - /guides/task-lifecycle: タスクの各状態の意味
---

## 利用できるSDK {#available-sdks}

APIを簡単に操作するためのヘルパーとしてSDKを提供しています。SDKはベストプラクティスに沿っており、型安全性を備えているため、エラーを防ぎ、コードを書きやすくします。

### Node.js {#node-js}

https://www.npmjs.com/package/@runwayml/sdk

Node.js SDKにはTypeScriptのバインディングが含まれています。Node 18以降に対応し、`npm`、`yarn`、`pnpm`のいずれかでインストールできます。

### Python {#python}

https://pypi.org/project/runwayml/

Python SDKには、MyPyと互換性のある型アノテーションが含まれています。Python 3.9以降に対応しています。

## コンテンツの生成 {#generating-content}

[APIリファレンス](/api)に記載されているメソッドを使い、APIでコンテンツを作成できます。たとえば、`POST /v1/text_to_image`は入力を受け取り、画像を出力します。

生成を開始する各APIエンドポイントは、SDKのメンバーとして利用できます。次の表は、一部のAPIエンドポイントとSDKメソッドの対応を示しています。

**Node**

| 操作 | APIエンドポイント | Node.js SDKのメソッド |
| - | - | - |
| 画像を生成 | `POST /v1/text_to_image` | `client.textToImage.create` |
| 動画を生成 | `POST /v1/image_to_video` | `client.imageToVideo.create` |
| テキストから動画を生成 | `POST /v1/text_to_video` | `client.textToVideo.create` |
| キャラクターパフォーマンス | `POST /v1/character_performance` | `client.characterPerformance.create` |

**Python**

| 操作 | APIエンドポイント | Python SDKのメソッド |
| - | - | - |
| 画像を生成 | `POST /v1/text_to_image` | `client.text_to_image.create` |
| 動画を生成 | `POST /v1/image_to_video` | `client.image_to_video.create` |
| テキストから動画を生成 | `POST /v1/text_to_video` | `client.text_to_video.create` |
| キャラクターパフォーマンス | `POST /v1/character_performance` | `client.character_performance.create` |

これらのメソッドを呼び出すと、タスクが作成されます。タスクは生成処理の記録です。メソッドのレスポンスは次のようになります。

::sample created-task

`id`フィールドはタスクの一意の識別子です。このIDを使い、[`GET /v1/tasks/{id}`エンドポイント](/api/get-task)からタスクのステータスと出力を取得できます。SDKでは`tasks.retrieve`メソッドとして利用できます。

::sample read-task

メソッドのレスポンスは次のようになります。

::sample pending-task

タスクがとりうるステータスと、各ステータスで利用できるフィールドは、[APIリファレンス](/api/get-task)に記載されています。

タスクは非同期で処理されます。`tasks.retrieve`メソッドはタスクの現在のステータスを返すので、タスクが完了するまでポーリングできます。タスクは最終的に`SUCCEEDED`、`CANCELLED`、`FAILED`のいずれかのステータスになります。

ポーリングの間隔は5秒以上にすることをおすすめします。ジッターも加え、200以外のレスポンスは指数バックオフで処理してください。APIのレイテンシーによってポーリングが頻繁になりすぎることがあるため、JavaScriptの`setInterval`のような固定間隔のポーリングは避けてください。

### 組み込みのタスクポーリング {#built-in-task-polling}

タスクを返すSDKメソッドにはすべて、タスクの出力をポーリングする便利なヘルパーメソッドが用意されています。これにより、タスクの完了を待つためのコードを減らせます。

**Node**

`waitForTaskOutput`メソッドは、`textToImage`や`imageToVideo`など、生成を開始するエンドポイントの`create`メソッドが返す、await前のレスポンスで利用できます。

::sample wait-for-output

::sample store-the-id

```ts TypeScript
// ❌ If you await the response from `create`, the result not have access to
// `waitForTaskOutput`.
const awaitedImageTask = await client.textToImage.create({
  model: 'gen4_image',
  promptText: 'A beautiful sunset over a calm ocean',
  ratio: '1360:768',
});
const taskOutput = await awaitedImageTask.waitForTaskOutput();
```

タスクが失敗した（ステータスが`FAILED`になった）場合、`TaskFailedError`がスローされます。このエラーを適切に処理してください。

```ts エラーを処理する
import { TaskFailedError } from '@runwayml/sdk';
try {
  const imageTask = await client.textToImage
    .create({
      model: 'gen4_image',
      promptText: 'A beautiful sunset over a calm ocean',
      ratio: '1360:768',
    })
    .waitForTaskOutput();
} catch (error) {
  if (error instanceof TaskFailedError) {
    // `taskDetails` contains the output of the tasks.retrieve call.
    console.error('Task failed:', error.taskDetails);
  } else {
    throw error;
  }
}
```

`waitForTaskOutput`メソッドは、省略可能な`options`パラメータを受け取ります。このパラメータでタイムアウトと`AbortSignal`を指定できます。

::sample limit-the-wait

`waitForTaskOutput`は、既定で30分待つとタイムアウトします。タイムアウトすると`TaskTimedOutError`がスローされます。無期限に待つには、`timeout`に`null`を渡します。プロジェクトが同時実行数の上限に達した場合やRunway Devに障害が発生した場合にサーバーで問題が起きる可能性があるため、タイムアウトの無効化はおすすめしません。

Webサーバーなどで、受信したリクエストのハンドラー内で`waitForTaskOutput`を使う場合は、`AbortSignal`でポーリングをキャンセルすることをおすすめします。アプリケーションへの正しい組み込み方の例を次に示します。

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts

> [!CAUTION] 危険
> `waitForTaskOutput`に渡した`abortSignal`を発火させたり、渡した`timeout`に達したりしても、タスクはキャンセルされません。タスクをキャンセルするには、[キャンセル用エンドポイント](/api/delete-task)を呼び出す必要があります。

新しいタスクを作成するメソッドに加え、`tasks.retrieve`メソッドも、`waitForTaskOutput`メソッドを持つPromiseを返します。このメソッドは、`create`メソッドが返すawait前のレスポンスの`waitForTaskOutput`メソッドと同等です。

::sample wait-from-id

あるリクエストでタスクを作成し、別のリクエストで出力を待つ場合や、タスクの完了前にクライアントが切断された場合の処理に便利です。

このメソッドを使う場合も、`TaskFailedError`と`TaskTimedOutError`のエラー処理を追加する必要があります。

**Python**

`wait_for_task_output`メソッドは、`text_to_image`や`image_to_video`など、生成を開始するメソッドの`create`が返す、await前のレスポンスで利用できます。

```python Python
from runwayml import RunwayML
client = RunwayML()

image_task = client.text_to_image.create(
  model='gen4_image',
  prompt_text='A beautiful sunset over a calm ocean',
  ratio='1360:768',
)
task_output = image_task.wait_for_task_output()
print(task_output.output[0])
```

タスクが失敗した（ステータスが`FAILED`になった）場合、`TaskFailedError`が送出されます。このエラーを適切に処理してください。

```python エラーを処理する
from runwayml import RunwayML, TaskFailedError
client = RunwayML()

# 🚨 When performing a generation, be sure to add appropriate rate limiting
# and other safeguards to prevent abuse.
try:
  image_task = client.text_to_image.create(
    model='gen4_image',
    prompt_text='A beautiful sunset over a calm ocean',
    ratio='1360:768',
  )
  task_output = image_task.wait_for_task_output()
except TaskFailedError as e:
  print('Task failed:', e.task_details)
```

`wait_for_task_output`メソッドは、省略可能な`timeout`パラメータを受け取ります。このパラメータで、タスクの完了を待つ最大時間を秒単位で指定します。指定しない場合、既定のタイムアウトは30分です。無期限に待つには、`timeout`に`None`を渡します。プロジェクトが同時実行数の上限に達した場合やRunway Devに障害が発生した場合にサーバーで問題が起きる可能性があるため、タイムアウトの無効化はおすすめしません。

```python Python
from runwayml import RunwayML
client = RunwayML()

image_task = client.text_to_image.create(
  model='gen4_image',
  prompt_text='A beautiful sunset over a calm ocean',
  ratio='1360:768',
).wait_for_task_output(
  # Wait up to 5 minutes for the task to complete
  timeout=5 * 60,
)
```

タイムアウトに達すると、`TaskTimeoutError`が送出されます。

> [!WARNING] 注意
> タイムアウトに達しても、タスクはキャンセルされません。タスクをキャンセルするには、[キャンセル用エンドポイント](/api/delete-task)を呼び出す必要があります。

新しいタスクを作成するメソッドに加え、`tasks.retrieve`メソッドも、`wait_for_task_output`メソッドを持つPromiseを返します。このメソッドは、`create`メソッドが返すawait前のレスポンスの`wait_for_task_output`メソッドと同等です。

```python Python
task_output = await client.tasks.retrieve(image_task.id).wait_for_task_output()
print(task_output.output[0])
```

あるリクエストでタスクを作成し、別のリクエストで出力を待つ場合や、タスクの完了前にクライアントが切断された場合の処理に便利です。

このメソッドを使う場合も、`TaskFailedError`と`TaskTimeoutError`のエラー処理を追加する必要があります。

## コードスキルとエージェントツール {#code-skills-agent-tool}

[Runway Skillsリポジトリ](https://github.com/runwayml/skills)では、Runway Devを使うためのツール、サンプル、エージェントスキルを提供しています。内容は次のとおりです。

* **Claude Codeスキル** - AIエージェントがRunway Devを操作するための構築済みスキル
* **コードとプロンプトの例** - 実装サンプルと統合パターン
