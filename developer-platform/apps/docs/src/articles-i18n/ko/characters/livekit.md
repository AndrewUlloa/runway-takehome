---
title: LiveKit Agents
summary: Runway Characters를 자체 LiveKit Agent의 시각적 레이어로 사용하세요. 대화 파이프라인(STT, LLM, TTS)은 직접 관리하고 Runway는 립싱크된 아바타 영상을 제공합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: 대신 ElevenLabs 에이전트 사용하기
  - /characters/integration: 대화를 Runway에 맡기기
---

Runway Characters를 [LiveKit Agents](https://docs.livekit.io/agents/)와 함께 사용하면 전체 파이프라인을 직접 제어하는 완전 맞춤형 대화 경험을 만들 수 있습니다. 에이전트가 음성 텍스트 변환, 언어 모델, 텍스트 음성 변환을 처리하고, Runway는 오디오를 받아 아바타 영상을 내보내는 시각적 레이어를 제공합니다.

## 시작하기 전에 {#before-you-start}

필요한 항목:

* [Runway API 키](/console/keys)
* [LiveKit Cloud](https://cloud.livekit.io) 프로젝트(또는 자체 호스팅 LiveKit 서버)
* [Google Gemini API 키](https://ai.google.dev/gemini-api/docs/api-key)(또는 다른 LLM/TTS 제공업체)
* 프리셋 ID(예: `cat-character`) 또는 [개발자 포털](/console/keys)의 맞춤 아바타 ID

## 가이드 {#guide}

### 1. 플러그인 설치 {#1-install-the-plugin}

::sample install-the-characters-packages--livekit-python

::sample install-the-characters-packages--livekit-node-js

`.env` 파일에 다음을 설정하세요.

::sample settings-for-the-characters-integrations--livekit-env

### 2. 에이전트에 AvatarSession 추가하기 {#2-add-avatarsession-to-your-agent}

::sample use-a-character-in-a-livekit-agent--agent-worker-py

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

[개발자 포털](/console/keys)의 맞춤 캐릭터를 사용하려면 `preset_id` / `presetId` 대신 `avatar_id` / `avatarId`를 사용하세요.

> [!NOTE] 참고
> 아바타가 말하는 내용은 에이전트의 TTS가 결정하므로 Runway 캐릭터에 구성된 목소리나 성격은 무시됩니다. Runway는 이미 합성된 오디오를 받아 캐릭터에 립싱크합니다.

`AvatarSession` 매개변수의 전체 목록은 [LiveKit Runway 플러그인 가이드](https://docs.livekit.io/agents/models/avatar/plugins/runway/)를 참고하세요.

### 3. 테스트하기 {#3-test-it}

[LiveKit Agents Playground](https://docs.livekit.io/agents/start/playground/)를 열어 프런트엔드를 만들지 않고 에이전트를 미리 보세요. 대화를 시작하고 에이전트의 오디오와 함께 아바타 영상 트랙이 나타나는지 확인하세요.

## 세션을 바로 종료하기 {#end-sessions-promptly}

Runway는 Runway 아바타 워커가 활성 상태인 동안 실시간 캐릭터 세션 요금을 청구합니다. 플러그인은 LiveKit 작업이 정상 종료될 때 Runway 실시간 세션을 취소하므로, 사용자가 나가거나 에이전트 연결이 끊기거나 앱이 대화를 끝낼 때 에이전트 종료 경로가 실행되도록 하세요.

세션 길이를 제한하려면 `AvatarSession` 생성자에서 `max_duration` / `maxDuration`(초)을 설정하세요. 정리 작업이 실행되기 전에 작업이 강제 종료되면 Runway 세션이 이 한도까지 계속될 수 있습니다.

## 시작 오류 처리하기 {#handle-startup-errors}

Runway 프로젝트의 크레딧이 부족하거나 세션 요청이 유효하지 않은 경우처럼, 캐릭터가 LiveKit 룸에 참가하기 전에 `AvatarSession.start()`가 실패할 수 있습니다. 사용자가 아바타 영상 트랙을 끝없이 기다리지 않도록 에이전트에서 시작 오류를 포착하고 프런트엔드에 애플리케이션 수준의 메시지를 보내세요.

```python Python
try:
    await avatar.start(session, room=ctx.room)
except Exception as exc:
    print(f"failed to start Runway avatar: {exc}")
    raise
```

```ts Node
try {
  await avatar.start(session, ctx.room);
} catch (error) {
  console.error('failed to start Runway avatar', error);
  throw error;
}
```

## 자세히 알아보기 {#learn-more}

- [LiveKit Runway 플러그인 가이드](https://docs.livekit.io/agents/models/avatar/plugins/runway/): Runway Characters 플러그인에 대한 LiveKit의 통합 가이드.
- [LiveKit Agents 문서](https://docs.livekit.io/agents/): 모델, 플러그인, 룸 관리, 배포 등 LiveKit Agents 프레임워크의 전체 레퍼런스.
- [Agents Playground](https://docs.livekit.io/agents/start/playground/): 프런트엔드를 만들지 않고 브라우저에서 에이전트를 테스트하세요.
- [Python 플러그인 소스](https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-runway): livekit/agents 모노레포의 livekit-plugins-runway.
- [Node 플러그인 소스](https://github.com/livekit/agents-js/tree/main/plugins/runway): livekit/agents-js 모노레포의 @livekit/agents-plugin-runway.
- [ElevenLabs Agents](/characters/elevenlabs): LiveKit 에이전트 대신 자체 ElevenLabs 에이전트를 사용하세요.
