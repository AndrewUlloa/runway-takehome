---
title: 작업의 진행 과정
summary: 작업은 한 번의 생성입니다. 시작하고, 실행되는 동안 기다린 다음, 끝나면 결과를 받습니다.
type: concept
updated: 2026-12-30
related:
  - /assets/outputs: 링크가 만료되기 전에 파일 저장하기
  - /errors/task-failures: 실패 코드와 해결 방법 찾아보기
  - /usage/tiers: 동시에 실행할 수 있는 작업 수
---

## 작업 상태 {#task-states}

API는 바로 작업 ID를 반환합니다.

::sample created-task

이후 `status` 필드는 다음 상태를 거쳐 세 가지 결과 중 하나로 끝납니다.

```states
# 대기 중
PENDING: 시작 대기 중
THROTTLED: 한도 초과
# 처리 중
RUNNING: 출력 생성 중
# 종료
SUCCEEDED: 다운로드 가능
FAILED: 실패 코드 확인
CANCELLED: 직접 중단함
```

::sample pending-task

## 작업 상태 확인하기 {#check-on-a-task}

SDK는 자동으로 확인합니다. API를 직접 호출한다면 5초 이상 간격으로 작업을 조회하고 짧은 무작위 지연을 더하세요.

::sample get-task

## 작업 중단하기 {#stop-a-task}

대기 중이거나 실행 중인 작업을 삭제하면 취소됩니다. 끝난 작업을 삭제하면 출력이 제거됩니다.

::sample delete-task

코드가 기다리기를 멈춰도 작업은 멈추지 않습니다. 결과가 더 필요 없다면 작업을 취소하세요.

## 다음에 할 일 {#what-to-do-next}

| | |
| --- | --- |
| `THROTTLED` | 현재 티어에서 동시에 실행할 수 있는 작업 수에 도달했습니다. 작업은 자동으로 시작되므로 다시 보내지 마세요. |
| `FAILED` | `failureCode`를 확인하세요. 다시 시도해야 하는지 알 수 있습니다. |
| `CANCELLED` | 작업을 중단했습니다. 다운로드할 항목이 없습니다. |

## 가이드에서 활용하기 {#use-it-in-a-guide}

```cards
[이미지로 시작하기](/guides/video): 정지 이미지를 보내고 클립을 기다리세요. {start-from-an-image}
[모델 선택하기](/guides/choose-a-model): 가격, 길이, 입력을 비교하세요. {choose-a-model}
[출시하기](/guides/go-live): 실제 사용자가 쓰기 시작하면 작업을 지켜보세요. {go-live}
```
