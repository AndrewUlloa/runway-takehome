---
title: 모범 사례
summary: 안정적인 도구 호출을 위한 효과적인 설명 작성법, 매개변수 스키마, 프롬프트 팁.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: UI를 구동하는, 결과를 기다리지 않는 도구 — 모달, 탐색, 페이지 액션.
  - /characters/tools/server-tools: 서버에서 실행되고 결과가 대화에 다시 반영되는 도구.
---

안정적인 도구 정의를 작성하고, 한도를 지키고, 문제가 생겼을 때 디버깅하는 팁.

## 효과적인 설명 작성하기 {#writing-effective-descriptions}

모델은 도구와 매개변수의 `description` 필드를 보고 도구를 **언제** 호출하고 **어떤 인수**를 전달할지 결정합니다. 설명이 모호하면 호출이 누락되거나 잘못될 수 있습니다.

```ts 도구를 사용할 때를 구체적으로 지정하기:
// ✅ Good — the model knows exactly when to call this
{
  name: 'check_order_status',
  description: 'Look up a customer order by ID when the user asks about delivery, tracking, or order updates. Returns the current status and estimated arrival date.',
}

// ❌ Bad — too vague for reliable invocation
{
  name: 'check_order_status',
  description: 'Checks orders',
}
```

```ts 매개변수 형식을 구체적으로 지정하기:
// ✅ Good — tells the model what to extract from conversation
{
  type: 'string',
  name: 'order_id',
  description: 'The order ID mentioned by the user, typically in the format ORD-12345',
}

// ❌ Bad — leaves the model guessing
{
  type: 'string',
  name: 'id',
  description: 'The ID',
}
```

### 성격으로 호출 유도하기 {#use-personality-to-guide-invocation}

캐릭터의 `personality` 필드에 도구를 언제 어떻게 사용할지에 대한 지침을 포함할 수 있습니다. 캐릭터에 여러 도구가 있고 예측 가능한 동작을 원할 때 특히 유용합니다.

```ts TypeScript
await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  personality: `You are a helpful shopping assistant.

When the user asks about an order, use check_order_status to look up the details before answering.
When the user asks about products, use search_catalog to find relevant items.
Always confirm the order ID before looking it up.`,
  tools: [/* ... */],
});
```

## 매개변수 스키마 레퍼런스 {#parameter-schema-reference}

도구는 `parameters` 배열을 받으며 각 항목이 하나의 인수를 설명합니다. 여섯 가지 유형이 지원됩니다.

### 기본 유형 {#basic-types}

| 유형 | 설명 | 예시 값 |
| - | - | - |
| `string` | 텍스트 값 | `"ORD-12345"` |
| `integer` | 정수 | `42` |
| `number` | 소수 | `3.14` |
| `boolean` | 참/거짓 | `true` |

각 매개변수에는 `type`, `name`, `description`이 필요합니다. 매개변수를 선택 사항으로 만들려면 `required: false`로 설정하세요(기본값 `true`). 전체 스키마는 [API 레퍼런스](/api)를 참고하세요.

### enum이 있는 문자열 {#string-with-enum}

문자열 매개변수에 `enum`을 포함하여 값을 제한할 수 있습니다.

```ts TypeScript
{
  type: 'string',
  name: 'priority',
  description: 'Urgency level for the support ticket',
  enum: ['low', 'medium', 'high', 'critical'],
}
```

### 배열 {#array}

배열 매개변수는 각 요소의 유형을 지정합니다.

```ts TypeScript
{
  type: 'array',
  name: 'tags',
  description: 'Keywords to tag the support ticket with',
  items: { type: 'string' },
}
```

배열 항목은 `string`, `integer`, `number`, `boolean`일 수 있습니다.

### 객체 {#object}

객체 매개변수는 중첩 속성을 정의하며, 각 속성은 최상위 매개변수와 동일한 스키마를 따릅니다.

```ts TypeScript
{
  type: 'object',
  name: 'address',
  description: 'Shipping address for the order',
  properties: [
    { type: 'string', name: 'street', description: 'Street address' },
    { type: 'string', name: 'city', description: 'City name' },
    { type: 'string', name: 'zip', description: 'ZIP or postal code' },
  ],
}
```

### 전체 예제 {#complete-example}

다양한 매개변수 유형을 조합한 도구입니다.

::sample session-with-ticket-tool
