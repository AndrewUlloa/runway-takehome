---
outdated: true
title: 앱에 통합하기
summary: 내 앱에 캐릭터를 넣으세요. 서버가 통화를 시작하고 브라우저가 참여합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: 캐릭터에게 카메라나 화면 보여 주기
  - /characters/tools: 캐릭터가 일을 하게 하기
  - /characters/troubleshooting: 작동하지 않는 통화 해결하기
---

## 각 부분의 관계 {#how-the-parts-fit}

```states
# 브라우저
요청: 사용자가 통화를 시작함
# 내 서버
생성: 키로 세션을 만듦
대기: 준비될 때까지 확인함
연결: 통화 정보를 한 번 가져옴
# 통화
참여: 브라우저가 연결되고 대화를 나눔
```

키는 서버에만 있습니다. 브라우저는 통화 한 번에만 쓸 수 있는 정보만 받습니다.

> [!WARNING] 키는 서버에 두세요
> 키가 브라우저나 공개 저장소에 노출되었다면 바로 [교체하세요](/guides/api-keys).

## 패키지 설치하기 {#install-the-packages}

::sample install-the-characters-packages--react

서버에서 `RUNWAYML_API_SECRET`에 [API 키](/console/keys)를 설정하세요.

## 서버 라우트 추가하기 {#add-the-server-route}

이 라우트는 세션을 만들고, 준비될 때까지 기다린 뒤, 브라우저에 필요한 것을 반환합니다. Next.js용이지만 같은 단계를 어떤 서버에서도 쓸 수 있습니다.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

서비스를 시작하기 전에 누가 요청하는지 확인하세요. 그러지 않으면 라우트를 찾은 누구나 내 비용으로 통화를 시작할 수 있습니다.

세션 ID를 내 기록과 함께 저장하세요. 나중에 [통화 내용을 읽을](/characters/concepts#read-a-call-afterwards) 때 필요합니다.

## 통화 표시하기 {#show-the-call}

`AvatarCall`이 연결부터 통화 화면 표시까지 모두 처리합니다.

::sample add-a-character-to-a-next-js-app--app-page-tsx

`customer-service`를 [내 캐릭터](/characters/create-your-own)의 ID로 바꾸세요.

### 화면 공유 허용하기 {#let-people-share-their-screen}

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

[카메라와 화면](/characters/screens)에 다른 방법도 있습니다.

### 직접 디자인하기 {#design-it-yourself}

버튼과 레이아웃을 직접 만들려면 `AvatarSession`을 쓰세요. `useAvatarSession`은 통화 상태를 알려 주고, `useLocalMedia`는 마이크와 카메라를 켜고 끕니다.

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

## React 없이 사용하기 {#without-react}

대신 코어 패키지를 설치하세요. Svelte, Vue 또는 일반 페이지에서 작동합니다.

::sample install-the-characters-packages--without-react

서버 라우트는 그대로 두세요. 브라우저에서는 `streamTo`가 통화에 참여해 video 요소에 캐릭터를 표시합니다.

::sample add-a-character-without-react--main-ts

먼저 연결하고 video 요소를 나중에 고르려면 자격 증명으로 `connect`를 호출한 다음 세션에서 `streamTo`를 호출하세요.

## 브라우저 {#browsers}

| | |
| --- | --- |
| Chrome | 74 이상 |
| Edge | 79 이상 |
| Firefox | 78 이상 |
| Safari | 14.1 이상 |

사용자가 마이크를 허용해야 합니다. 카메라는 쓸 때만 허용하면 됩니다.
