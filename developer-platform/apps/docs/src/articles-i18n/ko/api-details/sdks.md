---
title: 소프트웨어 개발 키트(SDK)
summary: Node.js 및 Python용 Runway Dev SDK를 다운로드하세요. 공식 라이브러리로 AI 동영상 생성을 개발 워크플로에 통합할 수 있습니다.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: 모든 요청의 단계
  - /errors/errors: SDK가 다시 시도하는 오류
  - /guides/task-lifecycle: 작업 상태별 의미
---

## 사용 가능한 SDK {#available-sdks}

API를 편리하게 사용할 수 있도록 SDK를 제공합니다. SDK는 모범 사례를 따르고 타입 안전성을 제공하므로 오류를 줄이고 코드를 더 쉽게 작성할 수 있습니다.

### Node.js {#node-js}

https://www.npmjs.com/package/@runwayml/sdk

Node.js SDK에는 TypeScript 바인딩이 포함되어 있습니다. Node 18 이상과 호환되며 `npm`, `yarn` 또는 `pnpm`으로 설치할 수 있습니다.

### Python {#python}

https://pypi.org/project/runwayml/

Python SDK에는 MyPy와 호환되는 타입 어노테이션이 포함되어 있습니다. Python 3.9 이상과 호환됩니다.

## 콘텐츠 생성 {#generating-content}

[API 레퍼런스](/api)에 설명된 메서드를 사용하여 API로 콘텐츠를 만들 수 있습니다. 예를 들어 `POST /v1/text_to_image`는 입력을 받아 이미지를 출력합니다.

생성을 시작하는 각 API 엔드포인트는 SDK의 멤버로 제공됩니다. 다음은 일부 API 엔드포인트와 SDK 메서드의 대응표입니다.

**Node**

| 작업 | API 엔드포인트 | Node.js SDK 메서드 |
| - | - | - |
| 이미지 생성 | `POST /v1/text_to_image` | `client.textToImage.create` |
| 동영상 생성 | `POST /v1/image_to_video` | `client.imageToVideo.create` |
| 텍스트로 동영상 생성 | `POST /v1/text_to_video` | `client.textToVideo.create` |
| 캐릭터 퍼포먼스 | `POST /v1/character_performance` | `client.characterPerformance.create` |

**Python**

| 작업 | API 엔드포인트 | Python SDK 메서드 |
| - | - | - |
| 이미지 생성 | `POST /v1/text_to_image` | `client.text_to_image.create` |
| 동영상 생성 | `POST /v1/image_to_video` | `client.image_to_video.create` |
| 텍스트로 동영상 생성 | `POST /v1/text_to_video` | `client.text_to_video.create` |
| 캐릭터 퍼포먼스 | `POST /v1/character_performance` | `client.character_performance.create` |

이 메서드를 호출하면 작업이 생성됩니다. 작업은 생성 과정의 기록입니다. 메서드의 응답은 다음과 같습니다.

::sample created-task

`id` 필드는 작업의 고유 식별자입니다. 이 ID로 [`GET /v1/tasks/{id}` 엔드포인트](/api/get-task)에서 작업 상태와 출력을 가져올 수 있으며, SDK에서는 `tasks.retrieve` 메서드로 제공됩니다.

::sample read-task

메서드의 응답은 다음과 같습니다.

::sample pending-task

작업이 가질 수 있는 상태와 각 상태에서 사용할 수 있는 필드는 [API 레퍼런스](/api/get-task)에 설명되어 있습니다.

작업은 비동기로 처리됩니다. `tasks.retrieve` 메서드는 작업의 현재 상태를 반환하므로 작업이 완료될 때까지 폴링할 수 있습니다. 작업은 최종적으로 `SUCCEEDED`, `CANCELLED` 또는 `FAILED` 상태로 전환됩니다.

폴링할 때는 5초 이상의 간격을 권장합니다. 지터를 추가하고 200이 아닌 응답은 지수 백오프로 처리해야 합니다. API 지연 시간 때문에 폴링이 너무 잦아질 수 있으므로 JavaScript의 `setInterval`과 같은 고정 간격 폴링은 피하세요.

### 내장 작업 폴링 {#built-in-task-polling}

편의를 위해 작업을 반환하는 모든 SDK 메서드에는 작업 출력을 폴링하는 헬퍼 메서드가 포함되어 있습니다. 덕분에 작업 완료를 기다리는 코드를 줄일 수 있습니다.

**Node**

`waitForTaskOutput` 메서드는 `textToImage`, `imageToVideo` 등 생성을 시작하는 엔드포인트의 `create` 메서드가 반환하는, await하지 않은 응답에서 사용할 수 있습니다.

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

작업이 실패하면(즉, 상태가 `FAILED`가 되면) `TaskFailedError`가 발생합니다. 이 오류를 적절히 처리해야 합니다.

```ts 오류 처리하기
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

`waitForTaskOutput` 메서드는 선택적 `options` 매개변수를 받습니다. 이 매개변수로 제한 시간과 `AbortSignal`을 지정할 수 있습니다.

::sample limit-the-wait

기본적으로 `waitForTaskOutput`은 30분 동안 기다린 후 시간 초과됩니다. 시간이 초과되면 `TaskTimedOutError`가 발생합니다. 무기한 기다리려면 `timeout`에 `null`을 전달하세요. 프로젝트가 동시 실행 한도에 도달하거나 Runway Dev에 장애가 발생하면 서버에 문제가 생길 수 있으므로 제한 시간을 해제하지 않는 것이 좋습니다.

웹 서버처럼 들어오는 요청의 핸들러에서 `waitForTaskOutput`을 사용한다면 `AbortSignal`로 폴링을 취소하는 것이 좋습니다. 다음은 애플리케이션에 올바르게 통합하는 예입니다.

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts

> [!CAUTION] 위험
> `waitForTaskOutput`에 전달한 `abortSignal`을 트리거하거나 전달한 `timeout`에 도달해도 작업은 취소되지 않습니다. 작업을 취소하려면 [취소 엔드포인트](/api/delete-task)를 호출해야 합니다.

새 작업을 만드는 메서드 외에 `tasks.retrieve` 메서드도 `waitForTaskOutput` 메서드가 있는 프로미스를 반환합니다. 이 메서드는 `create` 메서드의 await하지 않은 응답에 있는 `waitForTaskOutput` 메서드와 동일합니다.

::sample wait-from-id

한 요청에서 작업을 만들고 다른 요청에서 출력을 기다리거나, 작업이 완료되기 전에 클라이언트 연결이 끊긴 경우를 처리할 때 유용합니다.

이 메서드를 사용할 때도 `TaskFailedError`와 `TaskTimedOutError`에 대한 오류 처리를 추가해야 합니다.

**Python**

`wait_for_task_output` 메서드는 `text_to_image`, `image_to_video` 등 생성을 시작하는 메서드의 `create`가 반환하는, await하지 않은 응답에서 사용할 수 있습니다.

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

작업이 실패하면(즉, 상태가 `FAILED`가 되면) `TaskFailedError`가 발생합니다. 이 오류를 적절히 처리해야 합니다.

```python 오류 처리하기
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

`wait_for_task_output` 메서드는 선택적 `timeout` 매개변수를 받습니다. 이 매개변수는 작업이 완료될 때까지 기다리는 최대 시간을 초 단위로 지정합니다. 지정하지 않으면 기본 제한 시간은 30분입니다. 무기한 기다리려면 `timeout`에 `None`을 전달하세요. 프로젝트가 동시 실행 한도에 도달하거나 Runway Dev에 장애가 발생하면 서버에 문제가 생길 수 있으므로 제한 시간을 해제하지 않는 것이 좋습니다.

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

제한 시간에 도달하면 `TaskTimeoutError`가 발생합니다.

> [!WARNING] 주의
> 제한 시간에 도달해도 작업은 취소되지 않습니다. 작업을 취소하려면 [취소 엔드포인트](/api/delete-task)를 호출해야 합니다.

새 작업을 만드는 메서드 외에 `tasks.retrieve` 메서드도 `wait_for_task_output` 메서드가 있는 프로미스를 반환합니다. 이 메서드는 `create` 메서드의 await하지 않은 응답에 있는 `wait_for_task_output` 메서드와 동일합니다.

```python Python
task_output = await client.tasks.retrieve(image_task.id).wait_for_task_output()
print(task_output.output[0])
```

한 요청에서 작업을 만들고 다른 요청에서 출력을 기다리거나, 작업이 완료되기 전에 클라이언트 연결이 끊긴 경우를 처리할 때 유용합니다.

이 메서드를 사용할 때도 `TaskFailedError`와 `TaskTimeoutError`에 대한 오류 처리를 추가해야 합니다.

## 코드 스킬 및 에이전트 도구 {#code-skills-agent-tool}

[Runway Skills 저장소](https://github.com/runwayml/skills)는 Runway Dev를 사용하기 위한 도구, 예제, 에이전트 스킬 모음을 제공합니다. 포함된 내용은 다음과 같습니다.

* **Claude Code 스킬** - AI 에이전트가 Runway Dev와 상호작용할 수 있도록 미리 만들어진 스킬
* **코드 및 프롬프트 예제** - 샘플 구현과 통합 패턴
