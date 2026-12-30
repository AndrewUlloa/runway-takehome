---
title: 클라이언트 도구
summary: UI를 구동하는, 결과를 기다리지 않는 도구 호출 — 모달, 오버레이, 탐색, 미리 만들어진 페이지 액션.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: 캐릭터에게 답이 필요할 때
  - /characters/tools/best-practices: 좋은 설명 쓰기
---

캐릭터가 동작을 실행하고 애플리케이션의 사용자 인터페이스를 제어하게 하세요. 모달 열기, 상태 업데이트, 페이지 이동 등을 할 수 있습니다. 정보 패널, 퀴즈 보드, 하이라이트, 게임 상태 등 서버 왕복이 필요 없는 모든 기기 내 효과에 적합합니다.

[서버 도구](/characters/tools/server-tools)와 달리 클라이언트 도구는 전적으로 브라우저에서 실행되며 대화에 결과를 반환하지 않습니다. 캐릭터가 서버에서 제공하는 데이터를 바탕으로 말해야 한다면 [서버 도구](/characters/tools/server-tools)를 사용하세요.

## 가이드 {#guide}

### 1. 도구 정의하기 {#1-define-your-tools}

`@runwayml/avatars-react/api`의 `clientTool`로 도구를 정의하세요. 각 도구에는 이름, 설명, 인수에 대한 [Standard Schema](https://standardschema.dev/)(예: Zod)가 필요합니다.

::sample let-a-character-act-on-the-page--lib-tools-ts

스키마를 전달하면 `useClientEvent`가 들어오는 인수를 런타임에 검증합니다. 형식이 잘못된 이벤트는 UI를 중단시키지 않고 버려집니다.

### 2. 세션 생성 시 도구 전달하기 {#2-pass-tools-at-session-creation}

서버에서 세션을 만들 때 tools 배열을 전달하세요.

```ts app/api/avatar/session/route.ts
// app/api/avatar/session/route.ts
import RunwayML from '@runwayml/sdk';
import { tools } from '@/lib/tools';

const client = new RunwayML();

export async function POST(request: Request) {
  const { avatarId } = await request.json();

  const { id: sessionId } = await client.realtimeSessions.create({
    model: 'gwm1_avatars',
    avatar: { type: 'custom', avatarId },
    tools,
  });

  // Poll and return credentials (see Building your integration)
  // ...
}
```

### 3. 클라이언트에서 이벤트 처리하기 {#3-handle-events-on-the-client}

`AvatarCall`, `AvatarProvider` 또는 `AvatarSession` 안에서 훅을 사용해 들어오는 도구 호출을 처리하세요.

**단일 도구** — `useClientEvent`는 도구 정의와 콜백을 받습니다.

**모든 도구** — `useClientEvents`는 모든 도구 호출에 대해 콜백을 실행합니다.

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

### 4. 테스트하기 {#4-test-it}

대화를 시작하고 "프리미엄 요금제에 대해 더 알려 주세요"처럼 말해 보세요. 캐릭터가 계속 말하는 동안 요금제 세부 정보가 담긴 모달이 나타날 것입니다.

## 페이지 액션 {#page-actions}

SDK에는 캐릭터가 페이지와 상호작용할 수 있는 도구가 미리 포함되어 있습니다. 버튼 클릭, 섹션으로 스크롤, 요소 강조가 가능하며, 맞춤 도구를 정의할 필요가 없습니다.

### 서버 설정 {#server-setup}

`pageActionTools`를 가져와 세션을 만들 때 전달하세요.

::sample let-a-character-act-on-the-page--lib-create-session-ts

두 배열을 펼쳐 자체 도구와 결합하세요.

```ts TypeScript
import { pageActionTools } from '@runwayml/avatars-react/api';
import { tools as clientEventTools } from '@/lib/tools';

tools: [...pageActionTools, ...clientEventTools],
```

### 클라이언트 설정 {#client-setup}

`AvatarCall` 안에 `PageActions` 컴포넌트를 넣으세요.

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

이제 캐릭터가 `id` 또는 `data-avatar-target` 속성으로 요소를 참조할 수 있습니다.

::sample let-a-character-act-on-the-page--page-targets-html

### 사용 가능한 액션 {#available-actions}

| 액션 | 하는 일 |
| - | - |
| `click` | 대상 요소에서 `.click()`을 호출합니다 |
| `scroll_to` | 부드러운 스크롤로 대상을 화면에 표시합니다 |
| `highlight` | 대상 주위에 윤곽선을 깜박인 후 제거합니다 |

스타일 지정, 구성, 고급 사용법은 SDK 저장소의 [`PageActions` 문서](https://github.com/runwayml/avatars-sdk-react#pageactions)를 참고하세요.

## 다음 단계 {#next-steps}

- [서버 도구](/characters/tools/server-tools): 서버에서 실행되고 결과가 대화에 다시 반영되는 도구입니다.
- [모범 사례](/characters/tools/best-practices): 안정적인 도구 호출을 위한 매개변수 스키마, 한도, 프롬프트 팁.
- [예제: 클라이언트 이벤트](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events): 클라이언트 이벤트 도구로 퀴즈 게임을 만드세요.
- [SDK 레퍼런스](https://github.com/runwayml/avatars-sdk-react): 도구 이벤트와 훅에 대한 전체 SDK 문서.
