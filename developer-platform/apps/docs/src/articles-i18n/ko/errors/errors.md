---
title: HTTP 오류 코드
summary: Runway Dev HTTP 오류 코드와 응답을 이해하세요. 흔한 오류와 상태 코드를 해결하고 API 예외를 올바르게 처리하는 방법을 알아보세요.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: 400 또는 401을 단계별로 해결하기
  - /errors/task-failures: 작업이 시작된 뒤 실패했을 때
  - /guides/limits: 429가 나왔을 때 할 일
---

API에서 다양한 오류를 받을 수 있습니다. 이 표는 예상되는 오류와 그 이유, 요청을 재시도해도 안전한지를 보여 줍니다.

| HTTP 상태 | 설명 | 재시도 가능? |
| - | - | - |
| 400 | 요청의 입력 중 하나에 문제가 있습니다. 문제를 사람이 읽을 수 있게 설명하는 `error` 멤버가 포함된 JSON 응답이 반환됩니다. | 아니요 |
| 401 | 제공된 API 키가 유효하지 않습니다. | 아니요 |
| 404 | 참조한 리소스를 사용할 수 없으면 요청이 404를 반환합니다 | 아니요 |
| 405 | 엔드포인트가 지원하지 않는 HTTP 메서드로 호출하면 이 응답 코드가 반환됩니다. | 아니요 |
| 429 | 클라이언트가 일정 기간 내에 API에 너무 많은 요청을 보내면 이 응답 코드가 반환됩니다. 통합의 한도에 도달했을 때도 반환될 수 있습니다. | 예 |
| 502 | Runway가 부하를 줄이고 있을 때 반환되는 오류입니다 | 예 |
| 503 | Runway가 부하를 줄이고 있을 때 반환되는 오류입니다 | 예 |
| 504 | Runway가 과부하 상태여서 요청을 처리할 수 없을 때 반환되는 오류입니다 | 예 |

오류로 요청을 재시도할 때는 [지수 백오프](https://en.wikipedia.org/wiki/Exponential_backoff)와 지터를 구현하세요. 지터를 구현하려면 재시도 간격에 최대 50%의 무작위 지연을 추가하세요. 이렇게 하면 [thundering herd 문제](https://en.wikipedia.org/wiki/Thundering_herd_problem)를 방지할 수 있습니다.

참고: [Runway의 SDK](/api-details/sdks)는 재시도를 자동으로 처리합니다.
