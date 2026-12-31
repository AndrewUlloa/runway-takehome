---
title: 워크플로 실행하기
summary: 게시된 Runway 워크플로를 API 요청 한 번으로 실행하세요. 노드 ID로 입력을 설정하고, 실행이 끝나기를 기다린 다음, 출력, 노드별 오류, 비용을 읽으세요.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: ID 가져오기
  - /errors/task-failures: 노드의 실패 코드 찾아보기
  - /assets/outputs: 파일 저장하기
---

[워크플로를 게시했으면](/workflows/publishing) 버전 ID(개발자 포털의 **Endpoint ID**)로 `POST /v1/workflows/{id}`를 호출하여 실행합니다. 요청은 실행을 시작하고 그 ID를 반환합니다. 그런 다음 실행이 끝날 때까지 `GET /v1/workflow_invocations/{id}`를 폴링하거나 SDK의 대기 헬퍼를 사용하세요. `GET /v1/tasks/{id}`는 워크플로 실행을 반환하지 않습니다.

## 입력 노드 ID 찾기 {#find-the-input-node-ids}

요청에서는 노드 ID와 해당 노드의 출력 키로 입력을 설정합니다. 텍스트 입력은 `prompt`, 미디어 입력은 `image`, `video` 또는 `audio`입니다.

개발자 포털의 버전 페이지에 공개된 각 입력의 노드 ID가 나열됩니다. 게시된 그래프를 반환하는 `GET /v1/workflows/{id}`에서 읽을 수도 있습니다. `exposedToApp: false`로 표시되지 않은 입력은 공개된 것이며, 키는 노드의 `nodeOutputs` 아래에 있는 이름입니다.

::sample workflow-input-node

## 워크플로 실행하기 {#run-a-workflow}

`nodeOutputs`에 값을 전달하세요. 생략한 입력은 그래프에 저장된 값으로 실행됩니다.

| 값 | 비율 | 용도 |
| - | - | - |
| 기본값 유형 | `{ "type": "primitive", "value": … }` | 텍스트 입력 |
| 미디어 | `{ "type": "image" \| "video" \| "audio", "uri": … }` | 이미지, 동영상, 오디오. `uri`는 HTTPS URL, Runway 업로드 URI 또는 최대 5 MB의 base64 [데이터 URI](/assets/inputs)를 받습니다. |

API는 입력과 일치하지 않는 노드 ID나 키를 거부하지 않으며, 대신 저장된 값으로 실행합니다. ID는 버전 페이지에서 복사하세요.

::sample run-workflow-guide

대기 헬퍼는 기본적으로 10분 후에 대기를 중단합니다. 동영상 단계가 여러 개인 그래프는 더 오래 걸릴 수 있으므로 더 긴 `timeout`을 전달하세요. Node에서는 밀리초, Python에서는 초 단위입니다. 시간이 초과되면 Node에서는 `WorkflowInvocationTimedOutError`, Python에서는 `WorkflowInvocationTimeoutError`가 발생합니다. 실행은 계속되므로 계속 폴링할 수 있습니다.

## 실행 상태 {#invocation-status}

| 상태 | 의미 |
| - | - |
| `PENDING` | 실행이 대기열에 있습니다. |
| `THROTTLED` | 실행이 대기열에 있으며 아직 시작되지 않았습니다. `PENDING`과 동일하게 처리하세요. |
| `RUNNING` | 그래프가 실행 중입니다. `progress`가 0에서 1로 올라갑니다. |
| `SUCCEEDED` | 더 이상 실행할 수 있는 노드가 없습니다. 개별 노드는 실패했거나 건너뛰었을 수 있습니다. [부분 실행](#partial-runs)을 참고하세요. |
| `FAILED` | 실행 전체가 중단되었습니다. 보통 그래프를 시작할 수 없었기 때문입니다. `failure`와, 있는 경우 `failureCode`를 확인하세요. |

5초에 한 번보다 자주 폴링하지 마세요. SDK 대기 헬퍼는 실행이 성공하면 결과를 반환하고, 실패하면 `WorkflowInvocationFailedError`를 발생시킵니다.

## 부분 실행 {#partial-runs}

더 이상 실행할 수 있는 노드가 없으면 실행은 성공으로 처리됩니다. 따라서 프롬프트가 검수에 걸리거나 제공업체에 장애가 발생하여 노드가 실패해도 실행 전체는 성공할 수 있습니다. 실패한 노드 이후의 노드와 필수 입력이 없는 노드는 실행되지 않습니다. `status`에만 의존하지 말고 `nodeErrors`를 확인하고, `output`에 예상하는 모든 노드가 있는지도 확인하세요.

::sample workflow-partial-run

`nodeErrors`에는 실패한 노드만 나열되며 그 뒤에 건너뛴 노드는 포함되지 않습니다. `failureCode`는 [작업 실패](/errors/task-failures)와 같은 코드를 사용하며 없을 수도 있습니다.

## 출력 읽기 {#read-the-outputs}

`output`은 게시할 때 공개한 출력에 대해 노드 ID를 URL 배열에 매핑합니다. 실행 중에는 이미 완료된 공개 노드가 포함됩니다.

이 URL은 24~48시간 이내에 만료됩니다. 새 URL이 필요하면 실행을 다시 가져오고, 제품에 URL을 노출하지 말고 파일을 자체 스토리지로 다운로드하세요. [출력](/assets/outputs)을 참고하세요.

## Cost {#cost}

실행에는 Runway 앱 워크스페이스의 크레딧이 아니라 Runway Dev 크레딧이 사용됩니다. 실행된 노드마다 해당 노드의 가격으로 청구되며, 워크플로에 대한 별도 요금은 없습니다. 모든 노드가 끝나면 `SUCCEEDED` 또는 `FAILED` 실행의 `cost.credits`에 합계가 표시됩니다. 그전까지는 생략되므로 값이 없으면 실행을 다시 가져오세요. 모델 요율은 [요금](/guides/pricing)을 참고하세요.

## 요청 태그 {#request-tags}

실행할 때 `X-Runway-Tags` 헤더로 맞춤 태그를 설정하여 크레딧을 팀, 환경, 프로젝트 등에 할당할 수 있습니다. 워크플로가 시작하는 모든 생성은 그 태그를 이어받습니다. [요청 태그](/usage/request-tags)를 참고하세요.

## 실행 취소하기 {#cancel-an-invocation}

`RUNNING` 상태의 실행을 중지하려면 실행 ID로 `DELETE /v1/tasks/{id}`를 호출하거나 SDK에서 `client.tasks.delete()`를 사용하세요. 새 노드는 시작되지 않지만 이미 시작되었거나 대기열에 있는 노드는 계속 실행되고 청구됩니다.

## 오류 {#errors}

* `POST /v1/workflows/{id}`는 버전이 없거나, 삭제되었거나, API 키의 프로젝트가 아닌 다른 프로젝트에 게시된 경우 `404`를 반환합니다.
* `POST /v1/workflows/{id}`는 게시된 그래프의 노드가 더 이상 사용할 수 없는 모델을 사용하면 `400`을 반환합니다. Runway 앱에서 노드를 교체하고 새 버전을 게시하세요.
* `POST /v1/workflows/{id}`는 미디어 입력을 가져올 수 없거나 [입력 제한](/assets/inputs)을 초과하면 `400`을 반환합니다.
* `GET /v1/workflow_invocations/{id}`는 실행이 없거나 취소 또는 삭제된 경우 `404`를 반환합니다. 폴링으로 확인할 수 있는 `CANCELLED` 상태는 없습니다.

모든 엔드포인트가 반환할 수 있는 코드는 [HTTP 오류](/errors/errors)를 참고하세요.

## 레퍼런스 {#reference}

- [워크플로 API 레퍼런스](/api/run-workflow): 대화형 탐색기에서 전체 요청 및 응답 스키마를 확인하세요.
