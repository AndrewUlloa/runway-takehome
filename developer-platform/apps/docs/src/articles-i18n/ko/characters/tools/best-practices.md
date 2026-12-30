---
outdated: true
title: 도구 모범 사례
summary: 캐릭터가 항상 이해할 수 있는 이름, 설명, 값을 쓰세요.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference: 모든 한도
  - /characters/tools: 도구 종류 고르기
---

## 언제 쓰는지 적기 {#say-when-to-use-it}

캐릭터는 설명에 적힌 것만 압니다. 동작뿐 아니라 쓰는 순간도 적으세요.

| 이렇게 쓰지 말고 | 이렇게 쓰세요 |
| --- | --- |
| 주문 정보를 가져옴 | 배송이나 추적에 관해 물으면 주문을 조회합니다. 상태와 도착일을 반환합니다. |
| ID | 상대가 말하는 주문 ID. 예: ORD-12345 |

## 성격도 활용하기 {#use-the-personality-too}

도구가 여러 개라면 함께 쓰는 방법을 캐릭터에게 알려 주세요. 예를 들어 답하기 전에 주문을 조회하고, 먼저 주문 ID를 다시 읽어 확인하라고 적습니다.

## 각 값 설명하기 {#describe-each-value}

| | |
| --- | --- |
| `string` | `"ORD-12345"` 같은 글. 정해진 값만 허용하려면 `enum`을 추가하세요. |
| `integer` | `42` 같은 정수 |
| `number` | `3.14` 같은 모든 숫자 |
| `boolean` | `true` 또는 `false` |
| `array` | 목록. 어떤 항목이 들어가는지 적으세요. |
| `object` | 이름이 있는 값의 묶음. 각 값을 같은 방식으로 설명합니다 |

각 값에는 `type`, `name`, `description`이 필요합니다. `required`를 `false`로 설정하지 않으면 필수입니다.

이 세션은 모든 유형을 쓰며, 성격에 각 도구를 언제 쓰는지 적어 두었습니다.

::sample session-with-ticket-tool

## 말하면서 테스트하기 {#test-it-by-talking}

1. 세 가지 방식으로 물어보고 매번 도구가 실행되는지 확인하세요.
2. 비슷하지만 다른 것을 물어보고 도구가 실행되지 않는지 확인하세요.
3. 값 하나를 빼고 말해 캐릭터가 되묻는지 확인하세요.

그런 다음 [통화 내용을 읽고](/characters/tools/reference#read-past-calls) 캐릭터가 보낸 것을 확인하세요.
