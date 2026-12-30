---
title: Software Development Kits
summary: Download Runway Dev SDKs for Node.js and Python. Use official libraries to integrate AI video generation into your development workflow.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: The steps behind every request
  - /errors/errors: Which errors the SDKs retry
  - /guides/task-lifecycle: What each task status means
---

## Available SDKs

We provide SDKs as convenient helpers for interacting with our API. These SDKs use best practices and offer type safety, which helps to avoid errors and make it easier to write code.

### Node.js

https://www.npmjs.com/package/@runwayml/sdk

The Node.js SDK includes TypeScript bindings. It is compatible with Node 18 and up, and can be installed with `npm`, `yarn`, or `pnpm`.

### Python

https://pypi.org/project/runwayml/

The Python SDK includes type annotations compatible with MyPy. It is compatible with Python 3.9 and up.

## Generating content

You can create content using our API using the methods documented in the [API reference](/api). For instance, `POST /v1/text_to_image` accepts input and produces an image as output.

Each API endpoint for starting a generation is available as a member on the SDKs. Here is a subset of the API endpoints mapped to the SDK methods:

**Node**

| Operation | API endpoint | Node.js SDK method |
| - | - | - |
| Generate an image | `POST /v1/text_to_image` | `client.textToImage.create` |
| Generate a video | `POST /v1/image_to_video` | `client.imageToVideo.create` |
| Generate a video from text | `POST /v1/text_to_video` | `client.textToVideo.create` |
| Character performance | `POST /v1/character_performance` | `client.characterPerformance.create` |

**Python**

| Operation | API endpoint | Python SDK method |
| - | - | - |
| Generate an image | `POST /v1/text_to_image` | `client.text_to_image.create` |
| Generate a video | `POST /v1/image_to_video` | `client.image_to_video.create` |
| Generate a video from text | `POST /v1/text_to_video` | `client.text_to_video.create` |
| Character performance | `POST /v1/character_performance` | `client.character_performance.create` |

Calling these methods will create a task. A task is a record of the generation operation. The response from the method will look like this:

::sample created-task

The `id` field is the unique identifier for the task. You can use this ID to retrieve the task status and output from the [`GET /v1/tasks/{id}` endpoint](/api/get-task), which is available as the `tasks.retrieve` method on the SDKs.

::sample read-task

The response from the method will look like this:

::sample pending-task

The [API reference](/api/get-task) documents the statuses that a task can be in, along with the fields that are available for each status.

Tasks are processed asychronously. The `tasks.retrieve` method returns the current status of the task, which you can poll until the task has completed. The task will eventually transition to a `SUCCEEDED`, `CANCELLED`, or `FAILED` status.

When polling, we recommend using an interval of 5 seconds or more. You should also add jitter, and handle non-200 responses with exponential backoff. Avoid using fixed interval polling (such as with JavaScript's `setInterval`), since latency from the API can cause the polling to be too frequent.

### Built-in task polling

As a convenience, all SDK methods that return a task include a helper method that polls for the task output. This reduces the amount of code you need to write to wait for a task to complete.

**Node**

The `waitForTaskOutput` method is present on the unawaited response from the `create` methods on `textToImage`, `imageToVideo`, and other endpoints to start generations.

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

If the task fails (that is, its status becomes `FAILED`), a `TaskFailedError` will be thrown. You should handle this error appropriately.

```ts Handle errors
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

The `waitForTaskOutput` method accepts an optional `options` parameter. This parameter can be used to specify a timeout and an `AbortSignal`.

::sample limit-the-wait

By default, `waitForTaskOutput` will wait for 30 minutes before timing out. Upon timeout, a `TaskTimedOutError` will be thrown. Pass `null` to `timeout` to wait indefinitely. Disabling the timeout is not recommended as it may cause your server to experience issues if your project reaches its concurrency limit or if Runway Dev experiences an outage.

It is recommended to use an `AbortSignal` to cancel polling if you are using `waitForTaskOutput` in the handler for an incoming request, such as on a web server. Here is an example of how to correctly integrate this into your application:

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts

> [!CAUTION] Danger
> Triggering the `abortSignal` passed to `waitForTaskOutput` or hitting the passed `timeout` will not cancel the task. Cancelling the task must be done by invoking the [cancellation endpoint](/api/delete-task).

In addition to the methods that create new tasks, the `tasks.retrieve` method also returns a promise with a `waitForTaskOutput` method. This method is equivalent to the `waitForTaskOutput` method on the unawaited response from the `create` methods.

::sample wait-from-id

This is useful if you'd like to create a task in one request and wait for its output in another request, or for handling the case where the client disconnected before the task completed.

Be aware that you must still add error handling for `TaskFailedError` and `TaskTimedOutError` when using this method.

**Python**

The `wait_for_task_output` method is present on the unawaited response from the `create` methods on `text_to_image`, `image_to_video`, and other methods to start generations.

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

If the task fails (that is, its status becomes `FAILED`), a `TaskFailedError` will be raised. You should handle this error appropriately.

```python Handle errors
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

The `wait_for_task_output` method accepts an optional `timeout` parameter. This parameter specifies the maximum amount of time to wait for the task to complete in seconds. If not specified, the default timeout is 30 minutes. Pass `None` to `timeout` to wait indefinitely. Disabling the timeout is not recommended as it may cause your server to experience issues if your project reaches its concurrency limit or if Runway Dev experiences an outage.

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

When the timeout is reached, a `TaskTimeoutError` will be raised.

> [!WARNING] Caution
> If the timeout is reached, the task will not be cancelled. Cancelling the task must be done by invoking the [cancellation endpoint](/api/delete-task).

In addition to the methods that create new tasks, the `tasks.retrieve` method also returns a promise with a `wait_for_task_output` method. This method is equivalent to the `wait_for_task_output` method on the unawaited response from the `create` methods.

```python Python
task_output = await client.tasks.retrieve(image_task.id).wait_for_task_output()
print(task_output.output[0])
```

This is useful if you'd like to create a task in one request and wait for its output in another request, or for handling the case where the client disconnected before the task completed.

Be aware that you must still add error handling for `TaskFailedError` and `TaskTimeoutError` when using this method.

## Code Skills & Agent Tool

The [Runway Skills repository](https://github.com/runwayml/skills) provides a collection of tools, examples, and agent skills for working with Runway Dev. This includes:

* **Claude Code Skills** - Pre-built skills for AI agents to interact with Runway Dev
* **Code and Prompt Examples** - Sample implementations and integration patterns
