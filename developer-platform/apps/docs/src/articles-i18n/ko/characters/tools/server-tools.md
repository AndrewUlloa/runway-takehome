---
title: 서버 도구
summary: 반환 값이 대화에 다시 반영되는 서버 측 도구 호출로, 캐릭터가 실제 데이터를 바탕으로 말할 수 있습니다.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: 페이지만 바꾸면 될 때
  - /characters/tools/reference: 한도와 해결 방법
---

캐릭터를 외부 데이터와 시스템에 연결하세요. 서버 도구를 사용하면 캐릭터가 실시간 데이터를 가져오고, API를 호출하고, 데이터베이스를 조회할 수 있습니다. 결과가 대화에 다시 반영되어 실제 정보를 바탕으로 말할 수 있습니다.

[클라이언트 도구](/characters/tools/client-tools)와 달리 서버 도구는 LLM에 결과를 반환합니다. 서버 측 인증, 데이터베이스 조회 또는 캐릭터의 다음 말에 영향을 주는 데이터가 필요할 때 사용하세요.

## 가이드 {#guide}

### 1. 세션 생성 시 도구 선언하기 {#1-declare-tools-at-session-creation}

서버에서 세션을 만들 때 `backend_rpc` 도구를 선언하세요.

::sample session-with-tools

### 2. RPC 핸들러 설정하기 {#2-set-up-the-rpc-handler}

[`@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc)로 RPC 핸들러를 연결하세요. API 키와 세션 ID를 전달하면 패키지가 `/connect_backend`를 호출하고 자동으로 룸에 참가합니다.

::sample answer-a-character-s-server-tools--server-tools-ts

이미 `/connect_backend`를 직접 호출했다면 미리 가져온 자격 증명을 대신 전달하세요.

```ts TypeScript
const handler = await createRpcHandler({
  credentials: {
    url: 'wss://livekit.example.com',
    token: '<jwt>',
    roomName: '<room-name>',
  },
  tools: {
    check_order_status: async (args) => {
      const order = await db.orders.find(String(args.order_id));
      return { status: order.status, eta: order.eta };
    },
  },
});
```

### 3. 테스트하기 {#3-test-it}

대화를 시작하고 "제 주문 12345의 상태가 어떻게 되나요?"처럼 물어보세요. 핸들러가 실행되고 캐릭터가 반환된 데이터로 응답합니다. "주문하신 상품이 발송되었습니다! 5월 7일까지 도착할 예정입니다."

핸들러 옵션의 전체 목록은 [`@runwayml/avatars-node-rpc` README](https://github.com/runwayml/avatars-node-rpc#api)를 참고하세요.

## 제한 시간 {#timeout}

서버 도구는 캐릭터가 핸들러의 응답을 기다리는 시간을 제어하는 `timeoutSeconds` 필드를 받습니다.

| 설정 | 값 |
| - | - |
| 기본값 | **4초** |
| 최소 | 1초 |
| 최대 | 8초 |

핸들러가 제한 시간 안에 응답하지 않으면 도구 호출이 실패한 것으로 처리되고 캐릭터는 결과 없이 대화를 계속합니다.

예상되는 핸들러 지연 시간에 약간의 여유를 더한 제한 시간을 선택하세요. 백엔드가 외부 API를 호출해야 한다면 기본값보다 늘리는 것을 고려하세요.

::sample session-with-weather-tool

## 오류 처리 {#error-handling}

도구 핸들러가 **오류를 발생시키면** 오류 메시지가 워커로 전송되어, 모델이 시간 초과까지 멈춰 있지 않고 실패를 인지할 수 있습니다.

```ts TypeScript
tools: {
  check_order_status: async (args) => {
    const order = await db.orders.find(String(args.order_id));
    if (!order) {
      throw new Error('Order not found');
    }
    return { status: order.status, eta: order.eta };
  },
},
```

그 외 알아 두어야 할 사항:

* **세션당 핸들러 하나** — API는 세션당 하나의 백엔드 RPC 연결만 허용합니다. 두 번째 `/connect_backend` 호출은 거부됩니다.
* **연결 끊김 처리** — 세션 중간에 핸들러 연결이 끊기면 대기 중인 RPC 호출이 시간 초과됩니다. `onDisconnected` 콜백으로 이를 감지하세요.

## 클라이언트 이벤트와 함께 사용하기 {#combining-with-client-events}

같은 세션에서 서버 도구와 [클라이언트 도구](/characters/tools/client-tools)를 함께 사용할 수 있습니다. `tools` 배열에 두 유형의 도구를 모두 선언하세요.

```ts TypeScript
import { openModalTool } from '@/lib/tools';

await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  tools: [
    openModalTool,
    {
      type: 'backend_rpc',
      name: 'check_order_status',
      description: 'Look up a customer order',
      parameters: [
        { type: 'string', name: 'order_id', description: 'The order ID' },
      ],
    },
  ],
});
```

클라이언트에서는 평소처럼 클라이언트 이벤트를 구독하세요. 서버에서는 백엔드 도구용 RPC 핸들러를 연결하세요.

## 다음 단계 {#next-steps}

- [클라이언트 도구](/characters/tools/client-tools): UI를 구동하는, 결과를 기다리지 않는 도구 — 모달, 탐색, 페이지 액션.
- [모범 사례](/characters/tools/best-practices): 안정적인 도구 호출을 위한 매개변수 스키마, 한도, 프롬프트 팁.
- [예제: RPC 날씨](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather): 백엔드 RPC 도구를 사용하는 날씨 어시스턴트.
- [SDK 레퍼런스](https://github.com/runwayml/avatars-node-rpc): Node RPC 핸들러의 전체 문서.
