---
outdated: true
title: 카메라와 화면
summary: 캐릭터가 상대의 카메라나 화면을 보고 그 내용에 대해 이야기하게 하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 먼저 통화 설정하기
  - /characters/troubleshooting: 브라우저가 묻지 않을 때
---

## 활용 방법 {#what-you-can-use-it-for}

캐릭터는 앱 사용을 돕거나, 디자인에 의견을 주거나, 함께 슬라이드를 보거나, 테이블 위의 카드로 게임을 할 수 있습니다.

> [!NOTE] 먼저 목소리를 확인하세요
> 준비된 목소리에서만 작동합니다. [맞춤 목소리](/characters/custom-voice)를 쓰는 캐릭터는 카메라나 화면을 볼 수 없습니다.

## 통화에 표시할 것 고르기 {#choose-what-the-call-shows}

상대가 허용하면 통화가 시작될 때 카메라가 켜져 있습니다. 꺼 두려면 `video`를 `false`로 설정하세요. `showScreenShare`를 추가하면 화면 공유 버튼이 생깁니다.

::sample choose-what-the-call-shows--components-calls-tsx

| | |
| --- | --- |
| `AvatarVideo` | 캐릭터 |
| `UserVideo` | 사용자의 카메라 |
| `ScreenShareVideo` | 공유하는 화면 |
| `ControlBar` | 버튼 모음. 공유를 바로 멈출 수도 있습니다 |

## 통화 전에 화면 요청하기 {#ask-for-the-screen-before-the-call}

브라우저는 화면을 공유하기 전에 묻습니다. 이 단계를 먼저 끝내려면 화면을 직접 가져와 `initialScreenStream`으로 전달하세요.

::sample choose-what-the-call-shows--components-screensharecall-tsx

상대가 거절하면 브라우저에서 오류가 발생합니다. 오류를 처리하고 화면 없이 통화하도록 안내하세요.

## 내 버튼 추가하기 {#add-your-own-buttons}

`useLocalMedia`를 쓰면 내 버튼으로 마이크, 카메라, 화면을 켜고 끌 수 있습니다. [앱에 통합하기](/characters/integration#design-it-yourself)에 예시가 있습니다.
