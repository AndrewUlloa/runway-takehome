---
title: 레퍼런스
summary: 한도, Conversations API를 통한 도구 호출 기록, 문제 해결.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 항상 작동하는 도구 만들기
  - /characters/troubleshooting: 통화 자체의 문제 해결하기
---

## 한도 {#limits}

| 리소스 | 한도 |
| - | - |
| 세션당 도구 수 | 20 |
| 도구당 매개변수 수 | 20 |
| 도구 이름 길이 | 1~64자 |
| 도구 이름 패턴 | `^[a-zA-Z_][a-zA-Z0-9_]*$` |
| 도구 이름 | 세션 안에서 고유해야 함 |
| 설명 길이 | 1~1024자 |
| 문자열 매개변수당 enum 값 수 | 20 |
| enum 값 길이 | 64자 |
| 객체당 중첩 속성 수 | 20 |
| 백엔드 RPC 제한 시간 | 1~8초(기본값 4초) |
| 세션당 백엔드 RPC 핸들러 수 | 1 |

## 도구 호출 기록 읽기 {#reading-tool-call-history}

세션이 끝난 후 [Conversations API](/api/list-conversations)에서 도구 호출 기록을 다시 읽을 수 있습니다.

목록 엔드포인트에는 각 대화에 `hasTools` 플래그가 포함됩니다.

::sample conversation-list

상세 엔드포인트에는 도구 호출과 결과가 포함된 전체 대화 기록이 들어 있습니다.

```bash 터미널
curl https://api.dev.runwayml.com/v1/avatar_conversations/conv_123 \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

응답에는 다음이 포함됩니다.

* **`tools`** — 세션에 구성된 도구(유형, 이름, 설명)
* **`transcript`** — 각 항목에 다음이 포함될 수 있습니다.
  * `toolCalls` — 어시스턴트 차례의 도구 호출: `{ id, name, arguments }`
  * `toolResults` — 반환된 결과: `{ id, name, result, error, durationMs }`
  * `content` — 캐릭터가 말하지 않은 도구 전용 차례에서는 `null`일 수 있습니다

도구 호출이 있는 대화 기록 항목 예시:

::sample tool-call-history

## 문제 해결 {#troubleshooting}

### 도구가 호출되지 않음 {#tool-not-being-invoked}

설명에 호출 조건을 구체적으로 작성하세요("사용자가 ...에 대해 물을 때"). 캐릭터의 `personality` 필드에 각 도구를 언제 사용할지 안내를 추가할 수도 있습니다.

### 백엔드 RPC 시간 초과 {#backend-rpc-timing-out}

기본 제한 시간은 4초입니다. 핸들러가 외부 API를 호출한다면 `timeoutSeconds`(최대 8)를 늘리세요. 계속 더 오래 걸린다면 미리 가져오거나 캐싱하는 방법을 고려하세요.

### 백엔드 핸들러가 연결되지 않음 {#backend-handler-not-connecting}

`RUNWAYML_API_SECRET`이 올바르게 설정되어 있는지 확인하세요. 핸들러가 연결하려면 세션이 `READY` 또는 `RUNNING` 상태여야 합니다. 세션당 하나의 백엔드 핸들러만 연결할 수 있습니다.

### 클라이언트 도구 이벤트가 도착하지 않음 {#client-tool-events-not-arriving}

`AvatarCall`, `AvatarProvider` 또는 `AvatarSession` 컴포넌트 안에서 구독하고 있는지 확인하세요. 브라우저 콘솔에서 WebRTC 데이터 채널 오류를 확인하세요.

### 예상치 못한 인수 {#unexpected-arguments}

`clientTool`에서 Standard Schema(Zod) 검증을 사용하여 형식이 잘못된 인수를 런타임에 잡아내세요. 백엔드 RPC에서는 핸들러에서 `args`를 검증하고 설명이 담긴 오류를 발생시키세요.
