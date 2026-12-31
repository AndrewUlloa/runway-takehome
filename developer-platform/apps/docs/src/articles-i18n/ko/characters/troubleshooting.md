---
title: 문제 해결
summary: Runway Avatars 통합을 위한 디버깅 팁.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#troubleshooting: 도구가 실행되지 않을 때
  - /errors/errors: 각 HTTP 상태의 의미
  - /errors/task-failures: 각 실패 코드의 의미
---

## 디버깅 팁 {#debugging-tips}

### 상세 로깅 활성화 {#enable-verbose-logging}

오류 핸들러를 추가하여 자세한 정보를 수집하세요.

::sample choose-what-the-call-shows--components-calls-tsx

### 세션 상태 확인 {#check-session-state}

`useAvatarSession` 훅으로 연결 상태를 모니터링하세요.

::sample choose-what-the-call-shows--components-debuginfo-tsx

### 최소 설정으로 테스트 {#test-with-minimal-setup}

가능한 가장 단순한 구성으로 테스트하여 문제를 분리하세요.

```bash React:
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

```bash React를 사용하지 않는 경우:
npx degit runwayml/avatars-sdk-react/examples/vanilla-js test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

통합 가이드의 [React를 사용하지 않나요?](/characters/integration#not-using-react)도 참고하세요.

예제는 작동하지만 통합이 작동하지 않는다면 구현을 비교해 차이점을 찾으세요.

### 웹캠, 화면 공유 및 권한 {#webcam-screen-share-and-permissions}

웹캠과 화면 캡처에는 [보안 컨텍스트](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)(HTTPS 또는 `localhost`)가 필요합니다. 일반 HTTP(`localhost` 제외)에서는 브라우저가 카메라나 화면 캡처를 아예 제공하지 않을 수 있습니다.

컴포넌트 옵션과 예제는 React SDK README의 [Webcam & Screen Sharing](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md#webcam--screen-sharing) 섹션과 [통합 가이드](/characters/integration#webcam-and-screen-sharing)를 참고하세요.

## 도움 받기 {#getting-help}

| 리소스 | 설명 |
| - | - |
| [개발자 포털](/console/keys) | 아바타 관리, 로그 보기, 대시보드 이용 |
| [SDK 저장소](https://github.com/runwayml/avatars-sdk-react) | 버그 신고, 예제 보기, 릴리스 확인 |
| 계정 지원 | 지원이 필요하면 Runway 계정 관리자에게 문의하세요 |

문제를 신고할 때 다음을 포함하세요.

* 브라우저 및 버전
* SDK 버전(`npm list @runwayml/avatars-react` 또는 `npm list @runwayml/avatars`)
* 브라우저 콘솔의 오류 메시지
* 세션 ID(있는 경우)
* 재현 단계
