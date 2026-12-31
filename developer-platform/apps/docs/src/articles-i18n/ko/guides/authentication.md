---
title: 인증
summary: 모든 요청에는 API 키가 들어갑니다. 키는 서버에 두세요. SDK가 대신 보내 줍니다.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: 키 만들기, 교체하기, 끄기
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: 거부된 키 해결하기
  - /guides/mcp: 대신 브라우저로 로그인하기
---

## 키 저장하기 {#save-your-key}

[키를 만든](/console/keys) 다음 `RUNWAYML_API_SECRET`으로 저장하세요. SDK와 명령줄은 이 이름을 찾습니다.

macOS 또는 Linux:

::sample set-the-key-as-a-variable--macos-and-linux

Windows:

::sample set-the-key-as-a-variable--windows

## 키로 요청 보내기 {#send-a-request-with-it}

이 요청은 조직 정보를 읽습니다. 비용이 들지 않으므로 키를 테스트하기 좋습니다.

::sample get-organization

SDK를 쓰면 코드에 키를 적을 일이 없습니다. API를 직접 호출한다면 모든 요청에 다음 두 헤더를 보내세요.

| | |
| --- | --- |
| `Authorization` | `Bearer`, 공백, 키 순서로 씁니다 |
| `X-Runway-Version` | `2024-11-06` |

## 키는 서버에 보관하세요 {#keep-it-on-your-server}

앱이 서버를 호출하고, 서버가 Runway를 호출합니다.

```states
# 내 앱
요청: 누군가 동영상을 원함
# 내 서버
확인: 이 사람에게 권한이 있는가?
전송: 키를 넣어 Runway를 호출
# Runway
처리: 동영상 만들기
```

> [!WARNING] 브라우저에 있는 키는 공개된 것입니다
> 누구나 키를 읽고, 내 크레딧을 쓰고, 내 이름으로 결과를 만들 수 있습니다. 모바일 앱과 공개 저장소도 마찬가지입니다.

## 어떤 키를 쓸까 {#which-key-to-use}

키는 프로젝트 하나에 속합니다. 그 프로젝트의 작업, 파일, 캐릭터만 볼 수 있습니다. 테스트에는 별도의 프로젝트를 써서 실수가 실제 서비스 중인 앱에 영향을 주지 않게 하세요. 설정 방법은 [프로젝트와 환경](/guides/projects-and-environments)에 있습니다.

## 키가 거부되었다면 {#if-the-key-is-refused}

`401`이 반환됩니다. 키가 없거나, 일부가 빠졌거나, 꺼져 있다는 뜻입니다. 코드가 실행되는 곳에 변수가 설정되어 있는지 확인한 다음 [이 단계](/errors/troubleshooting#youre-receiving-a-401-unauthorized-response)를 따르세요.
