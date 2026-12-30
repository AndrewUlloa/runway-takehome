---
outdated: true
title: SDKs
summary: Python과 Node.js용 공식 SDK는 헤더를 보내고, 오류를 다시 시도하고, 결과를 기다립니다.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: 모든 요청의 단계
  - /errors/errors: SDK가 다시 시도하는 오류
  - /guides/task-lifecycle: 작업 상태별 의미
---

## 설치하기 {#install}

| | |
| --- | --- |
| Python | 3.9 이상. 타입 힌트가 포함되어 있습니다. |
| Node.js | TypeScript 타입이 포함되어 있습니다. npm, yarn, pnpm에서 작동합니다. |
| 명령줄 | macOS, Windows, Linux에서 테스트와 스크립트용으로 사용 |

::sample install--python

::sample install--typescript-and-javascript

::sample install--command-line-homebrew

::sample install--command-line-npm

Go, Java, PHP, Ruby 등 다른 언어용 공식 SDK는 없습니다. 이 문서의 샘플은 대신 일반 HTTP 요청을 보여 줍니다. Python에서 HTTP를 직접 쓰려면 `httpx`를 설치하세요.

::sample install--python-httpx

## 키 저장하기 {#save-your-key}

다음 명령은 키를 화면에 표시하지 않고 입력받아, Git이 무시하는 `.env` 파일에 저장합니다.

::sample save-your-api-key--macos-and-linux

::sample save-your-api-key--windows

명령줄 도구로 로그인한 다음 계정과 크레딧을 확인할 수도 있습니다.

::sample save-your-api-key--command-line

::sample check-your-sign-in-and-credits--command-line

## 샘플 실행하기 {#run-a-sample}

아무 페이지의 샘플이나 `.env`와 같은 폴더에 `image`라는 이름과 언어에 맞는 확장자로 저장하세요. 그런 다음 실행하세요.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

## 메서드 찾기 {#find-a-method}

엔드포인트마다 이름이 같은 메서드가 있습니다. Python은 `snake_case`를, Node는 `camelCase`를 사용합니다.

| 엔드포인트 | Python | Node.js |
| --- | --- | --- |
| `POST /v1/text_to_image` | `client.text_to_image.create` | `client.textToImage.create` |
| `POST /v1/image_to_video` | `client.image_to_video.create` | `client.imageToVideo.create` |
| `POST /v1/text_to_video` | `client.text_to_video.create` | `client.textToVideo.create` |
| `POST /v1/character_performance` | `client.character_performance.create` | `client.characterPerformance.create` |

새 모델은 SDK가 그 이름을 알기 전에 API에서 먼저 작동할 수 있습니다. Python에서는 빠진 필드를 `extra_body`로 보낼 수 있습니다.

## 결과 기다리기 {#wait-for-a-result}

작업을 만들면 바로 ID가 반환됩니다. 대기 메서드를 추가하면 대신 완료된 작업을 받습니다.

::sample wait-for-output

작업이 실패하면 메서드가 `TaskFailedError`를 발생시키며, 작업은 `task_details` 또는 `taskDetails`에 들어 있습니다.

## 제한 시간 설정하기 {#set-a-time-limit}

메서드는 최대 30분 동안 기다립니다. 웹 요청에는 더 짧은 제한이 알맞습니다.

::sample limit-the-wait

시간이 다 되면 Python은 `TaskTimeoutError`를, Node는 `TaskTimedOutError`를 발생시킵니다. 제한을 `None`이나 `null`로 설정하면 끝없이 기다리므로 Runway가 바쁠 때 서버가 묶일 수 있습니다.

> [!WARNING] 작업은 계속 실행됩니다
> 제한 시간이 지나거나 연결이 끊기면 대기만 멈추고 작업은 멈추지 않습니다. 더 필요 없다면 [작업을 취소하세요](/guides/task-lifecycle#stop-a-task).

## 다른 요청에서 기다리기 {#wait-in-another-request}

작업을 만들 때 ID를 저장하세요. 그러면 나중에, 또는 다른 서버에서 기다릴 수 있습니다.

::sample store-the-id

::sample wait-from-id

기다리지 않고 한 번만 확인하려면 작업을 조회하세요.

::sample read-task

## 웹 서버 안에서 기다리기 {#wait-inside-a-web-server}

방문자가 떠나면 기다리기를 멈추세요. 다음 예시는 대기 메서드에 `AbortSignal`을 전달합니다.

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts
