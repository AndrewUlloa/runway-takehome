---
outdated: true
title: Characters 문제 해결하기
summary: 통화가 시작되지 않거나 소리나 화면이 나오지 않는 이유를 찾아보세요.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#when-a-tool-doesnt-work: 도구가 실행되지 않을 때
  - /errors/errors: 각 HTTP 상태의 의미
  - /errors/task-failures: 각 실패 코드의 의미
---

## 보이는 증상부터 시작하기 {#start-with-what-you-see}

| | |
| --- | --- |
| 통화가 연결되지 않음 | 먼저 서버 라우트를 확인하세요. 응답에 이유가 있습니다. |
| `401` | 키가 잘못되었거나 꺼져 있습니다. [API 키](/console/keys)에서 확인하세요. |
| 한 번은 되었는데 다시는 안 됨 | 통화마다 새 세션을 만드세요. 세션 정보는 한 번만 쓸 수 있습니다. |
| 브라우저가 카메라나 화면을 요청하지 않음 | `https`나 `localhost`를 쓰세요. 다른 곳에서는 브라우저가 이 기능을 제공하지 않습니다. |
| 캐릭터가 카메라나 화면을 보지 못함 | 목소리를 확인하세요. [맞춤 목소리](/characters/custom-voice)에서는 작동하지 않습니다. |
| 통화가 일찍 끝남 | `maxDuration`에 도달했습니다. 바꾸지 않으면 5분입니다. |

## 오류 확인하기 {#see-the-error}

통화에 `onError`를 추가하세요. 이 파일의 마지막 버전에 나와 있습니다.

::sample choose-what-the-call-shows--components-calls-tsx

## 통화 상태 지켜보기 {#watch-the-calls-state}

테스트하는 동안 통화 안에 넣고, 서비스를 시작하기 전에 빼세요.

::sample choose-what-the-call-shows--components-debuginfo-tsx

## 가장 단순한 통화로 시험하기 {#try-the-smallest-call}

같은 키로 [샘플 앱](/characters/quickstart#run-the-sample-app) 하나를 실행하세요. 작동하면 내 코드와 비교하세요. 작동하지 않으면 키, 크레딧, 브라우저를 확인하세요.

## 도움 요청하기 {#ask-for-help}

질문과 함께 다음을 보내고 키는 빼세요.

- 브라우저와 버전
- `@runwayml/avatars-react` 또는 `@runwayml/avatars`의 버전
- 브라우저 콘솔의 오류
- 세션 ID
- 문제가 생기기 직전에 한 일

패키지 문제는 [GitHub](https://github.com/runwayml/avatars-sdk-react)에서 신고하세요. 계정 문제는 [Runway 지원팀](https://help.runwayml.com/hc/en-us/requests/new)에 문의하세요.
