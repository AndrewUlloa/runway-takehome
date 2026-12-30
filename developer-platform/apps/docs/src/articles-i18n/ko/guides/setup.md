---
outdated: true
title: 계정 만들기
summary: 프로젝트, 키, 크레딧을 준비하세요. 그다음부터 API를 호출할 수 있습니다.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: 첫 번째 동영상 만들기
  - /guides/api-keys: 키 저장, 교체, 비활성화
  - /usage/organizations-and-roles: 누가 무엇을 할 수 있는지 정하기
---

## 프로젝트 만들기 {#create-a-project}

이메일 주소, Google 또는 Apple로 [가입](/sign-up)한 다음 첫 프로젝트의 이름을 정하세요. 프로젝트는 연동 하나를 위한 공간이며 자체 키와 사용량이 있습니다. 크레딧과 멤버는 [조직](/guides/projects-and-environments)에 속합니다.

## 키 만들기 {#create-a-key}

1. [API 키](/console/keys)를 열고 키를 만드세요.
2. “스테이징 서버”처럼 누가 쓰는지 알 수 있는 이름을 붙이세요. 그러면 나중에 맞는 키를 비활성화할 수 있습니다.
3. 비밀번호 관리자에 복사하세요. 전체 키는 한 번만 표시됩니다.

키를 만들거나 비활성화하려면 관리자 또는 개발자 역할이 필요합니다.

> [!WARNING] 키는 프로젝트에 속합니다
> 키를 만든 사람을 제거해도 키는 계속 작동합니다. 그 사람의 접근을 끝내려면 키도 비활성화하세요.

## 크레딧 추가 {#add-credits}

크레딧은 API 호출에 사용됩니다. 1 크레딧은 $0.01이며 최소 구매 금액은 $10입니다. 크레딧이 없는 키로는 아무것도 생성할 수 없으므로 첫 요청 전에 [크레딧을 추가하세요](/console/billing). 관리자 또는 결제 관리자 역할이 필요합니다.

## 컴퓨터에 키 설정하기 {#set-the-key-on-your-computer}

SDK와 명령줄 도구는 `RUNWAYML_API_SECRET`에서 키를 읽습니다.

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

`.env` 파일에 보관해도 됩니다. 저장소에 올라가지 않도록 그 파일을 `.gitignore`에 추가하세요.

::sample set-the-key-as-a-variable--env

서버에서는 시크릿 관리자에서 키를 불러오세요. 코드에 절대 적지 마세요.
