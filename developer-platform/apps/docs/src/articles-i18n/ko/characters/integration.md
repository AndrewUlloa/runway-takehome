---
title: 통합 구축하기
summary: 서버 측 세션 관리와 React 컴포넌트로 Runway 아바타를 애플리케이션에 통합하는 방법을 알아보세요.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: 캐릭터에게 카메라나 화면 보여 주기
  - /characters/tools: 캐릭터가 일을 하게 하기
  - /characters/troubleshooting: 작동하지 않는 통화 해결하기
---

이 가이드에서는 Next.js App Router로 완전한 아바타 통합을 구축하는 과정을 안내합니다. 다른 React 프레임워크에도 동일한 패턴이 적용됩니다.

> [!NOTE] API 키를 안전하게 보관하기
> `RUNWAYML_API_SECRET`은 절대 클라이언트에 노출되어서는 안 됩니다. 세션은 항상 서버 측에서 만드세요. 키가 유출되면 [개발자 포털](/console/keys)에서 즉시 교체하세요.

## 아키텍처 개요 {#architecture-overview}

아바타 세션에는 API 키를 안전하게 보관하기 위한 서버 구성 요소가 필요합니다. 클라이언트는 Runway API 시크릿을 절대 볼 수 없습니다.

```text 아키텍처
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     Client      │         │   Your Server   │         │   Runway API    │
│  (React App)    │         │   (Next.js)     │         │                 │
└────────┬────────┘         └────────┬────────┘         └────────┬────────┘
         │                           │                           │
         │  1. Request Session       │                           │
         │  POST /api/avatar/session │                           │
         │ ─────────────────────────►│                           │
         │                           │                           │
         │                           │  2. Create Session        │
         │                           │  POST /v1/realtime_sessions
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  3. Poll until ready      │
         │                           │  GET /v1/realtime_sessions/:id
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  4. Consume credentials   │
         │                           │  POST /v1/realtime_sessions/:id/consume
         │                           │ ─────────────────────────►│
         │                           │                           │
         │  5. Return credentials    │◄───────────────────────── │
         │◄───────────────────────── │                           │
         │                           │                           │
         │  6. WebRTC connection     │                           │
         │ ─────────────────────────────────────────────────────►│
         │                           │                           │
```

## 설치 {#installation}

Runway 서버 SDK와 React 클라이언트를 설치하세요.

::sample install-the-characters-packages--react

`@runwayml/avatars-react`에는 프레임워크에 구애받지 않는 코어(`@runwayml/avatars`)가 자동으로 포함됩니다.

## 서버 설정 {#server-setup}

세션 생성을 처리하는 API 라우트를 만드세요. 이 엔드포인트는 클라이언트에서 아바타 ID를 받아 Runway로 세션을 만들고, 준비될 때까지 폴링하고, 자격 증명을 가져와 클라이언트에 반환합니다.

클라이언트는 선택적 `personality` 및 `startScript` 필드를 전달하여 이 세션에서 [아바타의 기본값을 재정의](/characters/concepts#per-call-overrides)할 수도 있습니다. 통화자의 이름 같은 사용자별 컨텍스트를 넣을 때 유용합니다.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

> [!NOTE] 세션 ID 저장하기
> `client.realtimeSessions.create()`가 반환하는 `sessionId`는 해당 통화의 `conversationId`이기도 합니다. 나중에 `GET /v1/avatars/{id}/conversations/{conversationId}`에서 `transcript`나 `recordingUrl`을 가져오려면 자체 통화 기록과 함께 저장하세요.

API 키를 환경 변수로 설정하세요.

```bash .env.local
# .env.local
RUNWAYML_API_SECRET=your_api_key_here
```

## 클라이언트 통합 {#client-integration}

### 간단한 방법: AvatarCall {#simple-avatarcall}

아바타를 추가하는 가장 간단한 방법은 `AvatarCall` 컴포넌트를 사용하는 것입니다. WebRTC 연결을 처리하고 기본 UI를 렌더링합니다.

::sample add-a-character-to-a-next-js-app--app-page-tsx

개발자 포털에서 만든 맞춤 아바타를 사용하려면 `"customer-service"`를 아바타 ID로 바꾸세요.

### 웹캠 및 화면 공유 {#webcam-and-screen-sharing}

통화 중에 아바타는 **웹캠**이나 **화면**을 시각적 컨텍스트로 사용할 수 있습니다. 예를 들어 사용 안내, 슬라이드, 화면에 무언가를 보여 줄 때 유용합니다. [`@runwayml/avatars-react`](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md)로 활성화하세요. 웹캠과 화면 공유는 오디오와 **동일한 실시간 세션**(일반 WebRTC 통화)에 포함됩니다.

> [!NOTE] 맞춤 목소리
> **맞춤 목소리**를 사용하는 맞춤 아바타는 웹캠이나 화면 공유를 지원하지 않습니다.

기본 컨트롤 바와 화면 공유를 활성화한 최소 예제입니다.

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

### 완전 맞춤: 훅 {#fully-custom-hooks}

UI를 완전히 제어하려면 `AvatarSession`을 훅과 함께 사용하세요. 이 예제는 세션 상태에 `useAvatarSession`, 마이크와 웹캠 제어에 `useLocalMedia`를 사용해 맞춤 인터페이스를 만드는 방법을 보여 줍니다.

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

전체 **Webcam & Screen Sharing** 섹션을 포함한 더 많은 컴포넌트, 훅, 예제는 [React SDK README](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md)를 참고하세요. **클라이언트 도구**(UI 도구 호출)와 **서버 도구**(반환 값이 있는 서버 측 도구)는 [도구 호출](/characters/tools)을 참고하세요.

## 브라우저 지원 {#browser-support}

Avatars SDK는 실시간 통신에 WebRTC를 사용합니다.

| 브라우저 | 최소 버전 |
| - | - |
| Chrome | 74+ |
| Firefox | 78+ |
| Safari | 14.1+ |
| Edge | 79+ |

사용자는 요청이 표시되면 마이크 권한을 허용해야 합니다. 사용자의 영상을 활성화한 경우 웹캠 접근 권한도 필요합니다.

### React를 사용하지 않나요? {#not-using-react}

대부분의 팀은 위의 `@runwayml/avatars-react`를 사용합니다. Svelte, Vue 또는 일반 HTML을 사용한다면 `@runwayml/avatars`를 사용하세요. React 없이 이 가이드와 동일한 세션 흐름([서버 설정](#server-setup))을 따릅니다.

::sample install-the-characters-packages--without-react

#### 빠른 시작 {#quick-start}

서버 라우트는 그대로입니다. 브라우저에서 `streamTo`가 자격 증명 호출을 실행하고, LiveKit 룸에 참가하고, 아바타 영상을 요소에 연결합니다.

::sample add-a-character-without-react--main-ts

먼저 헤드리스 세션이 필요하면 `connect({ credentials })`를 사용하고, 영상 대상이 준비되면 `session.streamTo(element)`를 사용하세요.

#### 예제 {#examples}

* [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) — 단일 HTML 페이지 + Express
* [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) — Svelte 컴포넌트의 `streamTo`

전체 API 세부 정보: [`@runwayml/avatars` README](https://github.com/runwayml/avatars-sdk-react/tree/main/packages/core).
