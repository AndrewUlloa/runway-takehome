---
outdated: true
title: 클라이언트 도구
summary: 캐릭터가 브라우저에서 창을 열거나, 페이지를 옮기거나, 무언가를 가리키게 하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: 캐릭터에게 답이 필요할 때
  - /characters/tools/best-practices: 좋은 설명 쓰기
---

## 도구 설명하기 {#describe-your-tools}

도구마다 이름, 설명, 필요한 값을 적으세요. 캐릭터는 설명을 보고 언제 쓸지 압니다.

::sample let-a-character-act-on-the-page--lib-tools-ts

이런 스키마가 있으면 값이 잘못된 호출은 무시되므로 페이지가 망가지지 않습니다.

## 세션과 함께 보내기 {#send-them-with-the-session}

::sample let-a-character-act-on-the-page--lib-create-session-ts

이 파일에는 네 가지 버전이 있습니다. 내 도구, Runway의 페이지 동작, 둘 다, 또는 클라이언트 도구와 서버 도구의 조합 중 맞는 것을 쓰세요.

## 페이지에서 반응하기 {#react-in-the-page}

이것을 `AvatarCall`, `AvatarProvider` 또는 `AvatarSession` 안에 넣으세요. `useClientEvent`는 도구 하나를, `useClientEvents`는 모든 도구를 받습니다.

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

통화를 시작하고 도구가 다루는 것을 물어보세요. 캐릭터가 계속 말하는 동안 창이 열립니다.

## 준비된 페이지 동작 쓰기 {#use-the-ready-made-page-actions}

흔한 동작은 도구를 직접 만들 필요가 없습니다. 세션과 함께 `pageActionTools`를 보내고 통화에 `PageActions`를 추가하세요.

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

| | |
| --- | --- |
| `click` | 페이지의 해당 부분을 클릭함 |
| `scroll_to` | 해당 부분으로 스크롤함 |
| `highlight` | 해당 부분에 잠시 테두리를 표시함 |

캐릭터는 `id`나 `data-avatar-target`으로 각 부분을 찾습니다.

::sample let-a-character-act-on-the-page--page-targets-html

> [!WARNING] 클릭할 수 있는 것을 고르세요
> 캐릭터가 잘못 들을 수 있습니다. 페이지에서 확인을 받지 않는다면 결제, 삭제, 전송 버튼은 대상으로 지정하지 마세요.
