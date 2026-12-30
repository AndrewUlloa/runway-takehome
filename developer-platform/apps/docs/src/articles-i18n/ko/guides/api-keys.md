---
title: API 키
summary: 키가 있으면 서버에서 API를 호출하고 크레딧을 쓸 수 있습니다. 전체 키는 한 번만 표시됩니다.
type: guide
updated: 2026-12-30
related:
  - /guides/setup: 컴퓨터에 키 설정하기
  - /guides/go-live: 출시 전에 키 확인하기
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: 작동하지 않는 키 해결하기
---

## 키 만들기 {#create-a-key}

1. [API 키](/console/keys)를 여세요. 관리자 또는 개발자 역할이 필요합니다.
2. 키를 쓰는 서버나 사람의 이름을 붙이세요.
3. 바로 시크릿 관리자에 복사하세요. 잃어버렸다면 새로 만드세요.

## 키는 서버에 보관하세요 {#keep-it-on-your-server}

키를 가진 사람은 누구나 크레딧을 쓸 수 있고, 그 사람이 만든 것에 대한 책임은 여러분에게 있습니다. 키를 브라우저, 모바일 앱, 저장소, 채팅에 절대 넣지 마세요. 앱은 자체 서버를 호출하고, 서버가 Runway를 호출해야 합니다.

## 키 교체하기 {#replace-a-key}

키 두 개가 동시에 작동하므로 앱을 멈출 필요가 없습니다.

1. 새 키를 만드세요.
2. 서버 설정에 넣고 다시 시작하세요.
3. [사용량](/guides/usage-and-performance)에서 요청이 새 키로 들어오는지 확인하세요.
4. 이전 키를 비활성화하세요.

## 키가 유출되었을 때 {#if-a-key-leaks}

먼저 비활성화한 다음 새로 만드세요. 사용량에 낯선 요청이 있는지 살펴보세요. 다음 명령은 저장소에 있는 키를 찾습니다.

::sample find-a-leaked-key--git

## 누군가 떠날 때 {#when-someone-leaves}

키는 프로젝트에 속하므로 사람을 제거해도 그 사람이 만든 키는 멈추지 않습니다. 복사했을 가능성이 있는 키를 모두 비활성화하세요.
