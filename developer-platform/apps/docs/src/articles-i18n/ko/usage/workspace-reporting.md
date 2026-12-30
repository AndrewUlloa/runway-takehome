---
outdated: true
title: 워크스페이스 보고서
summary: 관리하는 모든 워크스페이스의 사용량, 멤버, 감사 로그를 Runway 앱에서 내보내세요.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: 대신 API 사용량 보고서 만들기
  - /guides/enterprise: 이용 권한 받기
  - /errors/errors: 429 처리하기
---

> [!INFO] Enterprise 요금제용
> 다른 프로젝트는 `401`을 받습니다.

## 내보낼 수 있는 것 {#what-you-can-export}

| | |
| --- | --- |
| 사용량 | 생성마다 한 줄. 만든 사람과 비용이 포함됩니다 |
| 멤버 | 워크스페이스마다 사람별로 한 줄 |
| 감사 로그 | 로그인, 멤버 변경, 다운로드, 공유, 결제 |

Runway 앱에 해당하는 내용입니다. 자신의 API 프로젝트에서 쓴 내역은 [요청 태그](/usage/request-tags)를 사용하세요. 두 곳의 크레딧은 서로 별개입니다.

## 워크스페이스 연결하기 {#connect-your-workspace}

1. 개발자 포털에서 **관리**, **연결**을 차례로 열고 코드를 만드세요.
2. Runway 앱에 코드를 붙여 넣으세요.

본인으로 연결하면 관리자로 있는 모든 워크스페이스가 보입니다. 워크스페이스로 연결하면 그 워크스페이스만 보입니다. 연결하지 않으면 요청이 `400`을 반환합니다.

## 한 달 사용량 내보내기 {#export-a-month-of-usage}

`from`은 포함되고 `to`는 포함되지 않습니다.

::sample month-of-usage

::sample workspace-usage-response

- **`transactionId`를 저장**하고, 다시 나오면 그 행을 업데이트하세요. 이 값은 바뀌지 않지만 `status`는 바뀔 수 있습니다.
- **`credits`를 합산**하면 실제 비용이 나옵니다. 환불은 음수로 된 별도의 행입니다.
- **`userId`로 묶으세요**. 계정이 삭제되면 `email`이 비기 때문입니다.
- **`null`이 나올 수 있습니다**. App Studio의 `taskId`와 오래된 작업의 `projectId`가 그렇습니다.

`projectId`는 API 프로젝트가 아니라 Runway 앱의 프로젝트입니다.

## 모든 페이지 읽기 {#read-every-page}

응답마다 최대 100행이 들어 있습니다. `hasMore`가 `true`인 동안 같은 필터로 `nextCursor`를 `cursor`로 보내세요. 샘플이 이 과정을 대신 처리합니다.

## 워크스페이스 고르기 {#choose-workspaces}

`workspaceIds`에 ID를 최대 50개까지 보내세요. 하나라도 틀리면 `400`이 반환되므로, 입력 실수로 보고서에서 행이 빠지는 일은 없습니다. 조직을 두 개 이상 연결했다면 `organizationId`도 추가하세요.

::sample usage-for-workspaces

## 워크스페이스별 크레딧 합산하기 {#total-the-credits-for-each-workspace}

::sample roll-up-usage

::sample usage-totals-response

`projectId`, `userId`, `tool`로도 같은 방식으로 묶을 수 있습니다.

## 멤버 나열하기 {#list-members}

수락하지 않은 초대와 제거된 사람을 포함해 현재 상태의 모든 사람을 받습니다.

::sample member-snapshot

::sample workspace-members-response

| status | deactivationReason | 의미 |
| --- | --- | --- |
| `active` | `null` | 멤버 |
| `invited` | `null` | 아직 수락하지 않음 |
| `deactivated` | `removed` | 제거됨 |
| `deactivated` | `invite_ended` | 초대가 거절되었거나 취소됨 |
| `deactivated` | `suspended` | Runway 계정이 정지됨 |

워크스페이스 세 곳에 있는 사람은 행이 세 개입니다. `lastActiveDate`는 마지막으로 로그인한 날이 아니라 어디에서든 Runway를 마지막으로 사용한 날입니다.

## 감사 로그 읽기 {#read-the-audit-log}

최신 이벤트가 먼저 나옵니다. `actions` 최대 50개 또는 `actorEmails` 최대 50개로 필터링하세요.

::sample audit-log-filter

::sample audit-log-response

## 이벤트 하나 읽기 {#read-one-event}

::sample audit-log-event

::sample audit-event-response

`metadata`는 작업에 따라 달라지므로 필드가 있는지 확인한 뒤 사용하세요. `404`는 이벤트가 내 워크스페이스 밖에 있다는 뜻일 수 있습니다.

## 매일 밤 실행하기 {#run-it-every-night}

한 번에 하루 전체를 요청하세요. 하루의 끝이 다음 날의 시작이므로 행이 두 번 계산되지 않습니다.

::sample usage-for-one-day

멤버에는 날짜가 없습니다. 매번 사본을 교체하고, 변화를 보고 싶다면 이전 사본을 보관하세요.

## 한도와 오류 {#limits-and-errors}

엔드포인트마다 10초에 요청 10개를 허용합니다.

| 상태 | 원인 |
| --- | --- |
| `400` | 잘못된 필터, 연결 없음, 또는 관리하지 않는 워크스페이스 |
| `401` | 잘못된 키 또는 Enterprise가 아닌 요금제 |
| `404` | 감사 이벤트가 없거나 볼 수 없습니다 |
| `429` | 요청이 너무 많습니다. 기다린 뒤 다시 시도하세요. |
