---
title: ElevenLabs Agents
summary: Runway Characters를 ElevenLabs 에이전트의 시각적 레이어로 사용하세요. STT, LLM, TTS는 ElevenLabs에서 직접 관리하고 Runway는 립싱크된 캐릭터 영상을 렌더링합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: 대신 LiveKit 에이전트 사용하기
  - /characters/create-your-own: 먼저 캐릭터 만들기
---

이미 [ElevenLabs 에이전트](https://elevenlabs.io/docs/eleven-agents/overview)가 있고 맞춤 캐릭터가 이를 전달하게 하려면 Runway Characters를 함께 사용하세요. ElevenLabs가 음성 인식, 추론, 텍스트 음성 변환을 처리하고, Runway는 WebRTC를 통해 해당 오디오를 캐릭터에 립싱크하며 세션에서 자체 대화 모델을 실행하지 않습니다.

## 시작하기 전에 {#before-you-start}

필요한 항목:

* [Runway API 키](/console/keys)
* API 키가 소유하고 사용할 준비가 된 **맞춤 캐릭터**
* ElevenAgents 읽기 권한이 있는 [ElevenLabs API 키](https://elevenlabs.io/app/settings/api-keys)
* **Advanced → User input audio format → PCM 16000Hz**로 설정된 [ElevenLabs 에이전트](https://elevenlabs.io/app/agents/agents)

서버 측에 다음 환경 변수를 설정하세요(전체 `.env.example`은 [Next.js 예제](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs)를 참고하세요).

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!NOTE] 서버 측 전용
> Runway API 시크릿과 ElevenLabs API 키는 서버에 보관하세요. 브라우저는 WebRTC용으로 Characters SDK만 사용하며, ElevenLabs SDK는 필요 없고 서명된 WebSocket URL도 클라이언트로 전달되지 않습니다.

## 가이드 {#guide}

### 1. Characters SDK 설치 {#1-install-the-characters-sdk}

::sample install-the-characters-packages--elevenlabs

`createElevenLabsSession` 같은 서버 헬퍼는 `@runwayml/avatars/api`에 있습니다. 편의를 위해 React 패키지에서도 다시 내보내지만 API 라우트에서는 코어 패키지에서 가져와야 합니다.

### 2. 서버 라우트 만들기 {#2-create-a-server-route}

`@runwayml/avatars/api`의 `createElevenLabsSession`은 [ElevenLabs 서명된 URL](https://elevenlabs.io/docs/eleven-agents/customization/authentication)을 가져오고, `integration: { type: "elevenlabs", signedUrl }`로 Runway 세션을 만들고, `READY`가 될 때까지 폴링한 후 `AvatarCall`에 사용할 `sessionId`, `sessionKey`, `avatarId`, `baseUrl`을 반환합니다.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

React 패키지에만 의존하고 있다면 `@runwayml/avatars-react/api`에서도 내보냅니다.

> [!NOTE] 세션 생성 제약 사항
> 키로 접근할 수 있는 맞춤 `avatarId`를 사용하세요. 대화 구성은 ElevenLabs 에이전트가 관리하므로 `personality`, `startScript`, `tools`를 전달하지 마세요.

SDK 없이 사용하려면 동일한 세 단계를 직접 실행하세요. 서명된 URL을 가져오고, 세션을 만들고, 준비될 때까지 폴링합니다. 세션 수명 주기 패턴은 [통합 구축하기](/characters/integration)를 참고하세요.

### 3. 클라이언트에서 연결하기 {#3-connect-from-the-client}

연결 라우트에서 받은 JSON을 `AvatarCall`에 전달하세요.

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

`createElevenLabsSession`은 `avatarId`와 `baseUrl`을 그대로 돌려주므로 해당 필드를 다시 만들지 않고 서버 응답을 전달할 수 있습니다.

### 4. 테스트하기 {#4-test-it}

연결 라우트를 호출한 다음 ElevenLabs 에이전트가 응답하는 동안 캐릭터 영상이 나타나는지 확인하세요. 마이크 오디오는 Runway → 워커 → ElevenLabs로 전달되고, 돌아오는 에이전트 오디오가 립싱크를 구동합니다.

전체 작동 앱: [Next.js + ElevenLabs 예제](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs).

## 세션을 바로 종료하기 {#end-sessions-promptly}

Runway는 캐릭터 워커가 활성 상태인 동안 실시간 캐릭터 세션 요금을 청구합니다. 세션이 계속 실행되지 않도록 `AvatarCall`의 `onEnd`로 통화를 종료하고 연결 라우트에서 오류를 처리하세요.

## 문제 해결 {#troubleshooting}

| 증상 | 해결 방법 |
| - | - |
| `404 Could not find Avatar` | 동일한 API 키에 속한 캐릭터 ID를 사용하세요([맞춤 아바타](/characters/create-your-own) 참고) |
| `401` 또는 비활성 API 키 | [개발자 포털](/console/keys)에서 Runway API 키를 확인하세요 |
| 세션이 `NOT_READY`에서 멈춤 | 다시 시도하고, 환경에 ElevenLabs 통합이 배포되어 있는지 확인하세요 |
| 에이전트가 말하지 않음 / 오디오 없음 | ElevenLabs 에이전트의 입력 형식을 **PCM 16000Hz**로 설정하세요 |
| `personality… cannot be used with integration` | 세션 생성 요청에서 `personality`, `startScript`, `tools`를 제거하세요 |
| ElevenLabs 서명된 URL 실패 | `xi-api-key`, 에이전트 ID, ElevenAgents 읽기 권한을 확인하세요 |

일반적인 Characters SDK 디버깅은 [문제 해결](/characters/troubleshooting)을 참고하세요.

## 자세히 알아보기 {#learn-more}

- [Next.js + ElevenLabs 예제](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs): createElevenLabsSession과 AvatarCall을 사용한 전체 작동 앱.
- [ElevenLabs 에이전트 인증](https://elevenlabs.io/docs/eleven-agents/customization/authentication): ElevenLabs 에이전트의 서명된 URL과 서버 측 API 키 처리.
- [LiveKit Agents](/characters/livekit): ElevenLabs 대신 LiveKit으로 자체 에이전트를 사용하세요.
- [통합 구축하기](/characters/integration): Runway가 관리하는 기본 세션과 맞춤 React UI 패턴.
