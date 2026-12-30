---
outdated: true
title: 도구 호출
summary: 캐릭터가 말하면서 정보를 찾거나 페이지를 바꾸게 하세요.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 항상 작동하는 도구 만들기
  - /characters/tools/reference: 모든 한도를 한곳에서 보기
---

## 도구가 호출될 때 일어나는 일 {#what-happens-when-a-tool-is-called}

```states
# 사용자
질문: 제 주문 12345는 어디에 있나요?
# 캐릭터
선택: 알맞은 도구를 고름
# 내 코드
실행: 무언가를 보여 주거나 답을 찾음
# 캐릭터
대답: 찾은 내용을 말함
```

캐릭터는 도구 이름과 들은 내용을 보냅니다.

::sample tool-call

## 도구 종류 고르기 {#choose-the-kind-of-tool}

| 클라이언트 도구 | 서버 도구 |
| --- | --- | --- |
| 실행 위치 | 사용자의 브라우저 | 내 서버 |
| 알맞은 용도 | 창 열기, 페이지 이동, 무언가 가리키기 | 주문, 계정, 가격 등 모든 비공개 정보 |
| 캐릭터가 결과를 알 수 있음 | 아니요 | 예 |
| API에서의 유형 | `client_event` | `backend_rpc` |

세션 하나에서 둘 다 쓸 수 있으며 도구는 합쳐서 최대 20개입니다.

```cards
[클라이언트 도구](/characters/tools/client-tools): 캐릭터가 페이지를 바꾸게 하세요.
[서버 도구](/characters/tools/server-tools): 캐릭터가 답을 찾게 하세요.
```
