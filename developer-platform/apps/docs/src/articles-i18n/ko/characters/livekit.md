---
outdated: true
title: LiveKit Agents
summary: LiveKit 에이전트를 그대로 쓰세요. Runway가 그 말을 하는 얼굴을 더합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: 대신 ElevenLabs 에이전트 사용하기
  - /characters/integration: 대화를 Runway에 맡기기
---

## 누가 무엇을 하는가 {#who-does-what}

```states
# 내 에이전트
듣기: 말을 글로 바꿈
생각하기: 할 말을 정함
말하기: 소리를 만듦
# Runway
보여 주기: 소리에 맞춰 캐릭터를 그림
```

말과 목소리는 에이전트가 정하므로 Runway 캐릭터에 설정한 성격과 목소리는 쓰이지 않습니다.

## 시작하기 전에 {#before-you-start}

[Runway API 키](/console/keys), [LiveKit](https://cloud.livekit.io) 프로젝트나 서버, 에이전트가 쓰는 모델의 키가 필요합니다. 샘플은 Google Gemini를 사용합니다.

## 플러그인 설치 {#install-the-plugin}

Python:

::sample install-the-characters-packages--livekit-python

Node.js:

::sample install-the-characters-packages--livekit-node-js

그런 다음 `.env` 파일에 다음을 넣으세요.

::sample settings-for-the-characters-integrations--livekit-env

## 캐릭터 추가하기 {#add-the-character}

Python:

::sample use-a-character-in-a-livekit-agent--agent-worker-py

Node.js:

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

내 캐릭터를 쓰려면 프리셋 대신 Python에서는 `avatar_id`, Node.js에서는 `avatarId`를 보내세요.

LiveKit의 [Agents Playground](https://docs.livekit.io/agents/start/playground/)에서 사용해 보세요. 에이전트의 소리 옆에 캐릭터 동영상이 나타납니다.

## 시작할 수 없을 때 알리기 {#tell-people-when-it-cant-start}

크레딧이 떨어졌을 때처럼 캐릭터가 참여하지 못할 수 있습니다. 두 샘플 모두 이 오류를 처리합니다. 그 시점에 페이지에도 메시지를 보내 나오지 않을 동영상을 기다리는 사람이 없게 하세요.

## 세션 끝내기 {#end-the-session}

캐릭터가 룸에 있는 동안 요금이 나옵니다. 에이전트가 정상적으로 종료되면 플러그인이 캐릭터를 멈춥니다. 상대가 나갈 때 반드시 그렇게 되도록 하세요.

Python에서는 `max_duration`, Node.js에서는 `maxDuration`도 설정하세요. 에이전트가 갑자기 멈춰도 세션은 이 한도에서 끝납니다.

모든 설정은 LiveKit의 [플러그인 가이드](https://docs.livekit.io/agents/models/avatar/plugins/runway/)에 있습니다.
