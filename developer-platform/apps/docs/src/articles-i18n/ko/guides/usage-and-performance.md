---
title: 사용량 및 성능
summary: 지출 금액, 작업이 실패하는 빈도, 한도까지 남은 여유를 확인하세요.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: 팀이나 고객별로 사용량 나누기
  - /usage/tiers: 한도별 의미
  - /errors/task-failures: 실패 코드 찾아보기
---

## 잔액과 한도 확인하기 {#check-your-balance-and-limits}

크레딧, 모델별 한도, 오늘 사용한 양을 반환합니다.

::sample get-organization

## 지출 내역 보기 {#see-what-you-spent}

모델과 날짜별 크레딧을 한 번에 최대 90일까지 반환합니다. 한 시간마다 갱신되므로 최근 한 시간은 빠져 있을 수 있습니다.

::sample query-usage

`startDate`는 포함되고 `beforeDate`는 포함되지 않습니다. 둘 다 UTC 기준입니다.

## 네 가지 수치 지켜보기 {#watch-four-numbers}

| | |
| --- | --- |
| 실패한 작업 | `failureCode`별로 세세요. `SAFETY` 코드가 늘면 계정이 위험해집니다. |
| 대기 중인 작업 | 수가 꾸준히 있다면 [더 높은 티어](/usage/tiers)가 필요합니다. |
| 완료까지 걸린 시간 | 요청을 보낸 때부터 `SUCCEEDED`까지 모델별로 측정하세요. 평균뿐 아니라 가장 느린 5%도 살펴보세요. |
| 결과당 비용 | 쓴 크레딧을 채택한 결과 수로 나누세요. 재시도와 버린 결과도 포함됩니다. |

요청마다 작업 ID, 모델, 태그, 시간을 저장하세요. 그러면 API를 다시 호출하지 않고도 대부분의 질문에 답할 수 있습니다.

## 더 빠르게 만들기 {#make-it-faster}

- 많은 작업을 한꺼번에 보내세요. Runway가 [순서대로 시작합니다](/guides/limits).
- 데이터 URI 대신 HTTPS 링크를 써서 요청 자체를 작게 유지하세요.
- 초안에는 모델의 더 빠른 버전을 쓰고, 최종본에는 전체 버전을 쓰세요.
