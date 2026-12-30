---
outdated: true
title: ElevenLabs Agents
summary: ElevenLabs 에이전트를 그대로 쓰세요. Runway가 그 말을 하는 얼굴을 더합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: 대신 LiveKit 에이전트 사용하기
  - /characters/create-your-own: 먼저 캐릭터 만들기
---

## 누가 무엇을 하는가 {#who-does-what}

ElevenLabs가 듣고, 할 말을 정하고, 소리를 만듭니다. Runway는 그 소리에 맞춰 캐릭터를 그립니다. 브라우저는 Runway하고만 통신합니다.

## 시작하기 전에 {#before-you-start}

- [Runway API 키](/console/keys)
- 키와 같은 프로젝트에 있는 [내 캐릭터](/characters/create-your-own)
- 에이전트를 읽을 수 있는 ElevenLabs API 키
- **Advanced**에서 입력 오디오를 **PCM 16000Hz**로 설정한 ElevenLabs 에이전트

다음을 서버에 넣으세요.

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!WARNING] 두 키 모두 서버에 두세요
> 브라우저에는 둘 다 필요 없습니다.

## 패키지 설치하기 {#install-the-packages}

::sample install-the-characters-packages--elevenlabs

## 서버 라우트 추가하기 {#add-the-server-route}

`createElevenLabsSession`은 ElevenLabs에 서명된 링크를 요청하고, Runway 세션을 만들고, 준비될 때까지 기다립니다.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

`personality`, `startScript`, `tools`는 보내지 마세요. 모두 ElevenLabs 에이전트가 정하므로 보내면 요청이 실패합니다.

## 통화 표시하기 {#show-the-call}

라우트가 반환한 값을 `AvatarCall`에 전달하세요.

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

통화를 시작하고 말해 보세요. 에이전트가 대답하고 캐릭터의 입술이 그에 맞춰 움직입니다.

캐릭터가 통화에 있는 동안 요금이 나오므로 상대가 나가면 통화를 끝내세요.

## 작동하지 않는다면 {#if-it-doesnt-work}

| | |
| --- | --- |
| `404`, 아바타를 찾을 수 없음 | 캐릭터와 키가 서로 다른 프로젝트에 속함 |
| `401` | [API 키](/console/keys)에서 키를 확인하세요 |
| 세션이 계속 `NOT_READY`임 | 세션을 끝내고 다시 시도하세요 |
| 캐릭터가 소리를 내지 않음 | 에이전트의 입력 오디오를 PCM 16000Hz로 설정하세요 |
| `personality`를 쓸 수 없음 | 요청에서 `personality`, `startScript`, `tools`를 빼세요 |
| ElevenLabs가 링크를 거부함 | ElevenLabs 키, 에이전트 ID, 키 권한을 확인하세요 |
