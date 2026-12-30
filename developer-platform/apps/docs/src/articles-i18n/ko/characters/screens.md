---
title: 화면 공유 및 카메라 영상
summary: 웹캠이나 화면을 Runway 캐릭터와 공유하면 캐릭터가 카메라에 보이는 내용을 실시간으로 보고 반응할 수 있습니다.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 먼저 통화 설정하기
  - /characters/troubleshooting: 브라우저가 묻지 않을 때
---

Runway Characters는 앱에서 실시간 **웹캠**이나 **화면 공유**를 받을 수 있습니다. 캐릭터는 세션을 통해 영상을 보고, 보이는 내용을 이해하고, Runway Dev를 통해 실시간으로 반응합니다. 데모, 과외, 게임, 디자인 피드백에 유용합니다.

아래 개요는 사용자의 웹캠과 공유 화면을 보는 것을 포함해 Runway Characters가 실시간으로 작동하는 방식을 보여 줍니다.

::video xr0dtsaqxik Runway Characters — 웹캠 및 화면 공유 데모

React SDK(`@runwayml/avatars-react`)로 개발한다면 웹캠과 화면 공유가 `AvatarCall`, `ControlBar` 및 관련 컴포넌트에 내장되어 있습니다. 전체 props, 훅(예: `useLocalMedia`), 예외 상황은 [React SDK README의 **Webcam & screen sharing**](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing)을 참고하세요.

## 웹캠 및 화면 공유 {#webcam-and-screen-sharing}

영상을 공유하면 시각적 워크플로가 가능해집니다. 책상 위 물건을 식별하거나, 실물 카드로 퀴즈를 진행하거나([예시](https://x.com/technofantasyy/status/2031124673552097412)), 게임하면서 조언을 받거나([예시](https://x.com/iamneubert/status/2031160102452081046)), 슬라이드를 함께 살펴보거나, 디자인 도구의 레이아웃에 대한 반응을 요청할 수 있습니다.

> [!NOTE] 호환성
> 웹캠과 화면 공유는 **프리셋** 캐릭터와 **프리셋 목소리**를 사용하는 **맞춤** 캐릭터에서 작동합니다. **맞춤 목소리**를 사용하는 맞춤 캐릭터는 웹캠이나 화면 공유를 지원하지 않습니다.

## 웹캠 {#webcam}

기본 UI를 사용하면 웹캠이 기본적으로 켜져 있습니다. `video` prop은 세션이 연결될 때 카메라를 시작할지 제어하고, `<UserVideo>`는 로컬 미리보기를 렌더링합니다.

```tsx 웹캠 켜기(기본 레이아웃)
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <UserVideo />
  <ControlBar />
</AvatarCall>
```

카메라 영상을 보내지 않고 참가하려면 `video={false}`로 설정하세요.

```tsx 연결 시 웹캠 끄기
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect" video={false} />
```

## 화면 공유 {#screen-sharing}

사용자가 내장 컨트롤에서 공유를 시작할 수 있도록 `ControlBar`에 `showScreenShare`를 전달하고, 공유된 콘텐츠를 레이아웃에 표시하려면 `<ScreenShareVideo>`를 추가하세요.

```tsx 화면 공유 컨트롤 및 미리보기
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <ScreenShareVideo />
  <ControlBar showScreenShare />
</AvatarCall>
```

공유하는 동안 기본 `ControlBar`에 빠른 **Stop** 동작이 있는 배너가 표시됩니다.

### 세션이 연결되기 전에 공유 시작하기 {#start-sharing-before-the-session-connects}

통화가 연결되기 **전에** 브라우저의 화면 공유 권한 요청을 표시하려면 먼저 `MediaStream`을 캡처하고 `initialScreenStream`으로 전달하세요.

::sample choose-what-the-call-shows--components-screensharecall-tsx

세션 안에서 카메라, 마이크, 화면 공유를 프로그래밍 방식으로 전환하려면 `useLocalMedia` 훅을 사용하세요. [같은 README 섹션](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing)에 설명되어 있습니다.

## 다음 단계 {#next-steps}

- [통합 구축하기](/characters/integration): 세션 생성, 서버 라우트, 실제 앱에 AvatarCall 연결하기.
- [GitHub의 React SDK](https://github.com/runwayml/avatars-sdk-react): @runwayml/avatars-react의 예제, 훅 레퍼런스, 변경 로그.
