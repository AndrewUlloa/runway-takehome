---
outdated: true
title: 서버 도구
summary: 캐릭터가 내 서버에서 정보를 찾아 그 답을 말하게 하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: 페이지만 바꾸면 될 때
  - /characters/tools/reference: 한도와 해결 방법
---

## 세션과 함께 도구 보내기 {#send-the-tool-with-the-session}

::sample session-with-tools

## 서버에서 응답하기 {#answer-on-your-server}

`@runwayml/avatars-node-rpc`를 설치하세요. 통화에 참여해 캐릭터가 도구를 쓸 때마다 함수를 실행합니다.

```sh 터미널
npm install @runwayml/avatars-node-rpc
```

::sample answer-a-character-s-server-tools--server-tools-ts

세션이 `READY` 또는 `RUNNING`일 때 시작하세요. 그런 다음 통화를 시작해 주문이 어디 있는지 물어보세요. 캐릭터가 함수에서 반환한 내용을 말합니다.

> [!WARNING] 요청받은 내용을 확인하세요
> 값은 대화에서 나오므로 외부 입력과 똑같이 다루세요. 주문 정보를 반환하기 전에 상대가 봐도 되는지 확인하세요.

## 시간 제한 정하기 {#set-the-time-limit}

캐릭터는 답을 4초 동안 기다립니다. `timeoutSeconds`를 1~8로 설정할 수 있습니다.

::sample session-with-weather-tool

함수가 더 오래 걸리면 답 없이 통화가 이어집니다. 느린 조회라면 통화 전에 데이터를 가져오거나 사본을 두세요.

## 문제가 생겼을 때 {#when-something-goes-wrong}

| | |
| --- | --- |
| 함수에서 오류가 발생함 | 캐릭터가 메시지를 들으므로 사람에게 그대로 말해도 되는 내용으로 쓰세요 |
| 서버가 통화에서 나감 | 도구가 응답을 멈추고 시간이 초과됩니다. `onDisconnected`가 알려 줍니다. |
| 두 번째 서버가 참여하려고 함 | 거부됩니다. 세션마다 서버 하나만 참여할 수 있습니다. |

## 클라이언트 도구도 쓰기 {#use-client-tools-too}

두 종류를 같은 `tools` 목록에 넣으세요. 클라이언트 도구는 브라우저에서 받고 서버 도구는 여기에서 응답합니다. [이 파일](/characters/tools/client-tools#send-them-with-the-session)의 마지막 버전에서 방법을 볼 수 있습니다.
