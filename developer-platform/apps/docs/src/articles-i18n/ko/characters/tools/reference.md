---
outdated: true
title: 도구 레퍼런스
summary: 도구의 한도, 지난 통화를 읽는 방법, 도구가 실행되지 않을 때 할 일.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 항상 작동하는 도구 만들기
  - /characters/troubleshooting: 통화 자체의 문제 해결하기
---

## 한도 {#limits}

| | |
| --- | --- |
| 세션의 도구 수 | 20개, 이름은 모두 달라야 함 |
| 도구의 값 수 | 20 |
| 이름 | 영문자, 숫자, 밑줄 1~64자. 숫자로 시작할 수 없습니다. |
| 설명 | 1~1,024자 |
| `enum`의 선택지 | 20개, 각각 최대 64자 |
| `object` 안의 값 수 | 20 |
| 응답 시간 | 1~8초, 바꾸지 않으면 4초 |
| 세션의 서버 수 | 1 |

## 지난 통화 읽기 {#read-past-calls}

통화가 끝나면 실행된 모든 도구가 대화에 남습니다. 목록의 `hasTools`로 도구를 쓴 통화를 알 수 있습니다.

::sample conversation-list

그런 다음 [대화 하나를 가져와](/characters/concepts#read-a-call-afterwards) 전체를 읽으세요. 캐릭터가 도구를 쓴 차례는 다음과 같습니다.

::sample tool-call-history

```fields
toolCalls | array | optional | 캐릭터가 사용한 각 도구와 보낸 값.
toolResults | array | optional | 반환된 내용, 오류, 걸린 시간.
content | string or null | optional | 캐릭터가 한 말. 도구만 썼다면 null입니다.
```

## 도구가 작동하지 않을 때 {#when-a-tool-doesnt-work}

| | |
| --- | --- |
| 전혀 실행되지 않음 | 설명에 언제 쓰는지 적으세요. 성격에도 한 줄 추가하세요. |
| 시간이 초과됨 | `timeoutSeconds`를 최대 8까지 늘리거나 통화 전에 데이터를 가져오세요 |
| 서버가 참여할 수 없음 | `RUNWAYML_API_SECRET`을 확인하세요. 세션이 `READY` 또는 `RUNNING`이고 다른 서버가 없어야 합니다. |
| 페이지가 반응하지 않음 | 받는 코드를 `AvatarCall`, `AvatarProvider` 또는 `AvatarSession` 안에 넣으세요 |
| 값이 잘못됨 | 브라우저에서는 스키마로, 서버에서는 함수 안에서 확인하세요 |
