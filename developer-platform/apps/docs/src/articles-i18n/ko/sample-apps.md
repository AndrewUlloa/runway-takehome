---
title: 샘플 앱
summary: 복사해서 실행하고 바꿀 수 있는, 실제로 작동하는 Runway 앱입니다.
type: guide
updated: 2026-12-30
related:
  - /characters/quickstart: 첫 번째 앱을 단계별로 실행하기
  - /guides/quickstart: 앱 없이 동영상 만들기
  - /api-details/sdks: 내 프로젝트에 SDK 설치하기
---

## 통화로 시작하기 {#start-with-a-call}

이 앱은 웹 페이지에 캐릭터와의 영상 통화를 넣습니다.

::sample start-from-a-characters-template--next-js

::sample start-from-a-characters-template--without-react

같은 모음의 다른 앱을 복사하려면 `nextjs-simple`을 아래 이름으로 바꾸세요.

## Characters {#characters}

| 앱 | 보여 주는 것 | 사용 기술 |
| --- | --- | --- |
| [nextjs-simple](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) | 최소한의 코드로 만든 통화 | Next.js |
| [nextjs-client-events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) | 캐릭터가 [페이지를 바꾸는](/characters/tools/client-tools) 퀴즈 | Next.js |
| [nextjs-rpc-weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) | [서버에 물어보는](/characters/tools/server-tools) 날씨 안내자 | Next.js |
| [nextjs-elevenlabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) | [ElevenLabs 에이전트](/characters/elevenlabs)의 얼굴 | Next.js |
| [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) | 프레임워크 없는 통화 | HTML과 Express |
| [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) | Svelte 앱의 통화 | SvelteKit |
| [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) | [회의에 참여하는](/characters/video-meeting) 캐릭터 | 별도의 저장소 |

## 다른 앱 {#other-apps}

이미지와 동영상을 만드는 앱입니다.

- [웹 앱: 헤어스타일 바꾸기](https://github.com/runwayml/hair-makeover-api-demo)
- [Chrome 확장 프로그램: 어떤 이미지로든 동영상 생성](https://github.com/runwayml/chrome-extension-tutorial)
- [Chrome 확장 프로그램: 가상 피팅](https://github.com/runwayml/try-on-chrome-extension)
- [Figma 플러그인: 이미지와 동영상 생성기](https://github.com/runwayml/figma-plugin)

## 실행하기 전에 {#before-you-run-one}

1. [API 키](/console/keys)를 앱의 `.env` 파일에 저장하고, 그 파일은 Git에 올리지 마세요.
2. [크레딧](/console/billing)을 추가하세요. 테스트하면서 하는 통화도 모두 요금이 청구됩니다.
3. 앱을 온라인에 올리기 전에 누가 통화를 시작할 수 있는지 확인하는 단계를 추가하세요.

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

Python에서 HTTP를 직접 쓰려면 `httpx`를 설치하세요.

::sample install--python-httpx

## 직접 만들기 {#build-your-own}

- Express, Koa, Socket.IO로 [웹 서버에서 결과 기다리기](/api-details/sdks).
- [이미 있는 앱에 통화 추가하기](/characters/integration).
- [코딩 도우미에게 부탁해](/guides/ai-tools) 첫 버전 만들기.
