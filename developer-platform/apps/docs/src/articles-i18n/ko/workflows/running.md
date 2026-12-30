---
outdated: true
title: 워크플로 실행하기
summary: 버전 ID와 입력을 보내고, 실행이 끝나기를 기다린 다음, 모든 출력을 확인하세요.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: ID 가져오기
  - /errors/task-failures: 노드의 실패 코드 찾아보기
  - /assets/outputs: 파일 저장하기
---

## 입력 ID 찾기 {#find-your-input-ids}

요청에서는 각 입력을 노드의 ID로 지정합니다. 개발자 포털의 버전 페이지에서 복사하거나 `GET /v1/workflows/{id}`로 읽으세요. 입력은 다음과 같습니다.

::sample workflow-input-node

여기서 노드의 ID는 `id`이고 보낼 키는 `prompt`입니다. 다른 노드는 `image`, `video`, `audio`를 씁니다.

## 실행 시작하기 {#start-a-run}

::sample run-workflow-guide

| 종류 | 보낼 것 |
| --- | --- |
| 글 | `type`은 `primitive`이고 글은 `value`에 넣습니다 |
| 이미지, 동영상, 오디오 | `type`은 `image`, `video`, `audio` 중 하나이고 링크는 `uri`에 넣습니다 |

빠뜨린 입력에는 워크플로에 저장된 값이 쓰입니다.

> [!WARNING] ID가 틀려도 오류가 나지 않습니다
> ID나 키가 입력과 맞지 않으면 저장된 값을 써서 계속 실행됩니다. 보낸 내용이 결과에 반영되지 않으면 ID를 확인하세요.

## 기다리기 {#wait-for-it}

받은 ID로 5초마다 `/v1/workflow_invocations/{id}`를 요청하세요. `/v1/tasks/{id}`로는 실행을 찾을 수 없습니다.

| 상태 | 의미 |
| --- | --- |
| `PENDING` | 시작을 기다리는 중 |
| `THROTTLED` | 빈 자리를 기다리는 중입니다. 할 일은 없습니다. |
| `RUNNING` | 처리 중입니다. `progress`가 0에서 1까지 올라갑니다. |
| `SUCCEEDED` | 실행할 수 있는 노드가 모두 끝났습니다. 일부는 실패했을 수 있습니다. |
| `FAILED` | 실행 전체가 멈췄습니다. `failure`와 `failureCode`를 읽으세요. |

SDK는 10분 뒤에 기다리기를 멈추지만 실행은 계속됩니다. 동영상 단계가 여러 개면 더 오래 걸릴 수 있으므로 샘플은 더 오래 기다립니다.

## 모든 출력 확인하기 {#check-every-output}

노드 하나가 실패해도 실행은 성공할 수 있습니다. 이때 그 노드에 의존하는 노드는 건너뜁니다.

::sample workflow-partial-run

- `nodeErrors`에는 실패한 노드가 나오지만 건너뛴 노드는 나오지 않습니다.
- `output`에는 노드별로 파일이 있습니다. 있어야 할 노드가 모두 있는지 확인하세요.

링크는 24~48시간 동안 작동하므로 [파일을 저장하세요](/assets/outputs). 실행을 다시 요청하면 새 링크를 받습니다.

## 실행 비용 {#what-a-run-costs}

실행된 노드마다 정상 가격을 개발자 크레딧으로 냅니다. 워크플로 자체는 무료입니다. 모든 노드가 끝나면 `cost.credits`에 합계가 나옵니다. [요청 태그](/usage/request-tags)를 추가하면 고객이나 팀별로 비용을 볼 수 있습니다.

## 실행 멈추기 {#stop-a-run}

실행의 ID로 `DELETE /v1/tasks/{id}`를 보내세요. 새 노드는 시작되지 않지만 이미 시작된 노드의 요금은 내야 합니다. 그 뒤에 실행을 요청하면 `404`가 반환됩니다.

## 요청이 실패하면 {#if-a-request-fails}

| 받는 응답 | 이유 |
| --- | --- |
| 실행을 시작할 때 `404` | 버전이 삭제되었거나 다른 프로젝트에 속함 |
| 실행을 시작할 때 `400` | 파일을 읽을 수 없거나 [너무 크거나](/assets/inputs), 노드가 사라진 모델을 씁니다. 앱에서 노드를 바꾸고 다시 게시하세요. |
| 실행을 요청할 때 `404` | 멈췄거나 삭제되었거나, 처음부터 없었음 |
